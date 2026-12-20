"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import type { NacelleViewId, ThrottleId } from "@/i18n/kaze";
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

interface KazeCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  nacelleView: NacelleViewId;
  throttle: ThrottleId;
  dir: "rtl" | "ltr";
}

export function KazeCanvas({
  scrollProgressRef,
  nacelleView,
  throttle,
  dir,
}: KazeCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<NacelleViewId>(nacelleView);
  const throttleRef = useRef<ThrottleId>(throttle);
  const dirRef = useRef<"rtl" | "ltr">(dir);

  useEffect(() => {
    viewRef.current = nacelleView;
  }, [nacelleView]);

  useEffect(() => {
    throttleRef.current = throttle;
  }, [throttle]);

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
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const metalNormals = createBrushedMetalNormalMaps(maxAnisotropy, 3, 2);
    const visGuard = createVisibilityPauseController();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#080b10");
    scene.fog = new THREE.FogExp2("#080b10", 0.026);

    scene.environment = createPhotoStudioEnvironment(renderer, "aerospaceCool");
    scene.environmentIntensity = 1.1;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 120);
    camera.position.set(6.8, 2.2, 7.4);

    // Precision aerospace test-cell lighting
    const hemi = new THREE.HemisphereLight("#d8ecff", "#090d14", 0.52);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight("#edf6ff", 2.3);
    keyLight.position.set(7, 10, 7);
    scene.add(keyLight);

    const coolRim = new THREE.DirectionalLight("#4da6ff", 1.5);
    coolRim.position.set(-7, 4, -8);
    scene.add(coolRim);

    const coreGlowLight = new THREE.PointLight("#ff8a3d", 28, 12, 2);
    coreGlowLight.position.set(-1.1, 0.1, 0);
    scene.add(coreGlowLight);

    // Subtle test-cell floor & calibration ring beneath suspended turbofan
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(28, 64),
      new THREE.MeshStandardMaterial({
        color: "#0b0f16",
        roughness: 0.36,
        metalness: 0.45,
      }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.45;
    scene.add(floor);

    const floorScaleRing = new THREE.Mesh(
      new THREE.RingGeometry(3.8, 3.84, 72),
      new THREE.MeshBasicMaterial({
        color: "#4da6ff",
        transparent: true,
        opacity: 0.25,
      }),
    );
    floorScaleRing.rotation.x = -Math.PI / 2;
    floorScaleRing.position.y = -2.43;
    scene.add(floorScaleRing);

    // Grounded soft AO shadow directly beneath the suspended turbofan
    const turboShadow = createContactShadowMesh(8.4, 0.84, -2.44);
    scene.add(turboShadow);

    // Subtle test-cell air-intake tracer bokeh motes
    const moteCount = 110;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 14;
      motePos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    attachBokehAttributes(moteGeo, moteCount, 0.1, 0.28);
    const aeroBokeh = createSoftBokehMaterial({
      coreColor: "#e0f2fe",
      edgeColor: "#4da6ff",
      scale: 185,
      opacity: 0.6,
    });
    const aeroMotes = new THREE.Points(moteGeo, aeroBokeh.material);
    scene.add(aeroMotes);

    // =========================================================================
    // KAZE TF-900X — HIGH-BYPASS TITANIUM TURBOFAN ENGINE (Axis along X: +X Front, -X Rear)
    // =========================================================================
    const engine = new THREE.Group();
    engine.position.y = 0.25;
    scene.add(engine);

    const metalTex = createBrushedMetalTextures(maxAnisotropy);

    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: "#cfd8e3",
      normalMap: metalNormals.normalMap,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughnessMap: metalNormals.roughnessMap,
      metalness: 0.96,
      roughness: 0.2,
      bumpMap: metalTex.bumpMap,
      bumpScale: 0.008,
      clearcoat: 0.45,
      clearcoatRoughness: 0.18,
    });

    const polishedLipMat = new THREE.MeshPhysicalMaterial({
      color: "#edf3fa",
      metalness: 1.0,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });

    const carbonNacelleMat = new THREE.MeshPhysicalMaterial({
      color: "#1a202a",
      metalness: 0.55,
      roughness: 0.26,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    });

    const upperCutawayMat = new THREE.MeshPhysicalMaterial({
      color: "#1a202a",
      metalness: 0.55,
      roughness: 0.26,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 1.0,
    });

    const inconelBronzeMat = new THREE.MeshPhysicalMaterial({
      color: "#b88252",
      metalness: 0.92,
      roughness: 0.28,
      bumpMap: metalTex.bumpMap,
      bumpScale: 0.01,
    });

    const darkCoreMat = new THREE.MeshStandardMaterial({
      color: "#2c3440",
      metalness: 0.85,
      roughness: 0.34,
    });

    const fuelTubeMat = new THREE.MeshStandardMaterial({
      color: "#d49b5a",
      metalness: 0.92,
      roughness: 0.22,
    });

    // 1. Sculpted Aerodynamic Nacelle Profile (LatheGeometry rotated onto X axis!)
    // Lathe builds around Y; rotating Z by -PI/2 maps +Y to +X (intake front)!
    const nacellePts = [
      new THREE.Vector2(1.48, -1.55), // Rear bypass exit inner edge
      new THREE.Vector2(1.66, -1.52), // Rear bypass outer cowl trailing edge
      new THREE.Vector2(1.94, -0.35), // Mid nacelle maximum diameter
      new THREE.Vector2(1.98, 1.05),  // Forward fan case barrel
      new THREE.Vector2(1.86, 2.25),  // Leading inlet curve
      new THREE.Vector2(1.68, 2.48),  // Rounded intake lip apex
      new THREE.Vector2(1.56, 2.22),  // Inner acoustic liner wall
      new THREE.Vector2(1.58, 0.85),  // Inner fan track shroud
      new THREE.Vector2(1.48, -1.55),
    ];

    // Stationary lower half nacelle (rotated around X so split runs horizontally along top/bottom)
    const lowerNacelleGeo = new THREE.LatheGeometry(nacellePts, 48, 0, Math.PI);
    lowerNacelleGeo.rotateZ(-Math.PI / 2);
    lowerNacelleGeo.rotateX(Math.PI / 2);
    const lowerNacelle = new THREE.Mesh(lowerNacelleGeo, carbonNacelleMat);
    engine.add(lowerNacelle);

    // Animated Retractable Upper Cutaway Nacelle Half lifting cleanly off the top!
    const upperNacelleGeo = new THREE.LatheGeometry(nacellePts, 48, Math.PI, Math.PI);
    upperNacelleGeo.rotateZ(-Math.PI / 2);
    upperNacelleGeo.rotateX(Math.PI / 2);
    const upperNacelleGroup = new THREE.Group();
    const upperNacelleMesh = new THREE.Mesh(upperNacelleGeo, upperCutawayMat);
    upperNacelleGroup.add(upperNacelleMesh);
    engine.add(upperNacelleGroup);

    // Machined Polished Titanium Anti-Ice Intake Lip Ring (always crisp at front!)
    const intakeLipRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.72, 0.11, 24, 72),
      polishedLipMat,
    );
    intakeLipRing.rotation.y = Math.PI / 2;
    intakeLipRing.position.x = 2.36;
    engine.add(intakeLipRing);

    // 2. Front Rotating 24-Blade Wide-Chord Swept Titanium Fan & Spiral Spinner Cone
    const fanRotorGroup = new THREE.Group();
    fanRotorGroup.position.x = 1.56;
    engine.add(fanRotorGroup);

    // Acoustic Nose Spinner Cone (LatheGeometry)
    const spinnerPts = [
      new THREE.Vector2(0.0, 0.92),
      new THREE.Vector2(0.14, 0.72),
      new THREE.Vector2(0.32, 0.36),
      new THREE.Vector2(0.46, -0.05),
      new THREE.Vector2(0.46, -0.22),
    ];
    const spinnerGeo = new THREE.LatheGeometry(spinnerPts, 40);
    spinnerGeo.rotateZ(-Math.PI / 2);
    const spinnerMesh = new THREE.Mesh(spinnerGeo, darkCoreMat);
    fanRotorGroup.add(spinnerMesh);

    // Iconic Aviation White Spiral Stripe on Spinner Cone
    const spiralPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 28; i++) {
      const f = i / 28;
      const r = THREE.MathUtils.lerp(0.04, 0.43, f);
      const x = THREE.MathUtils.lerp(0.86, 0.04, f);
      const ang = f * Math.PI * 2.4;
      spiralPts.push(new THREE.Vector3(x, Math.cos(ang) * r, Math.sin(ang) * r));
    }
    const spiralStripe = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spiralPts), 36, 0.018, 8, false),
      new THREE.MeshBasicMaterial({ color: "#f5f8fc" }),
    );
    fanRotorGroup.add(spiralStripe);

    // 24 Twisted Wide-Chord Titanium Fan Blades (Custom Swept Extruded Blade)
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.bezierCurveTo(0.24, 0.35, 0.32, 0.78, 0.24, 1.12);
    bladeShape.lineTo(-0.18, 1.14);
    bladeShape.bezierCurveTo(-0.26, 0.72, -0.2, 0.28, -0.14, 0);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.028,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 2,
    });
    bladeGeo.translate(0, 0.42, -0.014);

    // Apply aerodynamic pitch twist along span
    const bPos = bladeGeo.getAttribute("position");
    for (let i = 0; i < bPos.count; i++) {
      const y = bPos.getY(i);
      const spanFrac = THREE.MathUtils.clamp((y - 0.42) / 1.14, 0, 1);
      const twist = THREE.MathUtils.lerp(0.42, 0.92, spanFrac);
      const x = bPos.getX(i);
      const z = bPos.getZ(i);
      bPos.setX(i, x * Math.cos(twist) - z * Math.sin(twist));
      bPos.setZ(i, x * Math.sin(twist) + z * Math.cos(twist));
    }
    bladeGeo.computeVertexNormals();

    const fanBladeCount = 24;
    const fanBlades = new THREE.InstancedMesh(bladeGeo, titaniumMat, fanBladeCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < fanBladeCount; i++) {
      dummy.position.set(0, 0, 0);
      dummy.rotation.set((i / fanBladeCount) * Math.PI * 2, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      fanBlades.setMatrixAt(i, dummy.matrix);
    }
    fanBlades.instanceMatrix.needsUpdate = true;
    fanRotorGroup.add(fanBlades);

    // 3. Exposed Multi-Stage Axial High-Pressure Core + Counter-Rotating Compressor Spools
    const coreCasingPts = [
      new THREE.Vector2(0.86, 1.25),
      new THREE.Vector2(1.12, 0.7),
      new THREE.Vector2(1.06, -0.4),
      new THREE.Vector2(1.16, -1.25),
      new THREE.Vector2(0.98, -2.25),
      new THREE.Vector2(0.84, -2.95),
    ];
    const coreCasingGeo = new THREE.LatheGeometry(coreCasingPts, 48, Math.PI * 0.45, Math.PI * 1.45);
    coreCasingGeo.rotateZ(-Math.PI / 2);
    const coreCasing = new THREE.Mesh(coreCasingGeo, darkCoreMat);
    engine.add(coreCasing);

    // 3 Visible High-Pressure Compressor Rotor Discs (spinning fast inside the core cutaway!)
    const hpRotorGroup = new THREE.Group();
    engine.add(hpRotorGroup);

    const stageXs = [0.78, 0.34, -0.08];
    const stageRadii = [0.92, 0.84, 0.78];
    const hpBladeGeo = new THREE.BoxGeometry(0.14, 0.36, 0.024);

    stageXs.forEach((sx, sIdx) => {
      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(stageRadii[sIdx] * 0.62, stageRadii[sIdx] * 0.62, 0.24, 36),
        sIdx === 1 ? inconelBronzeMat : titaniumMat,
      );
      hub.rotation.z = Math.PI / 2;
      hub.position.x = sx;
      hpRotorGroup.add(hub);

      const bCount = 28 + sIdx * 4;
      const stageInst = new THREE.InstancedMesh(
        hpBladeGeo,
        sIdx === 1 ? inconelBronzeMat : titaniumMat,
        bCount,
      );
      for (let i = 0; i < bCount; i++) {
        const ang = (i / bCount) * Math.PI * 2;
        const r = stageRadii[sIdx] * 0.78;
        dummy.position.set(sx, Math.cos(ang) * r, Math.sin(ang) * r);
        dummy.rotation.set(ang, 0.45, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        stageInst.setMatrixAt(i, dummy.matrix);
      }
      stageInst.instanceMatrix.needsUpdate = true;
      hpRotorGroup.add(stageInst);
    });

    // 4. Annular Combustor Glow Core + 18 Fuel Injectors & Circumferential Braided Manifolds
    const combustorGlowMat = new THREE.MeshStandardMaterial({
      color: "#ffb469",
      emissive: "#ff7a29",
      emissiveIntensity: 2.6,
      roughness: 0.2,
    });
    const combustorRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.2, 20, 48),
      combustorGlowMat,
    );
    combustorRing.rotation.y = Math.PI / 2;
    combustorRing.position.x = -0.95;
    engine.add(combustorRing);

    // 18 Fuel Injector Fittings + External Titanium Fuel Manifold Ring
    const manifoldRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.036, 12, 60),
      fuelTubeMat,
    );
    manifoldRing.rotation.y = Math.PI / 2;
    manifoldRing.position.x = -0.78;
    engine.add(manifoldRing);

    const bleedRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.14, 0.028, 12, 60),
      titaniumMat,
    );
    bleedRing.rotation.y = Math.PI / 2;
    bleedRing.position.x = 0.22;
    engine.add(bleedRing);

    // Longitudinal Bleed-Air & Hydraulic Ducts Bolted Along Core
    for (let d = 0; d < 6; d++) {
      const ang = (d / 6) * Math.PI * 2 + 0.4;
      const r = 1.16;
      const pipeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.85, Math.cos(ang) * (r - 0.05), Math.sin(ang) * (r - 0.05)),
        new THREE.Vector3(-0.2, Math.cos(ang) * (r + 0.04), Math.sin(ang) * (r + 0.04)),
        new THREE.Vector3(-1.45, Math.cos(ang) * (r - 0.02), Math.sin(ang) * (r - 0.02)),
        new THREE.Vector3(-2.35, Math.cos(ang) * 1.02, Math.sin(ang) * 1.02),
      ]);
      const duct = new THREE.Mesh(
        new THREE.TubeGeometry(pipeCurve, 28, 0.024, 10, false),
        d % 2 === 0 ? fuelTubeMat : titaniumMat,
      );
      engine.add(duct);
    }

    // Center Exhaust Tailcone Bullet inside Nozzle
    const exhaustCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.56, 1.85, 36),
      inconelBronzeMat,
    );
    exhaustCone.rotation.z = Math.PI / 2;
    exhaustCone.position.x = -3.15;
    engine.add(exhaustCone);

    // 5. 18 Articulated Convergent-Divergent Titanium Exhaust Nozzle Petals!
    const petalCount = 18;
    const petalPivots: THREE.Group[] = [];
    const petalGeo = new THREE.BoxGeometry(1.18, 0.055, 0.31);
    petalGeo.translate(-0.56, 0, 0);

    for (let i = 0; i < petalCount; i++) {
      const ang = (i / petalCount) * Math.PI * 2;
      const holder = new THREE.Group();
      holder.position.set(-2.55, 0, 0);
      holder.rotation.x = ang;
      engine.add(holder);

      const pivot = new THREE.Group();
      pivot.position.set(0, 0.96, 0);
      holder.add(pivot);
      petalPivots.push(pivot);

      const petalMesh = new THREE.Mesh(
        petalGeo,
        i % 2 === 0 ? titaniumMat : inconelBronzeMat,
      );
      pivot.add(petalMesh);
    }

    // Nozzle Actuator Collar Ring
    const actuatorRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.04, 0.065, 16, 48),
      titaniumMat,
    );
    actuatorRing.rotation.y = Math.PI / 2;
    actuatorRing.position.x = -2.48;
    engine.add(actuatorRing);

    // 6. Custom GLSL Supersonic Mach Shock-Diamond Exhaust Plume Shader!
    const plumeMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uPower: { value: 0.65 },
        uCoreColor: { value: new THREE.Color("#4da6ff") },
        uHotColor: { value: new THREE.Color("#ff9d4d") },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uPower;
        uniform vec3 uCoreColor;
        uniform vec3 uHotColor;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main() {
          // vUv.y runs from nozzle exit (1.0) down to plume tip (0.0)
          float along = 1.0 - vUv.y;
          float radialSoft = pow(abs(dot(vNormal, vViewDir)), 1.35);

          // Standing supersonic Mach shock diamonds oscillating softly
          float diamonds = pow(max(0.0, sin(along * 26.0 - uTime * 18.0 * uPower) * 0.5 + 0.5), 4.0);
          float axialFade = smoothstep(0.0, 0.08, along) * smoothstep(1.0, 0.12, along);

          vec3 col = mix(uCoreColor, uHotColor, diamonds * 0.72 * uPower);
          col += vec3(0.95, 0.98, 1.0) * diamonds * 0.55 * uPower;

          float alpha = axialFade * radialSoft * (0.28 + diamonds * 0.72) * uPower;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const plumeGeo = new THREE.CylinderGeometry(0.76, 0.16, 4.8, 36, 24, true);
    plumeGeo.rotateZ(-Math.PI / 2);
    const plumeMesh = new THREE.Mesh(plumeGeo, plumeMat);
    plumeMesh.position.x = -5.75;
    engine.add(plumeMesh);

    // 5-Act Camera Rail
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(6.8, 2.05, 7.2),    // 0: Iconic intake fan three-quarter Hero portrait
      new THREE.Vector3(5.6, 0.8, 3.2),     // 1: Macro twisted 24-blade titanium fan & spinner spiral
      new THREE.Vector3(0.3, 3.4, 6.8),     // 2: Overhead cutaway inspection of spools & combustor
      new THREE.Vector3(-6.4, 1.85, 5.8),   // 3: Dramatic variable nozzle petals & Mach-diamond plume
      new THREE.Vector3(4.2, 2.6, -7.2),    // 4: Full aerospace cutaway technical elevation
    ]);

    const camTargetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.1, 0.25, 0),
      new THREE.Vector3(1.5, 0.25, 0),
      new THREE.Vector3(-0.4, 0.3, 0),
      new THREE.Vector3(-2.6, 0.25, 0),
      new THREE.Vector3(-0.2, 0.25, 0),
    ]);

    // Surgical Bloom (keeps titanium & carbon crisp while combustor & Mach diamonds glow)
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.34,
      0.42,
      1.15,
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
    let currentFanOmega = 4.2;
    const tempPos = new THREE.Vector3();
    const tempTarget = new THREE.Vector3();
    const goalColor = new THREE.Color();

    const animate = () => {
      timer.update();
      if (!visGuard.isVisible()) return;
      const dt = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();
      const motion = prefersReducedMotion ? 0.2 : 1;
      aeroBokeh.uniforms.uTime.value = elapsed * motion;
      tickCinemaGrade(cinemaPass, elapsed);

      smoothScroll += (scrollProgressRef.current - smoothScroll) * 0.065;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Retractable Cutaway Cowling Choreography
      const vMode = viewRef.current;
      const targetShellY = vMode === "assembled" ? 0 : vMode === "cutaway" ? 1.55 : 2.6;
      const targetShellOpacity = vMode === "assembled" ? 1.0 : vMode === "cutaway" ? 0.34 : 0.0;

      upperNacelleGroup.position.y = THREE.MathUtils.lerp(
        upperNacelleGroup.position.y,
        targetShellY,
        0.06,
      );
      upperCutawayMat.opacity = THREE.MathUtils.lerp(
        upperCutawayMat.opacity,
        targetShellOpacity,
        0.07,
      );
      upperNacelleGroup.visible = upperCutawayMat.opacity > 0.02;

      // Throttle Mechanics: Fan RPM, Counter-Rotating HP Core, Combustor Glow, Nozzle Petals & Plume
      const thr = throttleRef.current;
      const targetOmega = thr === "idle" ? 2.2 : thr === "cruise" ? 7.8 : 14.5;
      currentFanOmega = THREE.MathUtils.lerp(currentFanOmega, targetOmega, 0.045);

      fanRotorGroup.rotation.x += dt * currentFanOmega * motion;
      hpRotorGroup.rotation.x -= dt * currentFanOmega * 1.65 * motion;

      // Nozzle petals constrict cleanly under high thrust
      const targetPetalAngle = thr === "idle" ? -0.05 : thr === "cruise" ? -0.18 : -0.34;
      for (const pivot of petalPivots) {
        pivot.rotation.z = THREE.MathUtils.lerp(pivot.rotation.z, targetPetalAngle, 0.06);
      }

      // Combustor & Plume Plasma Intensities
      const targetPower = thr === "idle" ? 0.14 : thr === "cruise" ? 0.58 : 1.08;
      plumeMat.uniforms.uPower.value = THREE.MathUtils.lerp(
        plumeMat.uniforms.uPower.value,
        targetPower,
        0.06,
      );
      plumeMat.uniforms.uTime.value = elapsed * motion;
      plumeMesh.scale.set(
        THREE.MathUtils.lerp(0.55, 1.25, plumeMat.uniforms.uPower.value),
        1,
        1,
      );

      const targetEmissive = thr === "idle" ? 1.2 : thr === "cruise" ? 2.8 : 4.6;
      combustorGlowMat.emissiveIntensity = THREE.MathUtils.lerp(
        combustorGlowMat.emissiveIntensity,
        targetEmissive,
        0.06,
      );
      combustorGlowMat.emissive.lerp(
        goalColor.set(thr === "afterburn" ? "#7cc7ff" : "#ff8236"),
        0.06,
      );
      coreGlowLight.color.copy(combustorGlowMat.emissive);
      coreGlowLight.intensity = 14 + targetPower * 32;
      // Stream intake air tracer motes along engine axis (-X) proportional to fan RPM
      const mPos = moteGeo.getAttribute("position") as THREE.BufferAttribute;
      const airVel = (1.6 + targetPower * 4.8) * motion;
      for (let i = 0; i < moteCount; i++) {
        let mx = mPos.getX(i) - dt * airVel;
        if (mx < -7) mx = 7;
        mPos.setX(i, mx);
      }
      mPos.needsUpdate = true;

      // Camera choreography with RTL/LTR Hero framing
      camPosCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempPos);
      camTargetCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempTarget);

      const isDesktop = window.innerWidth >= 1024;
      const heroWeight = 1 - THREE.MathUtils.smoothstep(smoothScroll, 0.04, 0.22);
      const shiftSign = dirRef.current === "rtl" ? 1 : -1;
      const sideOffset = isDesktop ? 2.05 * heroWeight * shiftSign : 0;

      camera.position.set(
        tempPos.x + pointer.x * 0.45 * motion,
        tempPos.y + pointer.y * 0.28 * motion,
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
