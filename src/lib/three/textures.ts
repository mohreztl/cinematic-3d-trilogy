import * as THREE from "three";

export interface PBRTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

function createCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Unable to initialize 2D canvas context for procedural texture");
  }
  return [canvas, ctx];
}

function configureTexture(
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
 * Generates sedimentary honed travertine stone maps (albedo, bump, roughness).
 */
export function createTravertineTextures(
  baseHex: string,
  veinHex: string,
  anisotropy = 4,
): PBRTextureSet {
  const size = 512;
  const [albedoCanvas, aCtx] = createCanvas(size);
  const [bumpCanvas, bCtx] = createCanvas(size);
  const [roughCanvas, rCtx] = createCanvas(size);

  aCtx.fillStyle = baseHex;
  aCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = "#888888";
  bCtx.fillRect(0, 0, size, size);

  rCtx.fillStyle = "#b5b5b5";
  rCtx.fillRect(0, 0, size, size);

  // Horizontal sedimentary strata & porous mineral pockets
  for (let y = 0; y < size; y += 2) {
    const wave = Math.sin(y * 0.045) * 0.5 + Math.cos(y * 0.13) * 0.35;
    const alpha = Math.max(0.03, Math.min(0.24, (wave + 0.85) * 0.12));
    aCtx.fillStyle = veinHex;
    aCtx.globalAlpha = alpha;
    aCtx.fillRect(0, y, size, 2 + ((y * 7) % 3));

    const bVal = Math.round(122 + wave * 28);
    bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
    bCtx.fillRect(0, y, size, 2);

    const rVal = Math.round(170 + wave * 35);
    rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
    rCtx.fillRect(0, y, size, 2);
  }
  aCtx.globalAlpha = 1;

  // Fine travertine travertino pores
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 420; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 6 + rand() * 34;
    const h = 1 + rand() * 2.5;
    aCtx.fillStyle = veinHex;
    aCtx.globalAlpha = 0.12 + rand() * 0.14;
    aCtx.fillRect(x, y, w, h);

    bCtx.fillStyle = "#525252";
    bCtx.globalAlpha = 0.35;
    bCtx.fillRect(x, y, w, h);

    rCtx.fillStyle = "#dcdcdc";
    rCtx.globalAlpha = 0.4;
    rCtx.fillRect(x, y, w, h);
  }
  aCtx.globalAlpha = 1;
  bCtx.globalAlpha = 1;
  rCtx.globalAlpha = 1;

  return {
    map: configureTexture(albedoCanvas, 2, 2, true, anisotropy),
    bumpMap: configureTexture(bumpCanvas, 2, 2, false, anisotropy),
    roughnessMap: configureTexture(roughCanvas, 2, 2, false, anisotropy),
  };
}

/**
 * Generates marine Burmese teak deck planking with dark caulking seams.
 */
export function createTeakDeckTextures(anisotropy = 4): PBRTextureSet {
  const size = 512;
  const [albedoCanvas, aCtx] = createCanvas(size);
  const [bumpCanvas, bCtx] = createCanvas(size);
  const [roughCanvas, rCtx] = createCanvas(size);

  aCtx.fillStyle = "#8e623d";
  aCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#a0a0a0";
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#9e9e9e";
  rCtx.fillRect(0, 0, size, size);

  const plankCount = 12;
  const plankWidth = size / plankCount;

  for (let i = 0; i < plankCount; i++) {
    const x = i * plankWidth;
    const toneShift = ((i * 37) % 18) - 9;
    aCtx.fillStyle = `rgb(${144 + toneShift}, ${99 + Math.round(toneShift * 0.7)}, ${62 + Math.round(toneShift * 0.5)})`;
    aCtx.fillRect(x + 2, 0, plankWidth - 4, size);

    // Subtle wood grain lines
    for (let g = 0; g < 16; g++) {
      const gx = x + 3 + (g / 16) * (plankWidth - 6);
      aCtx.strokeStyle = g % 2 === 0 ? "rgba(62,38,18,0.18)" : "rgba(205,155,105,0.12)";
      aCtx.lineWidth = 1;
      aCtx.beginPath();
      aCtx.moveTo(gx, 0);
      aCtx.bezierCurveTo(gx + 2, size * 0.33, gx - 2, size * 0.66, gx, size);
      aCtx.stroke();
    }

    // Black marine caulking strip
    aCtx.fillStyle = "#191512";
    aCtx.fillRect(x, 0, 3, size);
    bCtx.fillStyle = "#222222";
    bCtx.fillRect(x, 0, 3, size);
    rCtx.fillStyle = "#d8d8d8";
    rCtx.fillRect(x, 0, 3, size);
  }

  return {
    map: configureTexture(albedoCanvas, 1, 2, true, anisotropy),
    bumpMap: configureTexture(bumpCanvas, 1, 2, false, anisotropy),
    roughnessMap: configureTexture(roughCanvas, 1, 2, false, anisotropy),
  };
}

