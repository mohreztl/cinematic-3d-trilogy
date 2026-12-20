"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { disposeScene } from "@/lib/three/dispose";
import { createPhotoStudioEnvironment } from "@/lib/three/studioEnv";
import {
  attachBokehAttributes,
  createSoftBokehMaterial,
  createVisibilityPauseController,
  getAdaptiveDpr,
} from "@/lib/three/studioCinema";
import type { GlassClarityId } from "@/i18n/auraGlass";
import type { VaultCardFinishId } from "@/i18n/lumenVault";
import type { MoodPrismId } from "@/i18n/velvetCloud";

export type GlassBackdropVariant = "aura" | "lumen" | "velvet";

interface GlassBackdropCanvasProps {
  variant: GlassBackdropVariant;
  clarity?: GlassClarityId;
  vaultFinish?: VaultCardFinishId;
  velvetMood?: MoodPrismId;
}

interface PaletteTriad {
  bg: string;
  c1: string;
  c2: string;
  c3: string;
  lightA: string;
  lightB: string;
}

const AURA_PALETTE: PaletteTriad = {
  bg: "#eaf1fa",
  c1: "#5b8cff",
  c2: "#34d399",
  c3: "#ff9e7d",
  lightA: "#ffffff",
  lightB: "#7dd3fc",
};

const LUMEN_PALETTES: Record<VaultCardFinishId, PaletteTriad> = {
  obsidian: {
    bg: "#060a10",
    c1: "#0f766e",
    c2: "#10b981",
    c3: "#d4b483",
    lightA: "#34d399",
    lightB: "#e2c799",
  },
  emerald: {
    bg: "#040d0c",
    c1: "#059669",
    c2: "#34d399",
    c3: "#38bdf8",
    lightA: "#6ee7b7",
    lightB: "#38bdf8",
  },
  platinum: {
    bg: "#080c14",
    c1: "#64748b",
    c2: "#cbd5e1",
    c3: "#34d399",
    lightA: "#f1f5f9",
    lightB: "#5eead4",
  },
};

const VELVET_PALETTES: Record<MoodPrismId, PaletteTriad> = {
  dusk: {
    bg: "#0d0814",
    c1: "#fb923c",
    c2: "#f472b6",
    c3: "#8b5cf6",
    lightA: "#fdba74",
    lightB: "#f472b6",
  },
  ultraviolet: {
    bg: "#080614",
    c1: "#7c3aed",
    c2: "#22d3ee",
    c3: "#ec4899",
    lightA: "#a78bfa",
    lightB: "#38bdf8",
  },
  rosequartz: {
    bg: "#120810",
    c1: "#fb7185",
    c2: "#fcd34d",
    c3: "#c084fc",
    lightA: "#fda4af",
    lightB: "#fde68a",
  },
};

