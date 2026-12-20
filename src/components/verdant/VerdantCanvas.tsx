"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import type { BiomeClimateId, ShellModeId } from "@/i18n/verdant";
import { disposeScene } from "@/lib/three/dispose";
import { createPhotoStudioEnvironment } from "@/lib/three/studioEnv";
import {
  createCinemaGradePass,
  createContactShadowMesh,
  createVisibilityPauseController,
  getAdaptiveDpr,
  tickCinemaGrade,
} from "@/lib/three/studioCinema";
import {
  createBrushedMetalTextures,
  createTravertineTextures,
} from "@/lib/three/textures";

interface VerdantCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  climate: BiomeClimateId;
  shellMode: ShellModeId;
  dir: "rtl" | "ltr";
}

interface ClimateConfig {
  skyTop: string;
  skyHorizon: string;
  fog: string;
  sunColor: string;
  sunIntensity: number;
  underGlow: string;
  underIntensity: number;
  pollenColor: string;
  waterTint: string;
  exposure: number;
}

const CLIMATE_CONFIGS: Record<BiomeClimateId, ClimateConfig> = {
  mist: {
    skyTop: "#112822",
    skyHorizon: "#4f7261",
    fog: "#162d26",
    sunColor: "#fff1d0",
    sunIntensity: 3.1,
    underGlow: "#66e0a3",
    underIntensity: 26,
    pollenColor: "#f2dc9b",
    waterTint: "#3eb89a",
    exposure: 1.08,
  },
  canopy: {
    skyTop: "#12382c",
    skyHorizon: "#75a37d",
    fog: "#1c3f31",
    sunColor: "#fff9dc",
    sunIntensity: 3.8,
    underGlow: "#43d18e",
    underIntensity: 32,
    pollenColor: "#d9ff9e",
    waterTint: "#4de3b2",
    exposure: 1.14,
  },
  nocturne: {
    skyTop: "#040d0c",
    skyHorizon: "#102826",
    fog: "#071612",
    sunColor: "#78c8b4",
    sunIntensity: 1.35,
    underGlow: "#43d18e",
    underIntensity: 56,
    pollenColor: "#5effbe",
    waterTint: "#28c79e",
    exposure: 1.0,
  },
};

