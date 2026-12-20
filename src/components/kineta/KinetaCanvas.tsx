"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import type { DriveModeId, PaintFinishId } from "@/i18n/kineta";
import { disposeScene } from "@/lib/three/dispose";
import { createPhotoStudioEnvironment } from "@/lib/three/studioEnv";
import {
  createCinemaGradePass,
  createContactShadowMesh,
  createVisibilityPauseController,
  getAdaptiveDpr,
  tickCinemaGrade,
} from "@/lib/three/studioCinema";

interface KinetaCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  driveMode: DriveModeId;
  paintFinish: PaintFinishId;
  speedKmh: number;
  dir: "rtl" | "ltr";
}

const PAINT_STYLES: Record<
  PaintFinishId,
  { color: string; metalness: number; roughness: number; clearcoat: number; caliper: string }
> = {
  titanium: {
    color: "#c8d2dc",
    metalness: 0.9,
    roughness: 0.16,
    clearcoat: 1.0,
    caliper: "#ff3b30",
  },
  obsidian: {
    color: "#222730",
    metalness: 0.72,
    roughness: 0.28,
    clearcoat: 0.65,
    caliper: "#e0b46a",
  },
  crimson: {
    color: "#9e141c",
    metalness: 0.78,
    roughness: 0.14,
    clearcoat: 1.0,
    caliper: "#181a1f",
  },
  glacier: {
    color: "#e6edf5",
    metalness: 0.42,
    roughness: 0.12,
    clearcoat: 1.0,
    caliper: "#4ec2ff",
  },
};

