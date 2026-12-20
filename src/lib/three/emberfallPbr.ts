import * as THREE from "three";

export interface FullPBRMaps {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Failed to acquire 2D canvas context for Emberfall PBR maps");
  }
  return [canvas, ctx];
}

function wrapTex(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  isColor: boolean,
  anisotropy: number,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.min(8, anisotropy);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Converts a grayscale height canvas into a true tangent-space RGB Normal Map
 * using a Sobel gradient kernel for crisp metallic/stone surface relief.
 */
function heightCanvasToNormalCanvas(
  heightCanvas: HTMLCanvasElement,
  strength: number,
): HTMLCanvasElement {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const hCtx = heightCanvas.getContext("2d");
  if (!hCtx) {
    throw new Error("Missing height canvas context");
  }
  const src = hCtx.getImageData(0, 0, w, h).data;
  const [normCanvas, nCtx] = makeCanvas(w);
  const out = nCtx.createImageData(w, h);
  const dst = out.data;

  const sample = (x: number, y: number): number => {
    const wx = (x + w) % w;
    const wy = (y + h) % h;
    return src[(wy * w + wx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      const dX = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dY = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dZ = 1.0;

      const invLen = 1 / Math.hypot(dX, dY, dZ);
      const idx = (y * w + x) * 4;
      dst[idx] = Math.round((-dX * invLen * 0.5 + 0.5) * 255);
      dst[idx + 1] = Math.round((-dY * invLen * 0.5 + 0.5) * 255);
      dst[idx + 2] = Math.round((dZ * invLen * 0.5 + 0.5) * 255);
      dst[idx + 3] = 255;
    }
  }

  nCtx.putImageData(out, 0, 0);
  return normCanvas;
}

function makeRng(seedStart: number): () => number {
  let s = seedStart;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Hand-forged Damascus blackened steel PBR set (albedo + Sobel normal + micro-scratched roughness).
 */
export function createDamascusSteelPBR(anisotropy = 4): FullPBRMaps {
  const size = 512;
  const [albedoC, aCtx] = makeCanvas(size);
  const [heightC, hCtx] = makeCanvas(size);
  const [roughC, rCtx] = makeCanvas(size);
  const rand = makeRng(4409);

  const aImg = aCtx.createImageData(size, size);
  const hImg = hCtx.createImageData(size, size);
  const rImg = rCtx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = x / size;
      const ny = y / size;

      // Flowing folded Damascus steel waves
      const warp =
        Math.sin(nx * Math.PI * 6 + Math.cos(ny * Math.PI * 8) * 1.4) +
        0.5 * Math.sin(ny * Math.PI * 14 + nx * Math.PI * 10);
      const bands = Math.sin(nx * Math.PI * 26 + warp * 2.4) * 0.5 + 0.5;
      const hammer =
        Math.sin(nx * Math.PI * 18) * Math.cos(ny * Math.PI * 18) * 0.14;
      const micro = (rand() - 0.5) * 0.08;

      const steel = Math.min(1, Math.max(0, 0.22 + bands * 0.16 + hammer + micro));
      const idx = (y * size + x) * 4;

      // Cool gunmetal-obsidian steel albedo
      aImg.data[idx] = Math.round(steel * 155);
      aImg.data[idx + 1] = Math.round(steel * 150);
      aImg.data[idx + 2] = Math.round(steel * 162);
      aImg.data[idx + 3] = 255;

      // Height for Damascus etching & hammered dimples
      const hVal = Math.round(Math.min(255, Math.max(0, 128 + (bands - 0.5) * 65 + hammer * 120)));
      hImg.data[idx] = hVal;
      hImg.data[idx + 1] = hVal;
      hImg.data[idx + 2] = hVal;
      hImg.data[idx + 3] = 255;

      // Roughness variation: etched valleys matte, polished ridges gleaming
      const rVal = Math.round(Math.min(255, Math.max(38, 66 + (1 - bands) * 76 + micro * 90)));
      rImg.data[idx] = rVal;
      rImg.data[idx + 1] = rVal;
      rImg.data[idx + 2] = rVal;
      rImg.data[idx + 3] = 255;
    }
  }

  aCtx.putImageData(aImg, 0, 0);
  hCtx.putImageData(hImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  // Add realistic battle-worn fine forge scratches onto height + roughness
  for (let i = 0; i < 120; i++) {
    const sx = rand() * size;
    const sy = rand() * size;
    const len = 18 + rand() * 85;
    const ang = (rand() - 0.5) * 1.1;
    const ex = sx + Math.cos(ang) * len;
    const ey = sy + Math.sin(ang) * len;

    hCtx.strokeStyle = "rgba(40,40,40,0.45)";
    hCtx.lineWidth = 0.7 + rand() * 1.1;
    hCtx.beginPath();
    hCtx.moveTo(sx, sy);
    hCtx.lineTo(ex, ey);
    hCtx.stroke();

    rCtx.strokeStyle = "rgba(215,215,215,0.35)";
    rCtx.lineWidth = 0.9;
    rCtx.beginPath();
    rCtx.moveTo(sx, sy);
    rCtx.lineTo(ex, ey);
    rCtx.stroke();
  }

  const normalC = heightCanvasToNormalCanvas(heightC, 2.2);
  const map = wrapTex(albedoC, 1, 3, true, anisotropy);
  const normalMap = wrapTex(normalC, 1, 3, false, anisotropy);
  const roughnessMap = wrapTex(roughC, 1, 3, false, anisotropy);

  return {
    map,
    normalMap,
    roughnessMap,
    dispose: () => {
      map.dispose();
      normalMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Cracked Volcanic Basalt Stone PBR set (porous stone, fracture crevices, glinting mineral flecks).
 */
export function createVolcanicBasaltPBR(anisotropy = 4): FullPBRMaps {
  const size = 512;
  const [albedoC, aCtx] = makeCanvas(size);
  const [heightC, hCtx] = makeCanvas(size);
  const [roughC, rCtx] = makeCanvas(size);
  const rand = makeRng(8821);

  aCtx.fillStyle = "#191514";
  aCtx.fillRect(0, 0, size, size);
  hCtx.fillStyle = "#888888";
  hCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#d4d4d4";
  rCtx.fillRect(0, 0, size, size);

  // Layered basalt rock patches
  for (let i = 0; i < 420; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rad = 12 + rand() * 44;
    const tone = Math.round(18 + rand() * 24);
    aCtx.fillStyle = `rgba(${tone + 4}, ${tone + 1}, ${tone}, 0.35)`;
    aCtx.beginPath();
    aCtx.arc(x, y, rad, 0, Math.PI * 2);
    aCtx.fill();

    const hTone = Math.round(92 + rand() * 90);
    hCtx.fillStyle = `rgba(${hTone}, ${hTone}, ${hTone}, 0.28)`;
    hCtx.beginPath();
    hCtx.arc(x, y, rad, 0, Math.PI * 2);
    hCtx.fill();

    const rTone = Math.round(170 + rand() * 75);
    rCtx.fillStyle = `rgba(${rTone}, ${rTone}, ${rTone}, 0.3)`;
    rCtx.beginPath();
    rCtx.arc(x, y, rad, 0, Math.PI * 2);
    rCtx.fill();
  }

  // Deep fractured rock crevices
  for (let i = 0; i < 48; i++) {
    let cx = rand() * size;
    let cy = rand() * size;
    let angle = rand() * Math.PI * 2;
    const segs = 5 + Math.floor(rand() * 7);

    aCtx.strokeStyle = "rgba(6, 4, 4, 0.72)";
    aCtx.lineWidth = 1.5 + rand() * 2.5;
    hCtx.strokeStyle = "rgba(12, 12, 12, 0.85)";
    hCtx.lineWidth = 2.2 + rand() * 2.8;

    aCtx.beginPath();
    hCtx.beginPath();
    aCtx.moveTo(cx, cy);
    hCtx.moveTo(cx, cy);
    for (let s = 0; s < segs; s++) {
      angle += (rand() - 0.5) * 1.05;
      cx += Math.cos(angle) * (14 + rand() * 26);
      cy += Math.sin(angle) * (14 + rand() * 26);
      aCtx.lineTo(cx, cy);
      hCtx.lineTo(cx, cy);
    }
    aCtx.stroke();
    hCtx.stroke();
  }

  // Tiny obsidian glassy mineral flecks (low roughness sparks)
  for (let i = 0; i < 600; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.8 + rand() * 1.8;
    rCtx.fillStyle = "rgba(55, 55, 55, 0.55)";
    rCtx.fillRect(x, y, r, r);
  }

  const normalC = heightCanvasToNormalCanvas(heightC, 3.2);
  const map = wrapTex(albedoC, 2, 2, true, anisotropy);
  const normalMap = wrapTex(normalC, 2, 2, false, anisotropy);
  const roughnessMap = wrapTex(roughC, 2, 2, false, anisotropy);

  return {
    map,
    normalMap,
    roughnessMap,
    dispose: () => {
      map.dispose();
      normalMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Hand-stitched dark leather wrap PBR set for the greatsword grip.
 */
export function createLeatherWrapPBR(anisotropy = 4): FullPBRMaps {
  const size = 256;
  const [albedoC, aCtx] = makeCanvas(size);
  const [heightC, hCtx] = makeCanvas(size);
  const [roughC, rCtx] = makeCanvas(size);
  const rand = makeRng(2199);

  aCtx.fillStyle = "#2b1914";
  aCtx.fillRect(0, 0, size, size);
  hCtx.fillStyle = "#888888";
  hCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#b8b8b8";
  rCtx.fillRect(0, 0, size, size);

  // Diagonal leather wrap bands
  const bands = 8;
  const bandH = size / bands;
  for (let i = -2; i < bands + 2; i++) {
    const y = i * bandH;
    const grad = hCtx.createLinearGradient(0, y, 0, y + bandH);
    grad.addColorStop(0, "#242424");
    grad.addColorStop(0.18, "#d4d4d4");
    grad.addColorStop(0.85, "#a6a6a6");
    grad.addColorStop(1, "#1e1e1e");
    hCtx.fillStyle = grad;
    hCtx.fillRect(0, y, size, bandH);

    aCtx.strokeStyle = "rgba(12,6,4,0.75)";
    aCtx.lineWidth = 3;
    aCtx.beginPath();
    aCtx.moveTo(0, y);
    aCtx.lineTo(size, y);
    aCtx.stroke();
  }

  // Fine pebbled leather grain
  for (let i = 0; i < 900; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const v = Math.round(110 + rand() * 60);
    hCtx.fillStyle = `rgba(${v},${v},${v},0.25)`;
    hCtx.fillRect(x, y, 2, 2);
    rCtx.fillStyle = `rgba(${145 + Math.round(rand() * 70)},165,165,0.3)`;
    rCtx.fillRect(x, y, 2, 2);
  }

  const normalC = heightCanvasToNormalCanvas(heightC, 2.6);
  const map = wrapTex(albedoC, 1, 2, true, anisotropy);
  const normalMap = wrapTex(normalC, 1, 2, false, anisotropy);
  const roughnessMap = wrapTex(roughC, 1, 2, false, anisotropy);

  return {
    map,
    normalMap,
    roughnessMap,
    dispose: () => {
      map.dispose();
      normalMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Generates a soft ambient-occlusion contact shadow + subtle carved Gothic rune circle
 * decal placed beneath the altar so the shrine sits grounded on the cathedral floor.
 */
export function createShrineFloorDecal(anisotropy = 4): {
  shadowMap: THREE.CanvasTexture;
  runeCircleMap: THREE.CanvasTexture;
  dispose: () => void;
} {
  const size = 512;
  const [shadowC, sCtx] = makeCanvas(size);
  const cx = size / 2;

  const radGrad = sCtx.createRadialGradient(cx, cx, size * 0.14, cx, cx, size * 0.49);
  radGrad.addColorStop(0, "rgba(0, 0, 0, 0.92)");
  radGrad.addColorStop(0.45, "rgba(0, 0, 0, 0.65)");
  radGrad.addColorStop(0.76, "rgba(0, 0, 0, 0.22)");
  radGrad.addColorStop(1, "rgba(0, 0, 0, 0.0)");
  sCtx.fillStyle = radGrad;
  sCtx.fillRect(0, 0, size, size);

  const [runeC, rCtx] = makeCanvas(size);
  rCtx.clearRect(0, 0, size, size);
  rCtx.strokeStyle = "rgba(255, 255, 255, 0.85)";
  rCtx.lineWidth = 2.2;

  // Outer double astronomical-gothic shrine ring
  rCtx.beginPath();
  rCtx.arc(cx, cx, size * 0.42, 0, Math.PI * 2);
  rCtx.stroke();

  rCtx.lineWidth = 1.4;
  rCtx.beginPath();
  rCtx.arc(cx, cx, size * 0.36, 0, Math.PI * 2);
  rCtx.stroke();

  // Radial runic ticks & geometric sigil notches
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const inner = i % 3 === 0 ? size * 0.33 : size * 0.365;
    const outer = size * 0.415;
    rCtx.lineWidth = i % 3 === 0 ? 2.4 : 1.1;
    rCtx.beginPath();
    rCtx.moveTo(cx + Math.cos(a) * inner, cx + Math.sin(a) * inner);
    rCtx.lineTo(cx + Math.cos(a) * outer, cx + Math.sin(a) * outer);
    rCtx.stroke();
  }

  // Inscribed 8-point Gothic star
  rCtx.lineWidth = 1.2;
  for (let k = 0; k < 2; k++) {
    rCtx.beginPath();
    for (let i = 0; i <= 4; i++) {
      const a = (i / 4) * Math.PI * 2 + (k * Math.PI) / 4;
      const px = cx + Math.cos(a) * size * 0.36;
      const py = cx + Math.sin(a) * size * 0.36;
      if (i === 0) rCtx.moveTo(px, py);
      else rCtx.lineTo(px, py);
    }
    rCtx.stroke();
  }

  const shadowMap = new THREE.CanvasTexture(shadowC);
  shadowMap.anisotropy = Math.min(8, anisotropy);
  shadowMap.needsUpdate = true;

  const runeCircleMap = new THREE.CanvasTexture(runeC);
  runeCircleMap.anisotropy = Math.min(8, anisotropy);
  runeCircleMap.needsUpdate = true;

  return {
    shadowMap,
    runeCircleMap,
    dispose: () => {
      shadowMap.dispose();
      runeCircleMap.dispose();
    },
  };
}
