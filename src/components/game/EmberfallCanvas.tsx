"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { disposeScene } from "@/lib/three/dispose";
import { createPhotoStudioEnvironment } from "@/lib/three/studioEnv";
import { HitStopController, TraumaCameraShake } from "@/lib/game/juice";
import type { RelicInfusionId } from "@/i18n/emberfall";

interface EmberfallCanvasProps {
  infusion: RelicInfusionId;
  strikeCount: number;
  reduceShake: boolean;
  dir: "rtl" | "ltr";
}

const INFUSION_PALETTES: Record<
  RelicInfusionId,
  { core: string; edge: string; bg: string; ambient: string }
> = {
  ember: {
    core: "#fbbf24",
    edge: "#f97316",
    bg: "#0c0706",
    ambient: "#451a03",
  },
  frostflame: {
    core: "#e0f2fe",
    edge: "#38bdf8",
    bg: "#060b12",
    ambient: "#082f49",
  },
  void: {
    core: "#f3e8ff",
    edge: "#a855f7",
    bg: "#0a0612",
    ambient: "#2e1065",
  },
};

// Custom GLSL Molten Runic Blade Channel Shader (flowing heat vein + ignition wave)
const RUNE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RUNE_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uPulse;
  uniform vec3 uCoreColor;
  uniform vec3 uEdgeColor;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    float n = noise(vec2(vUv.x * 6.0, vUv.y * 18.0 - uTime * 1.1));
    // Geometric carved rune bars down the fuller center
    float centerBand = 1.0 - smoothstep(0.18, 0.48, abs(vUv.x - 0.5));
    float glyph = smoothstep(0.32, 0.72, sin(vUv.y * 42.0) * 0.5 + 0.5);
    float wave = smoothstep(0.25, 0.95, sin(vUv.y * 9.0 - uTime * 2.8) * 0.5 + 0.5);

    float intensity = centerBand * (0.45 + 0.55 * n) * (0.55 + 0.45 * glyph) * (0.8 + wave * 0.55 + uPulse * 1.8);
    vec3 col = mix(uEdgeColor, uCoreColor, clamp(intensity, 0.0, 1.0));
    float alpha = clamp(intensity * 1.25, 0.0, 1.0);
    gl_FragColor = vec4(col * (1.2 + uPulse * 1.5), alpha);
  }
