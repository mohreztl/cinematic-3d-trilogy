"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import type { ChassisCoatId, RobotPoseId } from "@/i18n/kronos";
import { disposeScene } from "@/lib/three/dispose";
import { createPhotoStudioEnvironment } from "@/lib/three/studioEnv";
import { createBrushedMetalTextures } from "@/lib/three/textures";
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

interface KronosCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  robotPose: RobotPoseId;
  chassisCoat: ChassisCoatId;
  dir: "rtl" | "ltr";
}

const COAT_STYLES: Record<
  ChassisCoatId,
  { shell: string; shellRough: number; shellMetal: number; accent: string; led: string }
> = {
  ceramic: {
    shell: "#edf1f5",
    shellRough: 0.16,
    shellMetal: 0.18,
    accent: "#aeb9c6",
    led: "#2dd4bf",
  },
  titanium: {
    shell: "#b8c4d1",
    shellRough: 0.22,
    shellMetal: 0.94,
    accent: "#c49456",
    led: "#f59e0b",
  },
  stealth: {
    shell: "#1e232c",
    shellRough: 0.34,
    shellMetal: 0.58,
    accent: "#607082",
    led: "#38bdf8",
  },
};

export function KronosCanvas({
  scrollProgressRef,
  robotPose,
  chassisCoat,
  dir,
}: KronosCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const poseRef = useRef<RobotPoseId>(robotPose);
  const coatRef = useRef<ChassisCoatId>(chassisCoat);
  const dirRef = useRef<"rtl" | "ltr">(dir);

  useEffect(() => {
    poseRef.current = robotPose;
  }, [robotPose]);

  useEffect(() => {
    coatRef.current = chassisCoat;
  }, [chassisCoat]);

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
    renderer.toneMappingExposure = 1.04;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const metalNormals = createBrushedMetalNormalMaps(maxAnisotropy, 2, 2);
    const visGuard = createVisibilityPauseController();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0a0d12");
    scene.fog = new THREE.FogExp2("#0a0d12", 0.028);

    scene.environment = createPhotoStudioEnvironment(renderer, "aerospaceCool");
    scene.environmentIntensity = 1.05;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(6.2, 3.8, 7.6);

    // Cleanroom Metrology Lighting Rig
    const hemi = new THREE.HemisphereLight("#e4f2ff", "#0c1118", 0.52);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight("#f4f9ff", 2.3);
    keyLight.position.set(6, 11, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.left = -7;
    keyLight.shadow.camera.right = 7;
    keyLight.shadow.camera.top = 7;
    keyLight.shadow.camera.bottom = -7;
    keyLight.shadow.bias = -0.0002;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const cyanRim = new THREE.DirectionalLight("#2dd4bf", 1.25);
    cyanRim.position.set(-7, 4, -6);
    scene.add(cyanRim);

    // Dark Metrology Optical Table + Calibration Reticle Rings + Workpiece Fixture
    const bench = new THREE.Mesh(
      new THREE.CylinderGeometry(14, 14, 0.24, 64),
      new THREE.MeshStandardMaterial({
        color: "#0e1218",
        roughness: 0.34,
        metalness: 0.38,
      }),
    );
    bench.position.y = -0.12;
    bench.receiveShadow = true;
    scene.add(bench);

    // Grounded soft AO contact shadows beneath robot pedestal and granite datum block
    const robotShadow = createContactShadowMesh(4.6, 0.85, 0.004);
    scene.add(robotShadow);
    const datumShadow = createContactShadowMesh(2.8, 0.78, 0.004);
    datumShadow.position.set(2.35, 0.004, 0);
    scene.add(datumShadow);

    // Subtle floating metrology cleanroom laser dust motes
    const dustCount = 90;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 10;
      dustPos[i * 3 + 1] = 0.4 + Math.random() * 5.2;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    attachBokehAttributes(dustGeo, dustCount, 0.09, 0.24);
    const labBokeh = createSoftBokehMaterial({
      coreColor: "#e6fffb",
      edgeColor: "#2dd4bf",
      scale: 170,
      opacity: 0.58,
    });
    const labDust = new THREE.Points(dustGeo, labBokeh.material);
    scene.add(labDust);

    const reticleMat = new THREE.MeshBasicMaterial({
      color: "#2dd4bf",
      transparent: true,
      opacity: 0.22,
    });
    for (const r of [1.8, 3.2, 4.6]) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.022, 72), reticleMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.006;
      scene.add(ring);
    }

    // Granite Reference Datum Block + Machined Titanium Aerospace Workpiece at front (+X)
    const datumBlock = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.38, 1.5),
      new THREE.MeshStandardMaterial({ color: "#1a1f28", roughness: 0.28, metalness: 0.25 }),
    );
    datumBlock.position.set(2.35, 0.19, 0.0);
    datumBlock.receiveShadow = true;
    datumBlock.castShadow = true;
    scene.add(datumBlock);

    const workpiece = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.48, 0.28, 32),
      new THREE.MeshPhysicalMaterial({
        color: "#d4dee8",
        normalMap: metalNormals.normalMap,
        normalScale: new THREE.Vector2(0.65, 0.65),
        roughnessMap: metalNormals.roughnessMap,
        metalness: 0.96,
        roughness: 0.18,
        clearcoat: 0.6,
      }),
    );
    workpiece.position.set(2.35, 0.52, 0.0);
    workpiece.castShadow = true;
    scene.add(workpiece);

    // =========================================================================
    // KRONOS AX-6 PRO — 6-AXIS HIERARCHICAL INDUSTRIAL ROBOTIC ARM
    // =========================================================================
    const metalTex = createBrushedMetalTextures(maxAnisotropy);
    const c0 = COAT_STYLES[coatRef.current];

    const shellMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(c0.shell),
      roughness: c0.shellRough,
      metalness: c0.shellMetal,
      clearcoat: 0.85,
      clearcoatRoughness: 0.08,
    });

    const jointRingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(c0.accent),
      metalness: 0.94,
      roughness: 0.22,
      bumpMap: metalTex.bumpMap,
      bumpScale: 0.01,
    });

    const darkServoMat = new THREE.MeshStandardMaterial({
      color: "#1a2029",
      metalness: 0.72,
      roughness: 0.34,
    });

    const ledRingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(c0.led),
      emissive: new THREE.Color(c0.led),
      emissiveIntensity: 2.6,
      roughness: 0.15,
    });

    // Helper: Precision Cylindrical Harmonic Drive Joint Actuator Housing
    const makeHarmonicJoint = (radius: number, length: number, axis: "y" | "z") => {
      const grp = new THREE.Group();
      const drum = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, length, 40),
        darkServoMat,
      );
      const collarA = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 1.04, radius * 1.04, length * 0.16, 40),
        jointRingMat,
      );
      collarA.position.y = length * 0.42;
      const collarB = collarA.clone();
      collarB.position.y = -length * 0.42;

      const led = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 1.02, 0.018, 10, 48),
        ledRingMat,
      );
      led.rotation.x = Math.PI / 2;

      drum.castShadow = true;
      grp.add(drum, collarA, collarB, led);
      if (axis === "z") {
        grp.rotation.x = Math.PI / 2;
      }
      return grp;
    };

    const robotRoot = new THREE.Group();
    robotRoot.position.set(-0.6, 0, 0);
    scene.add(robotRoot);

    // Base Flange Pedestal + 8 Hex Anchor Bolts
    const baseFlange = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.12, 0.34, 48),
      darkServoMat,
    );
    baseFlange.position.y = 0.17;
    baseFlange.castShadow = true;
    robotRoot.add(baseFlange);

    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const bolt = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 0.08, 6),
        jointRingMat,
      );
      bolt.position.set(Math.cos(ang) * 0.94, 0.36, Math.sin(ang) * 0.94);
      robotRoot.add(bolt);
    }

    // AXIS 1: Base Yaw Turret
    const axis1Yaw = new THREE.Group();
    axis1Yaw.position.y = 0.34;
    robotRoot.add(axis1Yaw);

    const turretBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.66, 0.78, 0.72, 40),
      shellMat,
    );
    turretBody.position.y = 0.36;
    turretBody.castShadow = true;
    axis1Yaw.add(turretBody);

    const baseLedRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.75, 0.02, 10, 48),
      ledRingMat,
    );
    baseLedRing.rotation.x = Math.PI / 2;
    baseLedRing.position.y = 0.12;
    axis1Yaw.add(baseLedRing);

    // AXIS 2: Shoulder Pitch Joint (y = 0.92 above turret)
    const axis2Shoulder = new THREE.Group();
    axis2Shoulder.position.set(0.24, 0.92, 0);
    axis1Yaw.add(axis2Shoulder);

    axis2Shoulder.add(makeHarmonicJoint(0.46, 0.98, "z"));

    // Sculpted Lower Linkage Casting (Length = 2.15 along +Y)
    const lowerArmShape = new THREE.Shape();
    lowerArmShape.absarc(0, 0, 0.36, Math.PI, Math.PI * 2, false);
    lowerArmShape.lineTo(0.28, 2.15);
    lowerArmShape.absarc(0, 2.15, 0.28, 0, Math.PI, false);
    lowerArmShape.closePath();

    const lowerArmGeo = new THREE.ExtrudeGeometry(lowerArmShape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 4,
    });
    lowerArmGeo.translate(0, 0, -0.21);
    const lowerArmMesh = new THREE.Mesh(lowerArmGeo, shellMat);
    lowerArmMesh.position.z = 0.46;
    lowerArmMesh.castShadow = true;
    axis2Shoulder.add(lowerArmMesh);

    // Recessed Dark Carbon Inlay Rib along Lower Arm Flank
    const armRib = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 1.55, 0.05),
      darkServoMat,
    );
    armRib.position.set(0, 1.08, 0.72);
    axis2Shoulder.add(armRib);

    // External Braided Flex Servo Conduit curving cleanly along rear of arm
    const conduitCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.34, 0.18, 0.48),
      new THREE.Vector3(-0.56, 1.05, 0.56),
      new THREE.Vector3(-0.36, 1.98, 0.42),
    ]);
    const flexConduit = new THREE.Mesh(
      new THREE.TubeGeometry(conduitCurve, 28, 0.048, 10, false),
      darkServoMat,
    );
    axis2Shoulder.add(flexConduit);

    // AXIS 3: Elbow Pitch Joint (at top of Lower Arm, y = 2.15)
    const axis3Elbow = new THREE.Group();
    axis3Elbow.position.set(0, 2.15, 0);
    axis2Shoulder.add(axis3Elbow);

    axis3Elbow.add(makeHarmonicJoint(0.36, 0.86, "z"));

    // AXIS 4: Forearm Boom + Roll Tube extending along +X (length = 1.95)
    const axis4Forearm = new THREE.Group();
    axis4Forearm.position.set(0, 0, 0);
    axis3Elbow.add(axis4Forearm);

    const forearmHousing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.3, 1.85, 32),
      shellMat,
    );
    forearmHousing.rotation.z = -Math.PI / 2;
    forearmHousing.position.x = 0.96;
    forearmHousing.castShadow = true;
    axis4Forearm.add(forearmHousing);

    const forearmCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.26, 0.16, 32),
      jointRingMat,
    );
    forearmCollar.rotation.z = -Math.PI / 2;
    forearmCollar.position.x = 1.48;
    axis4Forearm.add(forearmCollar);

    // AXIS 5: Wrist Pitch Joint (at tip of forearm x = 1.92)
    const axis5Wrist = new THREE.Group();
    axis5Wrist.position.set(1.92, 0, 0);
    axis4Forearm.add(axis5Wrist);

    axis5Wrist.add(makeHarmonicJoint(0.24, 0.52, "z"));

    // AXIS 6: Tool Flange Roll + Precision 3-Finger Servo Gripper + Laser Scanner!
    const axis6Tool = new THREE.Group();
    axis6Tool.position.set(0, -0.34, 0);
    axis5Wrist.add(axis6Tool);

    const toolChuck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.25, 0.26, 32),
      jointRingMat,
    );
    axis6Tool.add(toolChuck);

    const toolCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.22, 0.14, 32),
      darkServoMat,
    );
    toolCap.position.y = -0.18;
    axis6Tool.add(toolCap);

    // 3 Articulated Servo Gripper Fingers (radial 120° placement)
    const fingerPivots: THREE.Group[] = [];
    for (let f = 0; f < 3; f++) {
      const ang = (f / 3) * Math.PI * 2;
      const mount = new THREE.Group();
      mount.rotation.y = ang;
      mount.position.y = -0.24;
      axis6Tool.add(mount);

      const pivot = new THREE.Group();
      pivot.position.x = 0.16;
      mount.add(pivot);
      fingerPivots.push(pivot);

      const upperPhalanx = new THREE.Mesh(
        new THREE.BoxGeometry(0.065, 0.34, 0.08),
        jointRingMat,
      );
      upperPhalanx.position.set(0.04, -0.16, 0);
      upperPhalanx.rotation.z = 0.22;
      pivot.add(upperPhalanx);

      const tipPad = new THREE.Mesh(
        new THREE.BoxGeometry(0.055, 0.24, 0.075),
        darkServoMat,
      );
      tipPad.position.set(0.02, -0.4, 0);
      tipPad.rotation.z = -0.24;
      pivot.add(tipPad);
    }

    // Coaxial Laser Metrology Fan Sheet projecting downward from tool center!
    const laserMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uActive: { value: 0.0 },
        uTime: { value: 0 },
        uColor: { value: new THREE.Color("#2dd4bf") },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uActive;
        uniform float uTime;
        uniform vec3 uColor;
        varying vec2 vUv;
        void main() {
          // Triangular fan narrowing at emitter (y=1) to wide scan line at workpiece (y=0)
          float halfWidth = mix(0.5, 0.02, vUv.y);
          float inFan = smoothstep(halfWidth, halfWidth - 0.05, abs(vUv.x - 0.5));
          float scanLine = smoothstep(0.08, 0.0, vUv.y) * 0.9;
          float pulse = 0.78 + 0.22 * sin(vUv.x * 28.0 + uTime * 8.0);
          float alpha = inFan * (0.32 * pulse + scanLine) * uActive;
          gl_FragColor = vec4(uColor * 1.4, alpha);
        }
      `,
    });
    const laserFan = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.45), laserMat);
    laserFan.position.set(0, -1.0, 0);
    axis6Tool.add(laserFan);

    // 5-Act Cinematic Camera Rail
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(5.6, 3.35, 7.2),    // 0: Hero cleanroom three-quarter portrait
      new THREE.Vector3(-3.6, 2.7, 4.6),    // 1: Macro shoulder & elbow harmonic drives + flex conduit
      new THREE.Vector3(4.2, 1.85, 3.2),    // 2: Close-up 3-finger gripper & laser scan over workpiece
      new THREE.Vector3(3.4, 4.4, -5.2),    // 3: Overhead precision finish & structural link sweep
      new THREE.Vector3(5.4, 2.9, 6.8),     // 4: Closing automation studio view
    ]);

    const camTargetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.6, 1.65, 0),
      new THREE.Vector3(-0.2, 1.9, 0.2),
      new THREE.Vector3(2.1, 0.95, 0),
      new THREE.Vector3(0.4, 1.75, 0),
      new THREE.Vector3(0.7, 1.55, 0),
    ]);

    // Surgical Bloom
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.3,
      0.4,
      1.16,
    );
    composer.addPass(bloomPass);
    const cinemaPass = createCinemaGradePass({ vignette: 0.34, grain: 0.014 });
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
      camera.fov = w < 768 ? 50 : 38;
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
      labBokeh.uniforms.uTime.value = elapsed * motion;
      labDust.rotation.y = elapsed * 0.02 * motion;
      tickCinemaGrade(cinemaPass, elapsed);

      smoothScroll += (scrollProgressRef.current - smoothScroll) * 0.065;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Live Protective Coat Switch
      const cCfg = COAT_STYLES[coatRef.current];
      shellMat.color.lerp(goalColor.set(cCfg.shell), 0.06);
      shellMat.roughness = THREE.MathUtils.lerp(shellMat.roughness, cCfg.shellRough, 0.06);
      shellMat.metalness = THREE.MathUtils.lerp(shellMat.metalness, cCfg.shellMetal, 0.06);
      jointRingMat.color.lerp(goalColor.set(cCfg.accent), 0.06);
      ledRingMat.color.lerp(goalColor.set(cCfg.led), 0.06);
      ledRingMat.emissive.lerp(goalColor.set(cCfg.led), 0.06);
      labBokeh.uniforms.uEdgeColor.value.lerp(goalColor.set(cCfg.led), 0.06);
      laserMat.uniforms.uColor.value.lerp(goalColor.set(cCfg.led), 0.06);

      // True 6-DOF Articulated Kinematic Poses
      const pose = poseRef.current;
      let tYaw = 0;
      let tShoulder = -0.25;
      let tElbow = -0.35;
      let tWrist = 0.6;
      let tRoll = 0;
      let tGrip = 0.0;
      let tLaser = 0.0;

      if (pose === "assembly") {
        tYaw = Math.sin(elapsed * 0.65) * 0.24 * motion;
        tShoulder = -0.34 + Math.sin(elapsed * 1.1) * 0.14 * motion;
        tElbow = -0.46 - Math.sin(elapsed * 1.1) * 0.16 * motion;
        tWrist = -(tShoulder + tElbow); // keep end-effector strictly vertical!
        tRoll = Math.sin(elapsed * 0.9) * 0.6 * motion;
        tGrip = 0.12 + (Math.sin(elapsed * 1.4) * 0.5 + 0.5) * 0.28;
        tLaser = 0.0;
      } else if (pose === "metrology") {
        tYaw = Math.sin(elapsed * 1.25) * 0.34 * motion;
        tShoulder = -0.18;
        tElbow = -0.22;
        tWrist = -(tShoulder + tElbow);
        tRoll = Math.PI / 4;
        tGrip = 0.38; // open clear of laser beam
        tLaser = 1.0;
      } else {
        // Zero-G Vertical Calibration
        tYaw = elapsed * 0.22 * motion;
        tShoulder = 0.04;
        tElbow = 0.95;
        tWrist = -0.99;
        tRoll = elapsed * 0.4 * motion;
        tGrip = 0.2;
        tLaser = 0.0;
      }

      axis1Yaw.rotation.y = THREE.MathUtils.lerp(axis1Yaw.rotation.y, tYaw, 0.06);
      axis2Shoulder.rotation.z = THREE.MathUtils.lerp(axis2Shoulder.rotation.z, tShoulder, 0.06);
      axis3Elbow.rotation.z = THREE.MathUtils.lerp(axis3Elbow.rotation.z, tElbow, 0.06);
      axis5Wrist.rotation.z = THREE.MathUtils.lerp(axis5Wrist.rotation.z, tWrist, 0.06);
      axis6Tool.rotation.y = THREE.MathUtils.lerp(axis6Tool.rotation.y, tRoll, 0.06);

      for (const fp of fingerPivots) {
        fp.rotation.z = THREE.MathUtils.lerp(fp.rotation.z, tGrip, 0.08);
      }
      laserMat.uniforms.uActive.value = THREE.MathUtils.lerp(
        laserMat.uniforms.uActive.value,
        tLaser,
        0.08,
      );
      laserMat.uniforms.uTime.value = elapsed * motion;

      // Camera choreography with RTL/LTR Hero framing
      camPosCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempPos);
      camTargetCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempTarget);

      const isDesktop = window.innerWidth >= 1024;
      const heroWeight = 1 - THREE.MathUtils.smoothstep(smoothScroll, 0.04, 0.22);
      const sideShift = isDesktop ? (dirRef.current === "rtl" ? 1.85 : -1.85) * heroWeight : 0;

      camera.position.set(
        tempPos.x + pointer.x * 0.45 * motion,
        Math.max(0.85, tempPos.y + pointer.y * 0.26 * motion),
        tempPos.z,
      );
      camera.lookAt(
        tempTarget.x + sideShift * 0.72,
        tempTarget.y,
        tempTarget.z - sideShift * 0.65,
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
      metalNormals.dispose();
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
