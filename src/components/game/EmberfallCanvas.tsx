"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { disposeScene } from "@/lib/three/dispose";
import { createPhotoStudioEnvironment } from "@/lib/three/studioEnv";
import {
  createDamascusSteelPBR,
  createLeatherWrapPBR,
  createShrineFloorDecal,
  createVolcanicBasaltPBR,
} from "@/lib/three/emberfallPbr";
import { HitStopController, TraumaCameraShake } from "@/lib/game/juice";
import type { RelicInfusionId } from "@/i18n/emberfall";

interface EmberfallCanvasProps {
  infusion: RelicInfusionId;
  strikeCount: number;
  reduceShake: boolean;
  dir: "rtl" | "ltr";
  onReady?: () => void;
}

const INFUSION_PALETTES: Record<
  RelicInfusionId,
  { core: string; edge: string; bg: string; rim: string; mist: string }
> = {
  ember: {
    core: "#fde68a",
    edge: "#f97316",
    bg: "#0a0605",
    rim: "#7dd3fc",
    mist: "#7c2d12",
  },
  frostflame: {
    core: "#f0f9ff",
    edge: "#38bdf8",
    bg: "#050a12",
    rim: "#a5f3fc",
    mist: "#0c4a6e",
  },
  void: {
    core: "#f5d0fe",
    edge: "#a855f7",
    bg: "#090512",
    rim: "#818cf8",
    mist: "#4c1d95",
  },
};

// 1) Custom GLSL Molten Runic Blade Channel Shader
const RUNE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RUNE_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uPulse;
  uniform vec3 uCoreColor;
  uniform vec3 uEdgeColor;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    float n = noise(vec2(vUv.x * 5.0, vUv.y * 16.0 - uTime * 1.15));
    float centerBand = 1.0 - smoothstep(0.14, 0.48, abs(vUv.x - 0.5));
    // Intricate alternating ancient glyph bars
    float glyphA = smoothstep(0.3, 0.72, sin(vUv.y * 54.0) * 0.5 + 0.5);
    float glyphB = smoothstep(0.35, 0.8, cos(vUv.y * 23.0 + vUv.x * 6.0) * 0.5 + 0.5);
    float heatWave = smoothstep(0.2, 0.96, sin(vUv.y * 7.5 - uTime * 2.6) * 0.5 + 0.5);
    float tipFade = smoothstep(0.0, 0.1, vUv.y) * smoothstep(1.0, 0.92, vUv.y);

    float intensity = centerBand * tipFade * (0.4 + 0.6 * n) * (0.45 + 0.55 * max(glyphA, glyphB)) * (0.85 + heatWave * 0.55 + uPulse * 1.85);
    vec3 col = mix(uEdgeColor, uCoreColor, clamp(intensity * 0.9, 0.0, 1.0));
    gl_FragColor = vec4(col * (1.35 + uPulse * 1.4), clamp(intensity * 1.35, 0.0, 1.0));
  }
`;

// 2) Soft Circular Bokeh Ember Particle Shader (eliminates square pixel sprites!)
const EMBER_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  varying float vSeed;
  varying float vDepth;

  void main() {
    vSeed = aSeed;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mvPos.z;
    gl_PointSize = clamp(aSize * (240.0 / max(1.5, -mvPos.z)), 2.5, 34.0);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const EMBER_FRAG = /* glsl */ `
  precision highp float;
  varying float vSeed;
  varying float vDepth;
  uniform float uTime;
  uniform vec3 uCoreColor;
  uniform vec3 uEdgeColor;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p);
    if (d > 0.5) discard;

    // Soft glowing circular bokeh core + warm outer halo
    float core = exp(-d * d * 18.0);
    float halo = exp(-d * d * 5.2) * 0.55;
    float flicker = 0.68 + 0.32 * sin(uTime * 4.5 + vSeed * 19.0);
    float depthSoft = smoothstep(16.0, 3.0, vDepth);

    vec3 col = mix(uEdgeColor, uCoreColor, clamp(core * 1.35, 0.0, 1.0));
    float alpha = (core + halo) * flicker * (0.45 + 0.55 * depthSoft);
    gl_FragColor = vec4(col * 1.55, clamp(alpha, 0.0, 1.0));
  }