/**
 * Generates micro-brushed directional brass/gold metallic bump & roughness maps.
 */
export function createBrushedMetalTextures(anisotropy = 4): {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 256;
  const [bumpCanvas, bCtx] = createCanvas(size);
  const [roughCanvas, rCtx] = createCanvas(size);

  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#505050";
  rCtx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y++) {
    const shade = 116 + Math.round(Math.sin(y * 1.9) * 14 + Math.cos(y * 5.3) * 8);
    bCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
    bCtx.fillRect(0, y, size, 1);

    const rShade = 68 + Math.round(Math.sin(y * 2.7) * 18);
    rCtx.fillStyle = `rgb(${rShade},${rShade},${rShade})`;
    rCtx.fillRect(0, y, size, 1);
  }

  return {
    bumpMap: configureTexture(bumpCanvas, 2, 2, false, anisotropy),
    roughnessMap: configureTexture(roughCanvas, 2, 2, false, anisotropy),
  };
}

/**
 * Generates an embossed brass label texture with live custom monogram engraving for Soraia flacon.
 */
export function createFlaconPlaqueTexture(
  brandTitle: string,
  extraitName: string,
  monogram: string,
  accentHex: string,
): THREE.CanvasTexture {
  const width = 512;
  const height = 640;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Unable to create plaque canvas");
  }

  // Deep smoked obsidian-silk plaque background
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, "#140d13");
  grad.addColorStop(0.5, "#1f141c");
  grad.addColorStop(1, "#110a10");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Double hairline gold architectural border
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 4;
  ctx.strokeRect(26, 26, width - 52, height - 52);
  ctx.lineWidth = 1.5;
  ctx.globalAlpha = 0.65;
  ctx.strokeRect(38, 38, width - 76, height - 76);
  ctx.globalAlpha = 1;

  // Fine geometric crest diamond at top
  ctx.save();
  ctx.translate(width / 2, 108);
  ctx.rotate(Math.PI / 4);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 2;
  ctx.strokeRect(-14, -14, 28, 28);
  ctx.fillStyle = accentHex;
  ctx.fillRect(-4, -4, 8, 8);
  ctx.restore();

  // Brand title
  ctx.fillStyle = "#f6efe6";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "600 44px Georgia, serif";
  ctx.fillText(brandTitle, width / 2, 210);

  // Thin divider line
  ctx.strokeStyle = accentHex;
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 70, 260);
  ctx.lineTo(width / 2 + 70, 260);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Extrait name
  ctx.fillStyle = accentHex;
  ctx.font = "500 28px Georgia, serif";
  ctx.fillText(extraitName, width / 2, 315);

  // Concentration line
  ctx.fillStyle = "rgba(246, 239, 230, 0.72)";
  ctx.font = "400 18px sans-serif";
  ctx.fillText("EXTRAIT DE PARFUM  ·  38%  ·  100 ML", width / 2, 372);

  // Custom engraved monogram area
  if (monogram.trim().length > 0) {
    ctx.strokeStyle = "rgba(229, 197, 142, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(92, 434, width - 184, 108);

    ctx.fillStyle = accentHex;
    ctx.font = "600 40px Georgia, serif";
    ctx.fillText(monogram.trim().slice(0, 14), width / 2, 490);
  } else {
    ctx.fillStyle = "rgba(229, 197, 142, 0.5)";
    ctx.font = "400 20px Georgia, serif";
    ctx.fillText("MAISON SORAIA · TEHRAN · PARIS · MUSCAT", width / 2, 490);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates smoked aged walnut timber grain textures for Aurum plinth.
 */
export function createWalnutTextures(anisotropy = 4): PBRTextureSet {
  const size = 512;
  const [albedoCanvas, aCtx] = createCanvas(size);
  const [bumpCanvas, bCtx] = createCanvas(size);
  const [roughCanvas, rCtx] = createCanvas(size);

  aCtx.fillStyle = "#4b2e1c";
  aCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#7a7a7a";
  rCtx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y++) {
    const wave =
      Math.sin(y * 0.055) * 0.5 +
      Math.sin(y * 0.19) * 0.3 +
      Math.cos(y * 0.42) * 0.2;
    const r = Math.round(76 + wave * 24);
    const g = Math.round(47 + wave * 15);
    const b = Math.round(29 + wave * 10);
    aCtx.fillStyle = `rgb(${r},${g},${b})`;
    aCtx.fillRect(0, y, size, 1);

    const bv = Math.round(128 + wave * 22);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(0, y, size, 1);

    const rv = Math.round(115 + wave * 24);
    rCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
    rCtx.fillRect(0, y, size, 1);
  }

  return {
    map: configureTexture(albedoCanvas, 2, 1, true, anisotropy),
    bumpMap: configureTexture(bumpCanvas, 2, 1, false, anisotropy),
    roughnessMap: configureTexture(roughCanvas, 2, 1, false, anisotropy),
  };
}

