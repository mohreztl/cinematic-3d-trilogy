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
  createCinemaGradePass,
  createContactShadowMesh,
  createSoftBokehMaterial,
  createVisibilityPauseController,
  getAdaptiveDpr,
  tickCinemaGrade,
} from "@/lib/three/studioCinema";

import type { StudioEditionSlug } from "@/i18n/studioEditions";
import type { InspiredEditionSlug } from "@/i18n/inspiredMeta";
import type { FlagshipSlug } from "@/i18n/flagshipMeta";
import type { MasterpieceSlug } from "@/i18n/masterpieceMeta";
import type { VanguardSlug } from "@/i18n/vanguardMeta";
import type { ExperimentalSlug } from "@/i18n/experimentalMeta";
import type { PremierSlug } from "@/i18n/premierMeta";
import type { EasternSlug } from "@/i18n/easternMeta";
import type { EasternWave2Slug } from "@/i18n/easternWave2Meta";

type PortalWorldKey =
  | "qasr"
  | "nereid"
  | "soraia"
  | "aurum"
  | "kineta"
  | "verdant"
  | "valdoro"
  | "kaze"
  | "celestia"
  | "sonata"
  | "monolith"
  | "kronos"
  | "aura-glass"
  | "lumen-vault"
  | "velvet-cloud"
  | "valkyrie"
  | "emberfall"
  | "driftline"
  | StudioEditionSlug
  | InspiredEditionSlug
  | FlagshipSlug
  | MasterpieceSlug
  | VanguardSlug
  | ExperimentalSlug
  | PremierSlug
  | EasternSlug
  | EasternWave2Slug;

interface PortalCanvasProps {
  activeWorld: PortalWorldKey | null;
  dir: "rtl" | "ltr";
}

