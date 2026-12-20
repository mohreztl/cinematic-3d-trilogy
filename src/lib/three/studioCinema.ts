import * as THREE from "three";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";

export interface CinemaGradeOptions {
  vignette?: number;
  grain?: number;
  tint?: string;
}

const CINEMA_GRADE_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CINEMA_GRADE_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform sampler2D tDiffuse;
  uniform float uTime;
  uniform float uVignette;
  uniform float uGrain;
  uniform vec3 uTint;
  varying vec2 vUv;

  float hash12(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec4 tex = texture2D(tDiffuse, vUv);
    vec3 col = tex.rgb;

    // Gentle optical vignette drawing eye toward the 3D subject
    vec2 centered = (vUv - 0.5) * vec2(1.16, 1.0);
    float d = length(centered);
    float vig = 1.0 - smoothstep(0.38, 0.94, d) * uVignette;
    col *= mix(uTint, vec3(1.0), vig);

    // Subtle animated film grain (eliminates 8-bit dark gradient banding)
    float grain = (hash12(vUv * 512.0 + fract(uTime * 6.73)) - 0.5) * uGrain;
    col += grain;

    gl_FragColor = vec4(max(col, vec3(0.0)), tex.a);
  }
`;

/**
 * Creates a studio finishing ShaderPass (filmic vignette + delicate film grain).
 * Place between UnrealBloomPass and OutputPass in EffectComposer.
 */
export function createCinemaGradePass(options: CinemaGradeOptions = {}): ShaderPass {
  const { vignette = 0.36, grain = 0.015, tint = "#060608" } = options;
  return new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      uTime: { value: 0 },
      uVignette: { value: vignette },
      uGrain: { value: grain },
      uTint: { value: new THREE.Color(tint) },
    },
    vertexShader: CINEMA_GRADE_VERTEX,
    fragmentShader: CINEMA_GRADE_FRAGMENT,
  });
}

export function tickCinemaGrade(pass: ShaderPass, elapsed: number): void {
  const timeUniform = pass.uniforms["uTime"];
  if (timeUniform) {
    timeUniform.value = elapsed;
  }
}

const BOKEH_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  varying float vSeed;
  varying float vDepth;
  uniform float uScale;

  void main() {
    vSeed = aSeed;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mvPos.z;
    gl_PointSize = clamp(aSize * (uScale / max(1.4, -mvPos.z)), 2.2, 30.0);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const BOKEH_FRAGMENT = /* glsl */ `
  precision highp float;
  varying float vSeed;
  varying float vDepth;
  uniform float uTime;
  uniform vec3 uCoreColor;
  uniform vec3 uEdgeColor;
  uniform float uOpacity;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p);
    if (d > 0.5) discard;

    float core = exp(-d * d * 18.0);
    float halo = exp(-d * d * 5.4) * 0.52;
    float shimmer = 0.72 + 0.28 * sin(uTime * 3.8 + vSeed * 17.0);
    float depthFade = smoothstep(22.0, 2.8, vDepth);

    vec3 col = mix(uEdgeColor, uCoreColor, clamp(core * 1.35, 0.0, 1.0));
    float alpha = (core + halo) * shimmer * (0.42 + 0.58 * depthFade) * uOpacity;
    gl_FragColor = vec4(col * 1.4, clamp(alpha, 0.0, 1.0));
  }
