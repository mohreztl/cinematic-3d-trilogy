"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/addons/loaders/GLTFLoader.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { disposeScene } from "@/lib/three/dispose";
import {
  createPhotoStudioEnvironment,
  type StudioLightingMood,
} from "@/lib/three/studioEnv";
import {
  attachBokehAttributes,
  createCinemaGradePass,
  createContactShadowMesh,
  createSoftBokehMaterial,
  createVisibilityPauseController,
  getAdaptiveDpr,
  tickCinemaGrade,
} from "@/lib/three/studioCinema";
import { resolveAssetUrl } from "@/lib/assets";

export type StudioCameraPreset = "hero" | "macro" | "dramatic" | "top";

export interface StudioMaterialOverride {
  color?: string;
  metalness?: number;
  roughness?: number;
  opacity?: number;
  transparent?: boolean;
  depthWrite?: boolean;
}

export interface StudioGlbSceneConfig {
  modelFile: string;
  targetSize: number;
  initialYaw: number;
  initialPitch?: number;
  floating?: boolean;
  floatHeight?: number;
  bgColor: string;
  fogDensity: number;
  plinthColor: string;
  accentHex: string;
  secondaryHex: string;
  defaultMood: StudioLightingMood;
  exposure: number;
  envIntensity: number;
  bloomStrength: number;
  bloomThreshold: number;
  showScanRing?: boolean;
  showCausticHalo?: boolean;
  hideNodeNames?: string[];
  materialOverrides?: Record<string, StudioMaterialOverride>;
  cameraDistance?: number;
  cameraY?: number;
}

export interface LoadedModelTelemetry {
  variants: string[];
  meshCount: number;
  materialCount: number;
  hasAnimation: boolean;
}

interface StudioGlbCanvasProps {
  config: StudioGlbSceneConfig;
  dir: "rtl" | "ltr";
  lightingMood: StudioLightingMood;
  cameraPreset: StudioCameraPreset;
  activeVariantIndex: number;
  autoRotate: boolean;
  wireframe: boolean;
  animationSpeed: number;
  accentIntensity: number;
  onProgress?: (pct: number) => void;
  onReady?: (meta: LoadedModelTelemetry) => void;
  onError?: (message: string) => void;
}

interface VariantMappingEntry {
  material: number;
  variants: number[];
}

interface GltfVariantExtension {
  variants?: Array<{ name?: string }>;
}

interface PrimitiveVariantExtension {
  mappings?: VariantMappingEntry[];
}

