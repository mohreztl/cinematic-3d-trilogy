"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import type { AlloyEditionId, EpochModeId } from "@/i18n/celestia";
import { disposeScene } from "@/lib/three/dispose";
import { createPhotoStudioEnvironment } from "@/lib/three/studioEnv";
import {
  createEngravedScaleTexture,
  createPlanetMineralTexture,
  createSpurGearGeometry,
} from "@/lib/three/cadGeometry";
import { createBrushedMetalTextures } from "@/lib/three/textures";
import {
  attachBokehAttributes,
  createCinemaGradePass,
  createContactShadowMesh,
  createSoftBokehMaterial,
  createVisibilityPauseController,
  getAdaptiveDpr,
  tickCinemaGrade,
} from "@/lib/three/studioCinema";

interface CelestiaCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  epochMode: EpochModeId;
  alloyEdition: AlloyEditionId;
  dir: "rtl" | "ltr";
}

const ALLOY_STYLES: Record<
  AlloyEditionId,
  {
    primaryMetal: string;
    secondaryMetal: string;
    plinthColor: string;
    metalness: number;
    roughness: number;
  }
> = {
  maragheh: {
    primaryMetal: "#dfb262",
    secondaryMetal: "#2658a6",
    plinthColor: "#14161f",
    metalness: 0.95,
    roughness: 0.2,
  },
  obsidianRose: {
    primaryMetal: "#d99278",
    secondaryMetal: "#2f2a30",
    plinthColor: "#110f12",
    metalness: 0.94,
    roughness: 0.18,
  },
  platinum: {
    primaryMetal: "#d6dee8",
    secondaryMetal: "#234a8c",
    plinthColor: "#161a24",
    metalness: 0.97,
    roughness: 0.15,
  },
};

