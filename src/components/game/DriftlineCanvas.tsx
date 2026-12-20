"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { disposeScene } from "@/lib/three/dispose";
import { createPhotoStudioEnvironment } from "@/lib/three/studioEnv";
import {
  attachBokehAttributes,
  createBrushedMetalNormalMaps,
  createCinemaGradePass,
  createContactShadowMesh,
  createSoftBokehMaterial,
  createVisibilityPauseController,
  getAdaptiveDpr,
  tickCinemaGrade,
} from "@/lib/three/studioCinema";
import { TraumaCameraShake } from "@/lib/game/juice";
import type { CircuitThemeId } from "@/i18n/driftline";

interface DriftlineCanvasProps {
  circuit: CircuitThemeId;
  nitroActive: boolean;
  reduceShake: boolean;
  dir: "rtl" | "ltr";
}

const CIRCUIT_PALETTES: Record<
  CircuitThemeId,
  { bg: string; primary: string; secondary: string; sun: string }
> = {
  neotokyo: {
    bg: "#060412",
    primary: "#06b6d4",
    secondary: "#ec4899",
    sun: "#f472b6",
  },
  miami: {
    bg: "#100516",
    primary: "#f97316",
    secondary: "#ec4899",
    sun: "#fbbf24",
  },
  acid: {
    bg: "#040d0a",
    primary: "#a3e635",
    secondary: "#06b6d4",
    sun: "#bef264",
  },
};