const WORLD_ACCENTS: Record<PortalWorldKey | "none", THREE.Color> = {
  qasr: new THREE.Color("#d4a15a"),
  nereid: new THREE.Color("#38d9c0"),
  soraia: new THREE.Color("#e39a3b"),
  aurum: new THREE.Color("#e0b46a"),
  kineta: new THREE.Color("#ff453a"),
  verdant: new THREE.Color("#43d18e"),
  valdoro: new THREE.Color("#d99f54"),
  kaze: new THREE.Color("#4da6ff"),
  celestia: new THREE.Color("#dfb262"),
  sonata: new THREE.Color("#d8ac60"),
  monolith: new THREE.Color("#e4b65e"),
  kronos: new THREE.Color("#2dd4bf"),
  "aura-glass": new THREE.Color("#5b8cff"),
  "lumen-vault": new THREE.Color("#10b981"),
  "velvet-cloud": new THREE.Color("#f472b6"),
  valkyrie: new THREE.Color("#f59e0b"),
  emberfall: new THREE.Color("#f97316"),
  driftline: new THREE.Color("#06b6d4"),
  "chronos-watch": new THREE.Color("#e2b76a"),
  "aegis-helmet": new THREE.Color("#38bdf8"),
  "veloce-gt": new THREE.Color("#f43f5e"),
  "lumina-camera": new THREE.Color("#d49b54"),
  "stratos-sneaker": new THREE.Color("#a3e635"),
  "solaris-eyewear": new THREE.Color("#f59e0b"),
  "milon-atelier": new THREE.Color("#e07a5f"),
  "amber-relic": new THREE.Color("#f59e0b"),
  "jade-dragon": new THREE.Color("#10b981"),
  "royal-chess": new THREE.Color("#d6b172"),
  "marble-bust": new THREE.Color("#e7dec8"),
  "bronze-stallion": new THREE.Color("#c89b6e"),
  "galleon-ship": new THREE.Color("#d9a760"),
  "palace-chandelier": new THREE.Color("#f3d08b"),
  "vintage-clock": new THREE.Color("#5eead4"),
  "tiffany-lamp": new THREE.Color("#c084fc"),
  "velvet-salon": new THREE.Color("#34d399"),
  "retro-boombox": new THREE.Color("#fb923c"),
  "porcelain-tea": new THREE.Color("#86efac"),
  "crystal-lantern": new THREE.Color("#fbbf24"),
  "kivo-bento": new THREE.Color("#6366f1"),
  "helvetik-swiss": new THREE.Color("#0044ff"),
  "sable-noir": new THREE.Color("#6e8371"),
  "neopop-studio": new THREE.Color("#ffe500"),
  "vanta-pay": new THREE.Color("#10b981"),
  "solstice-escape": new THREE.Color("#0d9488"),
  "forma-grid": new THREE.Color("#d4b483"),
  "onda-vinyl": new THREE.Color("#f59e0b"),
  "calma-breath": new THREE.Color("#2f5d50"),
  "prompt-canvas": new THREE.Color("#2dd4bf"),
  "velour-atelier": new THREE.Color("#858057"),
  "lune-skincare": new THREE.Color("#b7867c"),
  "portal-foundry": new THREE.Color("#d87a4a"),
  "dossier-house": new THREE.Color("#c1392b"),
  "solis-vital": new THREE.Color("#9c6947"),
  "monolith-folio": new THREE.Color("#b9ff3b"),
  "darband-estates": new THREE.Color("#c8a472"),
  "vitesse-gt": new THREE.Color("#e11d48"),
  "safran-maison": new THREE.Color("#d99b38"),
  "calibre-geneve": new THREE.Color("#d49b6a"),
  "aero-horizon": new THREE.Color("#d4b07c"),
  "atelier-kinetik": new THREE.Color("#ff4d00"),
  "oud-alchemie": new THREE.Color("#c9873d"),
  "forma-furniture": new THREE.Color("#8c6244"),
  "lumen-cinema": new THREE.Color("#f59e0b"),
  "meridian-hotel": new THREE.Color("#9a7b5c"),
  "cobalt-gallery": new THREE.Color("#0038ff"),
  "matcha-ceremony": new THREE.Color("#769f42"),
  "hyper-synth": new THREE.Color("#00d4b8"),
  "glacier-expedition": new THREE.Color("#38bdf8"),
  "terracotta-med": new THREE.Color("#c85a32"),
  "crimson-editorial": new THREE.Color("#e1261c"),
  "violet-biolab": new THREE.Color("#6d28d9"),
  "emerald-privatebank": new THREE.Color("#b9975b"),
  "coral-athletics": new THREE.Color("#ff4f38"),
  "indigo-orchestra": new THREE.Color("#818cf8"),
  "kinetic-zine": new THREE.Color("#e8ff52"),
  "origami-museum": new THREE.Color("#e84a27"),
  "arcade-retro": new THREE.Color("#6e2cf2"),
  "botanical-atlas": new THREE.Color("#1f4037"),
  "bauhaus-studio": new THREE.Color("#d92b2b"),
  "neon-ramen": new THREE.Color("#ff2e88"),
  "desert-cinema": new THREE.Color("#d48c46"),
  "ceramic-wheel": new THREE.Color("#6f8f7b"),
  "submarine-abyss": new THREE.Color("#00f5d4"),
  "brutalist-arch": new THREE.Color("#ff4d00"),
  "haute-joaillerie": new THREE.Color("#c5b08b"),
  "vintage-champagne": new THREE.Color("#d8b979"),
  "alpine-rail": new THREE.Color("#d4a359"),
  "kinetic-sculpture": new THREE.Color("#d9381e"),
  "silk-couture": new THREE.Color("#9d3a62"),
  "cyber-cybernetics": new THREE.Color("#2563eb"),
  "solar-yacht": new THREE.Color("#f59e0b"),
  "rare-vinyl-hifi": new THREE.Color("#ea580c"),
  "orbital-hotel": new THREE.Color("#38bdf8"),
  "artisan-chocolatier": new THREE.Color("#c97848"),
  "swiss-baseline": new THREE.Color("#c8c8c6"),
  "arbor-residence": new THREE.Color("#c5a880"),
  "aevion-lidar": new THREE.Color("#00d4ff"),
  "bambuk-world": new THREE.Color("#5c7e88"),
  "melon-shader": new THREE.Color("#e83529"),
  "running-gallery": new THREE.Color("#f24998"),
  "cherry-defense": new THREE.Color("#e63946"),
  "nine-lanterns": new THREE.Color("#ff8c2b"),
  "velvet-stage": new THREE.Color("#d92b2b"),
  "ascii-codex": new THREE.Color("#2e7d4b"),
  "hamol-orbital": new THREE.Color("#38bdf8"),
  "awake-kinetic": new THREE.Color("#e6e7ea"),
  "chladni-acoustics": new THREE.Color("#c9a44c"),
  "mailstrike-ai": new THREE.Color("#5be39a"),
  "dope-brutalist": new THREE.Color("#5f88c4"),
  "uixmat-signal": new THREE.Color("#7c6dff"),
  "adventza-calendar": new THREE.Color("#d4af37"),
  "pixel-meadow": new THREE.Color("#8cc8f5"),
  "fusio-cryo": new THREE.Color("#f03628"),
  "richard-house": new THREE.Color("#6366f1"),
  none: new THREE.Color("#c9a97c"),
};

