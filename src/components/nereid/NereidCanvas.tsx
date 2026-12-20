"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import type { FlightModeId, HullFinishId } from "@/i18n/nereid";
import { disposeScene } from "@/lib/three/dispose";
import { createPhotoStudioEnvironment } from "@/lib/three/studioEnv";
import {
  attachBokehAttributes,
  createCinemaGradePass,
  createSoftBokehMaterial,
  createVisibilityPauseController,
  getAdaptiveDpr,
  tickCinemaGrade,
} from "@/lib/three/studioCinema";
import { createTeakDeckTextures } from "@/lib/three/textures";

interface NereidCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  flightMode: FlightModeId;
  hullFinish: HullFinishId;
  dir: "rtl" | "ltr";
}

const HULL_STYLES: Record<
  HullFinishId,
  { color: string; metalness: number; roughness: number; accent: string }
> = {
  obsidian: {
    color: "#2a3b4d",
    metalness: 0.78,
    roughness: 0.18,
    accent: "#38d9c0",
  },
  titanium: {
    color: "#cbd9e6",
    metalness: 0.88,
    roughness: 0.18,
    accent: "#38d9c0",
  },
  aegean: {
    color: "#1c4a7d",
    metalness: 0.68,
    roughness: 0.15,
    accent: "#e2b274",
  },
};

const FLIGHT_CONFIGS: Record<
  FlightModeId,
  { liftY: number; pitch: number; waveSpeed: number; wakeStrength: number; foilDeploy: number }
> = {
  anchor: {
    liftY: 0.08,
    pitch: 0.0,
    waveSpeed: 0.35,
    wakeStrength: 0.15,
    foilDeploy: 0.25,
  },
  displacement: {
    liftY: 0.16,
    pitch: -0.045,
    waveSpeed: 1.15,
    wakeStrength: 0.75,
    foilDeploy: 0.65,
  },
  foil: {
    liftY: 1.18,
    pitch: -0.015,
    waveSpeed: 2.65,
    wakeStrength: 1.25,
    foilDeploy: 1.0,
  },
};

