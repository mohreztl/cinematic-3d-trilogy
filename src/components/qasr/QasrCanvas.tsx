"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import type { StoneFinishId, SunPresetId } from "@/i18n/qasr";
import { disposeScene } from "@/lib/three/dispose";
import { createPhotoStudioEnvironment } from "@/lib/three/studioEnv";
import {
  attachBokehAttributes,
  createCinemaGradePass,
  createContactShadowMesh,
  createSoftBokehMaterial,
  createVisibilityPauseController,
  getAdaptiveDpr,
  tickCinemaGrade,
} from "@/lib/three/studioCinema";
import {
  createBrushedMetalTextures,
  createTravertineTextures,
} from "@/lib/three/textures";

interface QasrCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  sunPreset: SunPresetId;
  stoneFinish: StoneFinishId;
  dir: "rtl" | "ltr";
}

interface SunConfig {
  sunPos: [number, number, number];
  sunColor: string;
  sunIntensity: number;
  skyTop: string;
  skyHorizon: string;
  fogColor: string;
  beamColor: string;
  beamOpacity: number;
  waterDeep: string;
  waterCaustic: string;
  exposure: number;
}

const SUN_CONFIGS: Record<SunPresetId, SunConfig> = {
  dawn: {
    sunPos: [14, 7.5, -10],
    sunColor: "#ffd1a4",
    sunIntensity: 3.1,
    skyTop: "#1f1d2b",
    skyHorizon: "#8f5f4e",
    fogColor: "#2c1f1d",
    beamColor: "#ffcca0",
    beamOpacity: 0.24,
    waterDeep: "#1b1d24",
    waterCaustic: "#f2ba88",
    exposure: 1.02,
  },
  zenith: {
    sunPos: [2.2, 22, 3.0],
    sunColor: "#fff8eb",
    sunIntensity: 4.1,
    skyTop: "#364654",
    skyHorizon: "#cbbba3",
    fogColor: "#3a342c",
    beamColor: "#fff4d9",
    beamOpacity: 0.28,
    waterDeep: "#1f3033",
    waterCaustic: "#ffefd0",
    exposure: 1.12,
  },
  golden: {
    sunPos: [-13, 8.8, -8],
    sunColor: "#ffb864",
    sunIntensity: 3.8,
    skyTop: "#1b1510",
    skyHorizon: "#854c24",
    fogColor: "#231912",
    beamColor: "#ffc470",
    beamOpacity: 0.34,
    waterDeep: "#171412",
    waterCaustic: "#f2b155",
    exposure: 1.08,
  },
  twilight: {
    sunPos: [-10, 5.2, -14],
    sunColor: "#8ca8d9",
    sunIntensity: 1.75,
    skyTop: "#090c14",
    skyHorizon: "#2e2832",
    fogColor: "#111015",
    beamColor: "#9eb8e8",
    beamOpacity: 0.16,
    waterDeep: "#0a0f18",
    waterCaustic: "#d4a15a",
    exposure: 0.96,
  },
};

const STONE_FINISH_STYLE: Record<
  StoneFinishId,
  { color: string; roughness: number; metalness: number }
> = {
  travertine: { color: "#e6dac6", roughness: 0.78, metalness: 0.04 },
  sandstone: { color: "#c98b5b", roughness: 0.86, metalness: 0.03 },
  obsidian: { color: "#3b3836", roughness: 0.52, metalness: 0.16 },
};