export function KinetaCanvas({
  scrollProgressRef,
  driveMode,
  paintFinish,
  speedKmh,
  dir,
}: KinetaCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<DriveModeId>(driveMode);
  const paintRef = useRef<PaintFinishId>(paintFinish);
  const speedRef = useRef<number>(speedKmh);
  const dirRef = useRef<"rtl" | "ltr">(dir);

  useEffect(() => {
    modeRef.current = driveMode;
  }, [driveMode]);

  useEffect(() => {
    paintRef.current = paintFinish;
  }, [paintFinish]);

  useEffect(() => {
    speedRef.current = speedKmh;
  }, [speedKmh]);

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
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    const visGuard = createVisibilityPauseController();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0b0c10");
    scene.fog = new THREE.FogExp2("#0b0c10", 0.032);

    const studioEnv = createPhotoStudioEnvironment(renderer, "aerospaceCool");
    scene.environment = studioEnv;
    scene.environmentIntensity = 1.18;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 120);
    camera.position.set(6.4, 2.05, 6.8);

    // Architectural Wind-Tunnel Lighting Rig
    const hemi = new THREE.HemisphereLight("#d8e8f8", "#0c0e14", 0.72);
    scene.add(hemi);

    const overheadStrip = new THREE.DirectionalLight("#f0f6ff", 1.75);
    overheadStrip.position.set(2, 12, 4);
    scene.add(overheadStrip);

    const frontKey = new THREE.DirectionalLight("#d6ebff", 1.25);
    frontKey.position.set(9, 4, 8);
    scene.add(frontKey);

    const rearCrimsonRim = new THREE.DirectionalLight("#ff453a", 1.15);
    rearCrimsonRim.position.set(-9, 3.5, -7);
    scene.add(rearCrimsonRim);

    // Overhead Studio Softbox Light Bars (visible architectural wind-tunnel ceiling)
    const ceilingBarMat = new THREE.MeshBasicMaterial({ color: "#eaf4ff" });
    for (let i = -2; i <= 2; i++) {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(7.2, 0.05, 0.16),
        ceilingBarMat,
      );
      bar.position.set(i * 0.25, 5.4, i * 2.2);
      scene.add(bar);
    }

    // Wet Dark Wind-Tunnel Floor + Subtle Telemetry Lane Lines
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(32, 64),
      new THREE.MeshStandardMaterial({
        color: "#0e1016",
        roughness: 0.22,
        metalness: 0.62,
      }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    scene.add(floor);

    const laneMat = new THREE.MeshBasicMaterial({
      color: "#5ec8ff",
      transparent: true,
      opacity: 0.26,
    });
    for (const zLine of [-2.4, 2.4]) {
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(18, 0.03), laneMat);
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(0, 0.006, zLine);
      scene.add(strip);
    }

    // =========================================================================
    // KINETA EVO-R — SCULPTED ELECTRIC HYPER-GT COUPE
    // Car faces +X (front nose at +X, tail at -X, width along Z)
    // =========================================================================
    const carGroup = new THREE.Group();
    scene.add(carGroup);

    const paintCfg0 = PAINT_STYLES[paintRef.current];
    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(paintCfg0.color),
      metalness: paintCfg0.metalness,
      roughness: paintCfg0.roughness,
      clearcoat: paintCfg0.clearcoat,
      clearcoatRoughness: 0.05,
    });

    const carbonMat = new THREE.MeshPhysicalMaterial({
      color: "#15181f",
      metalness: 0.45,
      roughness: 0.34,
      clearcoat: 0.75,
      clearcoatRoughness: 0.16,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: "#0b1119",
      metalness: 0.15,
      roughness: 0.04,
      transmission: 0.62,
      ior: 1.5,
      thickness: 0.3,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
    });

    const caliperMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(paintCfg0.caliper),
      metalness: 0.45,
      roughness: 0.32,
    });

    const frontBladeMat = new THREE.MeshStandardMaterial({
      color: "#f2fbff",
      emissive: "#a8e6ff",
      emissiveIntensity: 3.1,
      roughness: 0.1,
    });

    const rearBladeMat = new THREE.MeshStandardMaterial({
      color: "#ff3b30",
      emissive: "#ff2d20",
      emissiveIntensity: 3.4,
      roughness: 0.1,
    });

    // 1. Main Sculpted Lower Hyper-GT Monocoque Chassis (Side Profile Extruded Along Z)
    const lowerProfile = new THREE.Shape();
    lowerProfile.moveTo(-2.85, 0.34); // Rear diffuser lip
    lowerProfile.lineTo(2.92, 0.24);  // Low front carbon splitter nose
    lowerProfile.bezierCurveTo(3.14, 0.34, 3.06, 0.64, 2.66, 0.78); // Sharp wedge prow
    lowerProfile.bezierCurveTo(2.05, 0.94, 1.48, 0.98, 1.08, 1.02); // Sculpted front hood
    lowerProfile.lineTo(-1.82, 1.06); // Muscular shoulder deck
    lowerProfile.bezierCurveTo(-2.45, 1.05, -2.92, 0.92, -3.02, 0.68); // Kamm-tail rear deck
    lowerProfile.lineTo(-2.85, 0.34);

    const lowerGeo = new THREE.ExtrudeGeometry(lowerProfile, {
      depth: 2.08,
      bevelEnabled: true,
      bevelThickness: 0.22,
      bevelSize: 0.14,
      bevelSegments: 6,
      curveSegments: 32,
    });
    lowerGeo.translate(0, 0, -1.04);
    const lowerChassis = new THREE.Mesh(lowerGeo, bodyMaterial);
    carGroup.add(lowerChassis);

    // 2. Teardrop Fastback Glass Canopy & Roof Arch (Narrower than haunches for athletic stance!)
    const cabinProfile = new THREE.Shape();
    cabinProfile.moveTo(-2.15, 0.94);
    cabinProfile.lineTo(1.22, 0.92);
    cabinProfile.bezierCurveTo(0.75, 1.38, 0.25, 1.62, -0.35, 1.62); // Swept windscreen -> apex
    cabinProfile.bezierCurveTo(-1.12, 1.62, -1.78, 1.3, -2.15, 0.94); // Fastback taper

    const cabinGeo = new THREE.ExtrudeGeometry(cabinProfile, {
      depth: 1.42,
      bevelEnabled: true,
      bevelThickness: 0.18,
      bevelSize: 0.1,
      bevelSegments: 6,
      curveSegments: 32,
    });
    cabinGeo.translate(0, 0, -0.71);
    const cabinCanopy = new THREE.Mesh(cabinGeo, glassMat);
    carGroup.add(cabinCanopy);

    // Sculpted Roof Spine Halo painted in Coachwork Color
    const roofSpineGeo = new THREE.ExtrudeGeometry(cabinProfile, {
      depth: 0.72,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.04,
      bevelSegments: 4,
    });
    roofSpineGeo.translate(0, 0.03, -0.36);
    const roofSpine = new THREE.Mesh(roofSpineGeo, bodyMaterial);
    roofSpine.scale.set(0.92, 1.01, 1);
    carGroup.add(roofSpine);

    // 3. Muscular Wheel-Arch Haunches (4 corner sculpted shoulders)
    const archCoords: [number, number][] = [
      [1.76, 1.05],
      [1.76, -1.05],
      [-1.78, 1.08],
      [-1.78, -1.08],
    ];
    for (const [ax, az] of archCoords) {
      const haunch = new THREE.Mesh(
        new THREE.SphereGeometry(0.68, 24, 18),
        bodyMaterial,
      );
      haunch.scale.set(1.42, 0.56, 0.42);
      haunch.position.set(ax, 0.84, az);
      carGroup.add(haunch);
    }

    // Carbon Front Aero Splitter, Side Skirts & Rear Venturi Diffuser
    const frontSplitter = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.06, 2.38),
      carbonMat,
    );
    frontSplitter.position.set(2.74, 0.18, 0);
    carGroup.add(frontSplitter);

    const floorTray = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 0.09, 2.28),
      carbonMat,
    );
    floorTray.position.set(0, 0.22, 0);
    carGroup.add(floorTray);

    // Rear Diffuser Fins
    for (let f = -3; f <= 3; f++) {
      const fin = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.24, 0.035),
        carbonMat,
      );
      fin.position.set(-2.96, 0.3, f * 0.28);
      carGroup.add(fin);
    }

    // 4. Signature Full-Width LED Lightblades (Front Laser Bar + Rear Crimson Bar)
    const frontLightBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.045, 2.12),
      frontBladeMat,
    );
    frontLightBar.position.set(3.15, 0.62, 0);
    carGroup.add(frontLightBar);

    const rearLightBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.055, 2.16),
      rearBladeMat,
    );
    rearLightBar.position.set(-3.12, 0.82, 0);
    carGroup.add(rearLightBar);

    // 5. Deployable Active Carbon Rear Wing (Actuates live with Drive Mode & Speed!)
    const activeWingGroup = new THREE.Group();
    activeWingGroup.position.set(-2.72, 1.04, 0);
    carGroup.add(activeWingGroup);

    const wingBlade = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.045, 2.26),
      carbonMat,
    );
    wingBlade.position.set(-0.08, 0.24, 0);
    activeWingGroup.add(wingBlade);

    // Crimson Aero Endplates on Rear Wing
    for (const side of [-1, 1]) {
      const endplate = new THREE.Mesh(
        new THREE.BoxGeometry(0.52, 0.18, 0.03),
        bodyMaterial,
      );
      endplate.position.set(-0.08, 0.22, side * 1.14);
      activeWingGroup.add(endplate);

      const pylon = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.32, 0.045),
        carbonMat,
      );
      pylon.position.set(0.02, 0.08, side * 0.56);
      activeWingGroup.add(pylon);
    }

    // 6. Four Deep-Dish Forged Aero-Turbine Wheels + Carbon-Ceramic Brakes
    const wheelHubs: THREE.Group[] = [];
    const tireMat = new THREE.MeshStandardMaterial({
      color: "#111216",
      roughness: 0.78,
      metalness: 0.05,
    });
    const rimMat = new THREE.MeshStandardMaterial({
      color: "#cdd6e0",
      metalness: 0.94,
      roughness: 0.18,
    });
    const rotorMat = new THREE.MeshStandardMaterial({
      color: "#4d525c",
      metalness: 0.75,
      roughness: 0.35,
    });

    const wheelCoords: [number, number, number][] = [
      [1.76, 0.48, 1.18],
      [1.76, 0.48, -1.18],
      [-1.78, 0.5, 1.22],
      [-1.78, 0.5, -1.22],
    ];

    for (const [wx, wy, wz] of wheelCoords) {
      const wheelAnchor = new THREE.Group();
      wheelAnchor.position.set(wx, wy, wz);
      carGroup.add(wheelAnchor);

      // Static brake caliper inside wheel
      const caliper = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.34, 0.14),
        caliperMat,
      );
      caliper.position.set(wx > 0 ? -0.22 : 0.22, 0.06, wz > 0 ? -0.02 : 0.02);
      wheelAnchor.add(caliper);

      const spinGroup = new THREE.Group();
      wheelAnchor.add(spinGroup);
      wheelHubs.push(spinGroup);

      const tire = new THREE.Mesh(
        new THREE.CylinderGeometry(wy, wy, 0.38, 36),
        tireMat,
      );
      tire.rotation.x = Math.PI / 2;
      spinGroup.add(tire);

      const rimBarrel = new THREE.Mesh(
        new THREE.CylinderGeometry(wy * 0.74, wy * 0.74, 0.4, 32),
        rimMat,
      );
      rimBarrel.rotation.x = Math.PI / 2;
      spinGroup.add(rimBarrel);

      const rotor = new THREE.Mesh(
        new THREE.CylinderGeometry(wy * 0.58, wy * 0.58, 0.06, 24),
        rotorMat,
      );
      rotor.rotation.x = Math.PI / 2;
      spinGroup.add(rotor);

      // 8 Forged Aero-Turbine Spokes
      for (let s = 0; s < 8; s++) {
        const spoke = new THREE.Mesh(
          new THREE.BoxGeometry(wy * 1.38, 0.042, 0.04),
          rimMat,
        );
        spoke.rotation.z = (s / 8) * Math.PI;
        spoke.position.z = wz > 0 ? 0.18 : -0.18;
        spinGroup.add(spoke);
      }
    }

    // 7. Custom GLSL Live Laminar Wind-Tunnel Airflow Streamlines
    const flowMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0.72 },
        uPrimaryColor: { value: new THREE.Color("#5ec8ff") },
        uHotColor: { value: new THREE.Color("#ff453a") },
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
        uniform float uOpacity;
        uniform vec3 uPrimaryColor;
        uniform vec3 uHotColor;
        varying vec2 vUv;

        void main() {
          // Streamline pulse travels from front (u=0) to rear wake (u=1)
          float pulse1 = sin((vUv.x * 9.0 - uTime * 4.5) * 3.14159) * 0.5 + 0.5;
          float pulse2 = sin((vUv.x * 16.0 - uTime * 6.8 + 1.2) * 3.14159) * 0.5 + 0.5;
          float energy = pow(pulse1, 3.0) * 0.75 + pow(pulse2, 5.0) * 0.55;

          float endsFade = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.85, vUv.x);
          // Shift color from crisp aero cyan over nose to warm red-gold wake past rear spoiler
          vec3 col = mix(uPrimaryColor, uHotColor, smoothstep(0.58, 0.92, vUv.x));
          float alpha = (0.16 + energy * 0.84) * endsFade * uOpacity;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const streamlineOffsets = [-0.95, -0.62, -0.32, 0.0, 0.32, 0.62, 0.95];
    const streamlineGroup = new THREE.Group();
    scene.add(streamlineGroup);

    // Grounded soft AO underbody contact shadow directly beneath the Hyper-GT chassis
    const carShadow = createContactShadowMesh(7.6, 0.9, 0.012);
    carShadow.scale.set(1.22, 0.56, 1);
    scene.add(carShadow);

    for (let layer = 0; layer < 2; layer++) {
      const yLift = layer * 0.24;
      for (const zOff of streamlineOffsets) {
        const edgeDrop = Math.abs(zOff) > 0.65 ? -0.26 : 0;
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(6.2, 0.35 + yLift * 0.6, zOff * 0.88),
          new THREE.Vector3(3.4, 0.52 + yLift * 0.6, zOff * 0.94),
          new THREE.Vector3(1.5, 1.12 + yLift + edgeDrop * 0.3, zOff),
          new THREE.Vector3(-0.2, 1.78 + yLift + edgeDrop, zOff * 0.92),
          new THREE.Vector3(-2.1, 1.38 + yLift + edgeDrop * 0.5, zOff * 0.96),
          new THREE.Vector3(-3.3, 1.48 + yLift * 0.9, zOff * 1.04),
          new THREE.Vector3(-6.4, 1.15 + yLift * 0.8, zOff * 1.16),
        ]);
        const tube = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 52, 0.013, 6, false),
          flowMaterial,
        );
        streamlineGroup.add(tube);
      }
    }

    // 5-Act Cinematic Camera Rail
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(6.8, 1.9, 6.4),     // 0: Iconic front-three-quarter Hero shot
      new THREE.Vector3(0.4, 1.65, 8.6),    // 1: Pure wind-tunnel side profile showing laminar flow
      new THREE.Vector3(4.2, 5.8, 5.2),     // 2: High architectural tri-motor overview
      new THREE.Vector3(4.6, 1.15, -5.8),   // 3: Low sculpted fender & turbine wheel beauty pass
      new THREE.Vector3(-6.9, 1.85, 5.4),   // 4: Dramatic rear crimson lightblade & active wing shot
    ]);

    const camTargetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.1, 0.78, 0),
      new THREE.Vector3(-0.2, 0.95, 0),
      new THREE.Vector3(0, 0.6, 0),
      new THREE.Vector3(0.3, 0.65, 0),
      new THREE.Vector3(-0.5, 0.82, 0),
    ]);

    // Post-processing (high threshold so metallic coachwork stays sharp while LED blades bloom)
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.34,
      0.42,
      1.18,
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
    const tempPos = new THREE.Vector3();
    const tempTarget = new THREE.Vector3();
    const goalColor = new THREE.Color();

    const animate = () => {
      timer.update();
      if (!visGuard.isVisible()) return;
      const dt = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();
      const motion = prefersReducedMotion ? 0.2 : 1;
      tickCinemaGrade(cinemaPass, elapsed);

      smoothScroll += (scrollProgressRef.current - smoothScroll) * 0.065;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Morph Coachwork Paint & Brake Calipers live
      const pCfg = PAINT_STYLES[paintRef.current];
      bodyMaterial.color.lerp(goalColor.set(pCfg.color), 0.06);
      bodyMaterial.metalness = THREE.MathUtils.lerp(bodyMaterial.metalness, pCfg.metalness, 0.06);
      bodyMaterial.roughness = THREE.MathUtils.lerp(bodyMaterial.roughness, pCfg.roughness, 0.06);
      bodyMaterial.clearcoat = THREE.MathUtils.lerp(bodyMaterial.clearcoat, pCfg.clearcoat, 0.06);
      caliperMat.color.lerp(goalColor.set(pCfg.caliper), 0.06);

      // Drive Mode & Velocity Actuation
      const mode = modeRef.current;
      const activeAero = mode === "track" || mode === "tunnel" || speedRef.current >= 160;
      const targetWingY = activeAero ? 1.24 : 0.96;
      const targetWingPitch = activeAero ? -0.22 : 0.0;

      activeWingGroup.position.y = THREE.MathUtils.lerp(activeWingGroup.position.y, targetWingY, 0.06);
      wingBlade.rotation.z = THREE.MathUtils.lerp(wingBlade.rotation.z, targetWingPitch, 0.06);

      // Spin Forged Aero-Turbine Wheels proportional to velocity
      const wheelAngularVel = (speedRef.current / 32) * (mode === "gt" ? 0.7 : 1.15);
      for (const hub of wheelHubs) {
        hub.rotation.z -= dt * wheelAngularVel * motion;
      }

      // Wind Tunnel Streamline Visibility & Flow Speed
      const targetFlowOpacity =
        mode === "tunnel" ? 0.92 : mode === "track" ? 0.42 : 0.14;
      flowMaterial.uniforms.uOpacity.value = THREE.MathUtils.lerp(
        flowMaterial.uniforms.uOpacity.value,
        targetFlowOpacity,
        0.05,
      );
      flowMaterial.uniforms.uTime.value =
        elapsed * (0.65 + speedRef.current / 220) * motion;

      // Camera choreography with RTL/LTR Hero framing
      camPosCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempPos);
      camTargetCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempTarget);

      const isDesktop = window.innerWidth >= 1024;
      const heroWeight = 1 - THREE.MathUtils.smoothstep(smoothScroll, 0.04, 0.22);
      // Camera is at (+X, +Z) looking toward origin: screen-left/right is perpendicular to (+1,+1)
      const shiftSign = dirRef.current === "rtl" ? 1 : -1;
      const sideOffset = isDesktop ? 1.95 * heroWeight * shiftSign : 0;

      camera.position.set(
        tempPos.x + pointer.x * 0.5 * motion,
        Math.max(0.65, tempPos.y + pointer.y * 0.28 * motion),
        tempPos.z,
      );
      camera.lookAt(
        tempTarget.x + sideOffset * 0.72,
        tempTarget.y,
        tempTarget.z - sideOffset * 0.68,
      );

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
