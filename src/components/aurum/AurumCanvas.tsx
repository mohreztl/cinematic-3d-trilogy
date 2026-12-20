"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import type { PressingId, TurntableSpeedId } from "@/i18n/aurum";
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
  createVinylRecordTexture,
  createWalnutTextures,
} from "@/lib/three/textures";

interface AurumCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  speedMode: TurntableSpeedId;
  pressingId: PressingId;
  dir: "rtl" | "ltr";
}

const PRESSING_VISUALS: Record<
  PressingId,
  { labelHex: string; waveHex: string; tag: string }
> = {
  tehran: { labelHex: "#d99b43", waveHex: "#e6b468", tag: "TEHRAN NOCTURNE" },
  vienna: { labelHex: "#a8443a", waveHex: "#ff7e57", tag: "VIENNA QUARTET" },
  andalus: { labelHex: "#3e8b7c", waveHex: "#62d4be", tag: "GRANADA OUD" },
};

export function AurumCanvas({
  scrollProgressRef,
  speedMode,
  pressingId,
  dir,
}: AurumCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const speedRef = useRef<TurntableSpeedId>(speedMode);
  const pressingRef = useRef<PressingId>(pressingId);
  const dirRef = useRef<"rtl" | "ltr">(dir);
  const vinylMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  useEffect(() => {
    speedRef.current = speedMode;
  }, [speedMode]);

  useEffect(() => {
    pressingRef.current = pressingId;
  }, [pressingId]);

  useEffect(() => {
    dirRef.current = dir;
  }, [dir]);

  // Swap vinyl center label texture live when user selects a pressing
  useEffect(() => {
    const mat = vinylMatRef.current;
    if (!mat) return;
    const cfg = PRESSING_VISUALS[pressingId];
    const next = createVinylRecordTexture(cfg.labelHex, cfg.tag);
    const prevMap = mat.map;
    const prevBump = mat.bumpMap;
    mat.map = next.map;
    mat.bumpMap = next.bumpMap;
    mat.needsUpdate = true;
    if (prevMap) prevMap.dispose();
    if (prevBump) prevBump.dispose();
  }, [pressingId]);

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
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const visGuard = createVisibilityPauseController();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0e0d0c");
    scene.fog = new THREE.FogExp2("#0e0d0c", 0.036);

    const studioEnv = createPhotoStudioEnvironment(renderer, "warmChrome");
    scene.environment = studioEnv;
    scene.environmentIntensity = 1.05;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 90);
    camera.position.set(5.4, 4.1, 7.6);

    // Warm analog studio lighting rig
    const hemi = new THREE.HemisphereLight("#ffe8c8", "#131110", 0.65);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight("#fff1dc", 2.8);
    keyLight.position.set(6, 10, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.bias = -0.0002;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const warmRim = new THREE.DirectionalLight("#ff9854", 1.25);
    warmRim.position.set(-7, 4, -6);
    scene.add(warmRim);

    const valveLight = new THREE.PointLight("#ff7a38", 16, 10, 2);
    valveLight.position.set(-1.6, 1.45, -1.65);
    scene.add(valveLight);

    // Studio acoustic table + custom GLSL harmonic ring wave field
    const studioFloor = new THREE.Mesh(
      new THREE.CircleGeometry(22, 64),
      new THREE.MeshStandardMaterial({
        color: "#121110",
        roughness: 0.42,
        metalness: 0.25,
      }),
    );
    studioFloor.rotation.x = -Math.PI / 2;
    studioFloor.position.y = -0.68;
    studioFloor.receiveShadow = true;
    scene.add(studioFloor);

    const waveFieldMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uEnergy: { value: 1.0 },
        uColor: { value: new THREE.Color(PRESSING_VISUALS.tehran.waveHex) },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uEnergy;
        uniform vec3 uColor;
        varying vec2 vUv;

        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float angle = atan(p.y, p.x);

          float harmonic = sin(angle * 6.0 + uTime * 1.4) * 0.025 * uEnergy
                         + cos(angle * 12.0 - uTime * 2.1) * 0.012 * uEnergy;
          float rings = sin((r + harmonic) * 34.0 - uTime * (2.6 * uEnergy + 0.3));
          float lines = smoothstep(0.84, 0.99, rings);

          float radialMask = smoothstep(0.28, 0.42, r) * smoothstep(1.0, 0.52, r);
          float alpha = lines * radialMask * (0.14 + 0.34 * uEnergy);
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });
    const waveField = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 16),
      waveFieldMat,
    );
    waveField.rotation.x = -Math.PI / 2;
    waveField.position.y = -0.66;
    scene.add(waveField);

    // =========================================================================
    // AURUM REFERENCE-01 TURNTABLE ASSEMBLY
    // =========================================================================
    const deckGroup = new THREE.Group();
    scene.add(deckGroup);

    const walnutTex = createWalnutTextures(maxAnisotropy);
    const metalTex = createBrushedMetalTextures(maxAnisotropy);

    const walnutMat = new THREE.MeshStandardMaterial({
      map: walnutTex.map,
      bumpMap: walnutTex.bumpMap,
      bumpScale: 0.02,
      roughnessMap: walnutTex.roughnessMap,
      roughness: 0.48,
      metalness: 0.06,
    });

    const gunmetalMat = new THREE.MeshStandardMaterial({
      color: "#22201e",
      metalness: 0.82,
      roughness: 0.28,
      bumpMap: metalTex.bumpMap,
      bumpScale: 0.01,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: "#e0b46a",
      metalness: 0.95,
      roughness: 0.2,
      bumpMap: metalTex.bumpMap,
      bumpScale: 0.012,
      roughnessMap: metalTex.roughnessMap,
    });

    const carbonArmMat = new THREE.MeshStandardMaterial({
      color: "#1a1c1f",
      metalness: 0.55,
      roughness: 0.26,
    });

    // 1. Main Layered Walnut & Machined Gunmetal Plinth
    const plinthWalnut = new THREE.Mesh(
      new THREE.BoxGeometry(6.2, 0.48, 4.7),
      walnutMat,
    );
    plinthWalnut.position.y = 0.05;
    plinthWalnut.castShadow = true;
    plinthWalnut.receiveShadow = true;
    deckGroup.add(plinthWalnut);

    const plinthTopPlate = new THREE.Mesh(
      new THREE.BoxGeometry(5.96, 0.14, 4.46),
      gunmetalMat,
    );
    plinthTopPlate.position.y = 0.34;
    plinthTopPlate.castShadow = true;
    plinthTopPlate.receiveShadow = true;
    deckGroup.add(plinthTopPlate);

    // Machined brass trim strip inset around plinth waist
    const waistTrim = new THREE.Mesh(
      new THREE.BoxGeometry(6.24, 0.045, 4.74),
      brassMat,
    );
    waistTrim.position.y = 0.06;
    deckGroup.add(waistTrim);

    // 4 Machined Brass Magnetic Isolation Cones
    const conePositions: [number, number][] = [
      [-2.6, -1.9],
      [2.6, -1.9],
      [-2.6, 1.9],
      [2.6, 1.9],
    ];
    for (const [cx, cz] of conePositions) {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.28, 0.48, 28),
        brassMat,
      );
      cone.rotation.x = Math.PI;
      cone.position.set(cx, -0.42, cz);
      cone.castShadow = true;
      deckGroup.add(cone);

      const puck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.34, 0.07, 28),
        gunmetalMat,
      );
      puck.position.set(cx, -0.64, cz);
      deckGroup.add(puck);
    }

    // 2. Magnetic Levitation Sub-Platter Air Gap Glow + 18.4 kg Solid Brass Platter
    const magGlowRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.025, 12, 64),
      new THREE.MeshStandardMaterial({
        color: "#ffbe6b",
        emissive: "#e0b46a",
        emissiveIntensity: 1.9,
        roughness: 0.2,
      }),
    );
    magGlowRing.rotation.x = Math.PI / 2;
    magGlowRing.position.set(-0.55, 0.44, 0.22);
    deckGroup.add(magGlowRing);

    const platterGroup = new THREE.Group();
    platterGroup.position.set(-0.55, 0.72, 0.22);
    deckGroup.add(platterGroup);

    const brassPlatter = new THREE.Mesh(
      new THREE.CylinderGeometry(1.88, 1.92, 0.42, 72),
      brassMat,
    );
    brassPlatter.castShadow = true;
    brassPlatter.receiveShadow = true;
    platterGroup.add(brassPlatter);

    // Precision Strobe Groove Band around Brass Platter Perimeter
    const strobeBand = new THREE.Mesh(
      new THREE.CylinderGeometry(1.925, 1.925, 0.06, 72, 1, true),
      gunmetalMat,
    );
    platterGroup.add(strobeBand);

    // 180g Audiophile Vinyl LP
    const initialVinyl = createVinylRecordTexture(
      PRESSING_VISUALS[pressingRef.current].labelHex,
      PRESSING_VISUALS[pressingRef.current].tag,
    );
    const vinylTopMat = new THREE.MeshStandardMaterial({
      map: initialVinyl.map,
      bumpMap: initialVinyl.bumpMap,
      bumpScale: 0.015,
      roughness: 0.24,
      metalness: 0.16,
    });
    vinylMatRef.current = vinylTopMat;

    const vinylSideMat = new THREE.MeshStandardMaterial({
      color: "#111010",
      roughness: 0.3,
    });
    const vinylDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.82, 1.82, 0.036, 72),
      [vinylSideMat, vinylTopMat, vinylSideMat],
    );
    vinylDisc.position.y = 0.23;
    platterGroup.add(vinylDisc);

    // Machined Brass Record Weight Clamp at Spindle
    const clampBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.34, 0.32, 36),
      brassMat,
    );
    clampBody.position.y = 0.4;
    clampBody.castShadow = true;
    platterGroup.add(clampBody);

    const clampCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.05, 36),
      gunmetalMat,
    );
    clampCap.position.y = 0.57;
    platterGroup.add(clampCap);

    // 3. Articulated 12-inch Carbon Tonearm Assembly (Right-Rear Gimbal)
    const tonearmBase = new THREE.Group();
    tonearmBase.position.set(2.1, 0.42, -1.18);
    deckGroup.add(tonearmBase);

    const turretPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.42, 0.56, 36),
      brassMat,
    );
    turretPillar.position.y = 0.28;
    turretPillar.castShadow = true;
    tonearmBase.add(turretPillar);

    const gimbalYoke = new THREE.Mesh(
      new THREE.TorusGeometry(0.26, 0.05, 14, 32, Math.PI),
      gunmetalMat,
    );
    gimbalYoke.position.y = 0.62;
    tonearmBase.add(gimbalYoke);

    // Yaw Pivot (swings tonearm over vinyl) -> Pitch Pivot (lowers stylus gently onto groove)
    const tonearmYaw = new THREE.Group();
    tonearmYaw.position.y = 0.64;
    tonearmBase.add(tonearmYaw);

    const tonearmPitch = new THREE.Group();
    tonearmYaw.add(tonearmPitch);

    // Carbon Fiber Wand pointing forward toward +Z
    const armTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.044, 2.85, 16),
      carbonArmMat,
    );
    armTube.rotation.x = Math.PI / 2;
    armTube.position.z = 1.05;
    tonearmPitch.add(armTube);

    // Brass Counterweight behind gimbal
    const counterweight = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.36, 28),
      brassMat,
    );
    counterweight.rotation.x = Math.PI / 2;
    counterweight.position.z = -0.42;
    tonearmPitch.add(counterweight);

    // Angled Headshell & Ruby Moving-Coil Cartridge
    const headshell = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.09, 0.38),
      brassMat,
    );
    headshell.position.set(-0.08, -0.02, 2.55);
    headshell.rotation.y = -0.34;
    tonearmPitch.add(headshell);

    const rubyCartridge = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.1, 0.2),
      new THREE.MeshStandardMaterial({
        color: "#b82936",
        emissive: "#941c28",
        emissiveIntensity: 0.65,
        metalness: 0.5,
        roughness: 0.25,
      }),
    );
    rubyCartridge.position.set(-0.1, -0.1, 2.6);
    rubyCartridge.rotation.y = -0.34;
    tonearmPitch.add(rubyCartridge);

    // Speed Selector Brass Rotary Knobs at Front-Right Corner
    for (let i = 0; i < 2; i++) {
      const knob = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.22, 0.22, 32),
        brassMat,
      );
      knob.position.set(1.75 + i * 0.68, 0.52, 1.52);
      knob.castShadow = true;
      deckGroup.add(knob);
    }

    // 4. Twin Glowing Class-A 300B Vacuum Tubes at Rear-Left
    const tubeGlassMat = new THREE.MeshPhysicalMaterial({
      color: "#fff4e6",
      transmission: 0.9,
      ior: 1.48,
      thickness: 0.28,
      roughness: 0.05,
      clearcoat: 1,
    });
    const filamentMat = new THREE.MeshStandardMaterial({
      color: "#ff9b4a",
      emissive: "#ff6a24",
      emissiveIntensity: 3.4,
      roughness: 0.2,
    });

    const valveSockets: [number, number][] = [
      [-2.15, -1.62],
      [-1.18, -1.62],
    ];
    for (const [vx, vz] of valveSockets) {
      const socket = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.36, 0.2, 28),
        brassMat,
      );
      socket.position.set(vx, 0.5, vz);
      deckGroup.add(socket);

      // Internal Anode Cage
      const anode = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.72, 12, 1, true),
        gunmetalMat,
      );
      anode.position.set(vx, 0.98, vz);
      deckGroup.add(anode);

      // Glowing Tungsten Triode Filament Core
      const filament = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.06, 0.58, 12),
        filamentMat,
      );
      filament.position.set(vx, 0.96, vz);
      deckGroup.add(filament);

      // Outer Refractive Glass Envelope
      const bulbLower = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.25, 0.85, 28),
        tubeGlassMat,
      );
      bulbLower.position.set(vx, 1.0, vz);
      deckGroup.add(bulbLower);

      const bulbDome = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 28, 18),
        tubeGlassMat,
      );
      bulbDome.position.set(vx, 1.42, vz);
      deckGroup.add(bulbDome);
    }

    // Grounded soft AO contact shadow + warm listening-room dust bokeh motes
    const deckShadow = createContactShadowMesh(7.8, 0.86, -0.34);
    scene.add(deckShadow);

    const moteCount = 95;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 11;
      motePos[i * 3 + 1] = 0.2 + Math.random() * 5.2;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    attachBokehAttributes(moteGeo, moteCount, 0.09, 0.26);
    const roomBokeh = createSoftBokehMaterial({
      coreColor: "#fff1d0",
      edgeColor: "#e0b46a",
      scale: 175,
      opacity: 0.55,
    });
    const roomDust = new THREE.Points(moteGeo, roomBokeh.material);
    scene.add(roomDust);

    // 5-Act Camera Rail
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(4.8, 3.85, 7.6),    // 0: Hero three-quarter studio portrait
      new THREE.Vector3(-4.6, 0.9, 4.9),    // 1: Low isolation cones & magnetic air-gap pass
      new THREE.Vector3(4.6, 2.35, 2.4),    // 2: Carbon tonearm & vinyl micro-grooves tracking
      new THREE.Vector3(-4.2, 2.25, -4.4),  // 3: Intimate glowing 300B triode vacuum tubes
      new THREE.Vector3(0.4, 4.8, 7.8),     // 4: Elevated serene listening room composition
    ]);

    const camTargetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 0.55, 0.0),
      new THREE.Vector3(-0.6, 0.2, 0.2),
      new THREE.Vector3(0.7, 0.85, 0.4),
      new THREE.Vector3(-1.4, 1.05, -1.4),
      new THREE.Vector3(0.0, 0.55, 0.0),
    ]);

    // Post-processing (high threshold so only vacuum filaments & magnetic ring bloom)
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.32,
      0.42,
      1.05,
    );
    composer.addPass(bloomPass);
    const cinemaPass = createCinemaGradePass({ vignette: 0.36, grain: 0.015 });
    composer.addPass(cinemaPass);
    composer.addPass(new OutputPass());

    // Pointer parallax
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
    let currentOmega = 1.1;
    const tempPos = new THREE.Vector3();
    const tempTarget = new THREE.Vector3();
    const goalColor = new THREE.Color();

    const animate = () => {
      timer.update();
      if (!visGuard.isVisible()) return;
      const dt = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();
      const motion = prefersReducedMotion ? 0.2 : 1;
      roomBokeh.uniforms.uTime.value = elapsed * motion;
      roomDust.rotation.y = elapsed * 0.02 * motion;
      tickCinemaGrade(cinemaPass, elapsed);

      smoothScroll += (scrollProgressRef.current - smoothScroll) * 0.065;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Speed mode physics: platter rotation + articulated tonearm engagement + valve glow
      const mode = speedRef.current;
      const targetOmega = mode === "standby" ? 0 : mode === "rpm33" ? 1.15 : 1.58;
      currentOmega = THREE.MathUtils.lerp(currentOmega, targetOmega, 0.05);
      platterGroup.rotation.y -= dt * currentOmega * motion;

      // Subtle magnetic levitation breathing
      const floatHeight = mode === "standby" ? 0.7 : 0.74 + Math.sin(elapsed * 2.2) * 0.012 * motion;
      platterGroup.position.y = THREE.MathUtils.lerp(platterGroup.position.y, floatHeight, 0.06);

      // Tonearm swings gracefully onto groove when playing, rests cleanly on cradle when standby
      const targetYaw = mode === "standby" ? 0.08 : -0.58;
      const targetPitch = mode === "standby" ? -0.14 : 0.025;
      tonearmYaw.rotation.y = THREE.MathUtils.lerp(tonearmYaw.rotation.y, targetYaw, 0.045);
      tonearmPitch.rotation.x = THREE.MathUtils.lerp(tonearmPitch.rotation.x, targetPitch, 0.05);

      // 300B Valve warm filament breathing
      const energy = mode === "standby" ? 0.2 : mode === "rpm33" ? 0.85 : 1.05;
      const filamentPulse = 2.6 + energy * 1.4 + Math.sin(elapsed * 4.2) * 0.22 * energy;
      filamentMat.emissiveIntensity = THREE.MathUtils.lerp(
        filamentMat.emissiveIntensity,
        filamentPulse,
        0.08,
      );
      valveLight.intensity = 10 + energy * 10 + Math.sin(elapsed * 3.5) * 2;

      // Update Harmonic Wave Field
      const pressCfg = PRESSING_VISUALS[pressingRef.current];
      waveFieldMat.uniforms.uColor.value.lerp(goalColor.set(pressCfg.waveHex), 0.06);
      waveFieldMat.uniforms.uEnergy.value = THREE.MathUtils.lerp(
        waveFieldMat.uniforms.uEnergy.value,
        mode === "standby" ? 0.08 : energy,
        0.05,
      );
      waveFieldMat.uniforms.uTime.value = elapsed * motion;

      // Camera choreography with RTL/LTR Hero framing
      camPosCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempPos);
      camTargetCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempTarget);

      const isDesktop = window.innerWidth >= 1024;
      const heroWeight = 1 - THREE.MathUtils.smoothstep(smoothScroll, 0.04, 0.22);
      const sideShift = isDesktop ? (dirRef.current === "rtl" ? 1.85 : -1.85) * heroWeight : 0;

      camera.position.set(
        tempPos.x + pointer.x * 0.45 * motion,
        tempPos.y + pointer.y * 0.28 * motion,
        tempPos.z,
      );
      camera.lookAt(tempTarget.x + sideShift, tempTarget.y, tempTarget.z);

      composer.render();
    };

    renderer.setAnimationLoop(animate);

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      vinylMatRef.current = null;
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