export function VerdantCanvas({
  scrollProgressRef,
  climate,
  shellMode,
  dir,
}: VerdantCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const climateRef = useRef<BiomeClimateId>(climate);
  const shellRef = useRef<ShellModeId>(shellMode);
  const dirRef = useRef<"rtl" | "ltr">(dir);

  useEffect(() => {
    climateRef.current = climate;
  }, [climate]);

  useEffect(() => {
    shellRef.current = shellMode;
  }, [shellMode]);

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
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const visGuard = createVisibilityPauseController();

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2(CLIMATE_CONFIGS.mist.fog, 0.025);
    scene.fog = fog;

    const studioEnv = createPhotoStudioEnvironment(renderer, "warmChrome");
    scene.environment = studioEnv;
    scene.environmentIntensity = 0.92;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 140);
    camera.position.set(0, 3.6, 15.6);

    // Atmospheric Botanical Sky Dome
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color(CLIMATE_CONFIGS.mist.skyTop) },
        uHorizon: { value: new THREE.Color(CLIMATE_CONFIGS.mist.skyHorizon) },
        uSunColor: { value: new THREE.Color(CLIMATE_CONFIGS.mist.sunColor) },
      },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vDir = normalize(wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop;
        uniform vec3 uHorizon;
        uniform vec3 uSunColor;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y * 0.85 + 0.15, 0.0, 1.0);
          vec3 col = mix(uHorizon, uTop, pow(h, 0.65));
          vec3 sunDir = normalize(vec3(0.45, 0.65, -0.55));
          float sunAmt = max(dot(normalize(vDir), sunDir), 0.0);
          col += uSunColor * pow(sunAmt, 14.0) * 0.28;
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(72, 32, 20), skyMat));

    // Lighting Rig
    const hemi = new THREE.HemisphereLight("#d8f5e5", "#0c1f19", 0.85);
    scene.add(hemi);

    const sunLight = new THREE.DirectionalLight("#fff1d0", 3.1);
    sunLight.position.set(9, 14, -8);
    scene.add(sunLight);

    const canopyUnderLight = new THREE.PointLight("#66e0a3", 30, 14, 2);
    canopyUnderLight.position.set(0, 1.6, 0);
    scene.add(canopyUnderLight);

    const copperRimLight = new THREE.DirectionalLight("#e6a26e", 1.0);
    copperRimLight.position.set(-10, 5, 10);
    scene.add(copperRimLight);

    // =========================================================================
    // GEODESIC COPPER & GLASS BIOSPHERE CONSERVATORY
    // =========================================================================
    const biomeGroup = new THREE.Group();
    scene.add(biomeGroup);

    const metalTex = createBrushedMetalTextures(maxAnisotropy);
    const stoneTex = createTravertineTextures("#c8d0c4", "#7e8d7d", maxAnisotropy);

    const copperMat = new THREE.MeshStandardMaterial({
      color: "#d48a5a",
      metalness: 0.9,
      roughness: 0.26,
      bumpMap: metalTex.bumpMap,
      bumpScale: 0.015,
    });

    const stoneMat = new THREE.MeshStandardMaterial({
      map: stoneTex.map,
      bumpMap: stoneTex.bumpMap,
      bumpScale: 0.03,
      roughness: 0.76,
      metalness: 0.05,
    });

    const mossMat = new THREE.MeshStandardMaterial({
      color: "#1e543a",
      roughness: 0.92,
      metalness: 0.02,
    });

    // 1. Floating Stepped Chaharbagh Terraced Base & Outer Reflecting Pond
    const outerApron = new THREE.Mesh(
      new THREE.CylinderGeometry(5.65, 5.15, 0.55, 64),
      stoneMat,
    );
    outerApron.position.y = -0.3;
    biomeGroup.add(outerApron);

    const baseCopperRing = new THREE.Mesh(
      new THREE.TorusGeometry(5.45, 0.12, 16, 72),
      copperMat,
    );
    baseCopperRing.rotation.x = Math.PI / 2;
    baseCopperRing.position.y = 0.04;
    biomeGroup.add(baseCopperRing);

    // Custom GLSL Shimmering Dew Water Ring circling the moss sanctuary
    const dewWaterMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uTint: { value: new THREE.Color(CLIMATE_CONFIGS.mist.waterTint) },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uTint;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vec2 c = (vUv - 0.5) * 2.0;
          float r = length(c);
          float ripple = sin(r * 26.0 - uTime * 2.2) * 0.5 + 0.5;
          float ripple2 = cos(c.x * 16.0 + c.y * 16.0 + uTime * 1.4) * 0.5 + 0.5;
          vec3 deep = uTint * 0.28;
          vec3 shimmer = mix(deep, uTint * 1.25, ripple * 0.4 + ripple2 * 0.25);
          gl_FragColor = vec4(shimmer, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    const dewPond = new THREE.Mesh(
      new THREE.CircleGeometry(5.2, 64),
      dewWaterMat,
    );
    dewPond.rotation.x = -Math.PI / 2;
    dewPond.position.y = 0.01;
    biomeGroup.add(dewPond);

    // Four Classical Chaharbagh Stone Causeways crossing the Dew Ring
    for (let i = 0; i < 2; i++) {
      const bridge = new THREE.Mesh(
        new THREE.BoxGeometry(10.2, 0.14, 0.56),
        stoneMat,
      );
      bridge.position.y = 0.05;
      bridge.rotation.y = (i * Math.PI) / 2;
      biomeGroup.add(bridge);
    }

    // Central Living Moss Terraced Island
    const islandBase = new THREE.Mesh(
      new THREE.CylinderGeometry(2.85, 3.25, 0.45, 48),
      stoneMat,
    );
    islandBase.position.y = 0.22;
    biomeGroup.add(islandBase);

    const mossMound = new THREE.Mesh(
      new THREE.SphereGeometry(2.75, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.35),
      mossMat,
    );
    mossMound.scale.set(1, 0.45, 1);
    mossMound.position.y = 0.12;
    biomeGroup.add(mossMound);

    // 2. Sculptural Procedural Living Canopy Tree + 380 Instanced Foliage Clusters
    const treeGroup = new THREE.Group();
    treeGroup.position.y = 0.45;
    biomeGroup.add(treeGroup);

    const barkMat = new THREE.MeshStandardMaterial({
      color: "#3b2c22",
      roughness: 0.9,
      metalness: 0.04,
    });

    // Main sculpted leaning cedar trunk
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.18, 1.05, 0.08),
      new THREE.Vector3(-0.1, 2.2, -0.06),
      new THREE.Vector3(0.05, 3.15, 0.04),
    ]);
    const trunkMesh = new THREE.Mesh(
      new THREE.TubeGeometry(trunkCurve, 24, 0.28, 12, false),
      barkMat,
    );
    treeGroup.add(trunkMesh);

    // 7 Sweeping Canopy Branches radiating into the dome volume
    const branchTips: THREE.Vector3[] = [new THREE.Vector3(0.05, 3.25, 0.04)];
    const branchCount = 7;
    for (let b = 0; b < branchCount; b++) {
      const ang = (b / branchCount) * Math.PI * 2 + 0.3;
      const reach = 1.65 + (b % 3) * 0.42;
      const startY = 1.65 + (b % 3) * 0.45;
      const tipY = 2.75 + (b % 2) * 0.65;
      const tip = new THREE.Vector3(
        Math.cos(ang) * reach,
        tipY,
        Math.sin(ang) * reach,
      );
      branchTips.push(tip);

      const bCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, startY, 0),
        new THREE.Vector3(
          Math.cos(ang) * reach * 0.48,
          startY + 0.55,
          Math.sin(ang) * reach * 0.48,
        ),
        tip,
      ]);
      const branchMesh = new THREE.Mesh(
        new THREE.TubeGeometry(bCurve, 16, 0.095, 8, false),
        barkMat,
      );
      treeGroup.add(branchMesh);
    }

    // 380 Instanced Layered Botanical Foliage Clusters swaying gently
    const leafCount = 380;
    const leafGeo = new THREE.IcosahedronGeometry(0.28, 1);
    const leafMat = new THREE.MeshStandardMaterial({
      color: "#ffffff",
      roughness: 0.62,
      metalness: 0.04,
      flatShading: true,
    });
    const foliageMesh = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);

    const leafPalette = [
      new THREE.Color("#2b8a57"),
      new THREE.Color("#3eb574"),
      new THREE.Color("#1f6e46"),
      new THREE.Color("#63cf8d"),
      new THREE.Color("#8be09e"),
    ];
    const leafBaseData: {
      pos: THREE.Vector3;
      scale: THREE.Vector3;
      rot: THREE.Euler;
      phase: number;
    }[] = [];

    let seed = 4242;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const dummy = new THREE.Object3D();
    for (let i = 0; i < leafCount; i++) {
      const anchor = branchTips[i % branchTips.length];
      const theta = rand() * Math.PI * 2;
      const spread = 0.2 + rand() * 1.15;
      const pos = new THREE.Vector3(
        anchor.x + Math.cos(theta) * spread,
        anchor.y + (rand() - 0.35) * 0.85,
        anchor.z + Math.sin(theta) * spread,
      );
      const sx = 0.7 + rand() * 0.85;
      const sy = 0.45 + rand() * 0.45;
      const sz = 0.7 + rand() * 0.85;
      const rot = new THREE.Euler(rand() * 3, rand() * 3, rand() * 3);
      const phase = rand() * Math.PI * 2;

      leafBaseData.push({
        pos,
        scale: new THREE.Vector3(sx, sy, sz),
        rot,
        phase,
      });

      dummy.position.copy(pos);
      dummy.rotation.copy(rot);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      foliageMesh.setMatrixAt(i, dummy.matrix);
      foliageMesh.setColorAt(i, leafPalette[i % leafPalette.length]);
    }
    foliageMesh.instanceMatrix.needsUpdate = true;
    if (foliageMesh.instanceColor) foliageMesh.instanceColor.needsUpdate = true;
    treeGroup.add(foliageMesh);

    // 3. Outer Geodesic Copper Lattice + Spectral Glass Hemisphere
    // Build clipped upper geodesic hemisphere geometry (IcosahedronGeometry is already non-indexed)
    const domeRadius = 5.42;
    const rawIco = new THREE.IcosahedronGeometry(domeRadius, 2);
    const posAttr = rawIco.getAttribute("position");
    const keptPositions: number[] = [];

    for (let i = 0; i < posAttr.count; i += 3) {
      const y0 = posAttr.getY(i);
      const y1 = posAttr.getY(i + 1);
      const y2 = posAttr.getY(i + 2);
      if ((y0 + y1 + y2) / 3 >= -0.35) {
        keptPositions.push(
          posAttr.getX(i), Math.max(0, y0), posAttr.getZ(i),
          posAttr.getX(i + 1), Math.max(0, y1), posAttr.getZ(i + 1),
          posAttr.getX(i + 2), Math.max(0, y2), posAttr.getZ(i + 2),
        );
      }
    }
    rawIco.dispose();

    const domeGeo = new THREE.BufferGeometry();
    domeGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(keptPositions, 3),
    );
    domeGeo.computeVertexNormals();

    const glassShellMat = new THREE.MeshPhysicalMaterial({
      color: "#d9f7ea",
      transparent: true,
      opacity: 0.14,
      roughness: 0.08,
      metalness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const glassDomeMesh = new THREE.Mesh(domeGeo, glassShellMat);
    biomeGroup.add(glassDomeMesh);

    // Precision Copper Geodesic Strut Ribs via LineSegments + Glowing Apex Crown
    const edgesGeo = new THREE.EdgesGeometry(domeGeo, 1);
    const copperWireMat = new THREE.LineBasicMaterial({
      color: "#d99262",
      transparent: true,
      opacity: 0.88,
    });
    const copperStruts = new THREE.LineSegments(edgesGeo, copperWireMat);
    biomeGroup.add(copperStruts);

    // Heavy Copper Architectural Meridian Ribs arching over the dome
    for (let m = 0; m < 6; m++) {
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(domeRadius + 0.04, 0.055, 10, 48, Math.PI),
        copperMat,
      );
      arch.rotation.y = (m / 6) * Math.PI;
      biomeGroup.add(arch);
    }

    // Copper Crown Louver Ring at apex
    const apexCrown = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.075, 14, 48),
      copperMat,
    );
    apexCrown.rotation.x = Math.PI / 2;
    apexCrown.position.y = domeRadius - 0.14;
    biomeGroup.add(apexCrown);

    // 4. Custom GLSL Floating Bioluminescent Pollen & Morning Dew Spores
    const sporeCount = 380;
    const sporePos = new Float32Array(sporeCount * 3);
    const sporePhase = new Float32Array(sporeCount);
    for (let i = 0; i < sporeCount; i++) {
      const r = Math.random() * 4.6;
      const theta = Math.random() * Math.PI * 2;
      sporePos[i * 3] = Math.cos(theta) * r;
      sporePos[i * 3 + 1] = 0.35 + Math.random() * 4.5;
      sporePos[i * 3 + 2] = Math.sin(theta) * r;
      sporePhase[i] = Math.random();
    }
    const sporeGeo = new THREE.BufferGeometry();
    sporeGeo.setAttribute("position", new THREE.BufferAttribute(sporePos, 3));
    sporeGeo.setAttribute("aPhase", new THREE.BufferAttribute(sporePhase, 1));

    const sporeMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(CLIMATE_CONFIGS.mist.pollenColor) },
      },
      vertexShader: /* glsl */ `
        attribute float aPhase;
        uniform float uTime;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          float drift = uTime * 0.25 + aPhase * 6.2831;
          p.x += sin(drift) * 0.22;
          p.z += cos(drift * 0.85) * 0.22;
          p.y = 0.4 + mod(p.y + uTime * 0.18 + aPhase * 2.0, 4.6);
          vAlpha = 0.45 + 0.55 * sin(uTime * 1.8 + aPhase * 12.56);
          vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = (22.0 + 12.0 * aPhase) * (1.0 / max(1.0, -mvPos.z));
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          float glow = smoothstep(0.5, 0.04, d);
          gl_FragColor = vec4(uColor, glow * vAlpha * 0.82);
        }
      `,
    });
    const spores = new THREE.Points(sporeGeo, sporeMat);
    biomeGroup.add(spores);

    // Soft Reflective Ground Plane outside conservatory
    const exteriorGround = new THREE.Mesh(
      new THREE.CircleGeometry(42, 64),
      new THREE.MeshStandardMaterial({
        color: "#091713",
        roughness: 0.55,
        metalness: 0.2,
      }),
    );
    exteriorGround.rotation.x = -Math.PI / 2;
    exteriorGround.position.y = -0.58;
    scene.add(exteriorGround);

    const domeShadow = createContactShadowMesh(13.5, 0.85, -0.56);
    scene.add(domeShadow);

    // 5-Act Camera Rail
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.4, 3.8, 15.8),    // 0: Wide monumental geodesic glass dome hero
      new THREE.Vector3(7.4, 5.2, 7.6),     // 1: Copper ribs & spectral glass facets orbit
      new THREE.Vector3(2.8, 2.2, 4.2),     // 2: Inside conservatory near canopy & dew channels
      new THREE.Vector3(-8.2, 6.4, -6.2),   // 3: Elevated Chaharbagh hydrological overview
      new THREE.Vector3(-1.8, 3.2, 13.6),   // 4: Serene twilight commission panorama
    ]);

    const camTargetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 2.55, 0),
      new THREE.Vector3(0, 2.9, 0),
      new THREE.Vector3(0, 2.25, 0),
      new THREE.Vector3(0, 1.8, 0),
      new THREE.Vector3(0, 2.45, 0),
    ]);

    // Post-processing (crisp emerald foliage with subtle dew bloom)
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.3,
      0.42,
      1.08,
    );
    composer.addPass(bloomPass);
    const cinemaPass = createCinemaGradePass({ vignette: 0.32, grain: 0.014 });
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
      camera.fov = w < 768 ? 52 : 42;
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
      tickCinemaGrade(cinemaPass, elapsed);
      const motion = prefersReducedMotion ? 0.2 : 1;

      smoothScroll += (scrollProgressRef.current - smoothScroll) * 0.065;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Morph Microclimate Atmosphere live
      const cfg = CLIMATE_CONFIGS[climateRef.current];
      skyMat.uniforms.uTop.value.lerp(goalColor.set(cfg.skyTop), 0.05);
      skyMat.uniforms.uHorizon.value.lerp(goalColor.set(cfg.skyHorizon), 0.05);
      skyMat.uniforms.uSunColor.value.lerp(goalColor.set(cfg.sunColor), 0.05);
      fog.color.lerp(goalColor.set(cfg.fog), 0.05);

      sunLight.color.lerp(goalColor.set(cfg.sunColor), 0.05);
      sunLight.intensity = THREE.MathUtils.lerp(sunLight.intensity, cfg.sunIntensity, 0.05);

      canopyUnderLight.color.lerp(goalColor.set(cfg.underGlow), 0.05);
      canopyUnderLight.intensity = THREE.MathUtils.lerp(
        canopyUnderLight.intensity,
        cfg.underIntensity,
        0.05,
      );
      renderer.toneMappingExposure = THREE.MathUtils.lerp(
        renderer.toneMappingExposure,
        cfg.exposure,
        0.05,
      );

      sporeMat.uniforms.uColor.value.lerp(goalColor.set(cfg.pollenColor), 0.05);
      sporeMat.uniforms.uTime.value = elapsed * motion;

      dewWaterMat.uniforms.uTint.value.lerp(goalColor.set(cfg.waterTint), 0.05);
      dewWaterMat.uniforms.uTime.value = elapsed * motion;

      // Shell mode glass transparency toggle
      const targetGlassOpacity = shellRef.current === "crystal" ? 0.14 : 0.025;
      glassShellMat.opacity = THREE.MathUtils.lerp(
        glassShellMat.opacity,
        targetGlassOpacity,
        0.07,
      );

      // Gentle botanical breeze swaying canopy clusters
      for (let i = 0; i < leafCount; i++) {
        const d = leafBaseData[i];
        const sway = Math.sin(elapsed * 1.15 + d.phase) * 0.055 * motion;
        dummy.position.set(d.pos.x + sway, d.pos.y + sway * 0.4, d.pos.z - sway * 0.5);
        dummy.rotation.set(d.rot.x + sway, d.rot.y, d.rot.z + sway);
        dummy.scale.copy(d.scale);
        dummy.updateMatrix();
        foliageMesh.setMatrixAt(i, dummy.matrix);
      }
      foliageMesh.instanceMatrix.needsUpdate = true;

      biomeGroup.rotation.y = elapsed * 0.03 * motion;

      // Camera choreography with RTL/LTR Hero framing
      camPosCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempPos);
      camTargetCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempTarget);

      const isDesktop = window.innerWidth >= 1024;
      const heroWeight = 1 - THREE.MathUtils.smoothstep(smoothScroll, 0.04, 0.22);
      const sideShift = isDesktop ? (dirRef.current === "rtl" ? 2.6 : -2.6) * heroWeight : 0;

      camera.position.set(
        tempPos.x + pointer.x * 0.55 * motion,
        tempPos.y + pointer.y * 0.32 * motion,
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
