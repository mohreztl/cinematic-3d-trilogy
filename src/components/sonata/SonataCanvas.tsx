"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import type { LidModeId, PianoFinishId } from "@/i18n/sonata";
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
  createWalnutTextures,
} from "@/lib/three/textures";

interface SonataCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  lidMode: LidModeId;
  pianoFinish: PianoFinishId;
  isPlaying: boolean;
  dir: "rtl" | "ltr";
}

const PIANO_FINISH_STYLES: Record<
  PianoFinishId,
  { color: string; roughness: number; metalness: number; clearcoat: number; useWalnut: boolean }
> = {
  ebony: {
    color: "#101013",
    roughness: 0.05,
    metalness: 0.14,
    clearcoat: 1.0,
    useWalnut: false,
  },
  ivory: {
    color: "#eee8dc",
    roughness: 0.08,
    metalness: 0.06,
    clearcoat: 1.0,
    useWalnut: false,
  },
  walnut: {
    color: "#6b4328",
    roughness: 0.28,
    metalness: 0.06,
    clearcoat: 0.55,
    useWalnut: true,
  },
};

export function SonataCanvas({
  scrollProgressRef,
  lidMode,
  pianoFinish,
  isPlaying,
  dir,
}: SonataCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lidRef = useRef<LidModeId>(lidMode);
  const finishRef = useRef<PianoFinishId>(pianoFinish);
  const playingRef = useRef<boolean>(isPlaying);
  const dirRef = useRef<"rtl" | "ltr">(dir);

  useEffect(() => {
    lidRef.current = lidMode;
  }, [lidMode]);

  useEffect(() => {
    finishRef.current = pianoFinish;
  }, [pianoFinish]);

  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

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
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const visGuard = createVisibilityPauseController();

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#09080a");
    scene.fog = new THREE.FogExp2("#09080a", 0.025);

    scene.environment = createPhotoStudioEnvironment(renderer, "warmChrome");
    scene.environmentIntensity = 1.12;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(5.8, 3.6, 6.8);

    // Recital Hall Lighting Rig
    const hemi = new THREE.HemisphereLight("#fff1dc", "#100d0b", 0.5);
    scene.add(hemi);

    const keySpot = new THREE.DirectionalLight("#fff4e4", 2.5);
    keySpot.position.set(6, 11, 6);
    keySpot.castShadow = true;
    keySpot.shadow.mapSize.set(2048, 2048);
    keySpot.shadow.camera.left = -7;
    keySpot.shadow.camera.right = 7;
    keySpot.shadow.camera.top = 7;
    keySpot.shadow.camera.bottom = -7;
    keySpot.shadow.bias = -0.0002;
    keySpot.shadow.normalBias = 0.02;
    scene.add(keySpot);

    const harpWarmLight = new THREE.PointLight("#ffd694", 9, 9, 2);
    harpWarmLight.position.set(0.3, 3.1, -0.3);
    scene.add(harpWarmLight);

    const rimLight = new THREE.DirectionalLight("#a8c8f5", 0.95);
    rimLight.position.set(-7, 5, -7);
    scene.add(rimLight);

    // Concert Stage Dark Polished Hardwood Floor
    const stageFloor = new THREE.Mesh(
      new THREE.CircleGeometry(24, 64),
      new THREE.MeshStandardMaterial({
        color: "#110f0d",
        roughness: 0.28,
        metalness: 0.24,
      }),
    );
    stageFloor.rotation.x = -Math.PI / 2;
    stageFloor.receiveShadow = true;
    scene.add(stageFloor);

    // Grounded soft AO contact shadow beneath piano & concert bench
    const pianoShadow = createContactShadowMesh(7.4, 0.84, 0.008);
    pianoShadow.position.set(-0.1, 0.008, 0.2);
    scene.add(pianoShadow);

    // Warm golden recital hall spotlight dust motes (circular soft bokeh)
    const dustCount = 110;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 11;
      dustPos[i * 3 + 1] = 0.4 + Math.random() * 6.0;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    attachBokehAttributes(dustGeo, dustCount, 0.1, 0.28);
    const dustBokeh = createSoftBokehMaterial({
      coreColor: "#fff4d6",
      edgeColor: "#d8ac60",
      scale: 180,
      opacity: 0.62,
    });
    const hallDust = new THREE.Points(dustGeo, dustBokeh.material);
    scene.add(hallDust);

    // =========================================================================
    // SONATA CONCERT-280 — SCULPTED CONCERT GRAND PIANO
    // Keyboard faces +Z, Bass spine along -X, Curved S-rim along +X, Tail at -Z
    // =========================================================================
    const piano = new THREE.Group();
    scene.add(piano);

    const walnutTex = createWalnutTextures(maxAnisotropy);
    const metalTex = createBrushedMetalTextures(maxAnisotropy);

    const f0 = PIANO_FINISH_STYLES[finishRef.current];
    const lacquerMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(f0.color),
      roughness: f0.roughness,
      metalness: f0.metalness,
      clearcoat: f0.clearcoat,
      clearcoatRoughness: 0.03,
    });

    const bronzeHarpMat = new THREE.MeshPhysicalMaterial({
      color: "#d8ac60",
      metalness: 0.92,
      roughness: 0.24,
      bumpMap: metalTex.bumpMap,
      bumpScale: 0.01,
      clearcoat: 0.55,
      clearcoatRoughness: 0.14,
    });

    const solidBrassMat = new THREE.MeshStandardMaterial({
      color: "#e6bf72",
      metalness: 0.96,
      roughness: 0.16,
    });

    const spruceMat = new THREE.MeshStandardMaterial({
      color: "#c9975a",
      roughness: 0.56,
      metalness: 0.04,
      map: walnutTex.map,
    });

    const crimsonFeltMat = new THREE.MeshStandardMaterial({
      color: "#7a141d",
      roughness: 0.94,
      metalness: 0.0,
    });

    // 1. Authentic Asymmetric S-Rim Concert Grand Planform Shape
    const createGrandPlanform = (inset = 0) => {
      const s = new THREE.Shape();
      const lx = -1.62 + inset;
      const rxFront = 1.62 - inset;
      const fz = 1.92 - inset;
      const tailZ = -2.85 + inset;

      s.moveTo(lx, fz);
      s.lineTo(rxFront, fz);
      s.lineTo(rxFront, 0.88);
      // Graceful concave S-curve along treble waist tapering toward tail
      s.bezierCurveTo(rxFront, 0.05, 0.72 - inset * 0.5, -0.35, 0.7 - inset * 0.5, -1.45);
      // Rounded semicircular concert tail
      s.bezierCurveTo(0.68 - inset * 0.5, -2.42, -0.05, tailZ, -0.52, tailZ);
      s.bezierCurveTo(-1.18, tailZ, lx, -2.5, lx, -1.78);
      s.lineTo(lx, fz);
      return s;
    };

    // Outer Grand Rim Body (y = 1.48 to 2.24)
    const rimGeo = new THREE.ExtrudeGeometry(createGrandPlanform(0), {
      depth: 0.74,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.035,
      bevelSegments: 4,
      curveSegments: 40,
    });
    rimGeo.rotateX(Math.PI / 2);
    const rimMesh = new THREE.Mesh(rimGeo, lacquerMat);
    rimMesh.position.y = 2.22;
    rimMesh.castShadow = true;
    rimMesh.receiveShadow = true;
    piano.add(rimMesh);

    // Recessed Spruce Soundboard Plate sitting inside the rim
    const soundboardGeo = new THREE.ShapeGeometry(createGrandPlanform(0.14), 32);
    soundboardGeo.rotateX(Math.PI / 2);
    const soundboard = new THREE.Mesh(soundboardGeo, spruceMat);
    soundboard.position.y = 2.23;
    piano.add(soundboard);

    // 2. Sand-Cast Golden Bronze Acoustic Harp Plate & Structural Struts
    const harpGeo = new THREE.ExtrudeGeometry(createGrandPlanform(0.22), {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
      curveSegments: 28,
    });
    harpGeo.rotateX(Math.PI / 2);
    const harpPlate = new THREE.Mesh(harpGeo, bronzeHarpMat);
    harpPlate.position.y = 2.29;
    piano.add(harpPlate);

    // Sculpted Fan-Pattern Bronze Harp Rib Bars
    const harpStruts: [number, number, number, number][] = [
      [-1.18, 1.32, -1.12, -2.3],
      [-0.58, 1.32, -0.52, -2.45],
      [0.05, 1.32, 0.02, -2.1],
      [0.68, 1.32, 0.35, -1.15],
    ];
    for (const [x0, z0, x1, z1] of harpStruts) {
      const len = Math.hypot(x1 - x0, z1 - z0);
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.085, 0.09, len),
        bronzeHarpMat,
      );
      bar.position.set((x0 + x1) / 2, 2.33, (z0 + z1) / 2);
      bar.rotation.y = Math.atan2(x1 - x0, z1 - z0);
      piano.add(bar);
    }

    // 48 Stretched High-Tensile Steel & Copper-Wound Piano Strings (InstancedMesh!)
    const stringCount = 48;
    const stringGeo = new THREE.CylinderGeometry(0.006, 0.006, 1, 6);
    stringGeo.rotateX(Math.PI / 2);
    const stringMat = new THREE.MeshStandardMaterial({
      color: "#f0cf88",
      metalness: 0.96,
      roughness: 0.18,
    });
    const stringsInst = new THREE.InstancedMesh(stringGeo, stringMat, stringCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < stringCount; i++) {
      const f = i / (stringCount - 1);
      const sx = THREE.MathUtils.lerp(-1.32, 1.28, f);
      const endZ = THREE.MathUtils.lerp(-2.48, 0.15, Math.pow(f, 0.85));
      const startZ = 1.25;
      const len = startZ - endZ;
      dummy.position.set(sx, 2.345 + (i < 14 ? 0.02 : 0), (startZ + endZ) / 2);
      dummy.rotation.set(0, i < 14 ? -0.14 : 0, 0);
      dummy.scale.set(1, 1, len);
      dummy.updateMatrix();
      stringsInst.setMatrixAt(i, dummy.matrix);
    }
    stringsInst.instanceMatrix.needsUpdate = true;
    piano.add(stringsInst);

    // 3. Keybed, Cheek Blocks, Music Desk & Full Animated 88-Key Concert Keyboard!
    const keybedBox = new THREE.Mesh(
      new THREE.BoxGeometry(3.32, 0.24, 0.92),
      lacquerMat,
    );
    keybedBox.position.set(0, 1.54, 2.28);
    keybedBox.castShadow = true;
    piano.add(keybedBox);

    // Side Keybed Cheeks framing the 88 keys
    for (const side of [-1, 1]) {
      const cheek = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.36, 0.88),
        lacquerMat,
      );
      cheek.position.set(side * 1.58, 1.72, 2.26);
      piano.add(cheek);
    }

    // Crimson Felt Strip behind keyboard + Open Fallboard Lip
    const feltRibbon = new THREE.Mesh(
      new THREE.BoxGeometry(2.96, 0.03, 0.045),
      crimsonFeltMat,
    );
    feltRibbon.position.set(0, 1.73, 1.98);
    piano.add(feltRibbon);

    const fallboard = new THREE.Mesh(
      new THREE.BoxGeometry(3.04, 0.38, 0.09),
      lacquerMat,
    );
    fallboard.position.set(0, 1.98, 1.9);
    piano.add(fallboard);

    // Sculpted Open-Work Sheet Music Stand
    const musicDesk = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.56, 0.045),
      lacquerMat,
    );
    musicDesk.position.set(0, 2.52, 1.68);
    musicDesk.rotation.x = -0.26;
    piano.add(musicDesk);

    const musicLedge = new THREE.Mesh(
      new THREE.BoxGeometry(1.82, 0.04, 0.14),
      solidBrassMat,
    );
    musicLedge.position.set(0, 2.24, 1.78);
    piano.add(musicLedge);

    // 52 White Ivory Keys + 36 Black Ebony Sharps (individually animated in real-time!)
    const whiteCount = 52;
    const whiteKeyGeo = new THREE.BoxGeometry(0.052, 0.065, 0.52);
    const whiteKeyMat = new THREE.MeshPhysicalMaterial({
      color: "#f7f3eb",
      roughness: 0.16,
      metalness: 0.02,
      clearcoat: 0.8,
    });
    const whiteKeysInst = new THREE.InstancedMesh(whiteKeyGeo, whiteKeyMat, whiteCount);
    piano.add(whiteKeysInst);

    const blackPattern = [true, true, false, true, true, true, false];
    const blackXs: number[] = [];
    for (let i = 0; i < whiteCount - 1; i++) {
      if (blackPattern[i % 7]) {
        const wx = THREE.MathUtils.lerp(-1.44, 1.44, i / (whiteCount - 1));
        blackXs.push(wx + 0.028);
      }
    }
    const blackKeyGeo = new THREE.BoxGeometry(0.032, 0.08, 0.33);
    const blackKeyMat = new THREE.MeshStandardMaterial({
      color: "#111013",
      roughness: 0.32,
      metalness: 0.08,
    });
    const blackKeysInst = new THREE.InstancedMesh(
      blackKeyGeo,
      blackKeyMat,
      blackXs.length,
    );
    piano.add(blackKeysInst);

    // 4. Hinged Sculpted Concert Lid + Solid Brass Prop Stick
    const lidPivot = new THREE.Group();
    lidPivot.position.set(-1.62, 2.26, 0);
    piano.add(lidPivot);

    const lidGeo = new THREE.ExtrudeGeometry(createGrandPlanform(0), {
      depth: 0.065,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3,
      curveSegments: 40,
    });
    lidGeo.rotateX(Math.PI / 2);
    lidGeo.translate(1.62, 0.05, 0);
    const lidMesh = new THREE.Mesh(lidGeo, lacquerMat);
    lidMesh.castShadow = true;
    lidPivot.add(lidMesh);

    // Hinged Brass Prop Stick resting inside treble rim
    const propStick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.03, 1.95, 16),
      solidBrassMat,
    );
    propStick.position.set(1.38, 3.0, 0.55);
    propStick.rotation.z = 0.24;
    piano.add(propStick);

    // 5. Three Tapered Turned Concert Legs with Brass Casters + Pedal Lyre Assembly
    const legPositions: [number, number][] = [
      [-1.34, 1.62],
      [1.34, 1.62],
      [-0.45, -2.35],
    ];
    for (const [lx, lz] of legPositions) {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.085, 1.44, 24),
        lacquerMat,
      );
      leg.position.set(lx, 0.78, lz);
      leg.castShadow = true;
      piano.add(leg);

      const casterCup = new THREE.Mesh(
        new THREE.CylinderGeometry(0.095, 0.095, 0.14, 20),
        solidBrassMat,
      );
      casterCup.position.set(lx, 0.12, lz);
      piano.add(casterCup);

      const wheel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.065, 0.04, 18),
        solidBrassMat,
      );
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(lx, 0.065, lz);
      piano.add(wheel);
    }

    // Pedal Lyre Box + Twin Brass Rods + 3 Solid Brass Pedals
    const lyreBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.18, 0.24),
      lacquerMat,
    );
    lyreBox.position.set(0, 0.24, 1.55);
    piano.add(lyreBox);

    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.036, 0.036, 1.25, 16),
        lacquerMat,
      );
      post.position.set(side * 0.22, 0.88, 1.55);
      piano.add(post);
    }

    for (const px of [-0.18, 0, 0.18]) {
      const pedal = new THREE.Mesh(
        new THREE.BoxGeometry(0.065, 0.03, 0.34),
        solidBrassMat,
      );
      pedal.position.set(px, 0.22, 1.76);
      pedal.rotation.x = 0.14;
      piano.add(pedal);
    }

    // Matching Concert Bench in front of keyboard
    const benchTop = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 0.16, 0.62),
      new THREE.MeshStandardMaterial({ color: "#191719", roughness: 0.72 }),
    );
    benchTop.position.set(0, 1.08, 3.25);
    benchTop.castShadow = true;
    piano.add(benchTop);

    for (const bx of [-0.66, 0.66]) {
      for (const bz of [3.02, 3.48]) {
        const bLeg = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.035, 1.04, 14),
          lacquerMat,
        );
        bLeg.position.set(bx, 0.52, bz);
        bLeg.castShadow = true;
        piano.add(bLeg);
      }
    }

    // 5-Act Cinematic Camera Rail
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(6.6, 3.85, 7.6),    // 0: Iconic concert grand three-quarter portrait (full 88 keys visible)
      new THREE.Vector3(3.4, 4.4, -0.8),    // 1: Inside raised lid inspecting golden bronze harp & strings
      new THREE.Vector3(2.2, 2.55, 4.4),    // 2: Sweeping low macro across animated 88 keys
      new THREE.Vector3(-4.6, 2.6, -4.8),   // 3: Mirror S-rim tail & reflection study
      new THREE.Vector3(5.2, 3.0, 7.2),     // 4: Recital hall closing composition
    ]);

    const camTargetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.1, 1.85, 0.2),
      new THREE.Vector3(-0.2, 2.25, -0.35),
      new THREE.Vector3(0.0, 1.72, 2.15),
      new THREE.Vector3(-0.2, 1.8, -0.5),
      new THREE.Vector3(0.0, 1.8, 0.4),
    ]);

    // Surgical Bloom (keeps mirror piano lacquer & brass harp crisp)
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.16,
      0.34,
      1.42,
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
    const tempPos = new THREE.Vector3();
    const tempTarget = new THREE.Vector3();
    const goalColor = new THREE.Color();

    const animate = () => {
      timer.update();
      if (!visGuard.isVisible()) return;
      const elapsed = timer.getElapsed();
      const motion = prefersReducedMotion ? 0.2 : 1;
      dustBokeh.uniforms.uTime.value = elapsed * motion;
      hallDust.rotation.y = elapsed * 0.02 * motion;
      tickCinemaGrade(cinemaPass, elapsed);

      smoothScroll += (scrollProgressRef.current - smoothScroll) * 0.065;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Live Cabinet Finish Switch
      const fin = PIANO_FINISH_STYLES[finishRef.current];
      lacquerMat.color.lerp(goalColor.set(fin.color), 0.06);
      lacquerMat.roughness = THREE.MathUtils.lerp(lacquerMat.roughness, fin.roughness, 0.06);
      lacquerMat.metalness = THREE.MathUtils.lerp(lacquerMat.metalness, fin.metalness, 0.06);
      lacquerMat.clearcoat = THREE.MathUtils.lerp(lacquerMat.clearcoat, fin.clearcoat, 0.06);
      const targetMap = fin.useWalnut ? walnutTex.map : null;
      if (lacquerMat.map !== targetMap) {
        lacquerMat.map = targetMap;
        lacquerMat.needsUpdate = true;
      }

      // Live Articulated Hinged Concert Lid & Prop Stick
      const lid = lidRef.current;
      const targetLidRad =
        lid === "concert"
          ? THREE.MathUtils.degToRad(42)
          : lid === "chamber"
            ? THREE.MathUtils.degToRad(22)
            : 0;
      lidPivot.rotation.z = THREE.MathUtils.lerp(lidPivot.rotation.z, targetLidRad, 0.06);

      const propScale = Math.max(0.01, Math.sin(lidPivot.rotation.z) / Math.sin(THREE.MathUtils.degToRad(42)));
      propStick.visible = lidPivot.rotation.z > 0.05;
      propStick.scale.y = propScale;
      propStick.position.y = 2.24 + 0.96 * propScale;

      // Animate 88 Concert Keys in a Graceful Melodic Arpeggio Wave!
      const play = playingRef.current;
      for (let i = 0; i < whiteCount; i++) {
        const wx = THREE.MathUtils.lerp(-1.44, 1.44, i / (whiteCount - 1));
        const wave = play
          ? Math.max(0, Math.sin(i * 0.42 - elapsed * 5.2)) *
            Math.max(0, Math.cos(i * 0.19 + elapsed * 2.1))
          : 0;
        const dip = wave > 0.55 ? (wave - 0.55) * 0.065 : 0;
        dummy.position.set(wx, 1.695 - dip * 0.4, 2.28);
        dummy.rotation.set(dip * 1.4, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        whiteKeysInst.setMatrixAt(i, dummy.matrix);
      }
      whiteKeysInst.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < blackXs.length; i++) {
        const wave = play ? Math.max(0, Math.sin(i * 0.55 - elapsed * 4.7 + 1.2)) : 0;
        const dip = wave > 0.78 ? (wave - 0.78) * 0.08 : 0;
        dummy.position.set(blackXs[i], 1.745 - dip * 0.35, 2.18);
        dummy.rotation.set(dip * 1.3, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        blackKeysInst.setMatrixAt(i, dummy.matrix);
      }
      blackKeysInst.instanceMatrix.needsUpdate = true;

      // Camera choreography with RTL/LTR Hero framing
      camPosCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempPos);
      camTargetCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempTarget);

      const isDesktop = window.innerWidth >= 1024;
      const heroWeight = 1 - THREE.MathUtils.smoothstep(smoothScroll, 0.04, 0.22);
      const sideShift = isDesktop ? (dirRef.current === "rtl" ? 1.55 : -1.55) * heroWeight : 0;

      camera.position.set(
        tempPos.x + pointer.x * 0.45 * motion,
        Math.max(0.9, tempPos.y + pointer.y * 0.25 * motion),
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