export function NereidCanvas({
  scrollProgressRef,
  flightMode,
  hullFinish,
  dir,
}: NereidCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const flightModeRef = useRef<FlightModeId>(flightMode);
  const hullFinishRef = useRef<HullFinishId>(hullFinish);
  const dirRef = useRef<"rtl" | "ltr">(dir);

  useEffect(() => {
    flightModeRef.current = flightMode;
  }, [flightMode]);

  useEffect(() => {
    hullFinishRef.current = hullFinish;
  }, [hullFinish]);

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
    scene.background = new THREE.Color("#040b14");
    scene.fog = new THREE.FogExp2("#040b14", 0.024);

    // High-contrast studio aerospace HDRI for clearcoat carbon hull & panoramic glass
    const studioEnv = createPhotoStudioEnvironment(renderer, "aerospaceCool");
    scene.environment = studioEnv;
    scene.environmentIntensity = 1.08;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 180);
    camera.position.set(7.5, 2.3, 8.8);

    // Atmospheric twilight horizon dome
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vDir = normalize(wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y * 0.9 + 0.1, 0.0, 1.0);
          vec3 horizon = vec3(0.06, 0.16, 0.25);
          vec3 zenith = vec3(0.015, 0.032, 0.062);
          vec3 col = mix(horizon, zenith, pow(h, 0.55));
          // Distant moonlit nautical horizon band
          float glow = exp(-abs(vDir.y - 0.04) * 14.0) * 0.22;
          col += vec3(0.18, 0.55, 0.62) * glow;
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(95, 32, 20), skyMat));

    // Lighting rig
    const hemi = new THREE.HemisphereLight("#8fd8f0", "#05101c", 0.9);
    scene.add(hemi);

    const moonKey = new THREE.DirectionalLight("#e6f4ff", 2.9);
    moonKey.position.set(14, 18, 12);
    scene.add(moonKey);

    const seafoamRim = new THREE.DirectionalLight("#38d9c0", 1.35);
    seafoamRim.position.set(-14, 6, -10);
    scene.add(seafoamRim);

    const warmHorizonFill = new THREE.DirectionalLight("#f2bc82", 0.75);
    warmHorizonFill.position.set(-8, 3, 14);
    scene.add(warmHorizonFill);

    // Procedural Gerstner Ocean Shader
    const oceanMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uWakeStrength: { value: 1.2 },
        uFlowOffset: { value: 0 },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uFlowOffset;
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying float vElevation;

        vec3 gerstnerWave(vec2 pos, vec2 dir, float steepness, float wavelength, float speed, inout vec3 tangent, inout vec3 binormal) {
          float k = 6.28318 / wavelength;
          float c = sqrt(9.8 / k) * speed;
          vec2 d = normalize(dir);
          float f = k * (dot(d, pos) - c * uTime);
          float a = steepness / k;

          tangent += vec3(
            -d.x * d.x * (steepness * sin(f)),
            d.x * (steepness * cos(f)),
            -d.x * d.y * (steepness * sin(f))
          );
          binormal += vec3(
            -d.x * d.y * (steepness * sin(f)),
            d.y * (steepness * cos(f)),
            -d.y * d.y * (steepness * sin(f))
          );

          return vec3(
            d.x * (a * cos(f)),
            a * sin(f),
            d.y * (a * cos(f))
          );
        }

        void main() {
          vec3 p = position;
          vec2 samplePos = p.xz + vec2(0.0, uFlowOffset);

          vec3 tangent = vec3(1.0, 0.0, 0.0);
          vec3 binormal = vec3(0.0, 0.0, 1.0);
          vec3 disp = vec3(0.0);

          disp += gerstnerWave(samplePos, vec2(0.25, 1.0), 0.11, 13.0, 0.85, tangent, binormal);
          disp += gerstnerWave(samplePos, vec2(-0.55, 0.82), 0.08, 7.2, 0.95, tangent, binormal);
          disp += gerstnerWave(samplePos, vec2(0.72, 0.45), 0.055, 4.1, 1.05, tangent, binormal);
          disp += gerstnerWave(samplePos, vec2(-0.2, 0.98), 0.04, 2.3, 1.15, tangent, binormal);

          p += disp;
          vElevation = disp.y;
          vNormal = normalize(cross(binormal, tangent));
          vec4 wp = modelMatrix * vec4(p, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uWakeStrength;
        uniform float uFlowOffset;
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying float vElevation;

        void main() {
          vec3 N = normalize(vNormal);
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 L = normalize(vec3(14.0, 18.0, 12.0));

          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.4);
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 140.0);

          vec3 abyssal = vec3(0.015, 0.045, 0.085);
          vec3 pelagic = vec3(0.03, 0.14, 0.21);
          vec3 skyRefl = vec3(0.14, 0.34, 0.46);
          vec3 seafoam = vec3(0.22, 0.85, 0.75);

          float crest = smoothstep(0.06, 0.34, vElevation);
          vec3 col = mix(abyssal, pelagic, crest * 0.85 + 0.15);
          col = mix(col, skyRefl, fresnel * 0.72);
          col += vec3(0.85, 0.96, 1.0) * spec * 1.15;

          // Hydrodynamic V-wake trailing aft (+Z direction behind vessel)
          if (vWorldPos.z > -1.2) {
            float behind = vWorldPos.z + 1.2;
            float spread = 0.28 + behind * 0.22;
            float wakeEdge = abs(abs(vWorldPos.x) - spread);
            float vLine = exp(-wakeEdge * 2.8) * exp(-behind * 0.065);
            float centerStream = exp(-abs(vWorldPos.x) * 1.4) * exp(-behind * 0.085);
            float foamRipple = 0.65 + 0.35 * sin(behind * 3.2 - uFlowOffset * 2.4);
            float wakeMask = (vLine * 0.75 + centerStream * 0.55) * foamRipple * uWakeStrength;
            col = mix(col, seafoam * 1.15, clamp(wakeMask * 0.52, 0.0, 0.78));
          }

          // Smooth radial horizon fade into abyssal fog
          float dist = length(vWorldPos.xz);
          float fogFactor = smoothstep(26.0, 66.0, dist);
          col = mix(col, vec3(0.016, 0.043, 0.078), fogFactor);

          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    const oceanGeo = new THREE.PlaneGeometry(140, 140, 170, 170);
    oceanGeo.rotateX(-Math.PI / 2);
    const oceanMesh = new THREE.Mesh(oceanGeo, oceanMaterial);
    scene.add(oceanMesh);

    // =========================================================================
    // NEREID HF-42 — Sculpted 3D Carbon Hydrofoil Super-Tender
    // =========================================================================
    const yachtGroup = new THREE.Group();
    scene.add(yachtGroup);

    const teakTextures = createTeakDeckTextures(maxAnisotropy);

    const hullMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(HULL_STYLES[hullFinishRef.current].color),
      metalness: HULL_STYLES[hullFinishRef.current].metalness,
      roughness: HULL_STYLES[hullFinishRef.current].roughness,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });

    const accentStripMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(HULL_STYLES[hullFinishRef.current].accent),
      emissive: new THREE.Color(HULL_STYLES[hullFinishRef.current].accent),
      emissiveIntensity: 2.3,
      roughness: 0.2,
    });

    const carbonMat = new THREE.MeshPhysicalMaterial({
      color: "#121820",
      metalness: 0.55,
      roughness: 0.32,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
    });

    const glassCanopyMat = new THREE.MeshPhysicalMaterial({
      color: "#0c1b29",
      metalness: 0.1,
      roughness: 0.06,
      transmission: 0.72,
      ior: 1.5,
      thickness: 0.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });

    const teakDeckMat = new THREE.MeshStandardMaterial({
      map: teakTextures.map,
      bumpMap: teakTextures.bumpMap,
      bumpScale: 0.025,
      roughnessMap: teakTextures.roughnessMap,
      roughness: 0.68,
      metalness: 0.04,
    });

    const titaniumMat = new THREE.MeshStandardMaterial({
      color: "#d4e0ec",
      metalness: 0.92,
      roughness: 0.22,
    });

    // 1. Main Sculpted Low-Slung Hull Planform (bow points toward -Z, stern at +Z)
    const hullShape = new THREE.Shape();
    hullShape.moveTo(0, -5.0);
    hullShape.bezierCurveTo(0.88, -3.7, 1.56, -1.6, 1.58, 0.9);
    hullShape.bezierCurveTo(1.56, 2.7, 1.42, 3.85, 1.28, 4.35);
    hullShape.lineTo(-1.28, 4.35);
    hullShape.bezierCurveTo(-1.42, 3.85, -1.56, 2.7, -1.58, 0.9);
    hullShape.bezierCurveTo(-1.56, -1.6, -0.88, -3.7, 0, -5.0);

    const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
      depth: 0.44,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.1,
      bevelSegments: 6,
      curveSegments: 36,
    });
    hullGeo.rotateX(Math.PI / 2);
    const hullMesh = new THREE.Mesh(hullGeo, hullMaterial);
    hullMesh.position.y = 0.66;
    yachtGroup.add(hullMesh);

    // Lower V-keel hull belly
    const keelShape = new THREE.Shape();
    keelShape.moveTo(0, -4.6);
    keelShape.bezierCurveTo(0.65, -3.3, 1.12, -1.3, 1.14, 0.95);
    keelShape.lineTo(1.02, 4.05);
    keelShape.lineTo(-1.02, 4.05);
    keelShape.lineTo(-1.14, 0.95);
    keelShape.bezierCurveTo(-1.12, -1.3, -0.65, -3.3, 0, -4.6);
    const keelGeo = new THREE.ExtrudeGeometry(keelShape, {
      depth: 0.26,
      bevelEnabled: true,
      bevelThickness: 0.18,
      bevelSize: 0.16,
      bevelSegments: 5,
    });
    keelGeo.rotateX(Math.PI / 2);
    const keelMesh = new THREE.Mesh(keelGeo, carbonMat);
    keelMesh.position.y = 0.14;
    yachtGroup.add(keelMesh);

    // Burmese Teak Deck Surface inlaid atop hull
    const deckGeo = new THREE.ShapeGeometry(hullShape, 32);
    deckGeo.rotateX(Math.PI / 2);
    const deckMesh = new THREE.Mesh(deckGeo, teakDeckMat);
    deckMesh.scale.set(0.91, 1, 0.93);
    deckMesh.position.set(0, 0.815, 0.08);
    yachtGroup.add(deckMesh);

    // Glowing Bootstripe Accent along Starboard & Port flanks
    const createSheerCurve = (side: 1 | -1) =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.64, -5.06),
        new THREE.Vector3(side * 0.98, 0.67, -2.7),
        new THREE.Vector3(side * 1.66, 0.64, -0.1),
        new THREE.Vector3(side * 1.6, 0.58, 2.4),
        new THREE.Vector3(side * 1.36, 0.52, 4.32),
      ]);

    const starboardLine = new THREE.Mesh(
      new THREE.TubeGeometry(createSheerCurve(1), 44, 0.026, 8, false),
      accentStripMaterial,
    );
    const portLine = new THREE.Mesh(
      new THREE.TubeGeometry(createSheerCurve(-1), 44, 0.026, 8, false),
      accentStripMaterial,
    );
    yachtGroup.add(starboardLine, portLine);

    // Underwater Foil Lift Accent Light illuminating the sea below the levitating hull
    const underHullGlow = new THREE.PointLight("#38d9c0", 38, 12, 2);
    underHullGlow.position.set(0, -0.65, 0.2);
    yachtGroup.add(underHullGlow);

    // 2. Aerodynamic Low-Slung Glass Salon Canopy + Swept Carbon Roof Wing
    const canopyShape = new THREE.Shape();
    canopyShape.moveTo(0, -2.35);
    canopyShape.bezierCurveTo(0.86, -1.75, 1.12, -0.45, 1.06, 1.25);
    canopyShape.lineTo(-1.06, 1.25);
    canopyShape.bezierCurveTo(-1.12, -0.45, -0.86, -1.75, 0, -2.35);

    const canopyGeo = new THREE.ExtrudeGeometry(canopyShape, {
      depth: 0.52,
      bevelEnabled: true,
      bevelThickness: 0.16,
      bevelSize: 0.16,
      bevelSegments: 5,
    });
    canopyGeo.rotateX(Math.PI / 2);
    const canopyGlass = new THREE.Mesh(canopyGeo, glassCanopyMat);
    canopyGlass.position.set(0, 1.46, -0.25);
    yachtGroup.add(canopyGlass);

    // Sleek Swept Roof Wing with Titanium Edge Trim
    const roofGeo = new THREE.ExtrudeGeometry(canopyShape, {
      depth: 0.07,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.04,
      bevelSegments: 3,
    });
    roofGeo.rotateX(Math.PI / 2);
    const roofMesh = new THREE.Mesh(roofGeo, hullMaterial);
    roofMesh.scale.set(0.92, 1, 1.08);
    roofMesh.position.set(0, 1.62, -0.05);
    yachtGroup.add(roofMesh);

    // Warm Illuminated Interior Lounge & Helm Console visible through glass
    const helmConsole = new THREE.Mesh(
      new THREE.BoxGeometry(1.12, 0.36, 0.52),
      carbonMat,
    );
    helmConsole.position.set(0, 1.04, -1.15);
    yachtGroup.add(helmConsole);

    const salonGlow = new THREE.PointLight("#ffd6a3", 24, 6.5, 2);
    salonGlow.position.set(0, 1.32, -0.1);
    yachtGroup.add(salonGlow);

    // Aft Sun Loungers & Brushed Titanium Handrails
    const loungerMat = new THREE.MeshStandardMaterial({
      color: "#ebe3d8",
      roughness: 0.82,
      metalness: 0.04,
    });
    const aftLounger = new THREE.Mesh(
      new THREE.BoxGeometry(2.05, 0.2, 1.45),
      loungerMat,
    );
    aftLounger.position.set(0, 0.92, 2.55);
    yachtGroup.add(aftLounger);

    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02, 0.02, 2.35, 10),
        titaniumMat,
      );
      rail.rotation.x = Math.PI / 2;
      rail.position.set(side * 1.18, 1.06, 2.65);
      yachtGroup.add(rail);
    }

    // 3. Articulated Carbon Hydrofoil Assembly (Submerged T-Foils + Electric Pods)
    const foilAssembly = new THREE.Group();
    yachtGroup.add(foilAssembly);

    // Main Forward Twin-Strut Carbon Wing
    for (const side of [-1, 1]) {
      const strut = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 1.78, 0.42),
        carbonMat,
      );
      strut.position.set(side * 1.15, -0.78, -0.45);
      strut.rotation.z = side * 0.14;
      foilAssembly.add(strut);
    }

    // Swept Main Hydrofoil Blade
    const mainFoilWing = new THREE.Mesh(
      new THREE.BoxGeometry(4.5, 0.075, 0.48),
      carbonMat,
    );
    mainFoilWing.position.set(0, -1.58, -0.45);
    foilAssembly.add(mainFoilWing);

    // Glowing Seafoam Laminar Leading Edge on Main Foil
    const foilLeadingGlow = new THREE.Mesh(
      new THREE.BoxGeometry(4.42, 0.025, 0.05),
      accentStripMaterial,
    );
    foilLeadingGlow.position.set(0, -1.58, -0.68);
    foilAssembly.add(foilLeadingGlow);

    // Aft Electric Direct-Drive Pod + T-Foil Stabilizer
    const aftStrut = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 1.65, 0.45),
      carbonMat,
    );
    aftStrut.position.set(0, -0.75, 3.05);
    foilAssembly.add(aftStrut);

    const drivePod = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.15, 0.85, 8, 18),
      titaniumMat,
    );
    drivePod.rotation.x = Math.PI / 2;
    drivePod.position.set(0, -1.52, 3.05);
    foilAssembly.add(drivePod);

    const aftStabilizer = new THREE.Mesh(
      new THREE.BoxGeometry(1.95, 0.06, 0.34),
      carbonMat,
    );
    aftStabilizer.position.set(0, -1.52, 3.15);
    foilAssembly.add(aftStabilizer);

    // Hydrodynamic Trailing Cavitation Ribbons behind wingtips
    const createTrailRibbon = (xPos: number) => {
      const geom = new THREE.PlaneGeometry(0.08, 9.5, 1, 24);
      geom.rotateX(-Math.PI / 2);
      const mat = new THREE.MeshBasicMaterial({
        color: "#38d9c0",
        transparent: true,
        opacity: 0.38,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(xPos, -1.56, 4.4);
      return mesh;
    };
    const trailLeft = createTrailRibbon(-2.15);
    const trailRight = createTrailRibbon(2.15);
    foilAssembly.add(trailLeft, trailRight);

    // Scroll-driven Camera Curve (5 Acts)
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(10.4, 3.15, -8.8),  // 0: Wide heroic bow-quarter maritime shot showing full vessel & foils
      new THREE.Vector3(7.6, 1.05, 0.6),    // 1: Low waterline hydrofoil flight showcase
      new THREE.Vector3(4.8, 10.2, 5.2),    // 2: High naval architecture range sweep
      new THREE.Vector3(-6.4, 2.9, 7.6),    // 3: Intimate teak stern & glass salon flyover
      new THREE.Vector3(-9.8, 3.4, -6.5),   // 4: Wide pelagic horizon panorama
    ]);

    const camTargetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.85, 0.0),
      new THREE.Vector3(0, 0.0, 0.4),
      new THREE.Vector3(0, 0.4, 0.3),
      new THREE.Vector3(0, 1.15, 0.8),
      new THREE.Vector3(0, 0.85, 0.0),
    ]);

    // Subtle pelagic sea-spray bokeh droplets trailing past the hydrofoil
    const sprayCount = 120;
    const sprayPos = new Float32Array(sprayCount * 3);
    for (let i = 0; i < sprayCount; i++) {
      sprayPos[i * 3] = (Math.random() - 0.5) * 18;
      sprayPos[i * 3 + 1] = 0.1 + Math.random() * 4.5;
      sprayPos[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    const sprayGeo = new THREE.BufferGeometry();
    sprayGeo.setAttribute("position", new THREE.BufferAttribute(sprayPos, 3));
    attachBokehAttributes(sprayGeo, sprayCount, 0.1, 0.28);
    const sprayBokeh = createSoftBokehMaterial({
      coreColor: "#e6fffb",
      edgeColor: "#38d9c0",
      scale: 180,
      opacity: 0.62,
    });
    const seaSpray = new THREE.Points(sprayGeo, sprayBokeh.material);
    scene.add(seaSpray);

    // Post-processing (Surgical Bloom + Cinema Vignette & Film Grain)
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.32,
      0.44,
      1.04,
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
      camera.fov = w < 768 ? 54 : 42;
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
    let flowDistance = 0;
    let currentWaveSpeed = FLIGHT_CONFIGS.foil.waveSpeed;
    const tempPos = new THREE.Vector3();
    const tempTarget = new THREE.Vector3();
    const goalColor = new THREE.Color();

    const animate = () => {
      timer.update();
      if (!visGuard.isVisible()) return;
      const dt = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();
      const motion = prefersReducedMotion ? 0.2 : 1;
      sprayBokeh.uniforms.uTime.value = elapsed * motion;
      tickCinemaGrade(cinemaPass, elapsed);

      smoothScroll += (scrollProgressRef.current - smoothScroll) * 0.065;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Morph Hull Finish live
      const hullCfg = HULL_STYLES[hullFinishRef.current];
      hullMaterial.color.lerp(goalColor.set(hullCfg.color), 0.06);
      hullMaterial.metalness = THREE.MathUtils.lerp(
        hullMaterial.metalness,
        hullCfg.metalness,
        0.06,
      );
      hullMaterial.roughness = THREE.MathUtils.lerp(
        hullMaterial.roughness,
        hullCfg.roughness,
        0.06,
      );
      accentStripMaterial.color.lerp(goalColor.set(hullCfg.accent), 0.06);
      accentStripMaterial.emissive.lerp(goalColor.set(hullCfg.accent), 0.06);
      sprayBokeh.uniforms.uEdgeColor.value.lerp(goalColor.set(hullCfg.accent), 0.06);
      const sPos = sprayGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < sprayCount; i++) {
        let sz = sPos.getZ(i) - dt * currentWaveSpeed * 1.9 * motion;
        if (sz < -8) sz = 8;
        sPos.setZ(i, sz);
      }
      sPos.needsUpdate = true;

      // Actuate Flight Mode smoothly
      const modeCfg = FLIGHT_CONFIGS[flightModeRef.current];
      currentWaveSpeed = THREE.MathUtils.lerp(currentWaveSpeed, modeCfg.waveSpeed, 0.045);
      flowDistance += dt * currentWaveSpeed * 4.2 * motion;

      oceanMaterial.uniforms.uTime.value = elapsed * motion;
      oceanMaterial.uniforms.uFlowOffset.value = flowDistance;
      oceanMaterial.uniforms.uWakeStrength.value = THREE.MathUtils.lerp(
        oceanMaterial.uniforms.uWakeStrength.value,
        modeCfg.wakeStrength,
        0.05,
      );

      // Foil depth deployment & lift height
      const heaveAmp = flightModeRef.current === "foil" ? 0.035 : 0.11;
      const rollAmp = flightModeRef.current === "foil" ? 0.014 : 0.045;
      const targetY =
        modeCfg.liftY + Math.sin(elapsed * 1.65) * heaveAmp * motion;
      yachtGroup.position.y = THREE.MathUtils.lerp(yachtGroup.position.y, targetY, 0.05);
      yachtGroup.rotation.x = THREE.MathUtils.lerp(
        yachtGroup.rotation.x,
        modeCfg.pitch + Math.cos(elapsed * 1.35) * heaveAmp * 0.25 * motion,
        0.05,
      );
      yachtGroup.rotation.z = THREE.MathUtils.lerp(
        yachtGroup.rotation.z,
        Math.sin(elapsed * 1.1) * rollAmp * motion,
        0.05,
      );

      const targetFoilY = THREE.MathUtils.lerp(0.82, 0, modeCfg.foilDeploy);
      foilAssembly.position.y = THREE.MathUtils.lerp(
        foilAssembly.position.y,
        targetFoilY,
        0.05,
      );

      const trailOpacity =
        flightModeRef.current === "foil" ? 0.44 : flightModeRef.current === "displacement" ? 0.14 : 0.0;
      (trailLeft.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp(
        (trailLeft.material as THREE.MeshBasicMaterial).opacity,
        trailOpacity,
        0.06,
      );
      (trailRight.material as THREE.MeshBasicMaterial).opacity =
        (trailLeft.material as THREE.MeshBasicMaterial).opacity;

      // Camera choreography with RTL/LTR hero framing offset
      camPosCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempPos);
      camTargetCurve.getPointAt(THREE.MathUtils.clamp(smoothScroll, 0, 1), tempTarget);

      const isDesktop = window.innerWidth >= 1024;
      const heroStageWeight = 1 - THREE.MathUtils.smoothstep(smoothScroll, 0.04, 0.24);
      // Camera sits at +X,-Z looking toward origin, so screen-right is roughly (+Z,+X)
      const shiftSign = dirRef.current === "rtl" ? 1 : -1;
      const shiftAmount = isDesktop ? 2.6 * heroStageWeight * shiftSign : 0;

      camera.position.set(
        tempPos.x + pointer.x * 0.65 * motion,
        Math.max(0.6, tempPos.y + pointer.y * 0.35 * motion),
        tempPos.z,
      );
      camera.lookAt(
        tempTarget.x - shiftAmount * 0.65,
        tempTarget.y,
        tempTarget.z - shiftAmount * 0.75,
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
