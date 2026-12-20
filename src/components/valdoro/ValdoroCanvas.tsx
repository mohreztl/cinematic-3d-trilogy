"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import type { BrewStageId, ChassisFinishId } from "@/i18n/valdoro";
import { disposeScene } from "@/lib/three/dispose";
import { createPhotoStudioEnvironment } from "@/lib/three/studioEnv";
import { createGaugeDialTexture } from "@/lib/three/cadGeometry";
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
  createWalnutTextures,
} from "@/lib/three/textures";

interface ValdoroCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  brewStage: BrewStageId;
  chassisFinish: ChassisFinishId;
  dir: "rtl" | "ltr";
}

const FINISH_STYLES: Record<
  ChassisFinishId,
  { bodyColor: string; bodyRough: number; bodyMetal: number; trimColor: string; trimRough: number }
> = {
  chrome: {
    bodyColor: "#ebeff4",
    bodyRough: 0.08,
    bodyMetal: 1.0,
    trimColor: "#d9a252",
    trimRough: 0.2,
  },
  obsidian: {
    bodyColor: "#1b1c1f",
    bodyRough: 0.36,
    bodyMetal: 0.68,
    trimColor: "#e2b262",
    trimRough: 0.16,
  },
  copper: {
    bodyColor: "#c97448",
    bodyRough: 0.16,
    bodyMetal: 0.96,
    trimColor: "#332a25",
    trimRough: 0.34,
  },
};