export function StudioGlbCanvas({
  config,
  dir,
  lightingMood,
  cameraPreset,
  activeVariantIndex,
  autoRotate,
  wireframe,
  animationSpeed,
  accentIntensity,
  onProgress,
  onReady,
  onError,
}: StudioGlbCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Reactive live refs so React control updates never tear down the WebGL context
  const dirRef = useRef(dir);
  const moodRef = useRef(lightingMood);
  const presetRef = useRef(cameraPreset);
  const variantIdxRef = useRef(activeVariantIndex);
  const autoRotateRef = useRef(autoRotate);
  const wireframeRef = useRef(wireframe);
  const animSpeedRef = useRef(animationSpeed);
  const accentIntensityRef = useRef(accentIntensity);

  const onProgressRef = useRef(onProgress);
  const onReadyRef = useRef(onReady);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    dirRef.current = dir;
  }, [dir]);
  useEffect(() => {
    moodRef.current = lightingMood;
  }, [lightingMood]);
  useEffect(() => {
    presetRef.current = cameraPreset;
  }, [cameraPreset]);
  useEffect(() => {
    variantIdxRef.current = activeVariantIndex;
  }, [activeVariantIndex]);
  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);
  useEffect(() => {
    wireframeRef.current = wireframe;
  }, [wireframe]);
  useEffect(() => {
    animSpeedRef.current = animationSpeed;
  }, [animationSpeed]);
  useEffect(() => {
    accentIntensityRef.current = accentIntensity;
  }, [accentIntensity]);
  useEffect(() => {
    onProgressRef.current = onProgress;
  }, [onProgress]);
  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);
  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(getAdaptiveDpr(width));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = config.exposure;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const visGuard = createVisibilityPauseController();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(config.bgColor);
    scene.fog = new THREE.FogExp2(config.bgColor, config.fogDensity);

    // Pre-generate all three studio HDRI moods lazily on switch & cache for zero flicker
    const envCache = new Map<StudioLightingMood, THREE.Texture>();
    const getEnv = (mood: StudioLightingMood): THREE.Texture => {
      const existing = envCache.get(mood);
      if (existing) return existing;
      const built = createPhotoStudioEnvironment(renderer, mood);
      envCache.set(mood, built);
      return built;
    };

    let appliedMood: StudioLightingMood = moodRef.current;
    scene.environment = getEnv(appliedMood);
    scene.environmentIntensity = config.envIntensity;

    const baseDist = config.cameraDistance ?? 5.6;
    const baseY = config.cameraY ?? 1.55;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.08, 90);
    camera.position.set(0, baseY, width < 768 ? baseDist * 1.26 : baseDist);

    // Photographic 3-point + studio accent rig
    const hemiLight = new THREE.HemisphereLight("#f7f1e7", "#0b0d14", 0.52);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight("#fff6ea", 2.55);
    keyLight.position.set(4.6, 6.8, 4.8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.camera.left = -4.2;
    keyLight.shadow.camera.right = 4.2;
    keyLight.shadow.camera.top = 4.2;
    keyLight.shadow.camera.bottom = -4.2;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.025;
    scene.add(keyLight);

    const rimLight = new THREE.SpotLight(config.accentHex, 18, 22, Math.PI / 4, 0.65, 1.4);
    rimLight.position.set(-4.2, 4.2, -4.4);
    rimLight.target.position.set(0, 0.9, 0);
    scene.add(rimLight);
    scene.add(rimLight.target);

    const fillLight = new THREE.PointLight(config.secondaryHex, 7.5, 16, 1.5);
    fillLight.position.set(-3.6, 1.9, 3.2);
    scene.add(fillLight);

    const underBounceLight = new THREE.PointLight(config.accentHex, 2.8, 10, 1.8);
    underBounceLight.position.set(0, 0.35, 1.8);
    scene.add(underBounceLight);

    // Architectural studio pedestal & grounded AO contact shadow
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const plinthMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(config.plinthColor),
      roughness: 0.68,
      metalness: 0.25,
      envMapIntensity: 0.9,
    });
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(2.35, 2.58, 0.22, 72),
      plinthMat,
    );
    plinth.position.y = -0.11;
    plinth.receiveShadow = true;
    stageGroup.add(plinth);

    // Subtle hairline metallic inlay ring around the plinth edge
    const ringMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(config.accentHex),
      emissive: new THREE.Color(config.accentHex),
      emissiveIntensity: 0.55,
      roughness: 0.28,
      metalness: 0.85,
    });
    const accentRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.36, 0.012, 16, 96),
      ringMat,
    );
    accentRing.rotation.x = Math.PI / 2;
    accentRing.position.y = 0.005;
    stageGroup.add(accentRing);

    // Extended dark studio floor plane catching soft shadow gradient
    const floorMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(config.bgColor),
      roughness: 0.88,
      metalness: 0.12,
    });
    const studioFloor = new THREE.Mesh(new THREE.CircleGeometry(24, 64), floorMat);
    studioFloor.rotation.x = -Math.PI / 2;
    studioFloor.position.y = -0.22;
    studioFloor.receiveShadow = true;
    stageGroup.add(studioFloor);

    const contactShadow = createContactShadowMesh(
      Math.max(2.1, config.targetSize * 1.15),
      config.floating ? 0.56 : 0.82,
      0.008,
    );
    stageGroup.add(contactShadow);

    // Optional holographic scan ring (Aerospace/HUD archetype)
    let scanRing: THREE.Mesh | null = null;
    if (config.showScanRing) {
      const scanGeo = new THREE.RingGeometry(1.52, 1.56, 80);
      const scanMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(config.accentHex),
        transparent: true,
        opacity: 0.36,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      scanRing = new THREE.Mesh(scanGeo, scanMat);
      scanRing.rotation.x = Math.PI / 2;
      scanRing.position.y = 0.5;
      stageGroup.add(scanRing);
    }

    // Optional soft radial museum caustic glow pool (Optical crystal / amber archetype)
    let causticHalo: THREE.Mesh | null = null;
    if (config.showCausticHalo) {
      const cSize = 256;
      const cCanvas = document.createElement("canvas");
      cCanvas.width = cSize;
      cCanvas.height = cSize;
      const cCtx = cCanvas.getContext("2d");
      if (cCtx) {
        const half = cSize / 2;
        const grad = cCtx.createRadialGradient(half, half, 4, half, half, half);
        grad.addColorStop(0, "rgba(255,255,255,0.52)");
        grad.addColorStop(0.38, "rgba(255,255,255,0.22)");
        grad.addColorStop(0.72, "rgba(255,255,255,0.06)");
        grad.addColorStop(1, "rgba(255,255,255,0.0)");
        cCtx.fillStyle = grad;
        cCtx.fillRect(0, 0, cSize, cSize);
      }
      const causticTex = new THREE.CanvasTexture(cCanvas);
      causticTex.needsUpdate = true;
      const haloGeo = new THREE.PlaneGeometry(3.8, 3.8);
      const haloMat = new THREE.MeshBasicMaterial({
        map: causticTex,
        color: new THREE.Color(config.accentHex),
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      causticHalo = new THREE.Mesh(haloGeo, haloMat);
      causticHalo.rotation.x = -Math.PI / 2;
      causticHalo.position.y = 0.012;
      stageGroup.add(causticHalo);
    }

    // Circular bokeh studio dust motes
    const moteCount = 90;
    const moteGeo = new THREE.BufferGeometry();
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.6 + Math.random() * 5.2;
      motePositions[i * 3] = Math.cos(angle) * radius;
      motePositions[i * 3 + 1] = 0.25 + Math.random() * 4.4;
      motePositions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
    attachBokehAttributes(moteGeo, moteCount, 0.12, 0.34);
    const bokeh = createSoftBokehMaterial({
      coreColor: config.accentHex,
      edgeColor: config.secondaryHex,
      scale: 185,
      opacity: 0.52,
    });
    const motePoints = new THREE.Points(moteGeo, bokeh.material);
    scene.add(motePoints);

    // Subject pivot group hosting the loaded GLB model
    const subjectPivot = new THREE.Group();
    stageGroup.add(subjectPivot);

    // Postprocessing pipeline: RenderPass -> Surgical UnrealBloom -> CinemaGrade -> OutputPass
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      config.bloomStrength,
      0.55,
      config.bloomThreshold,
    );
    composer.addPass(bloomPass);
    const cinemaPass = createCinemaGradePass({
      vignette: 0.36,
      grain: 0.014,
      tint: config.bgColor,
    });
    composer.addPass(cinemaPass);
    composer.addPass(new OutputPass());

    // GLB runtime state
    let mixer: THREE.AnimationMixer | null = null;
    let loadedGltf: GLTF | null = null;
    let appliedVariantIdx = -1;
    let appliedWireframe = false;
    const originalMaterials = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
    const modelBaseY = config.floating ? (config.floatHeight ?? 0.42) : 0;

    // Helper: Apply real KHR_materials_variants index using GLTFParser dependencies
    const applyGltfVariant = async (gltf: GLTF, variantIndex: number) => {
      const parser = gltf.parser;
      const json = parser?.json as {
        extensions?: { KHR_materials_variants?: GltfVariantExtension };
        meshes?: Array<{
          primitives?: Array<{
            extensions?: { KHR_materials_variants?: PrimitiveVariantExtension };
          }>;
        }>;
      } | undefined;
      if (!json?.extensions?.KHR_materials_variants?.variants?.length) return;

      const tasks: Promise<void>[] = [];
      gltf.scene.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        const assoc = parser.associations.get(obj) as
          | { meshes?: number; primitives?: number }
          | undefined;
        if (assoc?.meshes === undefined || assoc?.primitives === undefined) return;
        const prim = json.meshes?.[assoc.meshes]?.primitives?.[assoc.primitives];
        const mappings = prim?.extensions?.KHR_materials_variants?.mappings;
        if (!mappings) return;

        const match = mappings.find((m) => m.variants.includes(variantIndex));
        if (match !== undefined) {
          tasks.push(
            (parser.getDependency("material", match.material) as Promise<THREE.Material>).then(
              (mat) => {
                if (disposed) return;
                if ("envMapIntensity" in mat) {
                  (mat as THREE.MeshStandardMaterial).envMapIntensity =
                    config.envIntensity * 1.15;
                }
                obj.material = mat;
                originalMaterials.set(obj, mat);
                if (wireframeRef.current && "wireframe" in mat) {
                  (mat as THREE.MeshStandardMaterial).wireframe = true;
                }
              },
            ),
          );
        } else {
          const orig = originalMaterials.get(obj);
          if (orig) obj.material = orig;
        }
      });
      await Promise.all(tasks);
    };

    const setWireframeMode = (enabled: boolean) => {
      subjectPivot.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          if (m && "wireframe" in m) {
            (m as THREE.MeshStandardMaterial).wireframe = enabled;
          }
        }
      });
    };

    // Load real PBR GLB model
    const loader = new GLTFLoader();
    const modelUrl = resolveAssetUrl(`/models/${config.modelFile}`);

    loader.load(
      modelUrl,
      (gltf) => {
        if (disposed) return;
        loadedGltf = gltf;
        const root = gltf.scene;

        // Strip optional test backdrop nodes (e.g. Khronos Cloth_Backdrop) before normalizing
        if (config.hideNodeNames && config.hideNodeNames.length > 0) {
          const normalize = (s: string) => s.replace(/[_\s]+/g, " ").trim().toLowerCase();
          const hidden = new Set(config.hideNodeNames.map(normalize));
          const toRemove: THREE.Object3D[] = [];
          root.traverse((node) => {
            if (hidden.has(normalize(node.name))) {
              toRemove.push(node);
            }
          });
          for (const node of toRemove) {
            node.parent?.remove(node);
          }
        }

        // Compute normalized bounding box & place cleanly centered on studio pedestal
        root.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z, 0.0001);
        const scale = config.targetSize / maxDim;
        root.scale.setScalar(scale);

        // Recalculate after scale so bottom sits flush at y = modelBaseY
        root.updateMatrixWorld(true);
        const scaledBox = new THREE.Box3().setFromObject(root);
        const scaledCenter = new THREE.Vector3();
        scaledBox.getCenter(scaledCenter);
        root.position.set(
          -scaledCenter.x,
          -scaledBox.min.y + modelBaseY,
          -scaledCenter.z,
        );

        let meshCount = 0;
        const seenMats = new Set<THREE.Material>();
        root.traverse((node) => {
          if (node instanceof THREE.Mesh) {
            meshCount++;
            node.castShadow = true;
            node.receiveShadow = true;
            originalMaterials.set(node, node.material);
            const mats = Array.isArray(node.material)
              ? node.material
              : [node.material];
            for (const m of mats) {
              if (!m) continue;
              seenMats.add(m);
              if ("envMapIntensity" in m) {
                (m as THREE.MeshStandardMaterial).envMapIntensity =
                  config.envIntensity * 1.15;
              }
              const override = config.materialOverrides?.[m.name];
              if (override && m instanceof THREE.MeshStandardMaterial) {
                if (override.color) m.color.set(override.color);
                if (override.metalness !== undefined) m.metalness = override.metalness;
                if (override.roughness !== undefined) m.roughness = override.roughness;
                if (override.opacity !== undefined) m.opacity = override.opacity;
                if (override.transparent !== undefined) m.transparent = override.transparent;
                if (override.depthWrite !== undefined) m.depthWrite = override.depthWrite;
                m.needsUpdate = true;
              }
            }
          }
        });

        subjectPivot.add(root);
        subjectPivot.rotation.y = config.initialYaw;
        if (config.initialPitch) {
          subjectPivot.rotation.x = config.initialPitch;
        }

        // Play embedded glTF animations if present (e.g., ChronographWatch ticking movement)
        let hasAnimation = false;
        if (gltf.animations && gltf.animations.length > 0) {
          hasAnimation = true;
          mixer = new THREE.AnimationMixer(root);
          for (const clip of gltf.animations) {
            const action = mixer.clipAction(clip);
            action.play();
          }
        }

        // Extract KHR_materials_variants names if present
        const json = gltf.parser?.json as {
          extensions?: { KHR_materials_variants?: GltfVariantExtension };
        } | undefined;
        const variantNames =
          json?.extensions?.KHR_materials_variants?.variants?.map(
            (v, idx) => v.name ?? `Edition ${idx + 1}`,
          ) ?? [];

        if (variantNames.length > 0 && variantIdxRef.current >= 0) {
          appliedVariantIdx = variantIdxRef.current;
          void applyGltfVariant(gltf, appliedVariantIdx);
        }

        onProgressRef.current?.(100);
        onReadyRef.current?.({
          variants: variantNames,
          meshCount,
          materialCount: seenMats.size,
          hasAnimation,
        });
      },
      (xhr) => {
        if (disposed) return;
        if (xhr.total > 0) {
          const pct = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
          onProgressRef.current?.(pct);
        }
      },
      (err) => {
        if (disposed) return;
        const msg = err instanceof Error ? err.message : "Failed to load 3D model";
        onErrorRef.current?.(msg);
      },
    );

    // Scroll & interactive pointer state
    let scrollTarget = 0;
    let scrollCurrent = 0;
    let pointerX = 0;
    let pointerY = 0;
    let isDragging = false;
    let lastClientX = 0;
    let dragYawVelocity = 0;
    let userYawOffset = 0;

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      scrollTarget = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
      if (isDragging) {
        const dx = e.clientX - lastClientX;
        lastClientX = e.clientX;
        dragYawVelocity = dx * 0.0085;
        userYawOffset += dragYawVelocity;
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      // Only start canvas drag when interacting with non-interactive background
      const target = e.target as HTMLElement | null;
      if (target && target.closest("button, a, input, select, textarea, form")) return;
      isDragging = true;
      lastClientX = e.clientX;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });

    // Smooth 5-act scroll camera choreography
    const cameraPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.15, baseY, baseDist),
      new THREE.Vector3(baseDist * 0.68, baseY * 1.05, baseDist * 0.62),
      new THREE.Vector3(0.35, baseY * 0.84, baseDist * 0.72),
      new THREE.Vector3(-baseDist * 0.62, baseY * 1.18, baseDist * 0.66),
      new THREE.Vector3(0.0, baseY * 0.96, baseDist * 0.88),
    ]);

    const lookPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.95, 0),
      new THREE.Vector3(0, 1.0, 0),
      new THREE.Vector3(0, 0.92, 0),
      new THREE.Vector3(0, 1.02, 0),
      new THREE.Vector3(0, 0.94, 0),
    ]);

    const tmpCamPos = new THREE.Vector3();
    const tmpLook = new THREE.Vector3();
    const smoothedCam = camera.position.clone();
    const smoothedLook = new THREE.Vector3(0, 0.95, 0);

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(getAdaptiveDpr(w));
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const timer = new THREE.Timer();
    timer.connect(document);

    let rafId = 0;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!visGuard.isVisible()) return;

      timer.update();
      const dt = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();

      // Sync live HDRI studio mood
      if (appliedMood !== moodRef.current) {
        appliedMood = moodRef.current;
        scene.environment = getEnv(appliedMood);
        if (appliedMood === "aerospaceCool") {
          keyLight.color.set("#e2f1ff");
        } else if (appliedMood === "warmChrome") {
          keyLight.color.set("#ffecd6");
        } else {
          keyLight.color.set("#fff2d6");
        }
      }

      // Sync live glTF material variant
      if (loadedGltf && variantIdxRef.current !== appliedVariantIdx) {
        appliedVariantIdx = variantIdxRef.current;
        void applyGltfVariant(loadedGltf, appliedVariantIdx);
      }

      // Sync live wireframe toggle
      if (wireframeRef.current !== appliedWireframe) {
        appliedWireframe = wireframeRef.current;
        setWireframeMode(appliedWireframe);
      }

      // Sync accent rim intensity
      rimLight.intensity = 14 + accentIntensityRef.current * 14;
      fillLight.intensity = 5.5 + accentIntensityRef.current * 6.5;

      // Update glTF built-in animation mixer
      if (mixer && !prefersReducedMotion) {
        mixer.update(dt * animSpeedRef.current);
      }

      // Smooth turntable + drag inertia
      if (!isDragging) {
        dragYawVelocity *= 0.92;
        userYawOffset += dragYawVelocity;
        if (autoRotateRef.current && !prefersReducedMotion) {
          userYawOffset += dt * 0.24;
        }
      }
      subjectPivot.rotation.y = config.initialYaw + userYawOffset;

      if (config.floating && !prefersReducedMotion) {
        subjectPivot.position.y = Math.sin(elapsed * 1.25) * 0.075;
      }

      if (scanRing && !prefersReducedMotion) {
        scanRing.position.y = 0.25 + ((Math.sin(elapsed * 1.1) + 1) * 0.5) * 1.75;
        scanRing.rotation.z = elapsed * 0.5;
      }

      if (causticHalo && !prefersReducedMotion) {
        causticHalo.rotation.z = elapsed * 0.16;
        (causticHalo.material as THREE.MeshBasicMaterial).opacity =
          0.16 + Math.sin(elapsed * 1.8) * 0.06;
      }

      // Scroll + preset camera blending
      scrollCurrent = THREE.MathUtils.lerp(scrollCurrent, scrollTarget, 0.075);
      const isMobile = window.innerWidth < 768;
      const preset = presetRef.current;

      if (preset === "hero") {
        cameraPath.getPointAt(scrollCurrent, tmpCamPos);
        lookPath.getPointAt(scrollCurrent, tmpLook);
      } else if (preset === "macro") {
        tmpCamPos.set(baseDist * 0.24, baseY * 0.78, baseDist * 0.56);
        tmpLook.set(0, 0.96, 0);
      } else if (preset === "dramatic") {
        tmpCamPos.set(-baseDist * 0.42, baseY * 0.46, baseDist * 0.76);
        tmpLook.set(0, 1.06, 0);
      } else {
        // top-down architectural blueprint view
        tmpCamPos.set(0.05, baseDist * 0.95, baseDist * 0.34);
        tmpLook.set(0, 0.6, 0);
      }

      if (isMobile) {
        tmpCamPos.multiplyScalar(1.24);
      }

      // RTL/LTR smart subject framing so the 3D hero sits opposite the text column on desktop
      const framingShift = isMobile ? 0 : dirRef.current === "rtl" ? 0.98 : -0.98;
      const heroBlend = preset === "hero" ? 1 - Math.min(1, scrollCurrent * 2.4) : 0.35;
      tmpLook.x += framingShift * heroBlend;
      tmpCamPos.x += framingShift * heroBlend * 0.56;

      // Subtle pointer parallax
      if (!prefersReducedMotion) {
        tmpCamPos.x += pointerX * 0.22;
        tmpCamPos.y += -pointerY * 0.14;
      }

      smoothedCam.lerp(tmpCamPos, 0.08);
      smoothedLook.lerp(tmpLook, 0.09);
      camera.position.copy(smoothedCam);
      camera.lookAt(smoothedLook);

      // Update dust motes & cinema film grain
      bokeh.uniforms.uTime.value = elapsed;
      motePoints.rotation.y = elapsed * 0.025;
      tickCinemaGrade(cinemaPass, elapsed);

      composer.render();
    };
    animate();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      visGuard.dispose();
      timer.dispose();
      if (mixer) mixer.stopAllAction();
      envCache.forEach((tex) => tex.dispose());
      envCache.clear();
      disposeScene(scene);
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [config]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-screen w-screen cursor-grab active:cursor-grabbing"
    />
  );
}
