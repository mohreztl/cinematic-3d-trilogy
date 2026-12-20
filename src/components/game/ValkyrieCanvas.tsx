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
import { HitStopController, TraumaCameraShake } from "@/lib/game/juice";
import type { MechCoatId, MechStanceId } from "@/i18n/valkyrie";

interface ValkyrieCanvasProps {
  stance: MechStanceId;
  coat: MechCoatId;
  salvoCount: number;
  reduceShake: boolean;
  dir: "rtl" | "ltr";
}

const COAT_PALETTES: Record<
  MechCoatId,
  { primary: string; secondary: string; roughness: number; metalness: number }
> = {
  valkyrie: {
    primary: "#7e8fa6",
    secondary: "#18202c",
    roughness: 0.34,
    metalness: 0.62,
  },
  gunmetal: {
    primary: "#2a3340",
    secondary: "#11161f",
    roughness: 0.32,
    metalness: 0.88,
  },
  crimson: {
    primary: "#9e1c26",
    secondary: "#1a1f28",
    roughness: 0.28,
    metalness: 0.72,
  },
};

const STANCE_GLOW: Record<MechStanceId, string> = {
  assault: "#f59e0b",
  aegis: "#22d3ee",
  overdrive: "#ff4d2e",
};

// Custom GLSL Fresnel Hex Shield Shader (world-space Fresnel rim + animated scan bands)
const SHIELD_VERT = /* glsl */ `
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const SHIELD_FRAG = /* glsl */ `
  precision highp float;
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  varying vec2 vUv;

  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColor;

  void main() {
    vec3 n = normalize(vWorldNormal);
    vec3 v = normalize(vViewDir);
    float fresnel = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.6);

    // Subtle geometric lattice + vertical sweep scan
    float gx = abs(fract(vUv.x * 26.0) - 0.5);
    float gy = abs(fract(vUv.y * 14.0 + uTime * 0.14) - 0.5);
    float grid = 1.0 - smoothstep(0.41, 0.49, max(gx, gy));
    float scan = smoothstep(0.0, 0.18, sin(vUv.y * 12.0 - uTime * 3.2) * 0.5 + 0.5);

    float alpha = (fresnel * 0.85 + (1.0 - grid) * 0.22 + scan * 0.1) * uOpacity;
    vec3 col = uColor * (0.9 + fresnel * 1.45);
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.88));
  }