export function QasrCanvas({
  scrollProgressRef,
  sunPreset,
  stoneFinish,
  dir,
}: QasrCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sunPresetRef = useRef<SunPresetId>(sunPreset);
  const stoneFinishRef = useRef<StoneFinishId>(stoneFinish);
  const dirRef = useRef<"rtl" | "ltr">(dir);

  useEffect(() => {
    sunPresetRef.current = sunPreset;
  }, [sunPreset]);

  useEffect(() => {
    stoneFinishRef.current = stoneFinish;
  }, [stoneFinish]);

  useEffect(() => {
    dirRef.current = dir;
  }, [dir]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(getAdaptiveDpr(width));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const visGuard = createVisibilityPauseController();

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2("#231912", 0.028);
    scene.fog = fog;

    // High-contrast studio HDRI for gilded brass meridian & architectural stone speculars
    const studioEnv = createPhotoStudioEnvironment(renderer, "horologyGold");
    scene.environment = studioEnv;
    scene.environmentIntensity = 0.85;

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 140);
    camera.position.set(0, 2.2, 13.5);

    // Sky dome shader (atmospheric desert gradient)
    const skyMaterial = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTopColor: { value: new THREE.Color(SUN_CONFIGS.golden.skyTop) },
        uHorizonColor: { value: new THREE.Color(SUN_CONFIGS.golden.skyHorizon) },
        uSunDir: { value: new THREE.Vector3(-13, 8.8, -8).normalize() },
        uSunColor: { value: new THREE.Color(SUN_CONFIGS.golden.sunColor) },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        varying vec3 vWorldDir;
        void main() {
          float h = clamp(vWorldDir.y * 0.85 + 0.15, 0.0, 1.0);
          vec3 col = mix(uHorizonColor, uTopColor, pow(h, 0.65));
          float sunDot = max(dot(normalize(vWorldDir), normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sunDot, 18.0) * 0.35;
          col += uSunColor * pow(sunDot, 180.0) * 0.9;
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    const skyDome = new THREE.Mesh(new THREE.SphereGeometry(65, 32, 20), skyMaterial);
    scene.add(skyDome);

    // Lights
    const hemiLight = new THREE.HemisphereLight("#f7dfbc", "#261c14", 0.72);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight("#ffb864", 3.8);
    sunLight.position.set(-13, 8.8, -8);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 48;
    sunLight.shadow.camera.left = -12;
    sunLight.shadow.camera.right = 12;
    sunLight.shadow.camera.top = 12;
    sunLight.shadow.camera.bottom = -12;
    sunLight.shadow.bias = -0.0003;
    sunLight.shadow.normalBias = 0.025;
    scene.add(sunLight);

    const basinWarmLight = new THREE.PointLight("#f0b562", 42, 16, 2);
    basinWarmLight.position.set(0, 1.4, 0);
    scene.add(basinWarmLight);

    // Procedural Stone & Brushed Brass materials
    const travertineTex = createTravertineTextures("#ede2cf", "#a68d6b", maxAnisotropy);
    const metalTex = createBrushedMetalTextures(maxAnisotropy);

    const stoneMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(STONE_FINISH_STYLE.travertine.color),
      map: travertineTex.map,
      bumpMap: travertineTex.bumpMap,
      bumpScale: 0.06,
      roughnessMap: travertineTex.roughnessMap,
      roughness: STONE_FINISH_STYLE.travertine.roughness,
      metalness: STONE_FINISH_STYLE.travertine.metalness,
    });

    const brassMaterial = new THREE.MeshStandardMaterial({
      color: "#d4a15a",
      metalness: 0.92,
      roughness: 0.24,
      bumpMap: metalTex.bumpMap,
      bumpScale: 0.015,
      roughnessMap: metalTex.roughnessMap,
    });

    const darkBasaltMaterial = new THREE.MeshStandardMaterial({
      color: "#1e1b18",
      roughness: 0.55,
      metalness: 0.14,
    });

    // Architectural Sanctuary Group
    const sanctuary = new THREE.Group();
    scene.add(sanctuary);

    // Outer Desert Courtyard Platform
    const outerDeck = new THREE.Mesh(
      new THREE.CylinderGeometry(16, 17, 0.6, 64),
      stoneMaterial,
    );
    outerDeck.position.y = -0.35;
    outerDeck.receiveShadow = true;
    sanctuary.add(outerDeck);

    // Stepped Circular Basin Rim
    const rimOuter = new THREE.Mesh(
      new THREE.TorusGeometry(4.85, 0.28, 16, 72),
      stoneMaterial,
    );
    rimOuter.rotation.x = Math.PI / 2;
    rimOuter.position.y = 0.06;
    rimOuter.castShadow = true;
    rimOuter.receiveShadow = true;
    sanctuary.add(rimOuter);

    const rimBrassInlay = new THREE.Mesh(
      new THREE.TorusGeometry(4.62, 0.035, 12, 72),
      brassMaterial,
    );
    rimBrassInlay.rotation.x = Math.PI / 2;
    rimBrassInlay.position.y = 0.18;
    sanctuary.add(rimBrassInlay);

    // Custom GLSL Mirror Water Basin with Animated Golden Caustics & Cursor Ripples
    const waterMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uDeepColor: { value: new THREE.Color(SUN_CONFIGS.golden.waterDeep) },
        uCausticColor: { value: new THREE.Color(SUN_CONFIGS.golden.waterCaustic) },
        uRippleOrigin: { value: new THREE.Vector2(0.0, 0.0) },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uDeepColor;
        uniform vec3 uCausticColor;
        uniform vec2 uRippleOrigin;
        varying vec2 vUv;
        varying vec3 vWorldPos;

        float causticPattern(vec2 p, float t) {
          vec2 i = p;
          float c = 0.0;
          float inten = 0.055;
          for (int n = 0; n < 4; n++) {
            float fn = float(n + 1);
            float time = t * (0.35 - 0.06 * fn);
            i = p + vec2(
              cos(time - i.x) + sin(time + i.y),
              sin(time - i.y) + cos(time + i.x)
            );
            c += 1.0 / length(vec2(
              p.x / (sin(i.x + time) / inten),
              p.y / (cos(i.y + time) / inten)
            ));
          }
          c /= 4.0;
          return clamp(pow(abs(1.45 - c), 3.2), 0.0, 1.0);
        }

        void main() {
          vec2 centered = (vUv - 0.5) * 2.0;
          float radial = length(centered);

          // Cursor-reactive concentric water ripple
          float distPointer = length(centered - uRippleOrigin * 0.55);
          float ripple = sin(distPointer * 24.0 - uTime * 3.0) * exp(-distPointer * 3.2) * 0.04;

          vec2 uvFlow = centered * 2.8 + vec2(ripple);
          float caustics = causticPattern(uvFlow, uTime);

          // Fresnel approximation
          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(1.0 - max(dot(viewDir, vec3(0.0, 1.0, 0.0)), 0.0), 3.0);

          // Oculus reflection highlight in pool center
          float oculusGlow = smoothstep(0.68, 0.0, radial) * 0.42;

          vec3 col = mix(uDeepColor, uCausticColor * 1.28, caustics * 0.85 + oculusGlow * 0.42);
          col = mix(col, uCausticColor * 1.35, fresnel * 0.52);

          // Darkened mineral pool edge
          float edgeShadow = smoothstep(1.0, 0.84, radial);
          col *= mix(0.45, 1.0, edgeShadow);

          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    const waterBasin = new THREE.Mesh(
      new THREE.CircleGeometry(4.68, 72),
      waterMaterial,
    );
    waterBasin.rotation.x = -Math.PI / 2;
    waterBasin.position.y = 0.02;
    sanctuary.add(waterBasin);

    // Central Basalt Sanctuary Plinth + Floating Brass Meridian Ring
    const altarPlinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.92, 1.15, 0.42, 32),
      darkBasaltMaterial,
    );
    altarPlinth.position.y = 0.14;
    altarPlinth.castShadow = true;
    altarPlinth.receiveShadow = true;
    sanctuary.add(altarPlinth);

    const meridianOuter = new THREE.Mesh(
      new THREE.TorusGeometry(0.72, 0.028, 16, 64),
      brassMaterial,
    );
    meridianOuter.position.y = 1.48;
    meridianOuter.castShadow = true;
    sanctuary.add(meridianOuter);

    const meridianInner = new THREE.Mesh(
      new THREE.TorusGeometry(0.48, 0.02, 16, 48),
      brassMaterial,
    );
    meridianInner.position.y = 1.48;
    sanctuary.add(meridianInner);

    const solarOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 28, 24),
      new THREE.MeshStandardMaterial({
        color: "#ffd694",
        emissive: "#d4a15a",
        emissiveIntensity: 1.5,
        roughness: 0.15,
        metalness: 0.65,
      }),
    );
    solarOrb.position.y = 1.48;
    sanctuary.add(solarOrb);

    // 16 Monolithic Perimeter Columns + Upper Cornice Ring
    const colCount = 16;
    const colRadius = 5.65;
    const colGeom = new THREE.BoxGeometry(0.46, 5.2, 0.72);
    const colPlinthGeom = new THREE.BoxGeometry(0.68, 0.36, 0.94);

    for (let i = 0; i < colCount; i++) {
      const angle = (i / colCount) * Math.PI * 2;
      const cx = Math.cos(angle) * colRadius;
      const cz = Math.sin(angle) * colRadius;

      const pillar = new THREE.Mesh(colGeom, stoneMaterial);
      pillar.position.set(cx, 2.6, cz);
      pillar.lookAt(0, 2.6, 0);
      pillar.castShadow = true;
      pillar.receiveShadow = true;
      sanctuary.add(pillar);

      const base = new THREE.Mesh(colPlinthGeom, stoneMaterial);
      base.position.set(cx, 0.18, cz);
      base.lookAt(0, 0.18, 0);
      base.receiveShadow = true;
      sanctuary.add(base);
    }

    // Upper Stone Entablature Ring
    const entablature = new THREE.Mesh(
      new THREE.TorusGeometry(5.65, 0.38, 12, 64),
      stoneMaterial,
    );
    entablature.rotation.x = Math.PI / 2;
    entablature.position.y = 5.28;
    entablature.castShadow = true;
    entablature.receiveShadow = true;
    sanctuary.add(entablature);

    // 120 Parametric Muqarnas Vault Ribs via InstancedMesh
    const tiers = 5;
    const ribsPerTier = 24;
    const totalRibs = tiers * ribsPerTier;
    const ribGeom = new THREE.BoxGeometry(0.24, 0.95, 0.68);
    const stoneRibs = new THREE.InstancedMesh(ribGeom, stoneMaterial, totalRibs);
    stoneRibs.castShadow = true;
    stoneRibs.receiveShadow = true;

    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let t = 0; t < tiers; t++) {
      const progress = t / (tiers - 1);
      const radius = THREE.MathUtils.lerp(5.2, 2.25, progress);
      const y = 5.55 + Math.sin(progress * Math.PI * 0.5) * 2.55;
      const tilt = THREE.MathUtils.lerp(0.28, 1.08, progress);

      for (let r = 0; r < ribsPerTier; r++) {
        const angle = (r / ribsPerTier) * Math.PI * 2 + t * 0.13;
        dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
        dummy.lookAt(0, y + 1.2, 0);
        dummy.rotateX(tilt);
        dummy.scale.set(
          1 - progress * 0.25,
          1 + progress * 0.15,
          1 - progress * 0.3,
        );
        dummy.updateMatrix();
        stoneRibs.setMatrixAt(idx++, dummy.matrix);
      }
    }
    stoneRibs.instanceMatrix.needsUpdate = true;
    sanctuary.add(stoneRibs);

    // Glowing Burnished Brass Oculus Crown
    const oculusCrown = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.11, 20, 72),
      brassMaterial,
    );
    oculusCrown.rotation.x = Math.PI / 2;
    oculusCrown.position.y = 8.15;
    sanctuary.add(oculusCrown);

    const oculusInnerGlow = new THREE.Mesh(
      new THREE.TorusGeometry(1.94, 0.032, 12, 72),
      new THREE.MeshStandardMaterial({
        color: "#ffe4b2",
        emissive: "#f2b866",
        emissiveIntensity: 2.2,
        roughness: 0.2,
      }),
    );
    oculusInnerGlow.rotation.x = Math.PI / 2;
    oculusInnerGlow.position.y = 8.12;
    sanctuary.add(oculusInnerGlow);

    // Volumetric Sunbeam Cone slicing through the Oculus
    const beamMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color(SUN_CONFIGS.golden.beamColor) },
        uOpacity: { value: SUN_CONFIGS.golden.beamOpacity },
        uTime: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float verticalFade = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.65, vUv.y);
          float edgeSoft = pow(abs(dot(vNormal, vViewDir)), 1.6);
          float shimmer = 0.85 + 0.15 * sin(vUv.x * 18.0 + uTime * 0.7);
          float alpha = verticalFade * edgeSoft * uOpacity * shimmer;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });
    const sunbeamMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(1.85, 3.6, 11.2, 36, 1, true),
      beamMaterial,
    );
    sunbeamMesh.position.set(0.9, 4.0, 0.6);
    sanctuary.add(sunbeamMesh);

    // Drifting Desert Dust Motes
    const moteCount = 320;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      const r = Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      motePositions[i * 3] = Math.cos(theta) * r;
      motePositions[i * 3 + 1] = 0.4 + Math.random() * 7.6;
      motePositions[i * 3 + 2] = Math.sin(theta) * r;
    }
    const moteGeom = new THREE.BufferGeometry();
    moteGeom.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
    attachBokehAttributes(moteGeom, moteCount, 0.12, 0.34);
    const dustBokeh = createSoftBokehMaterial({
      coreColor: "#fff6dd",
      edgeColor: "#f2b866",
      scale: 210,
      opacity: 0.72,
    });
    const dustMotes = new THREE.Points(moteGeom, dustBokeh.material);
    sanctuary.add(dustMotes);

    // Grounded soft AO contact shadow under the desert pavilion terrace
    const pavilionShadow = createContactShadowMesh(16.5, 0.75, -0.44);
    scene.add(pavilionShadow);

    // Scroll-driven Camera Curve (5 Cinematic Acts)
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.2, 3.8, 17.6),   // 0: Hero wide monumental approach framing full vault & oculus
      new THREE.Vector3(4.2, 1.8, 4.8),    // 1: Inside colonnade looking up to Muqarnas vault
      new THREE.Vector3(3.1, 1.45, -3.0),  // 2: Intimate stone & water caustic detail
      new THREE.Vector3(-8.8, 7.2, -6.6),  // 3: Elevated architectural monograph overview
      new THREE.Vector3(-0.8, 3.1, 13.8),  // 4: Calm twilight closing symmetry
    ]);

    const camTargetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 3.6, 0),
      new THREE.Vector3(0, 5.4, 0),
      new THREE.Vector3(0, 1.1, 0),
      new THREE.Vector3(0, 2.5, 0),
      new THREE.Vector3(0, 2.8, 0),
    ]);

    // Post-processing (Surgical Bloom + Cinema Vignette & Film Grain)
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.3,
      0.44,
      1.06,
    );
    composer.addPass(bloomPass);
    const cinemaPass = createCinemaGradePass({ vignette: 0.34, grain: 0.015 });
    composer.addPass(cinemaPass);
    composer.addPass(new OutputPass());

    // Pointer tracking
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.fov = w < 768 ? 54 : 44;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(getAdaptiveDpr(w));
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };
    onResize();
    window.addEventListener("resize", onResize);

    const timer = new THREE.Timer();
    timer.connect(document);

    let smoothScroll = 0;
    const tempPos = new THREE.Vector3();
    const tempTarget = new THREE.Vector3();
    const goalSunPos = new THREE.Vector3();
    const goalColor = new THREE.Color();

    const animate = () => {
      timer.update();
      if (!visGuard.isVisible()) return;
      const elapsed = timer.getElapsed();
      const motion = prefersReducedMotion ? 0.2 : 1;
      dustBokeh.uniforms.uTime.value = elapsed * motion;
      tickCinemaGrade(cinemaPass, elapsed);

      smoothScroll += (scrollProgressRef.current - smoothScroll) * 0.065;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Smoothly morph Sun Preset
      const sunCfg = SUN_CONFIGS[sunPresetRef.current];
      goalSunPos.set(sunCfg.sunPos[0], sunCfg.sunPos[1], sunCfg.sunPos[2]);
      sunLight.position.lerp(goalSunPos, 0.05);
      goalColor.set(sunCfg.sunColor);
      sunLight.color.lerp(goalColor, 0.05);
      sunLight.intensity = THREE.MathUtils.lerp(sunLight.intensity, sunCfg.sunIntensity, 0.05);

      skyMaterial.uniforms.uTopColor.value.lerp(goalColor.set(sunCfg.skyTop), 0.05);
      skyMaterial.uniforms.uHorizonColor.value.lerp(goalColor.set(sunCfg.skyHorizon), 0.05);
      skyMaterial.uniforms.uSunColor.value.lerp(goalColor.set(sunCfg.sunColor), 0.05);
      skyMaterial.uniforms.uSunDir.value.copy(sunLight.position).normalize();

      fog.color.lerp(goalColor.set(sunCfg.fogColor), 0.05);
      renderer.toneMappingExposure = THREE.MathUtils.lerp(
        renderer.toneMappingExposure,
        sunCfg.exposure,
        0.05,
      );

      // Update Sunbeam orientation toward sun
      beamMaterial.uniforms.uColor.value.lerp(goalColor.set(sunCfg.beamColor), 0.05);
      dustBokeh.uniforms.uEdgeColor.value.lerp(goalColor.set(sunCfg.beamColor), 0.05);
      beamMaterial.uniforms.uOpacity.value = THREE.MathUtils.lerp(
        beamMaterial.uniforms.uOpacity.value,
        sunCfg.beamOpacity,
        0.05,
      );
      beamMaterial.uniforms.uTime.value = elapsed;

      const beamTiltX = THREE.MathUtils.clamp(-sunLight.position.z * 0.032, -0.45, 0.45);
      const beamTiltZ = THREE.MathUtils.clamp(sunLight.position.x * 0.032, -0.45, 0.45);
      sunbeamMesh.rotation.x = THREE.MathUtils.lerp(sunbeamMesh.rotation.x, beamTiltX, 0.05);
      sunbeamMesh.rotation.z = THREE.MathUtils.lerp(sunbeamMesh.rotation.z, beamTiltZ, 0.05);
      sunbeamMesh.position.x = -sunLight.position.x * 0.14;
      sunbeamMesh.position.z = -sunLight.position.z * 0.14;

      // Update Water Basin uniforms
      waterMaterial.uniforms.uTime.value = elapsed * motion;
      waterMaterial.uniforms.uDeepColor.value.lerp(goalColor.set(sunCfg.waterDeep), 0.05);
      waterMaterial.uniforms.uCausticColor.value.lerp(goalColor.set(sunCfg.waterCaustic), 0.05);
      waterMaterial.uniforms.uRippleOrigin.value.set(pointer.x, pointer.y);

      // Smoothly morph Stone Finish material
      const stoneCfg = STONE_FINISH_STYLE[stoneFinishRef.current];
      stoneMaterial.color.lerp(goalColor.set(stoneCfg.color), 0.06);
      stoneMaterial.roughness = THREE.MathUtils.lerp(
        stoneMaterial.roughness,
        stoneCfg.roughness,
        0.06,
      );
      stoneMaterial.metalness = THREE.MathUtils.lerp(
        stoneMaterial.metalness,
        stoneCfg.metalness,
        0.06,
      );

      // Subtle living motion on vault & solar meridian
      meridianOuter.rotation.y = elapsed * 0.25 * motion;
      meridianOuter.rotation.x = Math.sin(elapsed * 0.35) * 0.22 * motion;
      meridianInner.rotation.z = -elapsed * 0.4 * motion;
      meridianInner.rotation.y = elapsed * 0.3 * motion;
      stoneRibs.rotation.y = smoothScroll * 0.35 + elapsed * 0.015 * motion;
      dustMotes.rotation.y = elapsed * 0.035 * motion;
      dustMotes.position.y = Math.sin(elapsed * 0.4) * 0.14 * motion;

      // Camera choreography along CatmullRom path + pointer parallax + RTL/LTR hero framing
      camPosCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempPos);
      camTargetCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempTarget);

      // On desktop, frame pavilion cleanly opposite the hero reading column
      const isDesktop = window.innerWidth >= 1024;
      const heroStageWeight = 1 - THREE.MathUtils.smoothstep(smoothScroll, 0.04, 0.24);
      const sideShift = isDesktop ? (dirRef.current === "rtl" ? 2.8 : -2.8) * heroStageWeight : 0;

      camera.position.set(
        tempPos.x + pointer.x * 0.55 * motion,
        tempPos.y + pointer.y * 0.32 * motion,
        tempPos.z,
      );
      camera.lookAt(tempTarget.x + sideShift, tempTarget.y, tempTarget.z);

      composer.render();
    };

    renderer.setAnimationLoop(animate);

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      visGuard.dispose();
      studioEnv.dispose();
      disposeScene(scene);
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