export function ValdoroCanvas({
  scrollProgressRef,
  brewStage,
  chassisFinish,
  dir,
}: ValdoroCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<BrewStageId>(brewStage);
  const finishRef = useRef<ChassisFinishId>(chassisFinish);
  const dirRef = useRef<"rtl" | "ltr">(dir);

  useEffect(() => {
    stageRef.current = brewStage;
  }, [brewStage]);

  useEffect(() => {
    finishRef.current = chassisFinish;
  }, [chassisFinish]);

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
    const visGuard = createVisibilityPauseController();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0d0b0a");
    scene.fog = new THREE.FogExp2("#0d0b0a", 0.032);

    // High-contrast Photographic Softbox HDRI so mirror chrome & glass reflect crisp light strips
    scene.environment = createPhotoStudioEnvironment(renderer, "warmChrome");
    scene.environmentIntensity = 1.08;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 80);
    camera.position.set(4.8, 3.1, 7.6);

    // Key, Fill & Rim photographic lights
    const hemi = new THREE.HemisphereLight("#fff0dc", "#14100d", 0.45);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight("#fff3e2", 2.4);
    keyLight.position.set(5.5, 9.0, 6.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0002;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const warmRim = new THREE.DirectionalLight("#ffb86c", 1.35);
    warmRim.position.set(-6.5, 4.5, -5.0);
    scene.add(warmRim);

    const barSpot = new THREE.PointLight("#ffcf8f", 16, 7, 2);
    barSpot.position.set(0, 2.35, 1.85);
    scene.add(barSpot);

    // Studio Honed Slate Countertop
    const counter = new THREE.Mesh(
      new THREE.CylinderGeometry(14, 14, 0.25, 64),
      new THREE.MeshStandardMaterial({
        color: "#141210",
        roughness: 0.34,
        metalness: 0.28,
      }),
    );
    counter.position.y = -0.125;
    counter.receiveShadow = true;
    scene.add(counter);

    // =========================================================================
    // CAFFÈ VALDORO LEVA-IX — MULTI-PART PRECISION CAD ESPRESSO MACHINE
    // =========================================================================
    const machine = new THREE.Group();
    scene.add(machine);

    const walnutTex = createWalnutTextures(maxAnisotropy);
    const metalTex = createBrushedMetalTextures(maxAnisotropy);

    const f0 = FINISH_STYLES[finishRef.current];
    const chassisMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(f0.bodyColor),
      metalness: f0.bodyMetal,
      roughness: f0.bodyRough,
      clearcoat: 0.85,
      clearcoatRoughness: 0.06,
    });

    const mirrorChromeMat = new THREE.MeshPhysicalMaterial({
      color: "#f2f5f8",
      metalness: 1.0,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
    });

    const brushedSteelMat = new THREE.MeshStandardMaterial({
      color: "#cfd6de",
      metalness: 0.94,
      roughness: 0.24,
      bumpMap: metalTex.bumpMap,
      bumpScale: 0.008,
    });

    const trimBrassMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(f0.trimColor),
      metalness: 0.94,
      roughness: f0.trimRough,
      bumpMap: metalTex.bumpMap,
      bumpScale: 0.01,
    });

    const walnutMat = new THREE.MeshStandardMaterial({
      map: walnutTex.map,
      bumpMap: walnutTex.bumpMap,
      bumpScale: 0.018,
      roughnessMap: walnutTex.roughnessMap,
      roughness: 0.44,
      metalness: 0.04,
    });

    const darkRubberMat = new THREE.MeshStandardMaterial({
      color: "#161515",
      roughness: 0.78,
      metalness: 0.08,
    });

    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: "#f6f2eb",
      roughness: 0.14,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });

    // 1. Four Machined Cylindrical Isolation Feet
    const footCoords: [number, number][] = [
      [-1.38, -1.2],
      [1.38, -1.2],
      [-1.38, 1.45],
      [1.38, 1.45],
    ];
    for (const [fx, fz] of footCoords) {
      const foot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.18, 0.24, 28),
        darkRubberMat,
      );
      foot.position.set(fx, 0.12, fz);
      foot.castShadow = true;
      machine.add(foot);

      const footCollar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.18, 0.08, 28),
        trimBrassMat,
      );
      footCollar.position.set(fx, 0.22, fz);
      machine.add(footCollar);
    }

    // 2. Main Sculpted Side-Cheek Chassis (Curved Extruded Profile)
    const cheekShape = new THREE.Shape();
    cheekShape.moveTo(-1.55, 0.26);
    cheekShape.lineTo(1.72, 0.26);
    cheekShape.lineTo(1.72, 0.72);
    cheekShape.lineTo(0.86, 0.72);
    cheekShape.lineTo(0.86, 2.55);
    cheekShape.bezierCurveTo(0.86, 3.32, 0.45, 3.68, -0.35, 3.68);
    cheekShape.lineTo(-1.25, 3.68);
    cheekShape.bezierCurveTo(-1.5, 3.68, -1.58, 3.45, -1.58, 3.15);
    cheekShape.lineTo(-1.55, 0.26);

    const cheekGeo = new THREE.ExtrudeGeometry(cheekShape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 5,
      curveSegments: 28,
    });
    cheekGeo.rotateY(Math.PI / 2);

    const leftCheek = new THREE.Mesh(cheekGeo, chassisMat);
    leftCheek.position.set(-1.62, 0, 0);
    leftCheek.castShadow = true;
    leftCheek.receiveShadow = true;
    machine.add(leftCheek);

    const rightCheek = new THREE.Mesh(cheekGeo, chassisMat);
    rightCheek.position.set(1.44, 0, 0);
    rightCheek.castShadow = true;
    rightCheek.receiveShadow = true;
    machine.add(rightCheek);

    // Central Boiler Body Enclosure & Mirror Front Backsplash
    const boilerBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.96, 3.36, 2.38),
      chassisMat,
    );
    boilerBody.position.set(0, 1.96, -0.34);
    boilerBody.castShadow = true;
    boilerBody.receiveShadow = true;
    machine.add(boilerBody);

    // Recessed Mirror Front Faceplate behind Grouphead
    const frontMirrorPanel = new THREE.Mesh(
      new THREE.BoxGeometry(2.86, 2.55, 0.08),
      mirrorChromeMat,
    );
    frontMirrorPanel.position.set(0, 1.98, 0.85);
    machine.add(frontMirrorPanel);

    // Upper Recessed Instrument Brow Canopy overhanging grouphead
    const upperBrow = new THREE.Mesh(
      new THREE.BoxGeometry(2.94, 0.62, 0.72),
      chassisMat,
    );
    upperBrow.position.set(0, 3.34, 1.02);
    upperBrow.castShadow = true;
    machine.add(upperBrow);

    // Brass Signature Accent Trim along Brow Front
    const browTrim = new THREE.Mesh(
      new THREE.BoxGeometry(2.96, 0.055, 0.06),
      trimBrassMat,
    );
    browTrim.position.set(0, 3.04, 1.38);
    machine.add(browTrim);

    // 3. Top Cup-Warming Tray, Bent Chrome Guard Rail & 2 Porcelain Demitasse Cups
    const warmerPlate = new THREE.Mesh(
      new THREE.BoxGeometry(2.74, 0.05, 2.15),
      brushedSteelMat,
    );
    warmerPlate.position.set(0, 3.68, -0.32);
    machine.add(warmerPlate);

    const railCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.34, 4.02, 0.68),
      new THREE.Vector3(-1.34, 4.02, -1.32),
      new THREE.Vector3(0, 4.02, -1.34),
      new THREE.Vector3(1.34, 4.02, -1.32),
      new THREE.Vector3(1.34, 4.02, 0.68),
    ]);
    const cupRail = new THREE.Mesh(
      new THREE.TubeGeometry(railCurve, 44, 0.032, 12, false),
      mirrorChromeMat,
    );
    machine.add(cupRail);

    const railPosts: [number, number][] = [
      [-1.34, 0.64],
      [-1.34, -1.3],
      [1.34, -1.3],
      [1.34, 0.64],
    ];
    for (const [px, pz] of railPosts) {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.036, 0.34, 14),
        trimBrassMat,
      );
      post.position.set(px, 3.85, pz);
      machine.add(post);
    }

    // Lathe-turned Porcelain Espresso Cups resting on the warmer
    const cupPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.18, 0.0),
      new THREE.Vector2(0.24, 0.14),
      new THREE.Vector2(0.28, 0.42),
      new THREE.Vector2(0.26, 0.44),
      new THREE.Vector2(0.23, 0.14),
      new THREE.Vector2(0.0, 0.04),
    ];
    const porcelainCupGeo = new THREE.LatheGeometry(cupPts, 36);
    for (const [cx, cz] of [
      [-0.65, -0.45],
      [0.12, -0.62],
    ]) {
      const cup = new THREE.Mesh(porcelainCupGeo, porcelainMat);
      cup.position.set(cx, 3.7, cz);
      cup.castShadow = true;
      machine.add(cup);

      const handle = new THREE.Mesh(
        new THREE.TorusGeometry(0.11, 0.022, 10, 24, Math.PI),
        porcelainMat,
      );
      handle.position.set(cx + 0.25, 3.94, cz);
      handle.rotation.z = -Math.PI / 2;
      machine.add(handle);
    }

    // 4. Lower Drip Tray Basin + Precision Slotted Stainless Grate (InstancedMesh)
    const dripBasin = new THREE.Mesh(
      new THREE.BoxGeometry(2.94, 0.44, 0.96),
      chassisMat,
    );
    dripBasin.position.set(0, 0.48, 1.3);
    dripBasin.castShadow = true;
    dripBasin.receiveShadow = true;
    machine.add(dripBasin);

    const dripLip = new THREE.Mesh(
      new THREE.BoxGeometry(2.96, 0.04, 0.06),
      trimBrassMat,
    );
    dripLip.position.set(0, 0.69, 1.78);
    machine.add(dripLip);

    const slatCount = 24;
    const slatGeo = new THREE.BoxGeometry(0.065, 0.03, 0.78);
    const grateInstanced = new THREE.InstancedMesh(slatGeo, brushedSteelMat, slatCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < slatCount; i++) {
      const x = THREE.MathUtils.lerp(-1.32, 1.32, i / (slatCount - 1));
      dummy.position.set(x, 0.715, 1.3);
      dummy.updateMatrix();
      grateInstanced.setMatrixAt(i, dummy.matrix);
    }
    grateInstanced.instanceMatrix.needsUpdate = true;
    machine.add(grateInstanced);

    // 5. Iconic E61 Chromed Brass Grouphead (LatheGeometry 64 segments!)
    const groupCenterZ = 1.48;
    const e61Profile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.36, 0.0),
      new THREE.Vector2(0.38, 0.08),
      new THREE.Vector2(0.34, 0.14),
      new THREE.Vector2(0.42, 0.24),
      new THREE.Vector2(0.44, 0.56),
      new THREE.Vector2(0.35, 0.76),
      new THREE.Vector2(0.34, 0.98),
      new THREE.Vector2(0.38, 1.04),
      new THREE.Vector2(0.38, 1.18),
      new THREE.Vector2(0.24, 1.28),
      new THREE.Vector2(0.24, 1.42),
      new THREE.Vector2(0.0, 1.44),
    ];
    const e61Bell = new THREE.Mesh(
      new THREE.LatheGeometry(e61Profile, 64),
      mirrorChromeMat,
    );
    e61Bell.position.set(0, 1.66, groupCenterZ);
    e61Bell.castShadow = true;
    machine.add(e61Bell);

    // Grouphead Mounting Neck Bridge back to Boiler Faceplate
    const groupNeck = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 0.95, 0.65),
      mirrorChromeMat,
    );
    groupNeck.position.set(0, 2.28, 1.16);
    machine.add(groupNeck);

    // Brass Thermosyphon Hex Crown Nut atop Grouphead
    const crownNut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.26, 0.14, 6),
      trimBrassMat,
    );
    crownNut.position.set(0, 3.04, groupCenterZ);
    machine.add(crownNut);

    // 6. Articulated Spring-Lever Arm + Turned Walnut Grip (Pulls down smoothly on 9-Bar Extract!)
    const leverPivot = new THREE.Group();
    leverPivot.position.set(0, 3.16, groupCenterZ);
    machine.add(leverPivot);

    const leverYoke = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.34, 24),
      mirrorChromeMat,
    );
    leverYoke.rotation.z = Math.PI / 2;
    leverPivot.add(leverYoke);

    const leverShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.056, 1.45, 24),
      mirrorChromeMat,
    );
    leverShaft.position.set(0, 0.72, 0.25);
    leverShaft.rotation.x = 0.34;
    leverShaft.castShadow = true;
    leverPivot.add(leverShaft);

    const leverGripPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.05, 0.04),
      new THREE.Vector2(0.09, 0.22),
      new THREE.Vector2(0.125, 0.44),
      new THREE.Vector2(0.11, 0.56),
      new THREE.Vector2(0.0, 0.61),
    ];
    const leverWalnutGrip = new THREE.Mesh(
      new THREE.LatheGeometry(leverGripPts, 36),
      walnutMat,
    );
    leverWalnutGrip.position.set(0, 1.32, 0.47);
    leverWalnutGrip.rotation.x = 0.34;
    leverWalnutGrip.castShadow = true;
    leverPivot.add(leverWalnutGrip);

    // 7. 58.55 mm Naked Portafilter + Turned Italian Walnut Ergonomic Handle
    const portafilter = new THREE.Group();
    portafilter.position.set(0, 1.62, groupCenterZ);
    machine.add(portafilter);

    const pfBasketRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.41, 0.38, 0.26, 48, 1, true),
      mirrorChromeMat,
    );
    portafilter.add(pfBasketRing);

    const pfFilterMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.35, 0.04, 40),
      new THREE.MeshStandardMaterial({
        color: "#7a5b3b",
        metalness: 0.72,
        roughness: 0.38,
      }),
    );
    pfFilterMesh.position.y = -0.09;
    portafilter.add(pfFilterMesh);

    const pfFerrule = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.11, 0.36, 24),
      mirrorChromeMat,
    );
    pfFerrule.rotation.x = Math.PI / 2 + 0.14;
    pfFerrule.position.set(0, -0.02, 0.52);
    portafilter.add(pfFerrule);

    const pfHandlePts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.085, 0.02),
      new THREE.Vector2(0.095, 0.28),
      new THREE.Vector2(0.138, 0.74),
      new THREE.Vector2(0.148, 1.05),
      new THREE.Vector2(0.12, 1.22),
      new THREE.Vector2(0.0, 1.25),
    ];
    const pfHandle = new THREE.Mesh(
      new THREE.LatheGeometry(pfHandlePts, 40),
      walnutMat,
    );
    pfHandle.rotation.x = Math.PI / 2 + 0.14;
    pfHandle.position.set(0, -0.05, 0.66);
    pfHandle.castShadow = true;
    portafilter.add(pfHandle);

    const pfEndCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.122, 0.105, 0.06, 32),
      trimBrassMat,
    );
    pfEndCap.rotation.x = Math.PI / 2 + 0.14;
    pfEndCap.position.set(0, -0.22, 1.88);
    portafilter.add(pfEndCap);

    // 8. Twin Recessed Analog Pressure Gauges with Live Rotating 3D Needles!
    const createAnalogGauge = (
      xPos: number,
      title: string,
      maxBar: number,
      g0: number,
      g1: number,
      red0: number,
    ) => {
      const gaugeGroup = new THREE.Group();
      gaugeGroup.position.set(xPos, 2.52, 0.91);
      machine.add(gaugeGroup);

      const bezel = new THREE.Mesh(
        new THREE.TorusGeometry(0.32, 0.042, 16, 48),
        trimBrassMat,
      );
      gaugeGroup.add(bezel);

      const dialTex = createGaugeDialTexture(title, maxBar, g0, g1, red0);
      const dialFace = new THREE.Mesh(
        new THREE.CircleGeometry(0.305, 48),
        new THREE.MeshStandardMaterial({
          map: dialTex,
          roughness: 0.35,
          metalness: 0.08,
        }),
      );
      dialFace.position.z = 0.005;
      gaugeGroup.add(dialFace);

      // Rotating Needle Pivot
      const needlePivot = new THREE.Group();
      needlePivot.position.z = 0.022;
      gaugeGroup.add(needlePivot);

      const needleBlade = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.016, 0.008),
        new THREE.MeshStandardMaterial({
          color: "#e63b2e",
          emissive: "#a82419",
          emissiveIntensity: 0.45,
          roughness: 0.3,
        }),
      );
      needleBlade.position.x = 0.09;
      needlePivot.add(needleBlade);

      const centerPin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 0.02, 20),
        trimBrassMat,
      );
      centerPin.rotation.x = Math.PI / 2;
      needlePivot.add(centerPin);

      // Domed Glass Gauge Lens
      const lens = new THREE.Mesh(
        new THREE.CircleGeometry(0.31, 40),
        new THREE.MeshPhysicalMaterial({
          color: "#ffffff",
          transparent: true,
          opacity: 0.16,
          roughness: 0.04,
          clearcoat: 1.0,
        }),
      );
      lens.position.z = 0.038;
      gaugeGroup.add(lens);

      return needlePivot;
    };

    const boilerNeedle = createAnalogGauge(-0.92, "BOILER", 3, 1.1, 1.5, 2.2);
    const brewNeedle = createAnalogGauge(0.92, "BREW", 16, 8, 10, 12.5);

    // 9. Articulated Gooseneck Cool-Touch Steam Wand + Rotary Valve
    const valveBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.25, 0.22, 32),
      walnutMat,
    );
    valveBody.rotation.x = Math.PI / 2;
    valveBody.position.set(1.06, 3.32, 1.44);
    machine.add(valveBody);

    const valveTrim = new THREE.Mesh(
      new THREE.TorusGeometry(0.225, 0.024, 12, 32),
      trimBrassMat,
    );
    valveTrim.position.set(1.06, 3.32, 1.54);
    machine.add(valveTrim);

    const wandCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.02, 2.15, 0.92),
      new THREE.Vector3(1.12, 1.85, 1.18),
      new THREE.Vector3(1.18, 1.42, 1.38),
      new THREE.Vector3(1.08, 1.06, 1.52),
    ]);
    const steamWand = new THREE.Mesh(
      new THREE.TubeGeometry(wandCurve, 36, 0.036, 16, false),
      mirrorChromeMat,
    );
    steamWand.castShadow = true;
    machine.add(steamWand);

    const steamGuard = new THREE.Mesh(
      new THREE.CylinderGeometry(0.056, 0.056, 0.24, 20),
      darkRubberMat,
    );
    steamGuard.position.set(1.15, 1.62, 1.29);
    steamGuard.rotation.x = 0.42;
    machine.add(steamGuard);

    const steamTip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.044, 0.052, 0.1, 20),
      trimBrassMat,
    );
    steamTip.position.set(1.07, 1.02, 1.54);
    steamTip.rotation.x = 0.35;
    machine.add(steamTip);

    // 10. Double-Wall Borosilicate Crystal Espresso Shot Glass + Live Pouring Crema!
    const glassOuterPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.25, 0.0),
      new THREE.Vector2(0.28, 0.08),
      new THREE.Vector2(0.34, 0.64),
      new THREE.Vector2(0.32, 0.66),
      new THREE.Vector2(0.26, 0.14),
      new THREE.Vector2(0.0, 0.1),
    ];
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      transmission: 0.92,
      ior: 1.5,
      thickness: 0.25,
      roughness: 0.04,
      clearcoat: 1.0,
    });
    const espressoGlass = new THREE.Mesh(
      new THREE.LatheGeometry(glassOuterPts, 48),
      glassMat,
    );
    espressoGlass.position.set(0, 0.73, groupCenterZ);
    machine.add(espressoGlass);

    // Liquid Espresso + Golden Crema Dome inside the crystal glass
    const shotLiquidGroup = new THREE.Group();
    shotLiquidGroup.position.set(0, 0.84, groupCenterZ);
    machine.add(shotLiquidGroup);

    const darkCoffeeMat = new THREE.MeshStandardMaterial({
      color: "#221008",
      roughness: 0.16,
      metalness: 0.05,
    });
    const cremaMat = new THREE.MeshStandardMaterial({
      color: "#c9853d",
      emissive: "#572f0e",
      emissiveIntensity: 0.3,
      roughness: 0.38,
      metalness: 0.05,
    });

    const coffeeBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.265, 0.22, 0.36, 36),
      darkCoffeeMat,
    );
    coffeeBody.position.y = 0.18;
    shotLiquidGroup.add(coffeeBody);

    const cremaLayer = new THREE.Mesh(
      new THREE.CylinderGeometry(0.275, 0.265, 0.11, 36),
      cremaMat,
    );
    cremaLayer.position.y = 0.41;
    shotLiquidGroup.add(cremaLayer);

    // Custom GLSL Tiger-Striped Viscous Espresso Pouring Stream from Portafilter!
    const pourMat = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uFlow: { value: 1.0 },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          float wobble = sin(p.y * 18.0 - uTime * 16.0) * 0.004;
          p.x += wobble;
          p.z += cos(p.y * 16.0 - uTime * 14.0) * 0.004;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uFlow;
        varying vec2 vUv;
        void main() {
          float stripe = sin(vUv.y * 26.0 + uTime * 14.0) * 0.5 + 0.5;
          vec3 espresso = vec3(0.14, 0.05, 0.02);
          vec3 tigerGold = vec3(0.82, 0.50, 0.20);
          vec3 col = mix(espresso, tigerGold, pow(stripe, 1.6) * 0.85);
          gl_FragColor = vec4(col, uFlow);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    const pourStream = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.018, 0.66, 20, 24),
      pourMat,
    );
    pourStream.position.set(0, 1.24, groupCenterZ);
    machine.add(pourStream);

    // Volumetric Steam Jet Particles from Steam Wand Tip
    const steamCount = 160;
    const steamPhase = new Float32Array(steamCount);
    const steamSeed = new Float32Array(steamCount * 3);
    for (let i = 0; i < steamCount; i++) {
      steamPhase[i] = Math.random();
      steamSeed[i * 3] = (Math.random() - 0.5) * 0.5;
      steamSeed[i * 3 + 1] = Math.random();
      steamSeed[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
    }
    const steamGeo = new THREE.BufferGeometry();
    steamGeo.setAttribute("position", new THREE.BufferAttribute(steamSeed, 3));
    steamGeo.setAttribute("aPhase", new THREE.BufferAttribute(steamPhase, 1));
    const steamMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uActive: { value: 0.0 },
      },
      vertexShader: /* glsl */ `
        attribute float aPhase;
        uniform float uTime;
        uniform float uActive;
        varying float vAlpha;
        void main() {
          float cycle = fract(aPhase + uTime * 1.45);
          vec3 origin = vec3(1.06, 0.98, 1.56);
          vec3 spread = vec3(position.x, -cycle * 0.65, position.z + cycle * 0.48) * (0.35 + cycle * 1.15);
          vec3 p = origin + spread;
          vAlpha = sin(cycle * 3.14159) * uActive * 0.45;
          vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = (24.0 + cycle * 56.0) * (1.0 / max(1.0, -mvPos.z));
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          float soft = smoothstep(0.5, 0.05, d);
          gl_FragColor = vec4(0.95, 0.94, 0.92, soft * vAlpha);
        }
      `,
    });
    const steamParticles = new THREE.Points(steamGeo, steamMat);
    machine.add(steamParticles);

    // Grounded soft AO contact shadow + warm Italian espresso bar dust bokeh motes
    const barShadow = createContactShadowMesh(6.0, 0.85, 0.008);
    barShadow.position.set(0, 0.008, 0.3);
    scene.add(barShadow);

    const moteCount = 90;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 9;
      motePos[i * 3 + 1] = 0.4 + Math.random() * 5.4;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    attachBokehAttributes(moteGeo, moteCount, 0.09, 0.25);
    const cafeBokeh = createSoftBokehMaterial({
      coreColor: "#fff2d6",
      edgeColor: "#d99f54",
      scale: 175,
      opacity: 0.55,
    });
    const cafeMotes = new THREE.Points(moteGeo, cafeBokeh.material);
    scene.add(cafeMotes);

    // 5-Act Cinematic Camera Rail
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(5.0, 3.2, 8.2),     // 0: Hero studio three-quarter portrait (full lever + glass)
      new THREE.Vector3(-4.2, 3.65, 4.4),   // 1: Top warmer, porcelain cups & E61 crown
      new THREE.Vector3(0.4, 1.75, 4.35),   // 2: Macro extraction view: gauges, naked portafilter & crema pour
      new THREE.Vector3(-4.6, 2.0, -3.6),   // 3: Sculpted chrome/copper side-cheek reflection sweep
      new THREE.Vector3(3.8, 2.55, 6.6),    // 4: Closing boutique atelier composition
    ]);

    const camTargetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 2.25, 0.35),
      new THREE.Vector3(0, 2.85, 0.25),
      new THREE.Vector3(0, 1.58, 1.35),
      new THREE.Vector3(0, 1.95, 0.1),
      new THREE.Vector3(0, 2.0, 0.4),
    ]);

    // Surgical Bloom (high threshold so mirror chrome stays crisp & photorealistic!)
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.24,
      0.38,
      1.22,
    );
    composer.addPass(bloomPass);
    const cinemaPass = createCinemaGradePass({ vignette: 0.34, grain: 0.015 });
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
      camera.fov = w < 768 ? 48 : 38;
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

    // Gauge angle helper (matching createGaugeDialTexture: 0.78*PI clockwise sweep 1.44*PI)
    const barToRotZ = (bar: number, maxBar: number) =>
      -(Math.PI * 0.78 + (bar / maxBar) * Math.PI * 1.44);

    const animate = () => {
      timer.update();
      if (!visGuard.isVisible()) return;
      const elapsed = timer.getElapsed();
      const motion = prefersReducedMotion ? 0.2 : 1;
      cafeBokeh.uniforms.uTime.value = elapsed * motion;
      cafeMotes.rotation.y = elapsed * 0.02 * motion;
      tickCinemaGrade(cinemaPass, elapsed);

      smoothScroll += (scrollProgressRef.current - smoothScroll) * 0.065;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Morph Chassis Finish live
      const fin = FINISH_STYLES[finishRef.current];
      chassisMat.color.lerp(goalColor.set(fin.bodyColor), 0.06);
      chassisMat.roughness = THREE.MathUtils.lerp(chassisMat.roughness, fin.bodyRough, 0.06);
      chassisMat.metalness = THREE.MathUtils.lerp(chassisMat.metalness, fin.bodyMetal, 0.06);
      trimBrassMat.color.lerp(goalColor.set(fin.trimColor), 0.06);
      trimBrassMat.roughness = THREE.MathUtils.lerp(trimBrassMat.roughness, fin.trimRough, 0.06);

      // Actuate Mechanical Lever, Pressure Needles, Pouring Espresso & Steam Jet
      const stage = stageRef.current;
      const targetLeverAngle =
        stage === "extract" ? 0.88 : stage === "preinfusion" ? 0.36 : 0.0;
      leverPivot.rotation.x = THREE.MathUtils.lerp(
        leverPivot.rotation.x,
        targetLeverAngle,
        0.055,
      );

      // Boiler gauge holds steady at 1.35 bar (slight pulse during steam purge)
      const boilerBar = stage === "steam" ? 1.25 + Math.sin(elapsed * 4) * 0.06 : 1.35;
      boilerNeedle.rotation.z = THREE.MathUtils.lerp(
        boilerNeedle.rotation.z,
        barToRotZ(boilerBar, 3),
        0.06,
      );

      // Brew gauge sweeps cleanly to 3 bar, 9 bar, or 0 bar!
      const brewBar =
        stage === "extract"
          ? 9.0 + Math.sin(elapsed * 5.2) * 0.12
          : stage === "preinfusion"
            ? 3.0
            : 0.2;
      brewNeedle.rotation.z = THREE.MathUtils.lerp(
        brewNeedle.rotation.z,
        barToRotZ(brewBar, 16),
        0.06,
      );

      // Pouring stream & rising liquid glass level
      const flowTarget = stage === "extract" ? 0.96 : stage === "preinfusion" ? 0.45 : 0.0;
      pourMat.uniforms.uFlow.value = THREE.MathUtils.lerp(
        pourMat.uniforms.uFlow.value,
        flowTarget,
        0.08,
      );
      pourMat.uniforms.uTime.value = elapsed * motion;
      pourStream.visible = pourMat.uniforms.uFlow.value > 0.02;

      const fillScaleY = stage === "extract" ? 1.0 : stage === "preinfusion" ? 0.52 : 0.78;
      shotLiquidGroup.scale.y = THREE.MathUtils.lerp(shotLiquidGroup.scale.y, fillScaleY, 0.04);

      // Steam jet activation
      steamMat.uniforms.uActive.value = THREE.MathUtils.lerp(
        steamMat.uniforms.uActive.value,
        stage === "steam" ? 1.0 : 0.0,
        0.07,
      );
      steamMat.uniforms.uTime.value = elapsed * motion;
      valveBody.rotation.y = THREE.MathUtils.lerp(
        valveBody.rotation.y,
        stage === "steam" ? 1.2 : 0,
        0.06,
      );

      // Camera choreography with RTL/LTR Hero framing
      camPosCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempPos);
      camTargetCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempTarget);

      const isDesktop = window.innerWidth >= 1024;
      const heroWeight = 1 - THREE.MathUtils.smoothstep(smoothScroll, 0.04, 0.22);
      const sideShift = isDesktop ? (dirRef.current === "rtl" ? 1.65 : -1.65) * heroWeight : 0;

      camera.position.set(
        tempPos.x + pointer.x * 0.4 * motion,
        Math.max(0.8, tempPos.y + pointer.y * 0.25 * motion),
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