`;

export function ValkyrieCanvas({
  stance,
  coat,
  salvoCount,
  reduceShake,
  dir,
}: ValkyrieCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stanceRef = useRef<MechStanceId>(stance);
  const coatRef = useRef<MechCoatId>(coat);
  const reduceShakeRef = useRef<boolean>(reduceShake);
  const dirRef = useRef<"rtl" | "ltr">(dir);

  const shakeRef = useRef<TraumaCameraShake>(new TraumaCameraShake(1.5, 0.34, 0.032));
  const hitStopRef = useRef<HitStopController>(new HitStopController());
  const recoilRef = useRef<number>(0);
  const sparkBurstRef = useRef<number>(0);

  useEffect(() => {
    const changed = stanceRef.current !== stance;
    stanceRef.current = stance;
    if (changed) {
      shakeRef.current.triggerTier(stance === "overdrive" ? "large" : "medium");
      hitStopRef.current.trigger(stance === "overdrive" ? 0.09 : 0.05, 0.05);
      sparkBurstRef.current = 1.0;
    }
  }, [stance]);

  useEffect(() => {
    coatRef.current = coat;
  }, [coat]);

  useEffect(() => {
    reduceShakeRef.current = reduceShake;
  }, [reduceShake]);

  useEffect(() => {
    dirRef.current = dir;
  }, [dir]);

  useEffect(() => {
    if (salvoCount > 0) {
      shakeRef.current.triggerTier("large");
      hitStopRef.current.trigger(0.075, 0.04);
      recoilRef.current = 1.0;
      sparkBurstRef.current = 1.0;
    }
  }, [salvoCount]);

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

    const metalPbr = createBrushedMetalNormalMaps(
      renderer.capabilities.getMaxAnisotropy(),
      2,
      2,
    );
    const visGuard = createVisibilityPauseController();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#070b11");
    scene.fog = new THREE.FogExp2("#070b11", 0.036);

    const envTex = createPhotoStudioEnvironment(renderer, "aerospaceCool");
    scene.environment = envTex;
    scene.environmentIntensity = 0.88;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 2.35, 8.8);

    // Hangar Tactical Lighting Rig (high contrast, zero washed-out bloom)
    const hemi = new THREE.HemisphereLight("#9bc2f2", "#070b12", 0.45);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight("#e8f2ff", 1.8);
    keyLight.position.set(5, 9, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.bias = -0.0002;
    scene.add(keyLight);

    const rimCyan = new THREE.DirectionalLight("#22d3ee", 1.4);
    rimCyan.position.set(-7, 4, -5);
    scene.add(rimCyan);

    const accentPoint = new THREE.PointLight("#f59e0b", 6, 9, 2);
    accentPoint.position.set(0.5, 1.4, 2.6);
    scene.add(accentPoint);

    // Hangar Floor Platform & Gantry Rings
    const floorMat = new THREE.MeshStandardMaterial({
      color: "#0b111a",
      roughness: 0.32,
      metalness: 0.62,
    });
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 9.2, 0.3, 6), floorMat);
    floor.position.y = -1.65;
    floor.receiveShadow = true;
    scene.add(floor);

    // Grounded soft AO contact shadow + distant orbital hangar ribs for 18m scale
    const contactShadow = createContactShadowMesh(7.6, 0.88, -1.495);
    scene.add(contactShadow);

    const hangarRibMat = new THREE.MeshStandardMaterial({
      color: "#111824",
      normalMap: metalPbr.normalMap,
      roughnessMap: metalPbr.roughnessMap,
      roughness: 0.62,
      metalness: 0.78,
    });
    for (const [rx, rz] of [
      [-6.2, -5.8],
      [6.2, -5.8],
      [-4.6, -9.2],
      [4.6, -9.2],
    ]) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.68, 12, 0.95), hangarRibMat);
      rib.position.set(rx, 3.8, rz);
      rib.rotation.z = rx < 0 ? -0.08 : 0.08;
      scene.add(rib);
    }

    const gantryRingMat = new THREE.MeshStandardMaterial({
      color: "#f59e0b",
      emissive: "#f59e0b",
      emissiveIntensity: 1.5,
      roughness: 0.2,
      metalness: 0.8,
    });
    const hexRing = new THREE.Mesh(new THREE.RingGeometry(2.75, 2.86, 6), gantryRingMat);
    hexRing.rotation.x = -Math.PI / 2;
    hexRing.position.y = -1.49;
    scene.add(hexRing);

    const outerRing = new THREE.Mesh(
      new THREE.RingGeometry(3.8, 3.86, 6),
      new THREE.MeshBasicMaterial({
        color: "#22d3ee",
        transparent: true,
        opacity: 0.38,
      }),
    );
    outerRing.rotation.x = -Math.PI / 2;
    outerRing.position.y = -1.48;
    scene.add(outerRing);

    // =========================================================================
    // VALKYRIE MK-IV COMBAT WARFRAME (MULTI-PART CAD MECHA BUST & TORSO)
    // =========================================================================
    const mech = new THREE.Group();
    mech.position.y = 0.25;
    scene.add(mech);

    const armorMat = new THREE.MeshPhysicalMaterial({
      color: COAT_PALETTES.valkyrie.primary,
      normalMap: metalPbr.normalMap,
      normalScale: new THREE.Vector2(0.75, 0.75),
      roughnessMap: metalPbr.roughnessMap,
      roughness: COAT_PALETTES.valkyrie.roughness,
      metalness: COAT_PALETTES.valkyrie.metalness,
      clearcoat: 0.72,
      clearcoatRoughness: 0.16,
    });

    const frameMat = new THREE.MeshStandardMaterial({
      color: COAT_PALETTES.valkyrie.secondary,
      normalMap: metalPbr.normalMap,
      normalScale: new THREE.Vector2(0.9, 0.9),
      roughnessMap: metalPbr.roughnessMap,
      roughness: 0.36,
      metalness: 0.86,
    });

    const hydraulicMat = new THREE.MeshStandardMaterial({
      color: "#cbd5e1",
      roughness: 0.18,
      metalness: 0.96,
    });

    const emissiveMat = new THREE.MeshStandardMaterial({
      color: "#f59e0b",
      emissive: "#f59e0b",
      emissiveIntensity: 2.6,
      roughness: 0.15,
      metalness: 0.2,
    });

    // Armored Torso Core & Waist Hydraulic Spine
    const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.54, 1.3, 8), frameMat);
    spine.position.y = -0.35;
    mech.add(spine);

    for (const sx of [-0.46, 0.46]) {
      const piston = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 1.15, 16),
        hydraulicMat,
      );
      piston.position.set(sx, -0.35, 0.38);
      piston.rotation.z = sx > 0 ? -0.15 : 0.15;
      mech.add(piston);
    }

    // Angled Chest Armor Block (Layered Stealth Cockpit + Intake Vents)
    const chestMain = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.42, 1.32), frameMat);
    chestMain.position.set(0, 0.88, 0);
    chestMain.castShadow = true;
    mech.add(chestMain);

    // Sculpted side pectoral armor plates with seam gap showing dark frame underneath
    for (const side of [-1, 1]) {
      const pec = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.12, 0.42), armorMat);
      pec.position.set(side * 0.56, 0.94, 0.68);
      pec.rotation.y = side * -0.22;
      pec.rotation.x = -0.08;
      pec.castShadow = true;
      mech.add(pec);

      const intake = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.18), frameMat);
      intake.position.set(side * 0.64, 0.56, 0.86);
      intake.rotation.y = side * -0.22;
      mech.add(intake);
    }

    const chestProw = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 1.24, 6), armorMat);
    chestProw.position.set(0, 0.92, 0.54);
    chestProw.rotation.y = Math.PI / 6;
    chestProw.scale.set(1.05, 1, 0.75);
    chestProw.castShadow = true;
    mech.add(chestProw);

    // Central Arc Reactor Core + Rotating Containment Collar
    const reactorSocket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.52, 0.24, 24),
      frameMat,
    );
    reactorSocket.rotation.x = Math.PI / 2;
    reactorSocket.position.set(0, 0.96, 0.96);
    mech.add(reactorSocket);

    const reactorCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.18, 24),
      emissiveMat,
    );
    reactorCore.rotation.x = Math.PI / 2;
    reactorCore.position.set(0, 0.96, 1.02);
    mech.add(reactorCore);

    const reactorRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.41, 0.036, 12, 32),
      hydraulicMat,
    );
    reactorRing.position.set(0, 0.96, 1.07);
    mech.add(reactorRing);

    // Collar Armor Guards
    for (const side of [-1, 1]) {
      const collar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.52, 1.05), armorMat);
      collar.position.set(side * 0.72, 1.72, 0.05);
      collar.rotation.z = side * -0.24;
      mech.add(collar);
    }

    // Articulated Cybernetic Mecha Head + Armored Brow + V-Fin Antennae + Optical Visor
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 2.04, 0.14);
    mech.add(headGroup);

    const helmet = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.58, 0.86), armorMat);
    helmet.castShadow = true;
    headGroup.add(helmet);

    const faceplate = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.34, 0.16), frameMat);
    faceplate.position.set(0, -0.02, 0.4);
    headGroup.add(faceplate);

    const helmetCrest = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.32, 0.96), frameMat);
    helmetCrest.position.set(0, 0.34, -0.02);
    headGroup.add(helmetCrest);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 0.08), emissiveMat);
    visor.position.set(0, 0.04, 0.47);
    headGroup.add(visor);

    for (const side of [-1, 1]) {
      const vFin = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.08), hydraulicMat);
      vFin.position.set(side * 0.36, 0.38, 0.34);
      vFin.rotation.z = side * 0.42;
      vFin.rotation.y = side * -0.22;
      headGroup.add(vFin);
    }

    // Heavy Multi-Faceted Shoulder Pauldrons & Upper Arms
    const pauldrons: THREE.Group[] = [];
    for (const side of [-1, 1]) {
      const pGroup = new THREE.Group();
      pGroup.position.set(side * 1.56, 1.24, 0);
      mech.add(pGroup);
      pauldrons.push(pGroup);

      const shieldPlate = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 1.18, 1.48),
        armorMat,
      );
      shieldPlate.rotation.z = side * -0.26;
      shieldPlate.castShadow = true;
      pGroup.add(shieldPlate);

      const wingFin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.32, 0.86), frameMat);
      wingFin.position.set(side * 0.52, 0.18, -0.1);
      wingFin.rotation.z = side * -0.35;
      pGroup.add(wingFin);

      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.72, 0.16), emissiveMat);
      strip.position.set(side * 0.45, 0.08, 0.68);
      strip.rotation.z = side * -0.26;
      pGroup.add(strip);

      const upperArm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.24, 1.35, 10),
        frameMat,
      );
      upperArm.position.set(side * 0.05, -0.95, 0.08);
      pGroup.add(upperArm);

      const forearmGuard = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.92, 0.62),
        armorMat,
      );
      forearmGuard.position.set(side * 0.08, -1.35, 0.22);
      pGroup.add(forearmGuard);
    }

    // Twin Deployable Shoulder Electromagnetic Railguns (articulate + recoil!)
    const railgunPivots: THREE.Group[] = [];
    const railBarrels: THREE.Group[] = [];
    const muzzleFlashes: THREE.Mesh[] = [];

    for (const side of [-1, 1]) {
      const mount = new THREE.Group();
      mount.position.set(side * 1.05, 1.82, -0.58);
      mech.add(mount);
      railgunPivots.push(mount);

      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 1.35), frameMat);
      mount.add(housing);

      const barrelGroup = new THREE.Group();
      mount.add(barrelGroup);
      railBarrels.push(barrelGroup);

      // Twin parallel electromagnetic rails
      for (const railY of [-0.09, 0.09]) {
        const rail = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.07, 2.35),
          armorMat,
        );
        rail.position.set(0, railY, 1.05);
        barrelGroup.add(rail);
      }

      const plasmaCore = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.05, 2.1),
        emissiveMat,
      );
      plasmaCore.position.set(0, 0, 1.02);
      barrelGroup.add(plasmaCore);

      const flash = new THREE.Mesh(
        new THREE.ConeGeometry(0.22, 0.9, 12),
        new THREE.MeshBasicMaterial({
          color: "#fff3c4",
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      flash.rotation.x = Math.PI / 2;
      flash.position.set(0, 0, 2.55);
      barrelGroup.add(flash);
      muzzleFlashes.push(flash);
    }

    // Twin Dorsal Vernier Ion Thruster Pods + Animated Exhaust Plumes
    const plumes: THREE.Mesh[] = [];
    for (const side of [-1, 1]) {
      const thrusterPod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.36, 0.85, 16),
        frameMat,
      );
      thrusterPod.position.set(side * 0.72, 0.92, -0.95);
      thrusterPod.rotation.x = 0.55;
      mech.add(thrusterPod);

      const plume = new THREE.Mesh(
        new THREE.ConeGeometry(0.26, 1.85, 16, 1, true),
        new THREE.MeshBasicMaterial({
          color: "#22d3ee",
          transparent: true,
          opacity: 0.45,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      plume.position.set(side * 0.72, 0.2, -1.65);
      plume.rotation.x = -Math.PI + 0.55;
      mech.add(plume);
      plumes.push(plume);
    }

    // Custom GLSL Fresnel Hexagonal Aegis Energy Shield Dome
    const shieldUniforms = {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uColor: { value: new THREE.Color("#22d3ee") },
    };
    const shieldDome = new THREE.Mesh(
      new THREE.IcosahedronGeometry(3.05, 4),
      new THREE.ShaderMaterial({
        vertexShader: SHIELD_VERT,
        fragmentShader: SHIELD_FRAG,
        uniforms: shieldUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    shieldDome.position.set(0, 0.75, 0);
    mech.add(shieldDome);

    // Hangar Floating Orbital Sparks
    const sparkCount = 180;
    const sparkPos = new Float32Array(sparkCount * 3);
    const sparkVel = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      sparkPos[i * 3] = (Math.random() - 0.5) * 10;
      sparkPos[i * 3 + 1] = Math.random() * 6 - 1.5;
      sparkPos[i * 3 + 2] = (Math.random() - 0.5) * 8;
      sparkVel[i * 3] = (Math.random() - 0.5) * 0.4;
      sparkVel[i * 3 + 1] = 0.25 + Math.random() * 0.7;
      sparkVel[i * 3 + 2] = (Math.random() - 0.5) * 0.4;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
    attachBokehAttributes(sparkGeo, sparkCount, 0.14, 0.38);
    const sparkBokeh = createSoftBokehMaterial({
      coreColor: "#fef3c7",
      edgeColor: "#f59e0b",
      scale: 210,
      opacity: 0.88,
    });
    const sparks = new THREE.Points(sparkGeo, sparkBokeh.material);
    scene.add(sparks);

    // Surgical Post-Processing Bloom + Cinema Vignette/Film Grain
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.22,
      0.38,
      1.48,
    );
    composer.addPass(bloomPass);
    const cinemaPass = createCinemaGradePass({ vignette: 0.38, grain: 0.016 });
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
      camera.fov = w < 768 ? 46 : 38;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(getAdaptiveDpr(w));
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };
    onResize();
    window.addEventListener("resize", onResize);

    const timer = new THREE.Timer();
    timer.connect(document);

    let simTime = 0;
    const goalArmor = new THREE.Color();
    const goalFrame = new THREE.Color();
    const goalGlow = new THREE.Color();

    const animate = () => {
      timer.update();
      if (!visGuard.isVisible()) return;
      const realDt = Math.min(0.05, timer.getDelta());
      const timeScale = hitStopRef.current.getTimeScale();
      const simDt = realDt * timeScale;
      const motion = prefersReducedMotion ? 0.2 : 1;
      simTime += simDt * motion;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      scrollState.y += (scrollState.targetY - scrollState.y) * 0.06;

      // Live armor coat transition
      const pal = COAT_PALETTES[coatRef.current];
      armorMat.color.lerp(goalArmor.set(pal.primary), 0.07);
      armorMat.roughness = THREE.MathUtils.lerp(armorMat.roughness, pal.roughness, 0.07);
      armorMat.metalness = THREE.MathUtils.lerp(armorMat.metalness, pal.metalness, 0.07);
      frameMat.color.lerp(goalFrame.set(pal.secondary), 0.07);

      // Live combat stance glow & animation
      const st = stanceRef.current;
      goalGlow.set(STANCE_GLOW[st]);
      emissiveMat.color.lerp(goalGlow, 0.08);
      emissiveMat.emissive.lerp(goalGlow, 0.08);
      gantryRingMat.color.lerp(goalGlow, 0.08);
      gantryRingMat.emissive.lerp(goalGlow, 0.08);
      accentPoint.color.lerp(goalGlow, 0.08);

      // Recoil decay (runs smoothly even right after hit-stop ends)
      recoilRef.current = Math.max(0, recoilRef.current - realDt * 3.8);
      sparkBurstRef.current = Math.max(0, sparkBurstRef.current - realDt * 1.9);

      // Railgun elevation & recoil kickback
      const gunPitch = st === "assault" ? 0.06 : st === "overdrive" ? -0.04 : -0.48;
      railgunPivots.forEach((pivot, i) => {
        pivot.rotation.x = THREE.MathUtils.lerp(pivot.rotation.x, gunPitch, 0.09);
        railBarrels[i].position.z = -recoilRef.current * 0.45;
        const flashMat = muzzleFlashes[i].material as THREE.MeshBasicMaterial;
        flashMat.opacity = recoilRef.current > 0.55 ? (recoilRef.current - 0.55) * 2.1 : 0;
      });

      // Pauldron overdrive wing flare
      pauldrons.forEach((p, idx) => {
        const side = idx === 0 ? -1 : 1;
        const targetSpread = st === "overdrive" ? 1.72 : 1.56;
        p.position.x = THREE.MathUtils.lerp(p.position.x, side * targetSpread, 0.08);
      });

      // Fresnel Aegis Shield opacity
      shieldUniforms.uTime.value = simTime;
      const targetShield = st === "aegis" ? 0.95 : 0;
      shieldUniforms.uOpacity.value = THREE.MathUtils.lerp(
        shieldUniforms.uOpacity.value,
        targetShield,
        0.09,
      );
      shieldDome.visible = shieldUniforms.uOpacity.value > 0.01;
      shieldDome.rotation.y = simTime * 0.25;

      // Dorsal thruster plumes
      const plumeScale = st === "overdrive" ? 1.55 : st === "assault" ? 0.95 : 0.6;
      plumes.forEach((plume, i) => {
        const pulse = 1 + Math.sin(simTime * 22 + i * 2) * 0.12;
        plume.scale.set(1, plumeScale * pulse, 1);
        const pMat = plume.material as THREE.MeshBasicMaterial;
        pMat.color.lerp(goalGlow, 0.1);
        pMat.opacity = st === "overdrive" ? 0.85 : 0.42;
      });

      // Warframe idle breathing hover & heroic 3/4 stance
      mech.position.y = 0.15 + Math.sin(simTime * 1.4) * 0.08;
      const baseTurn = dirRef.current === "rtl" ? 0.36 : -0.36;
      mech.rotation.y =
        baseTurn + Math.sin(simTime * 0.32) * 0.14 + pointer.x * 0.22 - scrollState.y * 0.45;
      headGroup.rotation.y = THREE.MathUtils.lerp(
        headGroup.rotation.y,
        pointer.x * 0.35,
        0.08,
      );
      reactorRing.rotation.z = simTime * (st === "overdrive" ? 3.2 : 1.1);

      // Update floating orbital sparks
      const posAttr = sparkGeo.getAttribute("position") as THREE.BufferAttribute;
      const speedMult = 1 + sparkBurstRef.current * 4.5 + (st === "overdrive" ? 1.4 : 0);
      for (let i = 0; i < sparkCount; i++) {
        let x = posAttr.getX(i) + sparkVel[i * 3] * simDt * speedMult;
        let y = posAttr.getY(i) + sparkVel[i * 3 + 1] * simDt * speedMult;
        let z = posAttr.getZ(i) + sparkVel[i * 3 + 2] * simDt * speedMult;
        if (y > 4.8) {
          y = -1.5;
          x = (Math.random() - 0.5) * 8;
          z = (Math.random() - 0.5) * 6;
        }
        posAttr.setXYZ(i, x, y, z);
      }
      posAttr.needsUpdate = true;
      sparkBokeh.uniforms.uTime.value = simTime;
      sparkBokeh.uniforms.uEdgeColor.value.lerp(goalGlow, 0.08);
      tickCinemaGrade(cinemaPass, simTime);

      // Trauma camera shake (decays in REAL unscaled time!)
      const shakeStrength =
        prefersReducedMotion || reduceShakeRef.current ? 0 : 0.78;
      const shake = shakeRef.current.step(realDt, shakeStrength);

      const isDesktop = window.innerWidth >= 1024;
      const heroWeight = 1 - THREE.MathUtils.smoothstep(scrollState.y, 0.05, 0.32);
      const rtlSign = dirRef.current === "rtl" ? 1 : -1;
      const sideOffset = isDesktop ? rtlSign * 1.85 * heroWeight : 0;

      camera.position.set(
        pointer.x * 0.55 * motion + shake.x,
        1.55 + pointer.y * 0.32 * motion - scrollState.y * 0.4 + shake.y,
        8.6 - scrollState.y * 0.9,
      );
      camera.lookAt(sideOffset, 0.85, 0);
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