const SILK_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uWaveAmp;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float w1 = sin(pos.x * 0.42 + uTime * 0.55) * cos(pos.y * 0.36 + uTime * 0.42);
    float w2 = sin(pos.x * 0.85 - pos.y * 0.5 + uTime * 0.35) * 0.45;
    pos.z += (w1 + w2) * uWaveAmp;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const SILK_FRAGMENT_SHADER = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColorBg;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  uniform float uIsLight;
  uniform float uIntensity;

  float blob(vec2 uv, vec2 center, float radius) {
    float d = length(uv - center);
    return smoothstep(radius, 0.0, d);
  }

  void main() {
    vec2 uv = vUv;

    vec2 p1 = vec2(0.24 + sin(uTime * 0.28) * 0.16, 0.72 + cos(uTime * 0.24) * 0.14);
    vec2 p2 = vec2(0.76 + cos(uTime * 0.22) * 0.16, 0.64 + sin(uTime * 0.31) * 0.15);
    vec2 p3 = vec2(0.52 + sin(uTime * 0.19 + 1.4) * 0.22, 0.26 + cos(uTime * 0.26) * 0.14);

    float b1 = blob(uv, p1, 0.58);
    float b2 = blob(uv, p2, 0.56);
    float b3 = blob(uv, p3, 0.62);

    // Soft caustic ribbon bands
    float ribbon = sin(uv.x * 5.2 + uv.y * 3.1 + uTime * 0.48) * 0.5 + 0.5;
    ribbon = pow(ribbon, 2.8) * 0.26;

    vec3 col = uColorBg;
    if (uIsLight > 0.5) {
      col = mix(col, uColor1, b1 * 0.42 * uIntensity);
      col = mix(col, uColor2, b2 * 0.36 * uIntensity);
      col = mix(col, uColor3, b3 * 0.42 * uIntensity);
      col += (uColor1 * 0.25 + uColor3 * 0.25) * ribbon * uIntensity;
    } else {
      col += uColor1 * b1 * 0.68 * uIntensity;
      col += uColor2 * b2 * 0.62 * uIntensity;
      col += uColor3 * b3 * 0.52 * uIntensity;
      col += mix(uColor1, uColor2, uv.x) * ribbon * 0.9 * uIntensity;
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function GlassBackdropCanvas({
  variant,
  clarity = "pearl",
  vaultFinish = "obsidian",
  velvetMood = "dusk",
}: GlassBackdropCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const clarityRef = useRef<GlassClarityId>(clarity);
  const vaultFinishRef = useRef<VaultCardFinishId>(vaultFinish);
  const velvetMoodRef = useRef<MoodPrismId>(velvetMood);

  useEffect(() => {
    clarityRef.current = clarity;
  }, [clarity]);

  useEffect(() => {
    vaultFinishRef.current = vaultFinish;
  }, [vaultFinish]);

  useEffect(() => {
    velvetMoodRef.current = velvetMood;
  }, [velvetMood]);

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
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(getAdaptiveDpr(width));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = variant === "aura" ? 1.04 : 1.08;
    container.appendChild(renderer.domElement);

    const visGuard = createVisibilityPauseController();

    const scene = new THREE.Scene();
    const initialPalette =
      variant === "aura"
        ? AURA_PALETTE
        : variant === "lumen"
          ? LUMEN_PALETTES[vaultFinishRef.current]
          : VELVET_PALETTES[velvetMoodRef.current];

    const bgColor = new THREE.Color(initialPalette.bg);
    scene.background = bgColor;

    // Daylight RoomEnvironment for bright Aura crystal glass; high-contrast studio HDRI for dark glass
    let envTex: THREE.Texture;
    if (variant === "aura") {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envTex = pmrem.fromScene(roomEnv, 0.04).texture;
      roomEnv.dispose();
      pmrem.dispose();
      scene.environment = envTex;
      scene.environmentIntensity = 0.9;
    } else {
      envTex = createPhotoStudioEnvironment(
        renderer,
        variant === "lumen" ? "aerospaceCool" : "warmChrome",
      );
      scene.environment = envTex;
      scene.environmentIntensity = 1.05;
    }

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(0, 0, 10.5);

    // Lighting
    const hemi = new THREE.HemisphereLight(
      variant === "aura" ? "#ffffff" : "#eef6ff",
      variant === "aura" ? "#c7d9f0" : "#0b0e18",
      variant === "aura" ? 1.5 : 0.7,
    );
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(
      initialPalette.lightA,
      variant === "aura" ? 2.4 : 2.8,
    );
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(
      initialPalette.lightB,
      variant === "aura" ? 1.8 : 2.6,
    );
    rimLight.position.set(-7, -4, 5);
    scene.add(rimLight);

    const glowPoint = new THREE.PointLight(
      initialPalette.c2,
      variant === "aura" ? 18 : 55,
      26,
      1.8,
    );
    glowPoint.position.set(0, 0.5, 4);
    scene.add(glowPoint);

    // 1) Animated Silk Gradient & Caustic Mesh Backdrop
    const silkUniforms = {
      uTime: { value: 0 },
      uWaveAmp: { value: variant === "aura" ? 0.55 : 0.72 },
      uColorBg: { value: new THREE.Color(initialPalette.bg) },
      uColor1: { value: new THREE.Color(initialPalette.c1) },
      uColor2: { value: new THREE.Color(initialPalette.c2) },
      uColor3: { value: new THREE.Color(initialPalette.c3) },
      uIsLight: { value: variant === "aura" ? 1.0 : 0.0 },
      uIntensity: { value: 1.0 },
    };

    const silkMat = new THREE.ShaderMaterial({
      vertexShader: SILK_VERTEX_SHADER,
      fragmentShader: SILK_FRAGMENT_SHADER,
      uniforms: silkUniforms,
      depthWrite: false,
    });
    const silkPlane = new THREE.Mesh(new THREE.PlaneGeometry(34, 22, 48, 32), silkMat);
    silkPlane.position.set(0, 0, -6.5);
    scene.add(silkPlane);

    // 2) Sculptural Foreground Refractive & Luminous Objects per Variant
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    const orbs: {
      mesh: THREE.Object3D;
      basePos: THREE.Vector3;
      speed: number;
      phase: number;
      rotSpeed: THREE.Vector3;
    }[] = [];

    let heroPrism: THREE.Object3D | null = null;
    let secondaryRing: THREE.Object3D | null = null;
    const tintedMats: THREE.MeshStandardMaterial[] = [];

    if (variant === "aura") {
      // Daylight Frosted Pearl: Soft milky iridescent crystal forms + vibrant pastel bokeh spheres
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: "#f8fbff",
        transmission: 0.86,
        ior: 1.3,
        thickness: 1.4,
        roughness: 0.14,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        iridescence: 0.85,
        iridescenceIOR: 1.35,
        attenuationColor: new THREE.Color("#dbeafe"),
        attenuationDistance: 4.5,
      });

      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(2.05, 0.44, 36, 96),
        glassMat,
      );
      torus.position.set(4.1, 1.3, -2.2);
      torus.rotation.set(0.5, -0.4, 0.2);
      sculptureGroup.add(torus);
      heroPrism = torus;

      const crystalLeft = new THREE.Mesh(
        new THREE.TorusGeometry(1.35, 0.34, 32, 84),
        glassMat,
      );
      crystalLeft.position.set(-4.3, -1.6, -2.1);
      crystalLeft.rotation.set(-0.4, 0.55, 0.3);
      sculptureGroup.add(crystalLeft);
      orbs.push({
        mesh: crystalLeft,
        basePos: crystalLeft.position.clone(),
        speed: 0.52,
        phase: 0.8,
        rotSpeed: new THREE.Vector3(0.12, 0.18, 0.08),
      });

      const capsule = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.56, 1.7, 24, 48),
        glassMat,
      );
      capsule.position.set(-1.3, 2.7, -2.6);
      capsule.rotation.z = 0.65;
      sculptureGroup.add(capsule);
      orbs.push({
        mesh: capsule,
        basePos: capsule.position.clone(),
        speed: 0.45,
        phase: 2.1,
        rotSpeed: new THREE.Vector3(0.08, 0.14, 0.1),
      });

      // Vibrant luminous floating pastel spheres refracting smoothly behind frosted pearl panes
      const sphereSpecs: { pos: [number, number, number]; r: number; color: string }[] = [
        { pos: [4.6, 2.1, -3.2], r: 1.75, color: "#60a5fa" },
        { pos: [-4.5, 2.1, -3.4], r: 1.95, color: "#34d399" },
        { pos: [1.5, -2.7, -2.9], r: 1.85, color: "#fda481" },
        { pos: [-2.4, -2.8, -3.6], r: 1.55, color: "#a78bfa" },
        { pos: [0.3, 0.4, -4.1], r: 1.4, color: "#38bdf8" },
      ];
      sphereSpecs.forEach((spec, idx) => {
        const mat = new THREE.MeshStandardMaterial({
          color: spec.color,
          emissive: spec.color,
          emissiveIntensity: 0.25,
          roughness: 0.24,
          metalness: 0.08,
        });
        const sphere = new THREE.Mesh(new THREE.SphereGeometry(spec.r, 40, 40), mat);
        sphere.position.set(...spec.pos);
        sculptureGroup.add(sphere);
        orbs.push({
          mesh: sphere,
          basePos: sphere.position.clone(),
          speed: 0.35 + idx * 0.07,
          phase: idx * 1.35,
          rotSpeed: new THREE.Vector3(0.05, 0.08, 0.04),
        });
      });
    } else if (variant === "lumen") {
      // Smoked Obsidian & Emerald Treasury: Concentric metallic emerald/gold halos + glowing deep-emerald bokeh spheres
      const emeraldOrbMat = new THREE.MeshPhysicalMaterial({
        color: "#0b2924",
        emissive: "#065f46",
        emissiveIntensity: 0.45,
        roughness: 0.14,
        metalness: 0.42,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      });

      const vaultCore = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.55, 3),
        emeraldOrbMat,
      );
      vaultCore.position.set(2.9, 0.2, -1.8);
      sculptureGroup.add(vaultCore);
      heroPrism = vaultCore;

      const outerHaloMat = new THREE.MeshStandardMaterial({
        color: "#34d399",
        emissive: "#10b981",
        emissiveIntensity: 0.55,
        roughness: 0.2,
        metalness: 0.88,
      });
      tintedMats.push(outerHaloMat);

      const outerHalo = new THREE.Mesh(
        new THREE.TorusGeometry(2.75, 0.042, 20, 128),
        outerHaloMat,
      );
      outerHalo.position.copy(vaultCore.position);
      outerHalo.rotation.set(1.1, 0.35, 0.2);
      sculptureGroup.add(outerHalo);
      secondaryRing = outerHalo;

      const accentGoldMat = new THREE.MeshStandardMaterial({
        color: "#d4b483",
        emissive: "#a17d45",
        emissiveIntensity: 0.24,
        roughness: 0.2,
        metalness: 0.94,
      });
      const innerHalo = new THREE.Mesh(
        new THREE.TorusGeometry(2.25, 0.026, 16, 100),
        accentGoldMat,
      );
      innerHalo.position.copy(vaultCore.position);
      innerHalo.rotation.set(0.45, -0.8, 0.5);
      sculptureGroup.add(innerHalo);
      orbs.push({
        mesh: innerHalo,
        basePos: innerHalo.position.clone(),
        speed: 0.3,
        phase: 0.6,
        rotSpeed: new THREE.Vector3(0.12, -0.18, 0.08),
      });

      // Soft luminous depth spheres refracting behind dark smoked obsidian panes (zero harsh black boxes)
      const lumenOrbs: { pos: [number, number, number]; r: number; color: string }[] = [
        { pos: [-4.4, 2.0, -3.4], r: 1.35, color: "#0f766e" },
        { pos: [-2.8, -2.5, -3.6], r: 1.45, color: "#b5915b" },
        { pos: [4.6, -2.2, -3.4], r: 1.2, color: "#10b981" },
      ];
      lumenOrbs.forEach((spec, idx) => {
        const sMat = new THREE.MeshStandardMaterial({
          color: spec.color,
          emissive: spec.color,
          emissiveIntensity: 0.42,
          roughness: 0.22,
          metalness: 0.35,
        });
        tintedMats.push(sMat);
        const orb = new THREE.Mesh(new THREE.SphereGeometry(spec.r, 36, 36), sMat);
        orb.position.set(...spec.pos);
        sculptureGroup.add(orb);
        orbs.push({
          mesh: orb,
          basePos: orb.position.clone(),
          speed: 0.32 + idx * 0.08,
          phase: idx * 1.8,
          rotSpeed: new THREE.Vector3(0.05, 0.08, 0.04),
        });
      });
    } else {
      // Velvet Cloud: Sculpted Dichroic Iridescent TorusKnot + Twin Optical Lens Rings
      const dichroicMat = new THREE.MeshPhysicalMaterial({
        color: "#fdf2f8",
        transmission: 0.84,
        ior: 1.58,
        thickness: 2.2,
        roughness: 0.06,
        metalness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        iridescence: 1.0,
        iridescenceIOR: 1.85,
        iridescenceThicknessMinimum: 180,
        iridescenceThicknessMaximum: 680,
      });

      const knot = new THREE.Mesh(
        new THREE.TorusKnotGeometry(1.72, 0.46, 180, 32, 2, 3),
        dichroicMat,
      );
      knot.position.set(0.25, 0.1, -2.0);
      sculptureGroup.add(knot);
      heroPrism = knot;

      const lensRingMat = new THREE.MeshStandardMaterial({
        color: "#f472b6",
        emissive: "#f472b6",
        emissiveIntensity: 0.48,
        roughness: 0.18,
        metalness: 0.86,
      });
      tintedMats.push(lensRingMat);

      const ringA = new THREE.Mesh(
        new THREE.TorusGeometry(3.25, 0.038, 20, 128),
        lensRingMat,
      );
      ringA.position.set(0.25, 0.1, -2.3);
      ringA.rotation.set(1.15, 0.4, 0);
      sculptureGroup.add(ringA);
      secondaryRing = ringA;

      // Floating glowing bokeh capsules behind glass panels
      const velvetSpheres: [number, number, number][] = [
        [-4.5, 2.0, -3.2],
        [4.6, -1.8, -3.0],
        [-3.4, -2.5, -2.8],
      ];
      velvetSpheres.forEach((pos, idx) => {
        const sMat = new THREE.MeshStandardMaterial({
          color: idx === 0 ? "#fb923c" : idx === 1 ? "#8b5cf6" : "#f472b6",
          emissive: idx === 0 ? "#fb923c" : idx === 1 ? "#8b5cf6" : "#f472b6",
          emissiveIntensity: 0.55,
          roughness: 0.2,
          metalness: 0.25,
        });
        tintedMats.push(sMat);
        const orb = new THREE.Mesh(new THREE.SphereGeometry(1.15, 36, 36), sMat);
        orb.position.set(...pos);
        sculptureGroup.add(orb);
        orbs.push({
          mesh: orb,
          basePos: orb.position.clone(),
          speed: 0.42 + idx * 0.09,
          phase: idx * 2.0,
          rotSpeed: new THREE.Vector3(0.08, 0.12, 0.05),
        });
      });
    }

    // Soft atmospheric optical bokeh dust motes behind frosted glass panes
    const moteCount = 90;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 16;
      motePos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      motePos[i * 3 + 2] = -1.5 - Math.random() * 4.5;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    attachBokehAttributes(moteGeo, moteCount, 0.16, 0.44);
    const moteBokeh = createSoftBokehMaterial({
      coreColor: "#ffffff",
      edgeColor: initialPalette.c2,
      scale: 185,
      opacity: variant === "aura" ? 0.55 : 0.72,
    });
    const motes = new THREE.Points(moteGeo, moteBokeh.material);
    scene.add(motes);

    // Subtle pointer & scroll responsiveness
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const scrollState = { y: 0, targetY: 0 };

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      scrollState.targetY = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.position.z = w < 768 ? 12.2 : 10.5;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(getAdaptiveDpr(w));
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const timer = new THREE.Timer();
    timer.connect(document);

    const goalBg = new THREE.Color(initialPalette.bg);
    const goalC1 = new THREE.Color(initialPalette.c1);
    const goalC2 = new THREE.Color(initialPalette.c2);
    const goalC3 = new THREE.Color(initialPalette.c3);
    const goalLightA = new THREE.Color(initialPalette.lightA);
    const goalLightB = new THREE.Color(initialPalette.lightB);

    const animate = () => {
      timer.update();
      if (!visGuard.isVisible()) return;
      const t = timer.getElapsed();
      const motion = prefersReducedMotion ? 0.16 : 1;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      scrollState.y += (scrollState.targetY - scrollState.y) * 0.06;

      // Live palette interpolation when user switches finish/mood/clarity
      const targetPalette =
        variant === "aura"
          ? AURA_PALETTE
          : variant === "lumen"
            ? LUMEN_PALETTES[vaultFinishRef.current]
            : VELVET_PALETTES[velvetMoodRef.current];

      goalBg.set(targetPalette.bg);
      goalC1.set(targetPalette.c1);
      goalC2.set(targetPalette.c2);
      goalC3.set(targetPalette.c3);
      goalLightA.set(targetPalette.lightA);
      goalLightB.set(targetPalette.lightB);

      bgColor.lerp(goalBg, 0.06);
      silkUniforms.uColorBg.value.lerp(goalBg, 0.06);
      silkUniforms.uColor1.value.lerp(goalC1, 0.06);
      silkUniforms.uColor2.value.lerp(goalC2, 0.06);
      silkUniforms.uColor3.value.lerp(goalC3, 0.06);
      keyLight.color.lerp(goalLightA, 0.06);
      rimLight.color.lerp(goalLightB, 0.06);
      glowPoint.color.lerp(goalC2, 0.06);

      if (variant === "aura") {
        const targetInt =
          clarityRef.current === "crystal"
            ? 1.25
            : clarityRef.current === "mist"
              ? 0.85
              : 1.02;
        silkUniforms.uIntensity.value = THREE.MathUtils.lerp(
          silkUniforms.uIntensity.value,
          targetInt,
          0.08,
        );
      }

      if (tintedMats.length > 0) {
        tintedMats[0].color.lerp(goalC2, 0.06);
        tintedMats[0].emissive.lerp(goalC2, 0.06);
        if (tintedMats[1]) {
          tintedMats[1].color.lerp(goalC1, 0.06);
          tintedMats[1].emissive.lerp(goalC1, 0.06);
        }
        if (tintedMats[2]) {
          tintedMats[2].color.lerp(goalC3, 0.06);
          tintedMats[2].emissive.lerp(goalC3, 0.06);
        }
        if (tintedMats[3]) {
          tintedMats[3].color.lerp(goalC2, 0.06);
          tintedMats[3].emissive.lerp(goalC2, 0.06);
        }
      }

      silkUniforms.uTime.value = t * motion;
      moteBokeh.uniforms.uTime.value = t * motion;
      moteBokeh.uniforms.uEdgeColor.value.lerp(goalC2, 0.06);
      motes.rotation.y = t * 0.025 * motion;

      // Sculptural drift + scroll choreography
      if (heroPrism) {
        heroPrism.rotation.x = t * 0.16 * motion + scrollState.y * 0.9;
        heroPrism.rotation.y = t * 0.24 * motion + pointer.x * 0.45;
        heroPrism.position.y =
          (variant === "aura" ? 0.8 : 0.15) +
          Math.sin(t * 0.65 * motion) * 0.28 -
          scrollState.y * 0.85;
      }

      if (secondaryRing) {
        secondaryRing.rotation.z = t * 0.22 * motion;
        secondaryRing.rotation.x = 1.12 + Math.sin(t * 0.4 * motion) * 0.18;
      }

      for (const item of orbs) {
        item.mesh.position.y =
          item.basePos.y +
          Math.sin(t * item.speed * motion + item.phase) * 0.38 -
          scrollState.y * 0.55;
        item.mesh.position.x =
          item.basePos.x +
          Math.cos(t * item.speed * 0.7 * motion + item.phase) * 0.22;
        item.mesh.rotation.x += item.rotSpeed.x * 0.012 * motion;
        item.mesh.rotation.y += item.rotSpeed.y * 0.012 * motion;
      }

      camera.position.x = THREE.MathUtils.lerp(
        camera.position.x,
        pointer.x * 0.75 * motion,
        0.04,
      );
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y,
        pointer.y * 0.45 * motion - scrollState.y * 0.5,
        0.04,
      );
      camera.lookAt(0, -scrollState.y * 0.35, 0);

      renderer.render(scene, camera);
    };

    renderer.setAnimationLoop(animate);

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      visGuard.dispose();
      disposeScene(scene);
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