export function CelestiaCanvas({
  scrollProgressRef,
  epochMode,
  alloyEdition,
  dir,
}: CelestiaCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const epochRef = useRef<EpochModeId>(epochMode);
  const alloyRef = useRef<AlloyEditionId>(alloyEdition);
  const dirRef = useRef<"rtl" | "ltr">(dir);

  useEffect(() => {
    epochRef.current = epochMode;
  }, [epochMode]);

  useEffect(() => {
    alloyRef.current = alloyEdition;
  }, [alloyEdition]);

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
    scene.background = new THREE.Color("#070912");
    scene.fog = new THREE.FogExp2("#070912", 0.025);

    scene.environment = createPhotoStudioEnvironment(renderer, "horologyGold");
    scene.environmentIntensity = 1.1;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 120);
    camera.position.set(5.4, 3.8, 9.2);

    // Observatory Watchmaking Studio Lights
    const hemi = new THREE.HemisphereLight("#ffeacc", "#090d1b", 0.48);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight("#fff2dd", 2.3);
    keyLight.position.set(6, 11, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.bias = -0.0002;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const sapphireRim = new THREE.DirectionalLight("#6ca6ff", 1.25);
    sapphireRim.position.set(-8, 5, -7);
    scene.add(sapphireRim);

    const sunCoreLight = new THREE.PointLight("#ffd07a", 24, 10, 2);
    sunCoreLight.position.set(0, 3.35, 0);
    scene.add(sunCoreLight);

    // Subtle deep observatory starfield backdrop
    const starCount = 420;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 24 + Math.random() * 28;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = Math.abs(r * Math.cos(phi)) - 4;
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    attachBokehAttributes(starGeo, starCount, 0.25, 0.72);
    const starBokeh = createSoftBokehMaterial({
      coreColor: "#fff8e8",
      edgeColor: "#dfb262",
      scale: 280,
      opacity: 0.78,
    });
    const stars = new THREE.Points(starGeo, starBokeh.material);
    scene.add(stars);

    // Dark Observatory Floor Disc + Grounded Soft AO Contact Shadow
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(24, 64),
      new THREE.MeshStandardMaterial({
        color: "#090c16",
        roughness: 0.36,
        metalness: 0.32,
      }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = true;
    scene.add(floor);

    const plinthShadow = createContactShadowMesh(6.2, 0.88, -0.012);
    scene.add(plinthShadow);

    // =========================================================================
    // CELESTIA MARAGHEH-XII — GRAND MECHANICAL ARMILLARY SPHERE & ORRERY
    // =========================================================================
    const instrument = new THREE.Group();
    scene.add(instrument);

    const metalTex = createBrushedMetalTextures(maxAnisotropy);
    const engravedTex = createEngravedScaleTexture("#e0b86c", "#2a1e0d");
    const a0 = ALLOY_STYLES[alloyRef.current];

    const primaryMetalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(a0.primaryMetal),
      metalness: a0.metalness,
      roughness: a0.roughness,
      bumpMap: metalTex.bumpMap,
      bumpScale: 0.01,
      clearcoat: 0.35,
      clearcoatRoughness: 0.14,
    });

    const engravedBandMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(a0.primaryMetal),
      map: engravedTex.map,
      bumpMap: engravedTex.bumpMap,
      bumpScale: 0.028,
      metalness: 0.92,
      roughness: 0.24,
    });

    const bluedSteelMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(a0.secondaryMetal),
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 0.85,
      clearcoatRoughness: 0.08,
    });

    const plinthMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(a0.plinthColor),
      roughness: 0.22,
      metalness: 0.18,
      clearcoat: 0.75,
      clearcoatRoughness: 0.12,
    });

    const rubyJewelMat = new THREE.MeshPhysicalMaterial({
      color: "#b81d38",
      emissive: "#4d0713",
      emissiveIntensity: 0.6,
      roughness: 0.08,
      metalness: 0.15,
      clearcoat: 1.0,
    });

    // 1. Octagonal Obsidian Marble Pedestal + Open-Worked Horological Gear Gallery
    const plinthLower = new THREE.Mesh(
      new THREE.CylinderGeometry(2.38, 2.68, 0.42, 8),
      plinthMat,
    );
    plinthLower.position.y = 0.21;
    plinthLower.castShadow = true;
    plinthLower.receiveShadow = true;
    instrument.add(plinthLower);

    const plinthBrassTrim = new THREE.Mesh(
      new THREE.CylinderGeometry(2.42, 2.42, 0.06, 8),
      primaryMetalMat,
    );
    plinthBrassTrim.position.y = 0.44;
    instrument.add(plinthBrassTrim);

    // 4 Turned Brass Columns supporting the Upper Observatory Deck above the Exposed Gear Train!
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const col = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.11, 0.72, 24),
        primaryMetalMat,
      );
      col.position.set(Math.cos(ang) * 1.75, 0.82, Math.sin(ang) * 1.75);
      col.castShadow = true;
      instrument.add(col);
    }

    // Upper Ring Bridge above Gear Train (keeps gears visible from above & side!)
    const gearGalleryRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.09, 16, 48),
      primaryMetalMat,
    );
    gearGalleryRing.rotation.x = Math.PI / 2;
    gearGalleryRing.position.y = 1.18;
    instrument.add(gearGalleryRing);

    // 2. REAL MESHING INVOLUTE SPUR GEAR TRAIN (5 Skeletonized Horological Gears!)
    interface GearItem {
      mesh: THREE.Mesh;
      speedRatio: number;
    }
    const meshingGears: GearItem[] = [];

    const addGear = (
      teeth: number,
      pitchR: number,
      thickness: number,
      x: number,
      y: number,
      z: number,
      speedRatio: number,
      mat: THREE.Material,
      spokes = 5,
    ) => {
      const geo = createSpurGearGeometry(teeth, pitchR, thickness, spokes);
      geo.rotateX(Math.PI / 2);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      instrument.add(mesh);

      // Vertical arbor pin + ruby jewel bearing cap
      const arbor = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 0.68, 16),
        bluedSteelMat,
      );
      arbor.position.set(x, 0.8, z);
      instrument.add(arbor);

      const jewel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.085, 0.04, 20),
        rubyJewelMat,
      );
      jewel.position.set(x, y + thickness * 0.62, z);
      instrument.add(jewel);

      meshingGears.push({ mesh, speedRatio });
    };

    // Central Master Sun/Earth Gear (36T, r=0.86)
    addGear(36, 0.86, 0.12, 0, 0.68, 0, 1.0, primaryMetalMat, 6);
    // Meshing Secondary Differential Gear (24T, r=0.58) at x = 0.86 + 0.58 = 1.44 -> ratio -36/24 = -1.5
    addGear(24, 0.58, 0.11, 1.44, 0.68, 0, -1.5, bluedSteelMat, 5);
    // Meshing Opposite Planetary Drive Gear (20T, r=0.48) at x = -(0.86 + 0.48) = -1.34 -> ratio -36/20 = -1.8
    addGear(20, 0.48, 0.11, -1.34, 0.68, 0, -1.8, primaryMetalMat, 5);
    // Upper Coaxial Vernier Gear (28T, r=0.66) on central spindle
    addGear(28, 0.66, 0.1, 0, 0.94, 0, -0.75, bluedSteelMat, 6);
    // Front Auxiliary Moon-Phase Pinion (16T, r=0.40) meshing at z = 0.66 + 0.40 = 1.06
    addGear(16, 0.4, 0.1, 0, 0.94, 1.06, 1.3125, primaryMetalMat, 4);

    // Twin Swept Brass Cradle Arches rising from Pedestal to Hold Outer Meridian Ring
    const cradleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.45, 1.18, 0),
      new THREE.Vector3(-2.35, 2.25, 0),
      new THREE.Vector3(-2.55, 3.35, 0),
    ]);
    const cradleL = new THREE.Mesh(
      new THREE.TubeGeometry(cradleCurve, 32, 0.085, 14, false),
      primaryMetalMat,
    );
    const cradleR = cradleL.clone();
    cradleR.scale.x = -1;
    instrument.add(cradleL, cradleR);

    // 3. FIVE NESTED ENGRAVED ARMILLARY RINGS (Centered at y = 3.35)
    const sphereCenterY = 3.35;
    const armillaryGroup = new THREE.Group();
    armillaryGroup.position.y = sphereCenterY;
    instrument.add(armillaryGroup);

    // Helper: broad machined flat-sided cylindrical band ring for engraved degree scales
    const makeBandRing = (
      radius: number,
      bandWidth: number,
      thickness: number,
      mat: THREE.Material,
    ) => {
      const shape = new THREE.Shape();
      shape.absarc(0, 0, radius + thickness / 2, 0, Math.PI * 2, false);
      const hole = new THREE.Path();
      hole.absarc(0, 0, radius - thickness / 2, 0, Math.PI * 2, true);
      shape.holes.push(hole);
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: bandWidth,
        bevelEnabled: true,
        bevelThickness: 0.015,
        bevelSize: 0.012,
        bevelSegments: 2,
        curveSegments: 80,
      });
      geo.center();
      return new THREE.Mesh(geo, mat);
    };

    // Ring 1: Outer Stationary Meridian Ring (Vertical)
    const meridianRing = makeBandRing(2.42, 0.2, 0.11, engravedBandMat);
    armillaryGroup.add(meridianRing);

    // Ring 2: Broad Stationary Horizon Ring (Horizontal)
    const horizonRing = makeBandRing(2.58, 0.14, 0.24, engravedBandMat);
    horizonRing.rotation.x = Math.PI / 2;
    armillaryGroup.add(horizonRing);

    // Rotating Inner Celestial Cage inclined at Earth's Axial Obliquity (23.44°)
    const celestialCage = new THREE.Group();
    celestialCage.rotation.z = THREE.MathUtils.degToRad(23.44);
    armillaryGroup.add(celestialCage);

    // Polar Axis Rod + Astrolabe Spear Finial
    const polarAxis = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 5.4, 20),
      bluedSteelMat,
    );
    celestialCage.add(polarAxis);

    const northFinial = new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.44, 16),
      primaryMetalMat,
    );
    northFinial.position.y = 2.86;
    celestialCage.add(northFinial);

    // Ring 3: Solstitial Colure Ring (Vertical inner brass)
    const colureRing = makeBandRing(2.14, 0.12, 0.075, primaryMetalMat);
    celestialCage.add(colureRing);

    // Ring 4: Equinoctial Colure Ring (Perpendicular vertical brass)
    const equinoctialRing = makeBandRing(2.14, 0.12, 0.075, primaryMetalMat);
    equinoctialRing.rotation.y = Math.PI / 2;
    celestialCage.add(equinoctialRing);

    // Ring 5: Wide Inclined Flame-Blued Steel Ecliptic Band!
    const eclipticBand = makeBandRing(2.24, 0.34, 0.065, bluedSteelMat);
    eclipticBand.rotation.x = Math.PI / 2 + THREE.MathUtils.degToRad(23.44);
    celestialCage.add(eclipticBand);

    // Brass Ecliptic Edge Trim Bezel + 12 Astrolabe Star-Pointer Filigree Indices
    const eclipticTrimTop = new THREE.Mesh(
      new THREE.TorusGeometry(2.26, 0.02, 10, 80),
      primaryMetalMat,
    );
    eclipticTrimTop.rotation.x = Math.PI / 2 + THREE.MathUtils.degToRad(23.44);
    celestialCage.add(eclipticTrimTop);

    // 4. CENTRAL GLOWING SOLAR CORE + 4 MECHANICAL CANTILEVER PLANET ARMS
    const sunSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.38, 40, 32),
      new THREE.MeshStandardMaterial({
        color: "#ffd98c",
        emissive: "#f2a43b",
        emissiveIntensity: 1.85,
        roughness: 0.2,
        metalness: 0.4,
      }),
    );
    armillaryGroup.add(sunSphere);

    // Equator Planetary Orrery Sub-Group (spins around central spindle!)
    interface PlanetArm {
      pivot: THREE.Group;
      planetMesh: THREE.Mesh;
      moonPivot?: THREE.Group;
      baseSpeed: number;
      startAngle: number;
    }
    const planetArms: PlanetArm[] = [];

    const addPlanetArm = (
      kind: "earth" | "mars" | "saturn" | "jupiter",
      orbitRadius: number,
      planetRadius: number,
      armHeightY: number,
      baseSpeed: number,
      startAngle: number,
      withMoon = false,
      withRings = false,
    ) => {
      const pivot = new THREE.Group();
      pivot.rotation.y = startAngle;
      armillaryGroup.add(pivot);

      // Stepped horological cantilever brass arm
      const armCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, armHeightY - 0.55, 0),
        new THREE.Vector3(orbitRadius * 0.55, armHeightY - 0.55, 0),
        new THREE.Vector3(orbitRadius, armHeightY - 0.32, 0),
        new THREE.Vector3(orbitRadius, armHeightY, 0),
      ]);
      const armMesh = new THREE.Mesh(
        new THREE.TubeGeometry(armCurve, 24, 0.022, 10, false),
        primaryMetalMat,
      );
      pivot.add(armMesh);

      // Subtle Orbit Track Wire Ring
      const track = new THREE.Mesh(
        new THREE.TorusGeometry(orbitRadius, 0.008, 8, 72),
        primaryMetalMat,
      );
      track.rotation.x = Math.PI / 2;
      track.position.y = armHeightY - 0.55;
      armillaryGroup.add(track);

      // Procedural High-Res Mineral Planet Sphere
      const pTex = createPlanetMineralTexture(kind);
      const planetMesh = new THREE.Mesh(
        new THREE.SphereGeometry(planetRadius, 36, 28),
        new THREE.MeshPhysicalMaterial({
          map: pTex,
          roughness: kind === "earth" ? 0.28 : 0.45,
          metalness: kind === "earth" ? 0.14 : 0.05,
          clearcoat: kind === "earth" ? 0.7 : 0.2,
          clearcoatRoughness: 0.14,
        }),
      );
      planetMesh.position.set(orbitRadius, armHeightY, 0);
      pivot.add(planetMesh);

      let moonPivot: THREE.Group | undefined;
      if (withMoon) {
        moonPivot = new THREE.Group();
        moonPivot.position.set(orbitRadius, armHeightY, 0);
        pivot.add(moonPivot);

        const moonArm = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.014, 0.014),
          primaryMetalMat,
        );
        moonArm.position.x = 0.14;
        moonPivot.add(moonArm);

        const moonMesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.055, 20, 16),
          new THREE.MeshStandardMaterial({
            color: "#dfe4ec",
            metalness: 0.72,
            roughness: 0.28,
          }),
        );
        moonMesh.position.x = 0.28;
        moonPivot.add(moonMesh);
      }

      if (withRings) {
        const ringGeo = new THREE.RingGeometry(
          planetRadius * 1.35,
          planetRadius * 2.25,
          64,
        );
        const ringMesh = new THREE.Mesh(
          ringGeo,
          new THREE.MeshStandardMaterial({
            color: "#e6cfa0",
            transparent: true,
            opacity: 0.78,
            roughness: 0.35,
            metalness: 0.45,
            side: THREE.DoubleSide,
          }),
        );
        ringMesh.rotation.x = Math.PI / 2 - 0.42;
        planetMesh.add(ringMesh);
      }

      planetArms.push({ pivot, planetMesh, moonPivot, baseSpeed, startAngle });
    };

    // 4 Mineral Planets on Stepped Brass Cantilevers inside the Armillary Sphere
    addPlanetArm("earth", 0.92, 0.155, 0.08, 0.72, 0.4, true, false);
    addPlanetArm("mars", 1.26, 0.125, -0.04, 0.48, 2.1, false, false);
    addPlanetArm("jupiter", 1.62, 0.21, 0.14, 0.28, 3.8, false, false);
    addPlanetArm("saturn", 1.94, 0.175, -0.1, 0.19, 5.2, false, true);

    // 5-Act Cinematic Camera Rail
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(5.2, 3.85, 8.8),    // 0: Hero full grand armillary + pedestal gear train
      new THREE.Vector3(3.6, 5.1, 4.8),     // 1: Close-up engraved brass degree rings & blued ecliptic
      new THREE.Vector3(2.8, 1.55, 3.7),    // 2: Macro horology shot right on the meshing spur gear train!
      new THREE.Vector3(-4.8, 4.1, 4.6),    // 3: Planetary orrery arms (Lapis Earth, Saturn rings & Sun)
      new THREE.Vector3(-1.2, 3.6, 9.2),    // 4: Calm closing observatory elevation
    ]);

    const camTargetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 2.75, 0),
      new THREE.Vector3(0, 3.65, 0),
      new THREE.Vector3(0.1, 0.85, 0.2),
      new THREE.Vector3(0, 3.3, 0),
      new THREE.Vector3(0, 2.85, 0),
    ]);

    // Surgical Bloom (keeps engraved brass ticks & gear teeth razor-crisp!)
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.28,
      0.4,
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
    let gearPhase = 0;
    const tempPos = new THREE.Vector3();
    const tempTarget = new THREE.Vector3();
    const goalColor = new THREE.Color();

    const animate = () => {
      timer.update();
      if (!visGuard.isVisible()) return;
      const dt = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();
      const motion = prefersReducedMotion ? 0.2 : 1;
      starBokeh.uniforms.uTime.value = elapsed * motion;
      tickCinemaGrade(cinemaPass, elapsed);

      smoothScroll += (scrollProgressRef.current - smoothScroll) * 0.065;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Morph Metal & Marble Edition live
      const aCfg = ALLOY_STYLES[alloyRef.current];
      primaryMetalMat.color.lerp(goalColor.set(aCfg.primaryMetal), 0.06);
      primaryMetalMat.metalness = THREE.MathUtils.lerp(primaryMetalMat.metalness, aCfg.metalness, 0.06);
      primaryMetalMat.roughness = THREE.MathUtils.lerp(primaryMetalMat.roughness, aCfg.roughness, 0.06);
      engravedBandMat.color.lerp(goalColor.set(aCfg.primaryMetal), 0.06);
      bluedSteelMat.color.lerp(goalColor.set(aCfg.secondaryMetal), 0.06);
      plinthMat.color.lerp(goalColor.set(aCfg.plinthColor), 0.06);

      // Celestial Epoch Drive: Meshing Gear Train + Planetary Cantilevers + Armillary Cage
      const mode = epochRef.current;
      const driveMult = mode === "sidereal" ? 0.45 : mode === "orbital" ? 2.4 : 0.12;
      gearPhase += dt * driveMult * motion;

      for (const g of meshingGears) {
        g.mesh.rotation.y = gearPhase * g.speedRatio;
      }

      if (mode === "equinox") {
        // Gracefully align celestial cage & all 4 planetary cantilevers along Vernal 0° Meridian!
        celestialCage.rotation.y = THREE.MathUtils.lerp(celestialCage.rotation.y, 0, 0.05);
        for (const p of planetArms) {
          p.pivot.rotation.y = THREE.MathUtils.lerp(p.pivot.rotation.y, 0, 0.05);
          p.planetMesh.rotation.y += dt * 0.5 * motion;
          if (p.moonPivot) p.moonPivot.rotation.y = THREE.MathUtils.lerp(p.moonPivot.rotation.y, 0, 0.05);
        }
      } else {
        celestialCage.rotation.y += dt * 0.18 * driveMult * motion;
        for (const p of planetArms) {
          p.pivot.rotation.y += dt * p.baseSpeed * driveMult * motion;
          p.planetMesh.rotation.y += dt * 0.65 * motion;
          if (p.moonPivot) p.moonPivot.rotation.y += dt * 2.1 * driveMult * motion;
        }
      }

      stars.rotation.y = elapsed * 0.008 * motion;

      // Camera choreography with RTL/LTR Hero framing
      camPosCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempPos);
      camTargetCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempTarget);

      const isDesktop = window.innerWidth >= 1024;
      const heroWeight = 1 - THREE.MathUtils.smoothstep(smoothScroll, 0.04, 0.22);
      const sideShift = isDesktop ? (dirRef.current === "rtl" ? 2.1 : -2.1) * heroWeight : 0;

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