// Endless Scrolling Cyber-Highway Grid Shader (frame-rate independent travel distance)
const HIGHWAY_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HIGHWAY_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform float uTravel;
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;
  uniform vec3 uBg;

  void main() {
    vec2 uv = vUv;
    float roadMask = 1.0 - smoothstep(0.36, 0.42, abs(uv.x - 0.5));
    float curb = smoothstep(0.35, 0.37, abs(uv.x - 0.5)) * (1.0 - smoothstep(0.38, 0.40, abs(uv.x - 0.5)));

    // Scrolling longitudinal and transverse synth grid
    float gx = abs(fract(uv.x * 22.0) - 0.5);
    float gz = abs(fract(uv.y * 28.0 - uTravel) - 0.5);
    float gridLine = max(
      1.0 - smoothstep(0.0, 0.045, gx),
      1.0 - smoothstep(0.0, 0.055, gz)
    );

    // Center dashed hyper-lane markers
    float centerX = 1.0 - smoothstep(0.005, 0.012, abs(uv.x - 0.5));
    float dashZ = step(0.45, fract(uv.y * 14.0 - uTravel * 0.5));
    float centerDash = centerX * dashZ;

    // Distance fade into horizon fog
    float horizonFade = smoothstep(1.0, 0.14, uv.y) * smoothstep(0.0, 0.08, uv.y);

    vec3 col = uBg;
    col += uSecondary * gridLine * (1.0 - roadMask) * 0.55;
    col += uPrimary * gridLine * roadMask * 0.25;
    col += uPrimary * curb * 2.4;
    col += uSecondary * centerDash * 1.9;

    col = mix(uBg, col, horizonFade);
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function DriftlineCanvas({
  circuit,
  nitroActive,
  reduceShake,
  dir,
}: DriftlineCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const circuitRef = useRef<CircuitThemeId>(circuit);
  const nitroRef = useRef<boolean>(nitroActive);
  const reduceShakeRef = useRef<boolean>(reduceShake);
  const dirRef = useRef<"rtl" | "ltr">(dir);

  const shakeRef = useRef<TraumaCameraShake>(new TraumaCameraShake(1.8, 0.26, 0.025));

  useEffect(() => {
    circuitRef.current = circuit;
  }, [circuit]);

  useEffect(() => {
    const started = !nitroRef.current && nitroActive;
    nitroRef.current = nitroActive;
    if (started) {
      shakeRef.current.triggerTier("large");
    }
  }, [nitroActive]);

  useEffect(() => {
    reduceShakeRef.current = reduceShake;
  }, [reduceShake]);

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
    container.appendChild(renderer.domElement);

    const metalPbr = createBrushedMetalNormalMaps(
      renderer.capabilities.getMaxAnisotropy(),
      2,
      3,
    );
    const visGuard = createVisibilityPauseController();

    const scene = new THREE.Scene();
    const bgColor = new THREE.Color(CIRCUIT_PALETTES.neotokyo.bg);
    scene.background = bgColor;
    const fog = new THREE.FogExp2(CIRCUIT_PALETTES.neotokyo.bg, 0.028);
    scene.fog = fog;

    const envTex = createPhotoStudioEnvironment(renderer, "aerospaceCool");
    scene.environment = envTex;
    scene.environmentIntensity = 1.15;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 140);
    camera.position.set(0, 1.95, 6.8);

    // Synthwave City Lighting
    const hemi = new THREE.HemisphereLight("#c4f1ff", "#12061f", 0.65);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight("#ffffff", 2.4);
    keyLight.position.set(5, 8, 5);
    scene.add(keyLight);

    const underglowLight = new THREE.PointLight("#06b6d4", 35, 10, 2);
    underglowLight.position.set(0, 0.25, 0);
    scene.add(underglowLight);

    // 1) Scrolling GLSL Cyber-Highway Plane
    const highwayUniforms = {
      uTravel: { value: 0 },
      uPrimary: { value: new THREE.Color(CIRCUIT_PALETTES.neotokyo.primary) },
      uSecondary: { value: new THREE.Color(CIRCUIT_PALETTES.neotokyo.secondary) },
      uBg: { value: new THREE.Color(CIRCUIT_PALETTES.neotokyo.bg) },
    };
    const highway = new THREE.Mesh(
      new THREE.PlaneGeometry(32, 95, 1, 1),
      new THREE.ShaderMaterial({
        vertexShader: HIGHWAY_VERT,
        fragmentShader: HIGHWAY_FRAG,
        uniforms: highwayUniforms,
      }),
    );
    highway.rotation.x = -Math.PI / 2;
    highway.position.set(0, -0.45, -30);
    scene.add(highway);

    // Distant Retro-Sliced Synthwave Horizon Sun Disc (unaffected by fog!)
    const sunUniforms = {
      uTop: { value: new THREE.Color(CIRCUIT_PALETTES.neotokyo.sun) },
      uBottom: { value: new THREE.Color(CIRCUIT_PALETTES.neotokyo.secondary) },
    };
    const sunMat = new THREE.ShaderMaterial({
      uniforms: sunUniforms,
      fog: false,
      transparent: true,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        varying vec2 vUv;
        uniform vec3 uTop;
        uniform vec3 uBottom;
        void main() {
          float dist = length(vUv - 0.5);
          if (dist > 0.5) discard;
          // Iconic outrun horizontal slices in lower half of the sun
          float slice = vUv.y < 0.48 ? step(0.28, fract(vUv.y * 14.0)) : 1.0;
          if (slice < 0.5) discard;
          vec3 col = mix(uBottom, uTop, smoothstep(0.1, 0.9, vUv.y));
          float edge = 1.0 - smoothstep(0.46, 0.5, dist);
          gl_FragColor = vec4(col * 1.45, edge * 0.92);
        }
      `,
    });
    const horizonSun = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), sunMat);
    horizonSun.position.set(0, 6.8, -62);
    scene.add(horizonSun);

    // 2) Repeating Holographic Neon Speed Gates (6 streaming arches)
    const gatePrimaryMat = new THREE.MeshStandardMaterial({
      color: "#06b6d4",
      emissive: "#06b6d4",
      emissiveIntensity: 2.2,
      roughness: 0.2,
      metalness: 0.7,
    });
    const gateSecondaryMat = new THREE.MeshStandardMaterial({
      color: "#ec4899",
      emissive: "#ec4899",
      emissiveIntensity: 2.2,
      roughness: 0.2,
      metalness: 0.7,
    });

    const gates: THREE.Group[] = [];
    for (let i = 0; i < 6; i++) {
      const gate = new THREE.Group();
      const mat = i % 2 === 0 ? gatePrimaryMat : gateSecondaryMat;

      for (const side of [-1, 1]) {
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.6, 0.22), mat);
        pillar.position.set(side * 5.6, 1.85, 0);
        pillar.rotation.z = side * 0.14;
        gate.add(pillar);
      }
      const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.14, 0.22), mat);
      crossBeam.position.set(0, 4.1, 0);
      gate.add(crossBeam);

      gate.position.z = -i * 11 - 6;
      scene.add(gate);
      gates.push(gate);
    }

    // =========================================================================
    // 3) AG-99 INTERCEPTOR ANTI-GRAVITY CYBER-RACER CRAFT
    // =========================================================================
    const craft = new THREE.Group();
    craft.position.set(0, 0.35, 0.4);
    scene.add(craft);

    const chassisMat = new THREE.MeshPhysicalMaterial({
      color: "#151a26",
      normalMap: metalPbr.normalMap,
      normalScale: new THREE.Vector2(0.7, 0.7),
      roughnessMap: metalPbr.roughnessMap,
      roughness: 0.24,
      metalness: 0.88,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    // Soft hover contact shadow directly beneath the floating AG-99 craft
    const hoverShadow = createContactShadowMesh(3.4, 0.72, -0.43);
    scene.add(hoverShadow);

    const accentTrimMat = new THREE.MeshStandardMaterial({
      color: "#e2e8f0",
      roughness: 0.25,
      metalness: 0.65,
    });

    const canopyMat = new THREE.MeshPhysicalMaterial({
      color: "#090f1d",
      roughness: 0.05,
      metalness: 0.2,
      clearcoat: 1.0,
      iridescence: 0.9,
      iridescenceIOR: 1.6,
      iridescenceThicknessMinimum: 200,
      iridescenceThicknessMaximum: 520,
    });

    const neonMat = new THREE.MeshStandardMaterial({
      color: "#06b6d4",
      emissive: "#06b6d4",
      emissiveIntensity: 3.0,
      roughness: 0.15,
    });

    // Twin Needle-Nose Split Prongs (Iconic Wipeout silhouette)
    for (const side of [-1, 1]) {
      const prong = new THREE.Mesh(
        new THREE.ConeGeometry(0.28, 3.3, 6),
        chassisMat,
      );
      prong.rotation.x = -Math.PI / 2;
      prong.scale.set(0.95, 1, 0.42);
      prong.position.set(side * 0.46, 0, -1.25);
      craft.add(prong);

      const neonEdge = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.04, 2.7),
        neonMat,
      );
      neonEdge.position.set(side * 0.68, -0.02, -0.75);
      craft.add(neonEdge);
    }

    // Central Sculpted Fuselage & Swept Wings
    const mainBody = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.38, 2.85), chassisMat);
    mainBody.position.set(0, 0.06, 0.35);
    craft.add(mainBody);

    const noseBridge = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.14, 0.65), accentTrimMat);
    noseBridge.position.set(0, 0.02, -1.1);
    craft.add(noseBridge);

    for (const side of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 1.45), chassisMat);
      wing.position.set(side * 1.05, 0.02, 0.72);
      wing.rotation.y = side * -0.35;
      wing.rotation.z = side * -0.1;
      craft.add(wing);

      const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.62, 0.95), accentTrimMat);
      tailFin.position.set(side * 0.92, 0.36, 1.25);
      tailFin.rotation.z = side * -0.26;
      craft.add(tailFin);
    }

    // Iridescent Cockpit Canopy
    const canopy = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.32, 1.05, 12, 24),
      canopyMat,
    );
    canopy.rotation.x = Math.PI / 2;
    canopy.scale.set(1.05, 1, 0.65);
    canopy.position.set(0, 0.28, -0.05);
    craft.add(canopy);

    // Twin Dark-Titanium Recessed Plasma Thruster Rings & Animated Nitro Cones
    const thrusterShellMat = new THREE.MeshStandardMaterial({
      color: "#1a2232",
      roughness: 0.28,
      metalness: 0.92,
    });
    const nitroCones: THREE.Mesh[] = [];
    for (const side of [-1, 1]) {
      const nozzle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.24, 0.42, 20),
        thrusterShellMat,
      );
      nozzle.rotation.x = Math.PI / 2;
      nozzle.position.set(side * 0.34, 0.06, 1.82);
      craft.add(nozzle);

      const glowRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.18, 0.03, 12, 24),
        neonMat,
      );
      glowRing.position.set(side * 0.34, 0.06, 2.02);
      craft.add(glowRing);

      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.17, 1.65, 16, 1, true),
        new THREE.MeshBasicMaterial({
          color: "#06b6d4",
          transparent: true,
          opacity: 0.72,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      cone.rotation.x = Math.PI / 2;
      cone.position.set(side * 0.34, 0.06, 2.75);
      craft.add(cone);
      nitroCones.push(cone);
    }

    // 4) Warp-Speed Star Streaks (160 particles flying past camera)
    const starCount = 160;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 26;
      starPos[i * 3 + 1] = 0.2 + Math.random() * 10;
      starPos[i * 3 + 2] = -Math.random() * 65;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    attachBokehAttributes(starGeo, starCount, 0.16, 0.45);
    const starBokeh = createSoftBokehMaterial({
      coreColor: "#ffffff",
      edgeColor: "#06b6d4",
      scale: 220,
      opacity: 0.85,
    });
    const stars = new THREE.Points(starGeo, starBokeh.material);
    scene.add(stars);

    // Surgical Neon Bloom + Cinema Vignette & Grain
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.36,
      0.44,
      1.12,
    );
    composer.addPass(bloomPass);
    const cinemaPass = createCinemaGradePass({ vignette: 0.38, grain: 0.015 });
    composer.addPass(cinemaPass);
    composer.addPass(new OutputPass());

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const scrollState = { y: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onScroll = () => {
      const maxS = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      scrollState.targetY = Math.min(1, Math.max(0, window.scrollY / maxS));
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(getAdaptiveDpr(w));
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };
    onResize();
    window.addEventListener("resize", onResize);

    const timer = new THREE.Timer();
    timer.connect(document);

    let elapsed = 0;
    let nitroBlend = 0;
    let travel = 0;

    const goalBg = new THREE.Color();
    const goalPrim = new THREE.Color();
    const goalSec = new THREE.Color();
    const goalSun = new THREE.Color();

    const animate = () => {
      timer.update();
      if (!visGuard.isVisible()) return;
      const dt = Math.min(0.05, timer.getDelta());
      const motion = prefersReducedMotion ? 0.2 : 1;
      elapsed += dt * motion;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      scrollState.y += (scrollState.targetY - scrollState.y) * 0.06;

      nitroBlend = THREE.MathUtils.lerp(
        nitroBlend,
        nitroRef.current ? 1 : 0,
        0.08,
      );

      // Keep gentle engine rumble while nitro is active
      if (nitroRef.current && !prefersReducedMotion) {
        shakeRef.current.add(dt * 0.65);
      }

      // Live Neon Circuit Palette Transition
      const pal = CIRCUIT_PALETTES[circuitRef.current];
      goalBg.set(pal.bg);
      goalPrim.set(pal.primary);
      goalSec.set(pal.secondary);
      goalSun.set(pal.sun);

      bgColor.lerp(goalBg, 0.06);
      fog.color.lerp(goalBg, 0.06);
      highwayUniforms.uBg.value.lerp(goalBg, 0.06);
      highwayUniforms.uPrimary.value.lerp(goalPrim, 0.07);
      highwayUniforms.uSecondary.value.lerp(goalSec, 0.07);
      sunUniforms.uTop.value.lerp(goalSun, 0.07);
      sunUniforms.uBottom.value.lerp(goalSec, 0.07);
      gatePrimaryMat.color.lerp(goalPrim, 0.07);
      gatePrimaryMat.emissive.lerp(goalPrim, 0.07);
      gateSecondaryMat.color.lerp(goalSec, 0.07);
      gateSecondaryMat.emissive.lerp(goalSec, 0.07);
      neonMat.color.lerp(goalPrim, 0.08);
      neonMat.emissive.lerp(goalPrim, 0.08);
      underglowLight.color.lerp(goalPrim, 0.08);
      starBokeh.uniforms.uEdgeColor.value.lerp(goalPrim, 0.08);
      starBokeh.uniforms.uTime.value = elapsed;
      tickCinemaGrade(cinemaPass, elapsed);

      // Highway & Speed Gates Velocity (surges cleanly during Nitro Boost)
      const speed = (1 + nitroBlend * 1.45) * motion;
      travel += dt * 4.2 * speed;
      highwayUniforms.uTravel.value = travel;

      for (const gate of gates) {
        gate.position.z += dt * 16 * speed;
        if (gate.position.z > 10) {
          gate.position.z -= 66;
        }
      }

      // Stream warp star streaks
      const posAttr = starGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < starCount; i++) {
        let z = posAttr.getZ(i) + dt * 28 * speed;
        if (z > 8) z = -62;
        posAttr.setZ(i, z);
      }
      posAttr.needsUpdate = true;

      // AG-99 Interceptor Hover & Heroic 3/4 Banking Chase View
      const steerBank = -pointer.x * 0.26 * motion;
      const baseYaw = dirRef.current === "rtl" ? 0.34 : -0.34;
      craft.position.y = 0.28 + Math.sin(elapsed * 3.4) * 0.07;
      craft.position.x = THREE.MathUtils.lerp(
        craft.position.x,
        (dirRef.current === "rtl" ? -0.35 : 0.35) + pointer.x * 0.7 * motion,
        0.06,
      );
      hoverShadow.position.x = craft.position.x;
      hoverShadow.position.z = craft.position.z;
      craft.rotation.z = THREE.MathUtils.lerp(craft.rotation.z, steerBank, 0.08);
      craft.rotation.y = THREE.MathUtils.lerp(
        craft.rotation.y,
        baseYaw - pointer.x * 0.14 - scrollState.y * 0.45,
        0.06,
      );
      craft.rotation.x = THREE.MathUtils.lerp(
        craft.rotation.x,
        -0.04 * nitroBlend,
        0.08,
      );

      // Twin Afterburner Nitro Cones
      nitroCones.forEach((cone, i) => {
        const flicker = 1 + Math.sin(elapsed * 42 + i * 2) * 0.15;
        const len = (0.85 + nitroBlend * 1.45) * flicker;
        cone.scale.set(1 + nitroBlend * 0.25, len, 1 + nitroBlend * 0.25);
        cone.position.z = 2.4 + len * 0.45;
        const m = cone.material as THREE.MeshBasicMaterial;
        m.color.lerp(nitroBlend > 0.3 ? goalSec : goalPrim, 0.12);
      });

      // Camera FOV Punch (game-feel zoom punch on Nitro Boost!) + Trauma Shake
      const baseFov = window.innerWidth < 768 ? 50 : 42;
      const targetFov =
        prefersReducedMotion || reduceShakeRef.current
          ? baseFov
          : baseFov + nitroBlend * 11;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.09);
        camera.updateProjectionMatrix();
      }

      const shakeStrength =
        prefersReducedMotion || reduceShakeRef.current ? 0 : 0.7;
      const shake = shakeRef.current.step(dt, shakeStrength);

      const isDesktop = window.innerWidth >= 1024;
      const heroWeight = 1 - THREE.MathUtils.smoothstep(scrollState.y, 0.05, 0.32);
      const rtlSign = dirRef.current === "rtl" ? 1 : -1;
      const sideOffset = isDesktop ? rtlSign * 1.8 * heroWeight : 0;

      camera.position.set(
        (dirRef.current === "rtl" ? -1.1 : 1.1) + pointer.x * 0.45 * motion + shake.x,
        2.05 + pointer.y * 0.22 * motion - scrollState.y * 0.25 + shake.y,
        6.7 - nitroBlend * 0.55 - scrollState.y * 0.65,
      );
      camera.lookAt(sideOffset * 0.85, 0.48, -2.5);
      camera.rotation.z += shake.roll;

      composer.render();
    };

    renderer.setAnimationLoop(animate);

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      visGuard.dispose();
      metalPbr.dispose();
      disposeScene(scene);
      envTex.dispose();
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
