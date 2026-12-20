"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import type { ScentId } from "@/i18n/soraia";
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
  createFlaconPlaqueTexture,
} from "@/lib/three/textures";

interface SoraiaCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  scentId: ScentId;
  capForcedOpen: boolean;
  monogram: string;
  dir: "rtl" | "ltr";
}

const SCENT_VISUALS: Record<
  ScentId,
  {
    latinName: string;
    liquid: string;
    glow: string;
    accent: string;
    bg: string;
    rim: string;
  }
> = {
  saffron: {
    latinName: "SAFRAN DE KHORASAN",
    liquid: "#d9821e",
    glow: "#ffba59",
    accent: "#e39a3b",
    bg: "#0e090d",
    rim: "#ffbe6b",
  },
  rose: {
    latinName: "ROSE DE MINUIT",
    liquid: "#b5384b",
    glow: "#ff7d8e",
    accent: "#d8737f",
    bg: "#12080d",
    rim: "#ff8899",
  },
  frankincense: {
    latinName: "ENCENS SACRÉ DU DHOFAR",
    liquid: "#bfa97e",
    glow: "#f5e7c4",
    accent: "#dfc99b",
    bg: "#0b0b0d",
    rim: "#efe1c0",
  },
};

export function SoraiaCanvas({
  scrollProgressRef,
  scentId,
  capForcedOpen,
  monogram,
  dir,
}: SoraiaCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scentRef = useRef<ScentId>(scentId);
  const capOpenRef = useRef<boolean>(capForcedOpen);
  const dirRef = useRef<"rtl" | "ltr">(dir);
  const plaqueMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);

  useEffect(() => {
    scentRef.current = scentId;
  }, [scentId]);

  useEffect(() => {
    capOpenRef.current = capForcedOpen;
  }, [capForcedOpen]);

  useEffect(() => {
    dirRef.current = dir;
  }, [dir]);

  // Live update of the 3D embossed bottle plaque whenever scent or custom monogram changes
  useEffect(() => {
    const mat = plaqueMaterialRef.current;
    if (!mat) return;
    const cfg = SCENT_VISUALS[scentId];
    const nextTex = createFlaconPlaqueTexture(
      "SORAIA",
      cfg.latinName,
      monogram,
      cfg.accent,
    );
    const prevTex = mat.map;
    mat.map = nextTex;
    mat.needsUpdate = true;
    if (prevTex) prevTex.dispose();
  }, [scentId, monogram]);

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
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const visGuard = createVisibilityPauseController();

    const scene = new THREE.Scene();
    const bgColor = new THREE.Color(SCENT_VISUALS.saffron.bg);
    scene.background = bgColor;
    const fog = new THREE.FogExp2(SCENT_VISUALS.saffron.bg, 0.042);
    scene.fog = fog;

    // Crisp commercial softbox HDRI for haute-parfumerie crystal specular caustics
    const studioEnv = createPhotoStudioEnvironment(renderer, "warmChrome");
    scene.environment = studioEnv;
    scene.environmentIntensity = 1.15;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    camera.position.set(1.6, 0.4, 6.9);

    // Studio Haute Parfumerie Lighting Rig
    const hemi = new THREE.HemisphereLight("#f7e7d3", "#120911", 0.65);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight("#fff2e0", 2.4);
    keyLight.position.set(4.5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight("#ffbe6b", 58, 18, 2);
    rimLight.position.set(-2.4, 1.8, -3.5);
    scene.add(rimLight);

    const haloBackLight = new THREE.PointLight("#e39a3b", 48, 14, 2);
    haloBackLight.position.set(0, 0.1, -2.2);
    scene.add(haloBackLight);

    // Backlit Velvet Caustic Halo Disc behind Flacon
    const haloMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color(SCENT_VISUALS.saffron.glow) },
        uTime: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float angle = atan(p.y, p.x);
          float rays = 0.78 + 0.22 * sin(angle * 8.0 + uTime * 0.5) * cos(r * 6.0 - uTime * 0.6);
          float core = exp(-r * 2.4) * 0.65;
          float ring = exp(-abs(r - 0.62) * 14.0) * 0.22;
          float alpha = clamp((core + ring) * rays, 0.0, 0.85) * smoothstep(1.0, 0.72, r);
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });
    const haloDisc = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 7.2), haloMat);
    haloDisc.position.set(0, 0.3, -2.5);
    scene.add(haloDisc);

    // Architectural Dark Stone Pedestal
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 2.05, 0.42, 48),
      new THREE.MeshStandardMaterial({
        color: "#161016",
        roughness: 0.35,
        metalness: 0.42,
      }),
    );
    pedestal.position.y = -1.98;
    scene.add(pedestal);

    const metalTex = createBrushedMetalTextures(maxAnisotropy);
    const brassMaterial = new THREE.MeshStandardMaterial({
      color: "#d9b06a",
      metalness: 0.94,
      roughness: 0.22,
      bumpMap: metalTex.bumpMap,
      bumpScale: 0.012,
      roughnessMap: metalTex.roughnessMap,
    });

    const pedestalRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.022, 12, 64),
      brassMaterial,
    );
    pedestalRing.rotation.x = Math.PI / 2;
    pedestalRing.position.y = -1.78;
    scene.add(pedestalRing);

    // =========================================================================
    // SCULPTURAL CRYSTAL FLACON GROUP
    // =========================================================================
    const flaconGroup = new THREE.Group();
    scene.add(flaconGroup);

    // 1. Optical Lead-Free Faceted Crystal Outer Shell
    const crystalMaterial = new THREE.MeshPhysicalMaterial({
      color: "#fffcf8",
      transmission: 0.93,
      ior: 1.52,
      thickness: 1.35,
      roughness: 0.04,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      attenuationColor: new THREE.Color(SCENT_VISUALS.saffron.liquid),
      attenuationDistance: 2.3,
    });

    const bottleBody = new THREE.Mesh(
      new THREE.CylinderGeometry(1.06, 1.12, 2.35, 8, 1),
      crystalMaterial,
    );
    bottleBody.rotation.y = Math.PI / 8; // flat front facet facing +Z
    bottleBody.position.y = -0.22;
    flaconGroup.add(bottleBody);

    // Heavy Optical Crystal Base Slab
    const crystalBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.12, 1.15, 0.34, 8, 1),
      crystalMaterial,
    );
    crystalBase.rotation.y = Math.PI / 8;
    crystalBase.position.y = -1.56;
    flaconGroup.add(crystalBase);

    // Beveled Crystal Shoulder
    const shoulder = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 1.05, 0.32, 8, 1),
      crystalMaterial,
    );
    shoulder.rotation.y = Math.PI / 8;
    shoulder.position.y = 1.11;
    flaconGroup.add(shoulder);

    // 2. Swirling Liquid Extrait Core inside Crystal (Custom GLSL Shader)
    const liquidMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uBaseColor: { value: new THREE.Color(SCENT_VISUALS.saffron.liquid) },
        uGlowColor: { value: new THREE.Color(SCENT_VISUALS.saffron.glow) },
        uSlosh: { value: new THREE.Vector2(0, 0) },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform vec2 uSlosh;
        varying vec3 vLocalPos;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;

        void main() {
          vec3 p = position;
          // Animate gentle fluid meniscus along top face of liquid cylinder
          if (p.y > 0.65) {
            float wave = sin(p.x * 4.5 + uTime * 2.1) * 0.032 + cos(p.z * 4.5 + uTime * 1.7) * 0.028;
            float tilt = p.x * uSlosh.x * 0.14 + p.z * uSlosh.y * 0.14;
            p.y += wave + tilt;
          }
          vLocalPos = p;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          vec4 wp = modelMatrix * vec4(p, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uBaseColor;
        uniform vec3 uGlowColor;
        varying vec3 vLocalPos;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;

        void main() {
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 N = normalize(vWorldNormal);
          float fresnel = pow(1.0 - max(dot(V, N), 0.0), 2.4);

          float heightGrad = clamp((vLocalPos.y + 0.9) / 1.8, 0.0, 1.0);
          float swirl = sin(vLocalPos.x * 6.0 + vLocalPos.y * 4.5 + uTime * 1.1) *
                        cos(vLocalPos.z * 5.5 - uTime * 0.9) * 0.5 + 0.5;

          vec3 deepTone = uBaseColor * 0.55;
          vec3 bodyTone = mix(deepTone, uBaseColor * 1.25, heightGrad * 0.7 + swirl * 0.3);
          vec3 col = mix(bodyTone, uGlowColor * 1.3, fresnel * 0.68 + swirl * 0.18);

          // Meniscus golden catchlight near liquid surface
          float meniscus = smoothstep(0.58, 0.82, vLocalPos.y);
          col += uGlowColor * meniscus * 0.35;

          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    const liquidMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.84, 0.9, 1.72, 24, 14),
      liquidMaterial,
    );
    liquidMesh.position.y = -0.38;
    flaconGroup.add(liquidMesh);

    // Glass Dip Tube descending through the perfume liquid
    const dipTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 2.25, 10),
      new THREE.MeshPhysicalMaterial({
        color: "#ffffff",
        transmission: 0.85,
        roughness: 0.1,
        ior: 1.45,
      }),
    );
    dipTube.position.set(0.06, -0.05, 0);
    dipTube.rotation.z = 0.06;
    flaconGroup.add(dipTube);

    // 3. Live-Engraved Smoked-Silk & Gold Front Plaque mounted flush on the front facet (+Z)
    const initialPlaqueTex = createFlaconPlaqueTexture(
      "SORAIA",
      SCENT_VISUALS[scentRef.current].latinName,
      monogram,
      SCENT_VISUALS[scentRef.current].accent,
    );
    const plaqueMaterial = new THREE.MeshStandardMaterial({
      map: initialPlaqueTex,
      roughness: 0.32,
      metalness: 0.35,
    });
    plaqueMaterialRef.current = plaqueMaterial;

    const plaqueBezel = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 1.06, 0.04),
      brassMaterial,
    );
    plaqueBezel.position.set(0, -0.22, 1.02);
    flaconGroup.add(plaqueBezel);

    const plaqueFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.79, 1.0),
      plaqueMaterial,
    );
    plaqueFace.position.set(0, -0.22, 1.045);
    flaconGroup.add(plaqueFace);

    // 4. Fluted Milled-Brass Collar & Atomizer Nozzle
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.42, 0.24, 32),
      brassMaterial,
    );
    collar.position.y = 1.38;
    flaconGroup.add(collar);

    const nozzle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.19, 0.26, 24),
      brassMaterial,
    );
    nozzle.position.y = 1.62;
    flaconGroup.add(nozzle);

    const nozzleOrifice = new THREE.Mesh(
      new THREE.CircleGeometry(0.035, 16),
      new THREE.MeshBasicMaterial({ color: "#150e14" }),
    );
    nozzleOrifice.position.set(0, 1.66, 0.192);
    flaconGroup.add(nozzleOrifice);

    // 5. Magnetic Sculptural Octagonal Cap (levitates & uncapped on scroll or toggle!)
    const capGroup = new THREE.Group();
    capGroup.position.y = 1.76;

    const capObsidian = new THREE.Mesh(
      new THREE.CylinderGeometry(0.49, 0.51, 0.72, 8, 1),
      new THREE.MeshPhysicalMaterial({
        color: "#140e14",
        roughness: 0.14,
        metalness: 0.35,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
      }),
    );
    capObsidian.rotation.y = Math.PI / 8;
    capGroup.add(capObsidian);

    const capBrassBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.515, 0.515, 0.11, 8, 1),
      brassMaterial,
    );
    capBrassBand.rotation.y = Math.PI / 8;
    capBrassBand.position.y = -0.3;
    capGroup.add(capBrassBand);

    const capCrownPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.48, 0.08, 8, 1),
      brassMaterial,
    );
    capCrownPlate.rotation.y = Math.PI / 8;
    capCrownPlate.position.y = 0.4;
    capGroup.add(capCrownPlate);
    flaconGroup.add(capGroup);

    // 6. Curling Botanical Aroma Mist Particles rising from atomizer
    const mistCount = 260;
    const mistPos = new Float32Array(mistCount * 3);
    const mistPhase = new Float32Array(mistCount);
    for (let i = 0; i < mistCount; i++) {
      mistPhase[i] = Math.random();
      const angle = Math.random() * Math.PI * 2;
      const rad = 0.08 + Math.random() * 1.4;
      mistPos[i * 3] = Math.cos(angle) * rad;
      mistPos[i * 3 + 1] = 1.6 + Math.random() * 2.6;
      mistPos[i * 3 + 2] = Math.sin(angle) * rad;
    }
    const mistGeo = new THREE.BufferGeometry();
    mistGeo.setAttribute("position", new THREE.BufferAttribute(mistPos, 3));
    mistGeo.setAttribute("aPhase", new THREE.BufferAttribute(mistPhase, 1));

    const mistMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(SCENT_VISUALS.saffron.glow) },
        uIntensity: { value: 0.5 },
      },
      vertexShader: /* glsl */ `
        attribute float aPhase;
        uniform float uTime;
        uniform float uIntensity;
        varying float vAlpha;

        void main() {
          float cycle = fract(aPhase + uTime * 0.14);
          float swirlAngle = cycle * 7.0 + aPhase * 12.56;
          float radius = mix(0.08, 1.55, pow(cycle, 0.75)) * (0.65 + 0.55 * uIntensity);
          vec3 p = vec3(
            cos(swirlAngle) * radius,
            1.65 + cycle * 2.85,
            sin(swirlAngle) * radius
          );
          vAlpha = sin(cycle * 3.14159) * (0.28 + 0.62 * uIntensity);
          vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = (18.0 + 22.0 * cycle) * (1.0 / max(1.0, -mvPos.z));
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          float soft = smoothstep(0.5, 0.05, d);
          gl_FragColor = vec4(uColor, soft * vAlpha * 0.65);
        }
      `,
    });
    const aromaMist = new THREE.Points(mistGeo, mistMat);
    flaconGroup.add(aromaMist);

    // Grounded soft AO contact shadow + ambient boutique golden bokeh dust
    const flaconShadow = createContactShadowMesh(4.6, 0.82, -2.08);
    scene.add(flaconShadow);

    const sparkleCount = 110;
    const sparklePos = new Float32Array(sparkleCount * 3);
    for (let i = 0; i < sparkleCount; i++) {
      sparklePos[i * 3] = (Math.random() - 0.5) * 9;
      sparklePos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      sparklePos[i * 3 + 2] = (Math.random() - 0.5) * 7;
    }
    const sparkleGeo = new THREE.BufferGeometry();
    sparkleGeo.setAttribute("position", new THREE.BufferAttribute(sparklePos, 3));
    attachBokehAttributes(sparkleGeo, sparkleCount, 0.09, 0.28);
    const sparkleBokeh = createSoftBokehMaterial({
      coreColor: "#fff6e5",
      edgeColor: "#ffba59",
      scale: 180,
      opacity: 0.65,
    });
    const studioSparkles = new THREE.Points(sparkleGeo, sparkleBokeh.material);
    scene.add(studioSparkles);

    // Scroll-driven Camera Rail (5 Haute Parfumerie Acts)
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.15, 0.3, 8.1),    // 0: Hero sculptural three-quarter portrait (full cap to pedestal)
      new THREE.Vector3(-1.8, 1.75, 6.2),   // 1: Rising toward magnetic cap & aroma plume
      new THREE.Vector3(3.8, 0.15, 5.2),    // 2: Side refraction study of liquid shader
      new THREE.Vector3(-2.6, 2.5, 5.4),    // 3: Elevated architectural craft orbit
      new THREE.Vector3(0.0, -0.1, 5.2),    // 4: Dead-on intimate macro on live engraved plaque
    ]);

    const camTargetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.05, 0),
      new THREE.Vector3(0, 1.25, 0),
      new THREE.Vector3(0, -0.2, 0),
      new THREE.Vector3(0, 0.3, 0),
      new THREE.Vector3(0, -0.2, 0.65),
    ]);

    // Post-processing (Surgical Bloom + Cinema Vignette & Film Grain)
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.34,
      0.46,
      1.08,
    );
    composer.addPass(bloomPass);
    const cinemaPass = createCinemaGradePass({ vignette: 0.36, grain: 0.015 });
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
      camera.fov = w < 768 ? 50 : 40;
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
    const goalColor = new THREE.Color();

    const animate = () => {
      timer.update();
      if (!visGuard.isVisible()) return;
      const elapsed = timer.getElapsed();
      const motion = prefersReducedMotion ? 0.2 : 1;
      sparkleBokeh.uniforms.uTime.value = elapsed * motion;
      studioSparkles.rotation.y = elapsed * 0.025 * motion;
      tickCinemaGrade(cinemaPass, elapsed);

      smoothScroll += (scrollProgressRef.current - smoothScroll) * 0.065;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Morph Active Extrait colors smoothly
      const cfg = SCENT_VISUALS[scentRef.current];
      bgColor.lerp(goalColor.set(cfg.bg), 0.05);
      fog.color.copy(bgColor);
      crystalMaterial.attenuationColor.lerp(goalColor.set(cfg.liquid), 0.05);
      liquidMaterial.uniforms.uBaseColor.value.lerp(goalColor.set(cfg.liquid), 0.05);
      liquidMaterial.uniforms.uGlowColor.value.lerp(goalColor.set(cfg.glow), 0.05);
      liquidMaterial.uniforms.uTime.value = elapsed * motion;
      liquidMaterial.uniforms.uSlosh.value.set(pointer.x, pointer.y);

      haloMat.uniforms.uColor.value.lerp(goalColor.set(cfg.glow), 0.05);
      haloMat.uniforms.uTime.value = elapsed * motion;
      rimLight.color.lerp(goalColor.set(cfg.rim), 0.05);
      haloBackLight.color.lerp(goalColor.set(cfg.accent), 0.05);
      mistMat.uniforms.uColor.value.lerp(goalColor.set(cfg.glow), 0.05);
      sparkleBokeh.uniforms.uEdgeColor.value.lerp(goalColor.set(cfg.glow), 0.05);
      mistMat.uniforms.uTime.value = elapsed * motion;

      // Scroll-choreographed + Manual Toggle Magnetic Uncapping
      const scrollUncap =
        smoothScroll > 0.14 && smoothScroll < 0.72
          ? Math.sin(
              THREE.MathUtils.clamp((smoothScroll - 0.14) / 0.58, 0, 1) * Math.PI,
            )
          : 0;
      const uncapAmount = capOpenRef.current ? 1 : scrollUncap;

      capGroup.position.y = THREE.MathUtils.lerp(
        capGroup.position.y,
        1.76 + uncapAmount * 1.15,
        0.07,
      );
      capGroup.rotation.z = THREE.MathUtils.lerp(
        capGroup.rotation.z,
        uncapAmount * 0.14,
        0.07,
      );
      capGroup.rotation.y = elapsed * 0.35 * uncapAmount * motion;

      mistMat.uniforms.uIntensity.value = THREE.MathUtils.lerp(
        mistMat.uniforms.uIntensity.value,
        0.22 + uncapAmount * 0.95,
        0.06,
      );

      // Gentle sculptural turn (straightens to face plaque squarely in Act V!)
      const plaqueFocusWeight = THREE.MathUtils.smoothstep(smoothScroll, 0.78, 0.96);
      const idleSpin = Math.sin(elapsed * 0.38) * 0.24 * motion;
      const targetBottleRotY = THREE.MathUtils.lerp(
        idleSpin + pointer.x * 0.28 * motion,
        pointer.x * 0.08 * motion,
        plaqueFocusWeight,
      );
      flaconGroup.rotation.y = THREE.MathUtils.lerp(
        flaconGroup.rotation.y,
        targetBottleRotY,
        0.06,
      );
      flaconGroup.position.y = Math.sin(elapsed * 0.75) * 0.05 * motion;

      // Camera choreography with RTL/LTR framing so flacon & plaque stand unobstructed
      camPosCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempPos);
      camTargetCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempTarget);

      const isDesktop = window.innerWidth >= 1024;
      const heroOrEngraveWeight =
        1 -
        THREE.MathUtils.smoothstep(smoothScroll, 0.05, 0.22) +
        THREE.MathUtils.smoothstep(smoothScroll, 0.78, 0.94);
      const sideOffset = isDesktop
        ? (dirRef.current === "rtl" ? 1.45 : -1.45) * Math.min(1, heroOrEngraveWeight)
        : 0;
      const mobileLift = !isDesktop && smoothScroll < 0.15 ? -0.95 : 0;

      camera.position.set(
        tempPos.x + pointer.x * 0.35 * (1 - plaqueFocusWeight * 0.7) * motion,
        tempPos.y + pointer.y * 0.24 * (1 - plaqueFocusWeight * 0.7) * motion,
        tempPos.z + (!isDesktop ? 1.6 : 0),
      );
      camera.lookAt(tempTarget.x + sideOffset, tempTarget.y + mobileLift, tempTarget.z);

      composer.render();
    };

    renderer.setAnimationLoop(animate);

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      plaqueMaterialRef.current = null;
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollProgressRef]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
