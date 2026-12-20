"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import type { CryoStageId, ShieldModeId } from "@/i18n/monolith";
import { disposeScene } from "@/lib/three/dispose";
import { createPhotoStudioEnvironment } from "@/lib/three/studioEnv";
import { createBrushedMetalTextures } from "@/lib/three/textures";
import {
  attachBokehAttributes,
  createBrushedMetalNormalMaps,
  createCinemaGradePass,
  createSoftBokehMaterial,
  createVisibilityPauseController,
  getAdaptiveDpr,
  tickCinemaGrade,
} from "@/lib/three/studioCinema";

interface MonolithCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  shieldMode: ShieldModeId;
  cryoStage: CryoStageId;
  dir: "rtl" | "ltr";
}

export function MonolithCanvas({
  scrollProgressRef,
  shieldMode,
  cryoStage,
  dir,
}: MonolithCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shieldRef = useRef<ShieldModeId>(shieldMode);
  const stageRef = useRef<CryoStageId>(cryoStage);
  const dirRef = useRef<"rtl" | "ltr">(dir);

  useEffect(() => {
    shieldRef.current = shieldMode;
  }, [shieldMode]);

  useEffect(() => {
    stageRef.current = cryoStage;
  }, [cryoStage]);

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
    const cryoMetalPbr = createBrushedMetalNormalMaps(maxAnisotropy, 3, 2);
    const visGuard = createVisibilityPauseController();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#060a12");
    scene.fog = new THREE.FogExp2("#060a12", 0.028);

    scene.environment = createPhotoStudioEnvironment(renderer, "horologyGold");
    scene.environmentIntensity = 1.15;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(4.6, 0.7, 8.6);

    // Cryo Cleanroom Lighting Rig
    const hemi = new THREE.HemisphereLight("#d8ecff", "#070b14", 0.45);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight("#fff3dc", 2.3);
    keyLight.position.set(6, 9, 7);
    scene.add(keyLight);

    const cryoRim = new THREE.DirectionalLight("#3db8ff", 1.55);
    cryoRim.position.set(-7, 2, -6);
    scene.add(cryoRim);

    const stageThermalLight = new THREE.PointLight("#3db8ff", 32, 10, 2);
    stageThermalLight.position.set(0, -1.5, 1.4);
    scene.add(stageThermalLight);

    // =========================================================================
    // MONOLITH DILUTION-15MK — 24K GOLD-PLATED CRYOGENIC QUANTUM CHANDELIER
    // =========================================================================
    const chandelier = new THREE.Group();
    chandelier.position.y = 0.25;
    scene.add(chandelier);

    const metalTex = createBrushedMetalTextures(maxAnisotropy);

    const goldPlateMat = new THREE.MeshPhysicalMaterial({
      color: "#e6b85c",
      metalness: 0.98,
      roughness: 0.16,
      bumpMap: metalTex.bumpMap,
      bumpScale: 0.008,
      clearcoat: 0.4,
      clearcoatRoughness: 0.12,
    });

    const brushedGoldMat = new THREE.MeshStandardMaterial({
      color: "#d49f46",
      metalness: 0.95,
      roughness: 0.28,
      bumpMap: metalTex.bumpMap,
      bumpScale: 0.01,
    });

    const steelStrutMat = new THREE.MeshStandardMaterial({
      color: "#cbd5e1",
      metalness: 0.94,
      roughness: 0.22,
    });

    const copperCoilMat = new THREE.MeshStandardMaterial({
      color: "#c97442",
      metalness: 0.94,
      roughness: 0.22,
    });

    const titaniumShieldMat = new THREE.MeshPhysicalMaterial({
      color: "#cfd9e5",
      normalMap: cryoMetalPbr.normalMap,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughnessMap: cryoMetalPbr.roughnessMap,
      metalness: 0.96,
      roughness: 0.22,
      clearcoat: 0.6,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
    });

    // 1. Five Stacked Gold-Plated OFHC Copper Flange Plates (300K → 50K → 4K → 800mK → 15mK)
    const tiers = [
      { y: 2.55, r: 2.02, h: 0.18 },
      { y: 1.52, r: 1.76, h: 0.14 },
      { y: 0.52, r: 1.52, h: 0.14 },
      { y: -0.48, r: 1.28, h: 0.13 },
      { y: -1.48, r: 1.06, h: 0.15 },
    ];

    const boltGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.07, 6);
    const totalBolts = tiers.length * 16;
    const boltsInst = new THREE.InstancedMesh(boltGeo, steelStrutMat, totalBolts);
    const dummy = new THREE.Object3D();
    let bIdx = 0;

    for (const t of tiers) {
      const flange = new THREE.Mesh(
        new THREE.CylinderGeometry(t.r, t.r, t.h, 64),
        goldPlateMat,
      );
      flange.position.y = t.y;
      chandelier.add(flange);

      const bevelTrim = new THREE.Mesh(
        new THREE.TorusGeometry(t.r, 0.025, 10, 64),
        brushedGoldMat,
      );
      bevelTrim.rotation.x = Math.PI / 2;
      bevelTrim.position.y = t.y + t.h / 2;
      chandelier.add(bevelTrim);

      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        const br = t.r - 0.12;
        dummy.position.set(Math.cos(ang) * br, t.y + t.h / 2 + 0.025, Math.sin(ang) * br);
        dummy.rotation.set(0, ang, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        boltsInst.setMatrixAt(bIdx++, dummy.matrix);
      }
    }
    boltsInst.instanceMatrix.needsUpdate = true;
    chandelier.add(boltsInst);

    // Top Vacuum Header Mount Flange Ring & Feedthrough Turrets
    const topCap = new THREE.Mesh(
      new THREE.CylinderGeometry(2.14, 2.08, 0.24, 64),
      steelStrutMat,
    );
    topCap.position.y = 2.78;
    chandelier.add(topCap);

    // Vertical Structural Tie-Rods Connecting Tiers (3 concentric circles of struts)
    for (let t = 0; t < tiers.length - 1; t++) {
      const upper = tiers[t];
      const lower = tiers[t + 1];
      const midY = (upper.y + lower.y) / 2;
      const len = upper.y - lower.y;
      const rodR = lower.r - 0.24;
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + t * 0.26;
        const rod = new THREE.Mesh(
          new THREE.CylinderGeometry(0.032, 0.032, len, 14),
          i % 2 === 0 ? steelStrutMat : brushedGoldMat,
        );
        rod.position.set(Math.cos(ang) * rodR, midY, Math.sin(ang) * rodR);
        chandelier.add(rod);
      }
    }

    // 2. 36 Semi-Rigid Gold Coaxial RF Microwave Cable Harnesses + 72 Brass Attenuators!
    const attenGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.18, 12);
    const attenPositions: THREE.Vector3[] = [];

    for (let bundle = 0; bundle < 12; bundle++) {
      const baseAngle = (bundle / 12) * Math.PI * 2;
      for (let sub = -1; sub <= 1; sub++) {
        const ang = baseAngle + sub * 0.095;
        const pts: THREE.Vector3[] = [];
        for (let t = 0; t < tiers.length; t++) {
          const r = tiers[t].r - 0.28 + sub * 0.05;
          pts.push(new THREE.Vector3(Math.cos(ang) * r, tiers[t].y, Math.sin(ang) * r));
          if (t < tiers.length - 1) {
            // Graceful outward coaxial thermal stress-relief bend between plates
            const midY = (tiers[t].y + tiers[t + 1].y) / 2;
            const bowR = (tiers[t].r + tiers[t + 1].r) * 0.5 - 0.06 + (sub === 0 ? 0.09 : 0);
            const bowPt = new THREE.Vector3(
              Math.cos(ang + 0.08) * bowR,
              midY,
              Math.sin(ang + 0.08) * bowR,
            );
            pts.push(bowPt);
            if (sub === 0 && (t === 1 || t === 2)) {
              attenPositions.push(bowPt);
            }
          }
        }
        const coaxCurve = new THREE.CatmullRomCurve3(pts);
        const coaxMesh = new THREE.Mesh(
          new THREE.TubeGeometry(coaxCurve, 44, 0.014, 6, false),
          sub === 0 ? goldPlateMat : copperCoilMat,
        );
        chandelier.add(coaxMesh);
      }
    }

    const attenInst = new THREE.InstancedMesh(
      attenGeo,
      brushedGoldMat,
      attenPositions.length,
    );
    attenPositions.forEach((p, idx) => {
      dummy.position.copy(p);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      attenInst.setMatrixAt(idx, dummy.matrix);
    });
    attenInst.instanceMatrix.needsUpdate = true;
    chandelier.add(attenInst);

    // 3. Central Helical Copper Cryo Heat-Exchanger Coil & Pulse-Tube Column
    const centralColumn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.18, 4.1, 28),
      steelStrutMat,
    );
    centralColumn.position.y = 0.55;
    chandelier.add(centralColumn);

    const helixPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 64; i++) {
      const f = i / 64;
      const ang = f * Math.PI * 12;
      const r = THREE.MathUtils.lerp(0.58, 0.36, f);
      const y = THREE.MathUtils.lerp(1.4, -1.3, f);
      helixPts.push(new THREE.Vector3(Math.cos(ang) * r, y, Math.sin(ang) * r));
    }
    const heatExchangerCoil = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helixPts), 96, 0.024, 8, false),
      copperCoilMat,
    );
    chandelier.add(heatExchangerCoil);

    // 4. Bottom 15 mK Superconducting Quantum Processor Mixing Chamber & Sapphire Core
    const processorCan = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.42, 0.62, 32),
      goldPlateMat,
    );
    processorCan.position.y = -1.9;
    chandelier.add(processorCan);

    const quantumCoreMat = new THREE.MeshStandardMaterial({
      color: "#7dd3fc",
      emissive: "#3db8ff",
      emissiveIntensity: 3.0,
      roughness: 0.12,
      metalness: 0.4,
    });
    const processorRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.47, 0.032, 14, 48),
      quantumCoreMat,
    );
    processorRing.rotation.x = Math.PI / 2;
    processorRing.position.y = -2.02;
    chandelier.add(processorRing);

    const sapphireChip = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      quantumCoreMat,
    );
    sapphireChip.position.y = -2.42;
    chandelier.add(sapphireChip);

    // 5. Retractable Brushed-Titanium Vacuum Cryostat Shield Cylinder!
    const vacuumShieldGroup = new THREE.Group();
    const shieldCylinder = new THREE.Mesh(
      new THREE.CylinderGeometry(2.14, 2.14, 5.2, 64, 1, true),
      titaniumShieldMat,
    );
    shieldCylinder.position.y = 0.08;
    vacuumShieldGroup.add(shieldCylinder);

    const shieldBottomCap = new THREE.Mesh(
      new THREE.CylinderGeometry(2.14, 2.02, 0.18, 64),
      titaniumShieldMat,
    );
    shieldBottomCap.position.y = -2.55;
    vacuumShieldGroup.add(shieldBottomCap);
    chandelier.add(vacuumShieldGroup);

    // Traveling Thermal Pulse Halo Ring sliding smoothly between Cryo Stages!
    const thermalHaloMat = new THREE.MeshBasicMaterial({
      color: "#3db8ff",
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const thermalHalo = new THREE.Mesh(
      new THREE.TorusGeometry(1.42, 0.022, 12, 64),
      thermalHaloMat,
    );
    thermalHalo.rotation.x = Math.PI / 2;
    thermalHalo.position.y = -1.48;
    chandelier.add(thermalHalo);

    // Floating cryogenic sapphire quantum bokeh motes
    const moteCount = 120;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      const r = 1.6 + Math.random() * 4.5;
      const a = Math.random() * Math.PI * 2;
      motePos[i * 3] = Math.cos(a) * r;
      motePos[i * 3 + 1] = (Math.random() - 0.5) * 6.4;
      motePos[i * 3 + 2] = Math.sin(a) * r;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    attachBokehAttributes(moteGeo, moteCount, 0.1, 0.28);
    const cryoBokeh = createSoftBokehMaterial({
      coreColor: "#e0f2fe",
      edgeColor: "#3db8ff",
      scale: 185,
      opacity: 0.68,
    });
    const cryoMotes = new THREE.Points(moteGeo, cryoBokeh.material);
    scene.add(cryoMotes);

    // 5-Act Camera Rail
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(4.6, 0.65, 8.6),    // 0: Hero full chandelier silhouette
      new THREE.Vector3(3.4, 2.1, 4.4),     // 1: Macro gold OFHC plates & perimeter hex bolts
      new THREE.Vector3(-4.0, 0.25, 3.9),   // 2: Close-up coaxial RF microwave harnesses & attenuators
      new THREE.Vector3(2.8, -1.75, 3.8),   // 3: Dramatic low look into 15 mK sapphire mixing core
      new THREE.Vector3(-2.6, 0.8, 8.4),    // 4: Full laboratory elevation overview
    ]);

    const camTargetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.25, 0),
      new THREE.Vector3(0, 1.35, 0),
      new THREE.Vector3(0, 0.15, 0),
      new THREE.Vector3(0, -1.85, 0),
      new THREE.Vector3(0, 0.2, 0),
    ]);

    // Surgical Bloom
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.32,
      0.42,
      1.16,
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
    const tempPos = new THREE.Vector3();
    const tempTarget = new THREE.Vector3();
    const goalColor = new THREE.Color();

    const animate = () => {
      timer.update();
      if (!visGuard.isVisible()) return;
      const elapsed = timer.getElapsed();
      const motion = prefersReducedMotion ? 0.2 : 1;
      cryoBokeh.uniforms.uTime.value = elapsed * motion;
      cryoMotes.rotation.y = -elapsed * 0.03 * motion;
      tickCinemaGrade(cinemaPass, elapsed);

      smoothScroll += (scrollProgressRef.current - smoothScroll) * 0.065;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Retractable Titanium Vacuum Shield
      const sMode = shieldRef.current;
      const targetShieldY = sMode === "sealed" ? 0 : sMode === "cutaway" ? -3.1 : -6.2;
      const targetShieldOpacity = sMode === "sealed" ? 0.94 : sMode === "cutaway" ? 0.42 : 0.0;
      vacuumShieldGroup.position.y = THREE.MathUtils.lerp(
        vacuumShieldGroup.position.y,
        targetShieldY,
        0.06,
      );
      titaniumShieldMat.opacity = THREE.MathUtils.lerp(
        titaniumShieldMat.opacity,
        targetShieldOpacity,
        0.07,
      );
      vacuumShieldGroup.visible = titaniumShieldMat.opacity > 0.02;

      // Live Thermal Stage Halo & Lighting Temperature
      const st = stageRef.current;
      const haloY = st === "room" ? 2.55 : st === "helium" ? 0.52 : -1.48;
      const haloScale = st === "room" ? 1.48 : st === "helium" ? 1.12 : 0.8;
      const haloHex = st === "room" ? "#ffad54" : st === "helium" ? "#7cd4ff" : "#3db8ff";

      thermalHalo.position.y = THREE.MathUtils.lerp(thermalHalo.position.y, haloY, 0.06);
      const sNow = THREE.MathUtils.lerp(thermalHalo.scale.x, haloScale, 0.06);
      thermalHalo.scale.set(sNow, sNow, 1);
      thermalHaloMat.color.lerp(goalColor.set(haloHex), 0.06);
      cryoBokeh.uniforms.uEdgeColor.value.lerp(goalColor.set(haloHex), 0.06);
      stageThermalLight.color.copy(thermalHaloMat.color);
      stageThermalLight.position.y = thermalHalo.position.y;

      sapphireChip.rotation.y = elapsed * 0.9 * motion;
      chandelier.rotation.y = elapsed * 0.08 * motion;

      // Camera choreography with RTL/LTR Hero framing
      camPosCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempPos);
      camTargetCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempTarget);

      const isDesktop = window.innerWidth >= 1024;
      const heroWeight = 1 - THREE.MathUtils.smoothstep(smoothScroll, 0.04, 0.22);
      const sideShift = isDesktop ? (dirRef.current === "rtl" ? 1.95 : -1.95) * heroWeight : 0;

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
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      visGuard.dispose();
      cryoMetalPbr.dispose();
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