/**
 * Generates concentric audiophile LP micro-grooves + colored center label texture.
 */
export function createVinylRecordTexture(
  labelHex: string,
  title: string,
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 512;
  const cx = size / 2;
  const cy = size / 2;
  const [albedoCanvas, aCtx] = createCanvas(size);
  const [bumpCanvas, bCtx] = createCanvas(size);

  // Glossy virgin black vinyl
  aCtx.fillStyle = "#0e0d0d";
  aCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);

  // Fine concentric audio micro-grooves with subtle track bands
  for (let r = 84; r < 248; r += 2) {
    const isBandGap = r === 138 || r === 192;
    aCtx.strokeStyle = isBandGap
      ? "rgba(255,255,255,0.16)"
      : r % 4 === 0
        ? "rgba(255,235,205,0.09)"
        : "rgba(0,0,0,0.65)";
    aCtx.lineWidth = isBandGap ? 2.5 : 1;
    aCtx.beginPath();
    aCtx.arc(cx, cy, r, 0, Math.PI * 2);
    aCtx.stroke();

    bCtx.strokeStyle = r % 4 === 0 ? "#c8c8c8" : "#383838";
    bCtx.lineWidth = 1;
    bCtx.beginPath();
    bCtx.arc(cx, cy, r, 0, Math.PI * 2);
    bCtx.stroke();
  }

  // Center audiophile paper label
  aCtx.fillStyle = labelHex;
  aCtx.beginPath();
  aCtx.arc(cx, cy, 78, 0, Math.PI * 2);
  aCtx.fill();

  aCtx.strokeStyle = "rgba(20,16,12,0.55)";
  aCtx.lineWidth = 2;
  aCtx.beginPath();
  aCtx.arc(cx, cy, 70, 0, Math.PI * 2);
  aCtx.stroke();

  aCtx.fillStyle = "#16120e";
  aCtx.textAlign = "center";
  aCtx.textBaseline = "middle";
  aCtx.font = "700 13px Georgia, serif";
  aCtx.fillText("AURUM REFERENCE", cx, cy - 34);
  aCtx.font = "500 11px sans-serif";
  aCtx.fillText(title.slice(0, 18), cx, cy + 36);

  // Center spindle hole
  aCtx.fillStyle = "#090808";
  aCtx.beginPath();
  aCtx.arc(cx, cy, 8, 0, Math.PI * 2);
  aCtx.fill();

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