export function PortalCanvas({ activeWorld, dir }: PortalCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeWorldRef = useRef<PortalCanvasProps["activeWorld"]>(activeWorld);
  const dirRef = useRef<"rtl" | "ltr">(dir);

  useEffect(() => {
    activeWorldRef.current = activeWorld;
  }, [activeWorld]);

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
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(getAdaptiveDpr(width));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const visGuard = createVisibilityPauseController();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0b0a09");
    scene.fog = new THREE.FogExp2("#0b0a09", 0.055);

    const studioEnv = createPhotoStudioEnvironment(renderer, "horologyGold");
    scene.environment = studioEnv;
    scene.environmentIntensity = 0.95;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(0, 0.55, width < 768 ? 12.6 : 10.6);
    camera.lookAt(0, 0.45, 0);

    // Lighting
    const ambient = new THREE.HemisphereLight("#f5e8d0", "#0b0e14", 0.6);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight("#fff1dc", 2.2);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const accentLight = new THREE.PointLight("#d4a15a", 65, 22, 2);
    accentLight.position.set(0, 2.5, 4);
    scene.add(accentLight);

    const rimLight = new THREE.DirectionalLight("#80c4ff", 1.1);
    rimLight.position.set(-6, 3, -5);
    scene.add(rimLight);

    // Totem 1: Qasr Al-Noor — Radial Architectural Stone & Brass Arches
    const qasrGroup = new THREE.Group();
    qasrGroup.position.set(-3.4, 0.72, -0.5);
    qasrGroup.scale.setScalar(0.84);
    const stoneMat = new THREE.MeshStandardMaterial({
      color: "#d9c8ae",
      roughness: 0.72,
      metalness: 0.06,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: "#d4a15a",
      roughness: 0.25,
      metalness: 0.92,
    });
    for (let i = 0; i < 6; i++) {
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(0.95 - i * 0.09, 0.045, 16, 48, Math.PI),
        i % 2 === 0 ? stoneMat : brassMat,
      );
      arch.rotation.y = (i / 6) * Math.PI;
      arch.position.y = -0.25 + i * 0.06;
      qasrGroup.add(arch);
    }
    const qasrCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({
        color: "#f2c97d",
        emissive: "#d4a15a",
        emissiveIntensity: 1.4,
        roughness: 0.2,
        metalness: 0.8,
      }),
    );
    qasrCore.position.y = 0.25;
    qasrGroup.add(qasrCore);
    scene.add(qasrGroup);

    // Totem 2 (Center): Nereid — Sleek Carbon Hydrofoil Sculpture
    const nereidGroup = new THREE.Group();
    nereidGroup.position.set(0, 0.82, 0.1);
    nereidGroup.scale.setScalar(0.82);
    const carbonMat = new THREE.MeshPhysicalMaterial({
      color: "#152333",
      roughness: 0.22,
      metalness: 0.78,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
    });
    const wing = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 0.42), carbonMat);
    wing.rotation.z = 0.08;
    nereidGroup.add(wing);

    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.35, 0.28), carbonMat);
    strut.position.y = 0.62;
    nereidGroup.add(strut);

    const hydroRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.12, 0.018, 12, 72),
      new THREE.MeshStandardMaterial({
        color: "#38d9c0",
        emissive: "#38d9c0",
        emissiveIntensity: 1.8,
        roughness: 0.15,
      }),
    );
    hydroRing.rotation.x = Math.PI / 2.25;
    hydroRing.position.y = -0.35;
    nereidGroup.add(hydroRing);
    scene.add(nereidGroup);

    // Totem 3: Soraia — Faceted Refractive Crystal Flacon Prism
    const soraiaGroup = new THREE.Group();
    soraiaGroup.position.set(3.4, 0.72, -0.5);
    soraiaGroup.scale.setScalar(0.76);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: "#fff7ec",
      transmission: 0.92,
      ior: 1.52,
      thickness: 1.1,
      roughness: 0.05,
      metalness: 0,
      clearcoat: 1,
      attenuationColor: new THREE.Color("#e39a3b"),
      attenuationDistance: 1.8,
    });
    const outerCrystal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.76, 0.84, 1.65, 8, 1),
      crystalMat,
    );
    soraiaGroup.add(outerCrystal);

    const amberInner = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.62, 1.15, 8, 1),
      new THREE.MeshStandardMaterial({
        color: "#d9821e",
        emissive: "#e39a3b",
        emissiveIntensity: 1.15,
        roughness: 0.18,
        metalness: 0.15,
      }),
    );
    amberInner.position.y = -0.15;
    soraiaGroup.add(amberInner);

    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.42, 24),
      brassMat,
    );
    cap.position.y = 1.18;
    soraiaGroup.add(cap);
    scene.add(soraiaGroup);

    // Floor reflection disc
    const floorDisc = new THREE.Mesh(
      new THREE.CircleGeometry(18, 64),
      new THREE.MeshStandardMaterial({
        color: "#0e0d0c",
        roughness: 0.36,
        metalness: 0.55,
      }),
    );
    floorDisc.rotation.x = -Math.PI / 2;
    floorDisc.position.y = -1.65;
    scene.add(floorDisc);

    // Grounded soft AO contact shadows under the 3 hero exhibition totems
    for (const sx of [-3.4, 0, 3.4]) {
      const sh = createContactShadowMesh(3.6, 0.8, -1.63);
      sh.position.x = sx;
      scene.add(sh);
    }

    // Soft circular camera-lens bokeh atmospheric particles (replaces square points!)
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.35) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    attachBokehAttributes(particleGeom, particleCount, 0.14, 0.38);
    const particleBokeh = createSoftBokehMaterial({
      coreColor: "#fff4de",
      edgeColor: "#d4a15a",
      scale: 205,
      opacity: 0.72,
    });
    const particles = new THREE.Points(particleGeom, particleBokeh.material);
    scene.add(particles);

    // Post-processing (Surgical Bloom + Cinema Vignette & Film Grain)
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.34,
      0.46,
      1.05,
    );
    composer.addPass(bloomPass);
    const cinemaPass = createCinemaGradePass({ vignette: 0.38, grain: 0.015 });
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
      camera.position.z = w < 768 ? 11.4 : 8.8;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(getAdaptiveDpr(w));
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const timer = new THREE.Timer();
    timer.connect(document);

    const targetColor = new THREE.Color("#c9a97c");
    const lookTarget = new THREE.Vector3(0, 0.1, 0);

    const animate = () => {
      timer.update();
      if (!visGuard.isVisible()) return;
      const t = timer.getElapsed();
      const motionScale = prefersReducedMotion ? 0.18 : 1;
      particleBokeh.uniforms.uTime.value = t * motionScale;
      tickCinemaGrade(cinemaPass, t);

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      const worldKey = activeWorldRef.current ?? "none";
      const rtlSign = dirRef.current === "rtl" ? -1 : 1;
      const targetQasrX = -3.4 * rtlSign;
      const targetSoraiaX = 3.4 * rtlSign;
      qasrGroup.position.x = THREE.MathUtils.lerp(qasrGroup.position.x, targetQasrX, 0.08);
      soraiaGroup.position.x = THREE.MathUtils.lerp(soraiaGroup.position.x, targetSoraiaX, 0.08);

      const baseGoalX =
        worldKey === "qasr" ||
        worldKey === "aurum" ||
        worldKey === "valdoro" ||
        worldKey === "sonata" ||
        worldKey === "aura-glass" ||
        worldKey === "valkyrie"
          ? -2.2 * rtlSign
          : worldKey === "soraia" ||
              worldKey === "verdant" ||
              worldKey === "celestia" ||
              worldKey === "kronos" ||
              worldKey === "velvet-cloud" ||
              worldKey === "driftline"
            ? 2.2 * rtlSign
            : 0;
      const goalX = baseGoalX * (window.innerWidth < 768 ? 0.45 : 1);
      targetColor.copy(WORLD_ACCENTS[worldKey]);

      accentLight.color.lerp(targetColor, 0.05);
      particleBokeh.uniforms.uEdgeColor.value.lerp(targetColor, 0.05);
      accentLight.position.x = THREE.MathUtils.lerp(accentLight.position.x, goalX * 1.15, 0.05);

      camera.position.x = THREE.MathUtils.lerp(
        camera.position.x,
        goalX * 0.55 + pointer.x * 0.65 * motionScale,
        0.045,
      );
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y,
        0.55 + pointer.y * 0.35 * motionScale,
        0.045,
      );
      lookTarget.set(
        THREE.MathUtils.lerp(lookTarget.x, goalX * 0.4, 0.05),
        0.45,
        0,
      );
      camera.lookAt(lookTarget);

      // Gentle motion on each totem
      qasrGroup.rotation.y = t * 0.22 * motionScale;
      qasrGroup.position.y = 0.72 + Math.sin(t * 0.8) * 0.08 * motionScale;
      qasrCore.rotation.y = -t * 0.55 * motionScale;

      nereidGroup.rotation.y = Math.sin(t * 0.45) * 0.35 * motionScale;
      nereidGroup.position.y = 0.82 + Math.cos(t * 1.1) * 0.1 * motionScale;
      hydroRing.rotation.z = t * 0.35 * motionScale;

      soraiaGroup.rotation.y = -t * 0.25 * motionScale;
      soraiaGroup.position.y = 0.72 + Math.sin(t * 0.9 + 1.4) * 0.08 * motionScale;
      cap.position.y =
        1.18 +
        (worldKey === "soraia" ? 0.24 : 0.05) +
        Math.sin(t * 1.3) * 0.04 * motionScale;

      particles.rotation.y = t * 0.025 * motionScale;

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
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