`;

// 3) Low-Lying Swirling Volumetric Ground Ash Mist Shader
const MIST_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const MIST_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uMistColor;
  uniform float uPulse;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    vec2 centered = vUv - 0.5;
    float r = length(centered);
    float radialMask = (1.0 - smoothstep(0.18, 0.49, r)) * smoothstep(0.05, 0.16, r);

    float angle = atan(centered.y, centered.x);
    vec2 swirlUv = vec2(
      cos(angle + uTime * 0.08) * r * 5.0 + uTime * 0.07,
      sin(angle + uTime * 0.08) * r * 5.0 - uTime * 0.05
    );
    float n1 = noise(swirlUv * 2.2);
    float n2 = noise(swirlUv * 4.6 - vec2(uTime * 0.12, -uTime * 0.09));
    float mist = (n1 * 0.65 + n2 * 0.35) * radialMask;

    gl_FragColor = vec4(uMistColor * (1.2 + uPulse * 0.8), clamp(mist * 0.48, 0.0, 0.55));
  }
`;

// 4) Cinematic Finishing Post-Processing Shader (Filmic Vignette + Subtle Film Grain)
const CINEMA_GRADE_SHADER = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uTime: { value: 0 },
    uVignette: { value: 0.42 },
    uGrain: { value: 0.018 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uGrain;
    varying vec2 vUv;

    float rand(vec2 co) {
      return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec3 col = tex.rgb;

      // Subtle cinema vignette framing focus toward the shrine
      vec2 distVec = (vUv - 0.5) * vec2(1.18, 1.0);
      float vig = 1.0 - smoothstep(0.36, 0.92, length(distVec)) * uVignette;
      col *= vig;

      // Delicate filmic grain (breaks dark-gradient banding cleanly!)
      float grain = (rand(vUv * 512.0 + fract(uTime * 7.13)) - 0.5) * uGrain;
      col += grain;

      gl_FragColor = vec4(max(col, vec3(0.0)), tex.a);
    }
  `,
};

/**
 * Builds a swept curved Gothic dragon-wing crossguard shape via cubic Beziers.
 */
function createGothicCrossguardGeometry(): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(0, 0.22);
  s.bezierCurveTo(0.34, 0.22, 0.62, 0.12, 1.06, 0.46);
  s.bezierCurveTo(0.88, 0.16, 0.72, -0.04, 0.34, -0.14);
  s.lineTo(0, -0.2);
  s.lineTo(-0.34, -0.14);
  s.bezierCurveTo(-0.72, -0.04, -0.88, 0.16, -1.06, 0.46);
  s.bezierCurveTo(-0.62, 0.12, -0.34, 0.22, 0, 0.22);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.18,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.032,
    bevelSegments: 4,
    curveSegments: 28,
  });
  geo.translate(0, 0, -0.09);
  return geo;
}

/**
 * Builds a tapered diamond-section broadsword blade with recessed fuller silhouette.
 */
function createSculptedBladeGeometry(): THREE.BufferGeometry {
  const height = 2.62;
  const rings = 24;
  // Cross-section profile (8-vertex double-edged fuller diamond)
  const profile: [number, number][] = [
    [0.0, 0.115],     // front central ridge
    [0.085, 0.072],   // fuller edge right-front
    [0.295, 0.0],     // razor right cutting edge
    [0.085, -0.072],  // fuller edge right-back
    [0.0, -0.115],    // back central ridge
    [-0.085, -0.072], // fuller edge left-back
    [-0.295, 0.0],    // razor left cutting edge
    [-0.085, 0.072],  // fuller edge left-front
  ];
  const cols = profile.length;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let r = 0; r <= rings; r++) {
    const t = r / rings; // 0 = buried lower tip, 1 = ricasso at crossguard
    const y = t * height;
    // Taper gently toward buried lower tip, slight Gothic flare near ricasso
    const widthScale = 0.56 + 0.44 * Math.pow(t, 0.65) + (t > 0.85 ? (t - 0.85) * 0.9 : 0);
    const thickScale = 0.68 + 0.32 * t;

    for (let c = 0; c <= cols; c++) {
      const [px, pz] = profile[c % cols];
      positions.push(px * widthScale, y, pz * thickScale);
      uvs.push(c / cols, t);
    }
  }

  const stride = cols + 1;
  for (let r = 0; r < rings; r++) {
    for (let c = 0; c < cols; c++) {
      const a = r * stride + c;
      const b = a + 1;
      const d = (r + 1) * stride + c;
      const e = d + 1;
      indices.push(a, d, b);
      indices.push(b, d, e);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function EmberfallCanvas({
  infusion,
  strikeCount,
  reduceShake,
  dir,
  onReady,
}: EmberfallCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const infusionRef = useRef<RelicInfusionId>(infusion);
  const reduceShakeRef = useRef<boolean>(reduceShake);
  const dirRef = useRef<"rtl" | "ltr">(dir);
  const onReadyRef = useRef<(() => void) | undefined>(onReady);

  const shakeRef = useRef<TraumaCameraShake>(new TraumaCameraShake(1.35, 0.3, 0.028));
  const hitStopRef = useRef<HitStopController>(new HitStopController());
  const pulseRef = useRef<number>(0);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    const changed = infusionRef.current !== infusion;
    infusionRef.current = infusion;
    if (changed) {
      shakeRef.current.triggerTier("medium");
      hitStopRef.current.trigger(0.055, 0.05);
      pulseRef.current = 1.05;
    }
  }, [infusion]);

  useEffect(() => {
    reduceShakeRef.current = reduceShake;
  }, [reduceShake]);

  useEffect(() => {
    dirRef.current = dir;
  }, [dir]);

  useEffect(() => {
    if (strikeCount > 0) {
      shakeRef.current.triggerTier("large");
      hitStopRef.current.trigger(0.09, 0.04);
      pulseRef.current = 1.45;
    }
  }, [strikeCount]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobileInit = width < 768;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    // Adaptive DPR budget (cap 1.5 on mobile, 2.0 on desktop)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobileInit ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Procedural High-Res PBR Texture Suite
    const damascusPbr = createDamascusSteelPBR(maxAniso);
    const basaltPbr = createVolcanicBasaltPBR(maxAniso);
    const leatherPbr = createLeatherWrapPBR(maxAniso);
    const floorDecals = createShrineFloorDecal(maxAniso);

    const scene = new THREE.Scene();
    const bgColor = new THREE.Color(INFUSION_PALETTES.ember.bg);
    scene.background = bgColor;
    const fog = new THREE.FogExp2(INFUSION_PALETTES.ember.bg, 0.046);
    scene.fog = fog;

    const envTex = createPhotoStudioEnvironment(renderer, "horologyGold");
    scene.environment = envTex;
    scene.environmentIntensity = 1.12;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 1.85, 8.6);

    // 3-Point Cathedral Studio Lighting Rig (Key + Cool Silhouette Rim + Shrine Bounce)
    const hemi = new THREE.HemisphereLight("#ffe8cc", "#0c0708", 0.45);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight("#fff1d6", 2.15);
    keyLight.position.set(5, 10, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 7;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.00025;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    // Cool Rim Light to sculpt the blackened Damascus bevels away from the dark background!
    const rimLight = new THREE.DirectionalLight(INFUSION_PALETTES.ember.rim, 1.55);
    rimLight.position.set(-6.5, 5.5, -6.0);
    scene.add(rimLight);

    const shrineGlow = new THREE.PointLight("#f97316", 36, 13, 1.8);
    shrineGlow.position.set(0, -0.35, 0.85);
    scene.add(shrineGlow);

    const crownGlow = new THREE.PointLight("#fde68a", 24, 9, 2);
    crownGlow.position.set(0, 2.85, 0.35);
    scene.add(crownGlow);

    // =========================================================================
    // PBR MATERIALS
    // =========================================================================
    const basaltMat = new THREE.MeshStandardMaterial({
      map: basaltPbr.map,
      normalMap: basaltPbr.normalMap,
      normalScale: new THREE.Vector2(1.4, 1.4),
      roughnessMap: basaltPbr.roughnessMap,
      roughness: 0.92,
      metalness: 0.14,
    });

    const damascusMat = new THREE.MeshPhysicalMaterial({
      map: damascusPbr.map,
      normalMap: damascusPbr.normalMap,
      normalScale: new THREE.Vector2(1.25, 1.25),
      roughnessMap: damascusPbr.roughnessMap,
      roughness: 0.34,
      metalness: 0.94,
      clearcoat: 0.32,
      clearcoatRoughness: 0.28,
    });

    const tarnishedGoldMat = new THREE.MeshStandardMaterial({
      color: "#c69650",
      normalMap: damascusPbr.normalMap,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughnessMap: damascusPbr.roughnessMap,
      roughness: 0.32,
      metalness: 0.94,
    });

    const leatherMat = new THREE.MeshStandardMaterial({
      map: leatherPbr.map,
      normalMap: leatherPbr.normalMap,
      normalScale: new THREE.Vector2(1.5, 1.5),
      roughnessMap: leatherPbr.roughnessMap,
      roughness: 0.85,
      metalness: 0.08,
    });

    const magmaMat = new THREE.MeshStandardMaterial({
      color: "#fde68a",
      emissive: "#f97316",
      emissiveIntensity: 2.8,
      roughness: 0.2,
      metalness: 0.1,
    });

    // =========================================================================
    // 1) CATHEDRAL FLOOR, SOFT CONTACT SHADOW, RUNE CIRCLE & VOLUMETRIC MIST
    // =========================================================================
    const cathedralFloor = new THREE.Mesh(
      new THREE.CircleGeometry(24, 64),
      new THREE.MeshStandardMaterial({
        map: basaltPbr.map,
        normalMap: basaltPbr.normalMap,
        normalScale: new THREE.Vector2(0.85, 0.85),
        roughnessMap: basaltPbr.roughnessMap,
        color: "#1a1514",
        roughness: 0.86,
        metalness: 0.12,
      }),
    );
    cathedralFloor.rotation.x = -Math.PI / 2;
    cathedralFloor.position.y = -2.02;
    cathedralFloor.receiveShadow = true;
    scene.add(cathedralFloor);

    // Baked Soft AO Contact Shadow grounding the shrine plinth
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(8.4, 8.4),
      new THREE.MeshBasicMaterial({
        map: floorDecals.shadowMap,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
      }),
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -2.005;
    scene.add(contactShadow);

    // Engraved Cathedral Magic Rune Circle Decal (pulses with active relic infusion)
    const floorRuneMat = new THREE.MeshBasicMaterial({
      map: floorDecals.runeCircleMap,
      color: "#f97316",
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const floorRuneDecal = new THREE.Mesh(
      new THREE.PlaneGeometry(7.6, 7.6),
      floorRuneMat,
    );
    floorRuneDecal.rotation.x = -Math.PI / 2;
    floorRuneDecal.position.y = -1.995;
    scene.add(floorRuneDecal);

    // Swirling Low-Lying Volumetric Ash Mist Plane
    const mistUniforms = {
      uTime: { value: 0 },
      uMistColor: { value: new THREE.Color(INFUSION_PALETTES.ember.mist) },
      uPulse: { value: 0 },
    };
    const mistPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 16),
      new THREE.ShaderMaterial({
        vertexShader: MIST_VERT,
        fragmentShader: MIST_FRAG,
        uniforms: mistUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    mistPlane.rotation.x = -Math.PI / 2;
    mistPlane.position.y = -1.78;
    scene.add(mistPlane);

    // =========================================================================
    // 2) DISTANT RUINED GOTHIC CATHEDRAL PILLARS (SCALE & ATMOSPHERIC DEPTH)
    // =========================================================================
    const pillarSpecs: { x: number; z: number; h: number; tilt: number }[] = [
      { x: -6.8, z: -7.5, h: 10.5, tilt: 0.04 },
      { x: 6.4, z: -8.2, h: 9.2, tilt: -0.05 },
      { x: -3.2, z: -11.5, h: 11.8, tilt: -0.02 },
      { x: 3.8, z: -12.0, h: 8.4, tilt: 0.06 },
    ];
    for (const p of pillarSpecs) {
      const colGroup = new THREE.Group();
      colGroup.position.set(p.x, -2.02, p.z);
      colGroup.rotation.z = p.tilt;

      const plinth = new THREE.Mesh(
        new THREE.CylinderGeometry(0.92, 1.12, 0.9, 8),
        basaltMat,
      );
      plinth.position.y = 0.45;
      colGroup.add(plinth);

      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.58, 0.72, p.h, 8),
        basaltMat,
      );
      shaft.position.y = 0.9 + p.h * 0.5;
      colGroup.add(shaft);

      // Broken Gothic rib capital
      const cap = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.86, 0),
        basaltMat,
      );
      cap.position.y = 0.9 + p.h;
      cap.scale.set(1.15, 0.65, 1.15);
      colGroup.add(cap);

      scene.add(colGroup);
    }

    // =========================================================================
    // 3) SHRINE OF THE CINDER CROWN (ALTAR + SCULPTED SWORD + GOTHIC CROWN)
    // =========================================================================
    const shrine = new THREE.Group();
    shrine.position.y = -1.16;
    scene.add(shrine);

    // Stepped Octagonal Carved Basalt Plinth
    const stepLower = new THREE.Mesh(
      new THREE.CylinderGeometry(2.38, 2.75, 0.36, 8),
      basaltMat,
    );
    stepLower.position.y = -0.68;
    stepLower.castShadow = true;
    stepLower.receiveShadow = true;
    shrine.add(stepLower);

    const stepMid = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 2.08, 0.42, 8),
      basaltMat,
    );
    stepMid.position.y = -0.32;
    stepMid.castShadow = true;
    stepMid.receiveShadow = true;
    shrine.add(stepMid);

    // Central Cracked Basalt Rock Core + Tilted Fractured Basalt Shards
    const rockCore = new THREE.Mesh(
      new THREE.CylinderGeometry(1.08, 1.42, 0.84, 7),
      basaltMat,
    );
    rockCore.position.y = 0.08;
    rockCore.castShadow = true;
    shrine.add(rockCore);

    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + 0.22;
      const dist = 0.92 + (i % 2) * 0.28;
      const shard = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.42 + (i % 3) * 0.11, 0),
        basaltMat,
      );
      shard.position.set(
        Math.cos(ang) * dist,
        0.18 - (i % 2) * 0.14,
        Math.sin(ang) * dist,
      );
      shard.rotation.set(i * 0.6, ang, (i % 2 === 0 ? 1 : -1) * 0.35);
      shard.scale.set(1.15, 0.82 + (i % 3) * 0.25, 0.88);
      shard.castShadow = true;
      shrine.add(shard);
    }

    // Recessed Molten Fissure Veins (tucked deep inside the basalt cracks)
    const fissureCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.74, 0.96, 0.12, 16),
      magmaMat,
    );
    fissureCore.position.y = 0.45;
    shrine.add(fissureCore);

    // Forge Strike Expanding Shockwave Ring
    const shockwaveMat = new THREE.MeshBasicMaterial({
      color: "#f97316",
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const shockwaveRing = new THREE.Mesh(
      new THREE.RingGeometry(0.8, 1.04, 64),
      shockwaveMat,
    );
    shockwaveRing.rotation.x = -Math.PI / 2;
    shockwaveRing.position.y = 0.5;
    shrine.add(shockwaveRing);

    // =========================================================================
    // SCULPTED GOTHIC RUNIC GREATSWORD (DAMASCUS PBR + BEZIER DRAGON-WING GUARD)
    // =========================================================================
    const swordGroup = new THREE.Group();
    swordGroup.position.set(0, 0.05, 0);
    swordGroup.rotation.z = -0.055;
    shrine.add(swordGroup);

    const bladeGeo = createSculptedBladeGeometry();
    const bladeMesh = new THREE.Mesh(bladeGeo, damascusMat);
    bladeMesh.castShadow = true;
    swordGroup.add(bladeMesh);

    // Forged Gothic Parrying Hooks (iconic Soulslike greatsword ricasso lugs!)
    for (const side of [-1, 1]) {
      const hook = new THREE.Mesh(
        new THREE.ConeGeometry(0.068, 0.28, 6),
        damascusMat,
      );
      hook.position.set(side * 0.34, 1.98, 0);
      hook.rotation.z = side * -1.12;
      swordGroup.add(hook);
    }

    // Dual-Face Glowing Molten Rune Fuller Channels
    const runeUniforms = {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uCoreColor: { value: new THREE.Color(INFUSION_PALETTES.ember.core) },
      uEdgeColor: { value: new THREE.Color(INFUSION_PALETTES.ember.edge) },
    };
    const runeMat = new THREE.ShaderMaterial({
      vertexShader: RUNE_VERT,
      fragmentShader: RUNE_FRAG,
      uniforms: runeUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    for (const faceZ of [0.118, -0.118]) {
      const runePlane = new THREE.Mesh(
        new THREE.PlaneGeometry(0.16, 2.2),
        runeMat,
      );
      runePlane.position.set(0, 1.38, faceZ);
      swordGroup.add(runePlane);
    }

    // Swept Curved Gothic Dragon-Wing Crossguard (Bezier ExtrudeGeometry)
    const guardGeo = createGothicCrossguardGeometry();
    const guardMesh = new THREE.Mesh(guardGeo, tarnishedGoldMat);
    guardMesh.position.y = 2.66;
    guardMesh.castShadow = true;
    swordGroup.add(guardMesh);

    // Iron Claw Bezel & Faceted Glowing Runestone Gem
    const bezel = new THREE.Mesh(
      new THREE.TorusGeometry(0.145, 0.028, 10, 24),
      damascusMat,
    );
    bezel.position.set(0, 2.68, 0.115);
    swordGroup.add(bezel);

    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.125, 0), magmaMat);
    gem.position.set(0, 2.68, 0.13);
    gem.scale.set(0.9, 1.18, 0.72);
    swordGroup.add(gem);

    // Stitched Leather Grip + Triple Burnished Gold Grip Ferrules
    const grip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.082, 0.095, 0.84, 24),
      leatherMat,
    );
    grip.position.y = 3.22;
    grip.castShadow = true;
    swordGroup.add(grip);

    for (const gy of [2.88, 3.22, 3.56]) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.096, 0.022, 12, 24),
        tarnishedGoldMat,
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = gy;
      swordGroup.add(ring);
    }

    // Sculpted Flanged Gothic Mace Pommel with Embedded Ember Core
    const pommelGroup = new THREE.Group();
    pommelGroup.position.y = 3.74;
    swordGroup.add(pommelGroup);

    const pommelCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.14, 0),
      magmaMat,
    );
    pommelGroup.add(pommelCore);

    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const flange = new THREE.Mesh(
        new THREE.BoxGeometry(0.036, 0.28, 0.18),
        tarnishedGoldMat,
      );
      flange.position.set(Math.cos(ang) * 0.11, 0, Math.sin(ang) * 0.11);
      flange.rotation.y = -ang;
      pommelGroup.add(flange);
    }

    // =========================================================================
    // LEVITATING SHATTERED GOTHIC CROWN OF CINDERS + ORBITING SHARDS
    // =========================================================================
    const crownGroup = new THREE.Group();
    crownGroup.position.set(0, 4.18, 0);
    shrine.add(crownGroup);

    const crownBandLower = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.052, 16, 48),
      tarnishedGoldMat,
    );
    crownBandLower.rotation.x = Math.PI / 2;
    crownGroup.add(crownBandLower);

    const crownBandUpper = new THREE.Mesh(
      new THREE.TorusGeometry(0.78, 0.028, 12, 48),
      damascusMat,
    );
    crownBandUpper.rotation.x = Math.PI / 2;
    crownBandUpper.position.y = 0.15;
    crownGroup.add(crownBandUpper);

    // Subtle molten under-rim ring inside the levitating crown
    const crownEmberRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.71, 0.018, 10, 48),
      magmaMat,
    );
    crownEmberRim.rotation.x = Math.PI / 2;
    crownEmberRim.position.y = -0.02;
    crownGroup.add(crownEmberRim);

    const crownSpireCount = 12;
    const crownSpires: THREE.Mesh[] = [];
    for (let i = 0; i < crownSpireCount; i++) {
      const a = (i / crownSpireCount) * Math.PI * 2;
      const isMajor = i % 3 === 0;
      const h = isMajor ? 0.62 : 0.34;
      const spire = new THREE.Mesh(
        new THREE.ConeGeometry(isMajor ? 0.072 : 0.048, h, 5),
        isMajor ? tarnishedGoldMat : damascusMat,
      );
      spire.position.set(Math.cos(a) * 0.77, h * 0.5 + 0.04, Math.sin(a) * 0.77);
      spire.rotation.z = -Math.cos(a) * 0.16;
      spire.rotation.x = Math.sin(a) * 0.16;
      crownGroup.add(spire);
      crownSpires.push(spire);
    }

    // 5 Drifting Fractured Crown Shards Orbiting the Circlet
    const floatingShards: { mesh: THREE.Mesh; radius: number; angle: number; yOff: number; speed: number }[] = [];
    for (let i = 0; i < 5; i++) {
      const shard = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.085 + (i % 2) * 0.03, 0),
        i % 2 === 0 ? tarnishedGoldMat : damascusMat,
      );
      shard.scale.set(0.7, 1.8, 0.55);
      crownGroup.add(shard);
      floatingShards.push({
        mesh: shard,
        radius: 1.08 + (i % 3) * 0.18,
        angle: (i / 5) * Math.PI * 2,
        yOff: (i % 2 === 0 ? 0.28 : -0.14),
        speed: 0.32 + i * 0.07,
      });
    }

    // =========================================================================
    // 4) SOFT CIRCULAR BOKEH EMBERS & DEPTH ASH MOTES (280 PARTICLES)
    // =========================================================================
    const emberCount = 280;
    const emberPos = new Float32Array(emberCount * 3);
    const emberSizes = new Float32Array(emberCount);
    const emberSeeds = new Float32Array(emberCount);
    for (let i = 0; i < emberCount; i++) {
      const isForeground = i < 45;
      const r = isForeground ? 1.8 + Math.random() * 4.5 : 0.5 + Math.random() * 5.2;
      const a = Math.random() * Math.PI * 2;
      emberPos[i * 3] = Math.cos(a) * r;
      emberPos[i * 3 + 1] = Math.random() * 7.2 - 1.8;
      emberPos[i * 3 + 2] = Math.sin(a) * r;
      emberSizes[i] = isForeground ? 0.38 + Math.random() * 0.42 : 0.14 + Math.random() * 0.24;
      emberSeeds[i] = Math.random() * 10;
    }
    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute("position", new THREE.BufferAttribute(emberPos, 3));
    emberGeo.setAttribute("aSize", new THREE.BufferAttribute(emberSizes, 1));
    emberGeo.setAttribute("aSeed", new THREE.BufferAttribute(emberSeeds, 1));

    const emberUniforms = {
      uTime: { value: 0 },
      uCoreColor: { value: new THREE.Color(INFUSION_PALETTES.ember.core) },
      uEdgeColor: { value: new THREE.Color(INFUSION_PALETTES.ember.edge) },
    };
    const embers = new THREE.Points(
      emberGeo,
      new THREE.ShaderMaterial({
        vertexShader: EMBER_VERT,
        fragmentShader: EMBER_FRAG,
        uniforms: emberUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    scene.add(embers);

    // =========================================================================
    // 5) 4-ACT SCROLL-CHOREOGRAPHED CINEMATIC CAMERA SPLINE
    // =========================================================================
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 1.85, 9.25),   // Act 0: Full Establishing Shrine Portrait (clean crown + altar margins)
      new THREE.Vector3(2.85, 1.15, 4.95),  // Act 1: Macro Sweep across Damascus Blade & Dragon-Wing Guard
      new THREE.Vector3(-2.65, 3.15, 5.25), // Act 2: Elevated Orbit beside the Shattered Crown
      new THREE.Vector3(0.45, 2.35, 9.8),   // Act 3: Grand Cathedral Pull-Back revealing Ruined Columns
    ]);
    const camTargetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 1.48, 0.0),
      new THREE.Vector3(0.0, 1.48, 0.0),
      new THREE.Vector3(0.0, 2.75, 0.0),
      new THREE.Vector3(0.0, 1.25, 0.0),
    ]);

    // =========================================================================
    // 6) STUDIO POST-PROCESSING PIPELINE (BLOOM + VIGNETTE/GRAIN + ACES)
    // =========================================================================
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.28,
      0.44,
      1.24,
    );
    composer.addPass(bloomPass);

    const cinemaGradePass = new ShaderPass(CINEMA_GRADE_SHADER);
    composer.addPass(cinemaGradePass);
    composer.addPass(new OutputPass());

    // Events: Pointer, Scroll, Resize, and Smart Visibility Tab-Pause
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const scrollState = { y: 0, targetY: 0 };
    let isTabVisible = !document.hidden;

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onScroll = () => {
      const maxS = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      scrollState.targetY = Math.min(1, Math.max(0, window.scrollY / maxS));
    };
    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    onScroll();

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.fov = w < 768 ? 46 : 36;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 768 ? 1.5 : 2));
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };
    onResize();
    window.addEventListener("resize", onResize);

    const timer = new THREE.Timer();
    timer.connect(document);

    let simTime = 0;
    let firstFrameFired = false;
    const tempPos = new THREE.Vector3();
    const tempTarget = new THREE.Vector3();
    const goalCore = new THREE.Color();
    const goalEdge = new THREE.Color();
    const goalBg = new THREE.Color();
    const goalRim = new THREE.Color();
    const goalMist = new THREE.Color();

    const animate = () => {
      timer.update();
      if (!isTabVisible) return;

      const realDt = Math.min(0.05, timer.getDelta());
      const timeScale = hitStopRef.current.getTimeScale();
      const simDt = realDt * timeScale;
      const motion = prefersReducedMotion ? 0.2 : 1;
      simTime += simDt * motion;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      scrollState.y += (scrollState.targetY - scrollState.y) * 0.055;

      // Live Relic Infusion Palette Morph across all shaders & lights
      const pal = INFUSION_PALETTES[infusionRef.current];
      goalCore.set(pal.core);
      goalEdge.set(pal.edge);
      goalBg.set(pal.bg);
      goalRim.set(pal.rim);
      goalMist.set(pal.mist);

      bgColor.lerp(goalBg, 0.06);
      fog.color.lerp(goalBg, 0.06);
      rimLight.color.lerp(goalRim, 0.07);
      runeUniforms.uCoreColor.value.lerp(goalCore, 0.08);
      runeUniforms.uEdgeColor.value.lerp(goalEdge, 0.08);
      emberUniforms.uCoreColor.value.lerp(goalCore, 0.08);
      emberUniforms.uEdgeColor.value.lerp(goalEdge, 0.08);
      mistUniforms.uMistColor.value.lerp(goalMist, 0.07);
      magmaMat.color.lerp(goalCore, 0.08);
      magmaMat.emissive.lerp(goalEdge, 0.08);
      shrineGlow.color.lerp(goalEdge, 0.08);
      crownGlow.color.lerp(goalCore, 0.08);
      floorRuneMat.color.lerp(goalEdge, 0.08);
      shockwaveMat.color.lerp(goalEdge, 0.1);

      // Decay Forge Strike ignition pulse in real time
      pulseRef.current = Math.max(0, pulseRef.current - realDt * 1.55);
      const pNorm = Math.min(1, pulseRef.current);

      runeUniforms.uTime.value = simTime;
      runeUniforms.uPulse.value = pulseRef.current;
      emberUniforms.uTime.value = simTime;
      mistUniforms.uTime.value = simTime;
      mistUniforms.uPulse.value = pulseRef.current;
      cinemaGradePass.uniforms.uTime.value = simTime;

      // Expanding Shrine Shockwave + Sword Impact Slam
      if (pNorm > 0.01) {
        const s = 1 + (1 - pNorm) * 5.2;
        shockwaveRing.scale.set(s, s, 1);
        shockwaveMat.opacity = pNorm * 0.85;
      } else {
        shockwaveMat.opacity = 0;
      }
      swordGroup.position.y = 0.05 - Math.sin(pNorm * Math.PI) * 0.11;
      shrineGlow.intensity = 36 + pulseRef.current * 64;
      floorRuneMat.opacity = 0.34 + Math.sin(simTime * 1.8) * 0.07 + pNorm * 0.38;
      floorRuneDecal.rotation.z = simTime * 0.04;

      // Levitating Shattered Crown + Orbiting Shards
      crownGroup.rotation.y = simTime * 0.32;
      crownGroup.position.y = 4.18 + Math.sin(simTime * 1.35) * 0.12 + pNorm * 0.22;
      crownGroup.rotation.x = Math.sin(simTime * 0.85) * 0.075;
      crownSpires.forEach((s, i) => {
        const base = i % 3 === 0 ? 0.35 : 0.21;
        s.position.y = base + Math.sin(simTime * 2.1 + i) * 0.025;
      });
      floatingShards.forEach((sh, i) => {
        const a = sh.angle + simTime * sh.speed;
        sh.mesh.position.set(
          Math.cos(a) * sh.radius,
          sh.yOff + Math.sin(simTime * 1.9 + i * 1.4) * 0.14,
          Math.sin(a) * sh.radius,
        );
        sh.mesh.rotation.y = -a + simTime;
        sh.mesh.rotation.x = Math.sin(simTime + i) * 0.4;
      });

      // Swirl Soft Bokeh Embers upward
      const posAttr = emberGeo.getAttribute("position") as THREE.BufferAttribute;
      const surge = 1 + pulseRef.current * 3.6;
      for (let i = 0; i < emberCount; i++) {
        let x = posAttr.getX(i);
        let y = posAttr.getY(i);
        let z = posAttr.getZ(i);
        const angle = Math.atan2(z, x) + simDt * 0.24 * surge;
        const radius = Math.hypot(x, z);
        x = Math.cos(angle) * radius;
        z = Math.sin(angle) * radius;
        y += simDt * (0.55 + 0.35 * Math.sin(emberSeeds[i])) * surge;
        if (y > 5.6) y = -1.8;
        posAttr.setXYZ(i, x, y, z);
      }
      posAttr.needsUpdate = true;

      // 4-Act Scroll Camera Spline + Idle Camera Breathing + Trauma Shake
      const u = THREE.MathUtils.clamp(scrollState.y, 0, 1);
      camPosCurve.getPointAt(u, tempPos);
      camTargetCurve.getPointAt(u, tempTarget);

      const shakeStrength =
        prefersReducedMotion || reduceShakeRef.current ? 0 : 0.78;
      const shake = shakeRef.current.step(realDt, shakeStrength);

      const isDesktop = window.innerWidth >= 1024;
      const heroWeight = 1 - THREE.MathUtils.smoothstep(scrollState.y, 0.04, 0.28);
      const rtlSign = dirRef.current === "rtl" ? 1 : -1;
      const sideOffset = isDesktop ? rtlSign * 1.9 * heroWeight : 0;

      // Subtle living idle camera breathing
      const breathX = Math.sin(simTime * 0.55) * 0.08 * motion;
      const breathY = Math.cos(simTime * 0.72) * 0.06 * motion;

      shrine.rotation.y = pointer.x * 0.22;

      camera.position.set(
        tempPos.x + pointer.x * 0.45 * motion + breathX + shake.x,
        tempPos.y + pointer.y * 0.26 * motion + breathY + shake.y,
        tempPos.z,
      );
      camera.lookAt(tempTarget.x + sideOffset, tempTarget.y, tempTarget.z);
      camera.rotation.z += shake.roll;

      composer.render();

      if (!firstFrameFired) {
        firstFrameFired = true;
        onReadyRef.current?.();
      }
    };

    renderer.setAnimationLoop(animate);

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      damascusPbr.dispose();
      basaltPbr.dispose();
      leatherPbr.dispose();
      floorDecals.dispose();
      disposeScene(scene);
      envTex.dispose();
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