`;

export interface BokehMaterialHandle {
  material: THREE.ShaderMaterial;
  uniforms: {
    uTime: { value: number };
    uScale: { value: number };
    uCoreColor: { value: THREE.Color };
    uEdgeColor: { value: THREE.Color };
    uOpacity: { value: number };
  };
}

/**
 * Replaces square WebGL points with soft circular camera-lens bokeh particles.
 */
export function createSoftBokehMaterial(options: {
  coreColor: string;
  edgeColor?: string;
  scale?: number;
  opacity?: number;
}): BokehMaterialHandle {
  const uniforms = {
    uTime: { value: 0 },
    uScale: { value: options.scale ?? 220 },
    uCoreColor: { value: new THREE.Color(options.coreColor) },
    uEdgeColor: { value: new THREE.Color(options.edgeColor ?? options.coreColor) },
    uOpacity: { value: options.opacity ?? 0.85 },
  };
  const material = new THREE.ShaderMaterial({
    vertexShader: BOKEH_VERTEX,
    fragmentShader: BOKEH_FRAGMENT,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return { material, uniforms };
}

/**
 * Attaches depth-varied aSize and aSeed attributes to a BufferGeometry for bokeh points.
 */
export function attachBokehAttributes(
  geometry: THREE.BufferGeometry,
  count: number,
  minSize = 0.14,
  maxSize = 0.42,
): void {
  const sizes = new Float32Array(count);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const isHeroMote = i % 7 === 0;
    sizes[i] = isHeroMote
      ? maxSize * (0.85 + Math.random() * 0.45)
      : minSize + Math.random() * (maxSize - minSize) * 0.7;
    seeds[i] = Math.random() * 12;
  }
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
}

/**
 * Creates a grounded soft radial ambient-occlusion contact shadow decal plane.
 */
export function createContactShadowMesh(
  diameter: number,
  opacity = 0.86,
  yOffset = 0.006,
): THREE.Mesh {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const c = size / 2;
    const grad = ctx.createRadialGradient(c, c, size * 0.08, c, c, size * 0.49);
    grad.addColorStop(0, "rgba(0,0,0,0.94)");
    grad.addColorStop(0.45, "rgba(0,0,0,0.62)");
    grad.addColorStop(0.76, "rgba(0,0,0,0.18)");
    grad.addColorStop(1, "rgba(0,0,0,0.0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;

  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(diameter, diameter),
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity,
      depthWrite: false,
    }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = yOffset;
  return mesh;
}

/**
 * Creates a true tangent-space Sobel normal + roughness map pair for fine
 * brushed aerospace titanium, stainless steel, or anodized aluminum.
 */
export function createBrushedMetalNormalMaps(
  anisotropy = 4,
  repeatX = 2,
  repeatY = 2,
): {
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
} {
  const size = 256;
  const hCanvas = document.createElement("canvas");
  hCanvas.width = size;
  hCanvas.height = size;
  const hCtx = hCanvas.getContext("2d");

  const rCanvas = document.createElement("canvas");
  rCanvas.width = size;
  rCanvas.height = size;
  const rCtx = rCanvas.getContext("2d");

  if (hCtx && rCtx) {
    hCtx.fillStyle = "#808080";
    hCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = "#707070";
    rCtx.fillRect(0, 0, size, size);

    let seed = 9187;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Fine directional micro-lathe brushed streaks
    for (let y = 0; y < size; y++) {
      const shade = 104 + Math.round(rand() * 48);
      hCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
      hCtx.fillRect(0, y, size, 1);

      const rough = 78 + Math.round(rand() * 64);
      rCtx.fillStyle = `rgb(${rough},${rough},${rough})`;
      rCtx.fillRect(0, y, size, 1);
    }

    // Subtle micro-scratches for realistic studio light catch
    for (let i = 0; i < 60; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const len = 14 + rand() * 55;
      hCtx.fillStyle = rand() > 0.5 ? "rgba(210,210,210,0.22)" : "rgba(55,55,55,0.25)";
      hCtx.fillRect(x, y, len, 1);
    }
  }

  // Sobel height -> tangent-space normal map
  const nCanvas = document.createElement("canvas");
  nCanvas.width = size;
  nCanvas.height = size;
  const nCtx = nCanvas.getContext("2d");
  if (hCtx && nCtx) {
    const src = hCtx.getImageData(0, 0, size, size).data;
    const out = nCtx.createImageData(size, size);
    const dst = out.data;
    const sample = (x: number, y: number) =>
      src[(((y + size) % size) * size + ((x + size) % size)) * 4] / 255;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dX =
          (sample(x + 1, y - 1) +
            2 * sample(x + 1, y) +
            sample(x + 1, y + 1) -
            (sample(x - 1, y - 1) + 2 * sample(x - 1, y) + sample(x - 1, y + 1))) *
          1.4;
        const dY =
          (sample(x - 1, y + 1) +
            2 * sample(x, y + 1) +
            sample(x + 1, y + 1) -
            (sample(x - 1, y - 1) + 2 * sample(x, y - 1) + sample(x + 1, y - 1))) *
          1.4;
        const inv = 1 / Math.hypot(dX, dY, 1);
        const i = (y * size + x) * 4;
        dst[i] = Math.round((-dX * inv * 0.5 + 0.5) * 255);
        dst[i + 1] = Math.round((-dY * inv * 0.5 + 0.5) * 255);
        dst[i + 2] = Math.round((inv * 0.5 + 0.5) * 255);
        dst[i + 3] = 255;
      }
    }
    nCtx.putImageData(out, 0, 0);
  }

  const configure = (c: HTMLCanvasElement) => {
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX, repeatY);
    t.anisotropy = Math.min(8, anisotropy);
    t.needsUpdate = true;
    return t;
  };

  const normalMap = configure(nCanvas);
  const roughnessMap = configure(rCanvas);

  return {
    normalMap,
    roughnessMap,
    dispose: () => {
      normalMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Adaptive DPR cap (1.5 on phones/tablets, 2.0 on desktop) for sustained 60 fps.
 */
export function getAdaptiveDpr(width: number): number {
  return Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
}

/**
 * Tracks document visibility so WebGL animation loops cleanly pause when tabbed away.
 */
export function createVisibilityPauseController(): {
  isVisible: () => boolean;
  dispose: () => void;
} {
  let visible = typeof document === "undefined" ? true : !document.hidden;
  const onChange = () => {
    visible = !document.hidden;
  };
  document.addEventListener("visibilitychange", onChange);
  return {
    isVisible: () => visible,
    dispose: () => document.removeEventListener("visibilitychange", onChange),
  };
}