`;

export function EmberfallCanvas({
  infusion,
  strikeCount,
  reduceShake,
  dir,
}: EmberfallCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const infusionRef = useRef<RelicInfusionId>(infusion);
  const reduceShakeRef = useRef<boolean>(reduceShake);
  const dirRef = useRef<"rtl" | "ltr">(dir);

  const shakeRef = useRef<TraumaCameraShake>(new TraumaCameraShake(1.35, 0.32, 0.03));
  const hitStopRef = useRef<HitStopController>(new HitStopController());
  const pulseRef = useRef<number>(0);

  useEffect(() => {
    const changed = infusionRef.current !== infusion;
    infusionRef.current = infusion;
    if (changed) {
      shakeRef.current.triggerTier("medium");
      hitStopRef.current.trigger(0.06, 0.05);
      pulseRef.current = 1.0;
    }
  }, [infusion]);

  useEffect(() => {
    reduceShakeRef.current = reduceShake;
  }, [reduceShake]);

  useEffect(() => {
    dirRef.current = dir;
  }, [dir]);

  useEffect(() => {
    if (strikeCount > 0) {
      shakeRef.current.triggerTier("large");
      hitStopRef.current.trigger(0.09, 0.04);
      pulseRef.current = 1.35;
    }
  }, [strikeCount]);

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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgColor = new THREE.Color(INFUSION_PALETTES.ember.bg);
    scene.background = bgColor;
    const fog = new THREE.FogExp2(INFUSION_PALETTES.ember.bg, 0.048);
    scene.fog = fog;

    const envTex = createPhotoStudioEnvironment(renderer, "horologyGold");
    scene.environment = envTex;
    scene.environmentIntensity = 1.1;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 2.2, 7.6);

    // Cathedral Ember Lighting Rig
    const hemi = new THREE.HemisphereLight("#ffedd5", "#120907", 0.55);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight("#fff1d6", 2.3);
    keyLight.position.set(4, 9, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.bias = -0.0002;
    scene.add(keyLight);

    const shrineGlow = new THREE.PointLight("#f97316", 42, 14, 1.8);
    shrineGlow.position.set(0, 0.4, 0.8);
    scene.add(shrineGlow);

    const crownGlow = new THREE.PointLight("#fbbf24", 26, 10, 2);
    crownGlow.position.set(0, 3.3, 0.4);
    scene.add(crownGlow);

    // =========================================================================
    // SHRINE OF THE CINDER CROWN: BASALT ALTAR + RUNIC GREATSWORD + CROWN
    // =========================================================================
    const shrine = new THREE.Group();
    shrine.position.y = -1.18;
    scene.add(shrine);

    const basaltMat = new THREE.MeshStandardMaterial({
      color: "#1b1817",
      roughness: 0.84,
      metalness: 0.16,
      flatShading: true,
    });

    const forgedSteelMat = new THREE.MeshPhysicalMaterial({
      color: "#363332",
      roughness: 0.24,
      metalness: 0.94,
      clearcoat: 0.45,
      clearcoatRoughness: 0.2,
    });

    const blackenedGoldMat = new THREE.MeshStandardMaterial({
      color: "#b88946",
      roughness: 0.3,
      metalness: 0.92,
    });

    const magmaMat = new THREE.MeshStandardMaterial({
      color: "#fbbf24",
      emissive: "#f97316",
      emissiveIntensity: 2.8,
      roughness: 0.2,
      metalness: 0.1,
    });

    // Ash Floor & Stepped Circular Cathedral Plinth
    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(10, 10.5, 0.4, 32),
      new THREE.MeshStandardMaterial({
        color: "#0e0a09",
        roughness: 0.92,
        metalness: 0.08,
      }),
    );
    floor.position.y = -1.1;
    floor.receiveShadow = true;
    shrine.add(floor);

    const altarBase = new THREE.Mesh(
      new THREE.CylinderGeometry(2.1, 2.65, 0.55, 7),
      basaltMat,
    );
    altarBase.position.y = -0.65;
    altarBase.castShadow = true;
    altarBase.receiveShadow = true;
    shrine.add(altarBase);

    const altarCore = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.48, 0.95, 7),
      basaltMat,
    );
    altarCore.position.y = -0.1;
    altarCore.castShadow = true;
    shrine.add(altarCore);

    // Jagged obsidian fissure boulders ringing the embedded blade
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + 0.3;
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.45 + (i % 2) * 0.14, 0),
        basaltMat,
      );
      rock.position.set(Math.cos(ang) * 0.95, 0.12, Math.sin(ang) * 0.95);
      rock.rotation.set(i * 0.7, ang, i * 0.4);
      rock.scale.set(1.15, 0.75, 0.9);
      shrine.add(rock);
    }

    // Glowing Lava/Relic Crack Ring inside the Basalt Altar
    const fissureRing = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 1.05, 12),
      magmaMat,
    );
    fissureRing.rotation.x = -Math.PI / 2;
    fissureRing.position.y = 0.39;
    shrine.add(fissureRing);

    // Shockwave Ring (expands outward on Forge Strike)
    const shockwaveMat = new THREE.MeshBasicMaterial({
      color: "#f97316",
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const shockwaveRing = new THREE.Mesh(
      new THREE.RingGeometry(0.75, 0.95, 48),
      shockwaveMat,
    );
    shockwaveRing.rotation.x = -Math.PI / 2;
    shockwaveRing.position.y = 0.44;
    shrine.add(shockwaveRing);

    // Sculpted Runic Greatsword Group (plunged at slight heroic angle)
    const swordGroup = new THREE.Group();
    swordGroup.position.set(0, 0.15, 0);
    swordGroup.rotation.z = -0.06;
    shrine.add(swordGroup);

    // Tapered Double-Edged Broad Blade (diamond cross-section)
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0.12);
    bladeShape.lineTo(0.27, 0);
    bladeShape.lineTo(0, -0.12);
    bladeShape.lineTo(-0.27, 0);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 2.35,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    bladeGeo.rotateX(-Math.PI / 2);
    const bladeMesh = new THREE.Mesh(bladeGeo, forgedSteelMat);
    bladeMesh.position.y = 0.05;
    bladeMesh.castShadow = true;
    swordGroup.add(bladeMesh);

    // Glowing GLSL Molten Rune Strip down both faces of the blade fuller
    const runeUniforms = {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uCoreColor: { value: new THREE.Color(INFUSION_PALETTES.ember.core) },
      uEdgeColor: { value: new THREE.Color(INFUSION_PALETTES.ember.edge) },
    };
    const runeMat = new THREE.ShaderMaterial({
      vertexShader: RUNE_VERT,
      fragmentShader: RUNE_FRAG,
      uniforms: runeUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });

    for (const faceZ of [0.135, -0.135]) {
      const runePlane = new THREE.Mesh(
        new THREE.PlaneGeometry(0.18, 2.05),
        runeMat,
      );
      runePlane.position.set(0, 1.28, faceZ);
      swordGroup.add(runePlane);
    }

    // Ornate Dragon-Wing Crossguard + Runestone Gem
    const guardCenter = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.26, 0.34),
      blackenedGoldMat,
    );
    guardCenter.position.y = 2.48;
    swordGroup.add(guardCenter);

    for (const side of [-1, 1]) {
      const wing = new THREE.Mesh(
        new THREE.BoxGeometry(0.72, 0.14, 0.2),
        blackenedGoldMat,
      );
      wing.position.set(side * 0.5, 2.54, 0);
      wing.rotation.z = side * 0.28;
      swordGroup.add(wing);

      const barb = new THREE.Mesh(
        new THREE.ConeGeometry(0.08, 0.32, 6),
        forgedSteelMat,
      );
      barb.position.set(side * 0.88, 2.68, 0);
      barb.rotation.z = side * -0.95;
      swordGroup.add(barb);
    }

    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), magmaMat);
    gem.position.set(0, 2.48, 0.18);
    swordGroup.add(gem);

    // Ribbed Hilt Grip & Pommel
    const grip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.095, 0.78, 16),
      new THREE.MeshStandardMaterial({
        color: "#291c18",
        roughness: 0.78,
        metalness: 0.15,
      }),
    );
    grip.position.y = 2.98;
    swordGroup.add(grip);

    const pommel = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.18, 0),
      blackenedGoldMat,
    );
    pommel.position.y = 3.45;
    swordGroup.add(pommel);

    // Levitating Shattered Iron Crown of Cinders (orbiting above hilt!)
    const crownGroup = new THREE.Group();
    crownGroup.position.set(0, 3.85, 0);
    shrine.add(crownGroup);

    const crownBand = new THREE.Mesh(
      new THREE.TorusGeometry(0.74, 0.06, 12, 32),
      blackenedGoldMat,
    );
    crownBand.rotation.x = Math.PI / 2;
    crownGroup.add(crownBand);

    const crownSpireCount = 9;
    const crownShards: THREE.Mesh[] = [];
    for (let i = 0; i < crownSpireCount; i++) {
      const a = (i / crownSpireCount) * Math.PI * 2;
      const heightVar = i % 3 === 0 ? 0.56 : 0.36;
      const spire = new THREE.Mesh(
        new THREE.ConeGeometry(0.08, heightVar, 5),
        i % 3 === 0 ? blackenedGoldMat : forgedSteelMat,
      );
      spire.position.set(Math.cos(a) * 0.74, heightVar * 0.5, Math.sin(a) * 0.74);
      spire.rotation.z = -Math.cos(a) * 0.14;
      spire.rotation.x = Math.sin(a) * 0.14;
      crownGroup.add(spire);
      crownShards.push(spire);
    }

    // Rising Molten Ember & Ash Vortex (240 particles)
    const emberCount = 240;
    const emberPos = new Float32Array(emberCount * 3);
    const emberPhase = new Float32Array(emberCount);
    for (let i = 0; i < emberCount; i++) {
      const r = 0.6 + Math.random() * 4.2;
      const a = Math.random() * Math.PI * 2;
      emberPos[i * 3] = Math.cos(a) * r;
      emberPos[i * 3 + 1] = Math.random() * 6.5 - 1.2;
      emberPos[i * 3 + 2] = Math.sin(a) * r;
      emberPhase[i] = Math.random() * Math.PI * 2;
    }
    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute("position", new THREE.BufferAttribute(emberPos, 3));
    const emberMat = new THREE.PointsMaterial({
      color: "#f97316",
      size: 0.068,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const embers = new THREE.Points(emberGeo, emberMat);
    scene.add(embers);

    // Surgical Bloom
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.3,
      0.42,
      1.22,
    );
    composer.addPass(bloomPass);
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
      camera.fov = w < 768 ? 46 : 38;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };
    onResize();
    window.addEventListener("resize", onResize);

    const timer = new THREE.Timer();
    timer.connect(document);

    let simTime = 0;
    const goalCore = new THREE.Color();
    const goalEdge = new THREE.Color();
    const goalBg = new THREE.Color();

    const animate = () => {
      timer.update();
      const realDt = Math.min(0.05, timer.getDelta());
      const timeScale = hitStopRef.current.getTimeScale();
      const simDt = realDt * timeScale;
      const motion = prefersReducedMotion ? 0.2 : 1;
      simTime += simDt * motion;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      scrollState.y += (scrollState.targetY - scrollState.y) * 0.06;

      // Live Relic Infusion Palette Morph
      const pal = INFUSION_PALETTES[infusionRef.current];
      goalCore.set(pal.core);
      goalEdge.set(pal.edge);
      goalBg.set(pal.bg);

      bgColor.lerp(goalBg, 0.06);
      fog.color.lerp(goalBg, 0.06);
      runeUniforms.uCoreColor.value.lerp(goalCore, 0.08);
      runeUniforms.uEdgeColor.value.lerp(goalEdge, 0.08);
      magmaMat.color.lerp(goalCore, 0.08);
      magmaMat.emissive.lerp(goalEdge, 0.08);
      shrineGlow.color.lerp(goalEdge, 0.08);
      crownGlow.color.lerp(goalCore, 0.08);
      emberMat.color.lerp(goalEdge, 0.08);
      shockwaveMat.color.lerp(goalEdge, 0.1);

      // Decay ignition forge pulse in real time
      pulseRef.current = Math.max(0, pulseRef.current - realDt * 1.6);
      runeUniforms.uTime.value = simTime;
      runeUniforms.uPulse.value = pulseRef.current;

      // Shockwave expansion & blade slam impact pop
      const pNorm = Math.min(1, pulseRef.current);
      if (pNorm > 0.01) {
        const s = 1 + (1 - pNorm) * 4.8;
        shockwaveRing.scale.set(s, s, 1);
        shockwaveMat.opacity = pNorm * 0.85;
      } else {
        shockwaveMat.opacity = 0;
      }
      swordGroup.position.y = 0.15 - Math.sin(pNorm * Math.PI) * 0.12;
      shrineGlow.intensity = 42 + pulseRef.current * 68;

      // Levitating Shattered Crown rotation & mystic bob
      crownGroup.rotation.y = simTime * 0.35;
      crownGroup.position.y = 3.88 + Math.sin(simTime * 1.45) * 0.14 + pNorm * 0.25;
      crownGroup.rotation.x = Math.sin(simTime * 0.9) * 0.08;
      crownShards.forEach((s, i) => {
        s.position.y =
          (i % 3 === 0 ? 0.28 : 0.18) + Math.sin(simTime * 2.2 + i) * 0.035;
      });

      // Swirl rising embers
      const posAttr = emberGeo.getAttribute("position") as THREE.BufferAttribute;
      const surge = 1 + pulseRef.current * 3.8;
      for (let i = 0; i < emberCount; i++) {
        let x = posAttr.getX(i);
        let y = posAttr.getY(i);
        let z = posAttr.getZ(i);
        const angle = Math.atan2(z, x) + simDt * 0.28 * surge;
        const radius = Math.hypot(x, z);
        x = Math.cos(angle) * radius;
        z = Math.sin(angle) * radius;
        y += simDt * (0.65 + 0.35 * Math.sin(emberPhase[i])) * surge;
        if (y > 5.4) {
          y = -1.2;
        }
        posAttr.setXYZ(i, x, y, z);
      }
      posAttr.needsUpdate = true;

      // Trauma camera shake (unscaled time decay)
      const shakeStrength =
        prefersReducedMotion || reduceShakeRef.current ? 0 : 0.78;
      const shake = shakeRef.current.step(realDt, shakeStrength);

      const isDesktop = window.innerWidth >= 1024;
      const heroWeight = 1 - THREE.MathUtils.smoothstep(scrollState.y, 0.05, 0.32);
      const rtlSign = dirRef.current === "rtl" ? 1 : -1;
      const sideOffset = isDesktop ? rtlSign * 1.75 * heroWeight : 0;

      shrine.rotation.y = pointer.x * 0.25 - scrollState.y * 0.65;

      camera.position.set(
        pointer.x * 0.5 * motion + shake.x,
        1.7 + pointer.y * 0.3 * motion - scrollState.y * 0.35 + shake.y,
        8.25 - scrollState.y * 0.85,
      );
      camera.lookAt(sideOffset, 1.15, 0);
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
