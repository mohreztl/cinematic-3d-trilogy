import * as THREE from "three";

/**
 * Creates a precision involute-style mechanical spur gear geometry with beveled teeth
 * and spoked inner weight-reduction cutouts.
 */
export function createSpurGearGeometry(
  teeth: number,
  pitchRadius: number,
  thickness: number,
  spokes = 5,
): THREE.ExtrudeGeometry {
  const outerR = pitchRadius + pitchRadius * (0.85 / teeth) * 2.1;
  const rootR = pitchRadius - pitchRadius * (0.95 / teeth) * 2.0;
  const shape = new THREE.Shape();

  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.2;
    const a2 = a0 + step * 0.32;
    const a3 = a0 + step * 0.62;
    const a4 = a0 + step * 0.74;

    const p0x = Math.cos(a0) * rootR;
    const p0y = Math.sin(a0) * rootR;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);

    shape.lineTo(Math.cos(a1) * rootR, Math.sin(a1) * rootR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
    shape.lineTo(Math.cos(a4) * rootR, Math.sin(a4) * rootR);
  }
  shape.closePath();

  // Center arbor bore hole
  const hubHole = new THREE.Path();
  hubHole.absarc(0, 0, pitchRadius * 0.18, 0, Math.PI * 2, true);
  shape.holes.push(hubHole);

  // Skeletonized horological spoke cutouts
  if (spokes >= 3 && pitchRadius > 0.32) {
    const innerCut = pitchRadius * 0.34;
    const outerCut = rootR * 0.82;
    const sector = (Math.PI * 2) / spokes;
    const gap = 0.24;
    for (let s = 0; s < spokes; s++) {
      const sa0 = s * sector + gap;
      const sa1 = (s + 1) * sector - gap;
      if (sa1 <= sa0) continue;
      const hole = new THREE.Path();
      hole.moveTo(Math.cos(sa0) * innerCut, Math.sin(sa0) * innerCut);
      hole.absarc(0, 0, outerCut, sa0, sa1, false);
      hole.lineTo(Math.cos(sa1) * innerCut, Math.sin(sa1) * innerCut);
      hole.absarc(0, 0, innerCut, sa1, sa0, true);
      shape.holes.push(hole);
    }
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: Math.min(0.014, thickness * 0.22),
    bevelSize: Math.min(0.012, pitchRadius * 0.025),
    bevelSegments: 2,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

/**
 * Generates a razor-crisp 512px analog commercial espresso pressure gauge dial texture.
 */
export function createGaugeDialTexture(
  label: string,
  maxBar: number,
  greenStart: number,
  greenEnd: number,
  redStart: number,
): THREE.CanvasTexture {
  const size = 512;
  const cx = size / 2;
  const cy = size / 2;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Unable to create gauge canvas");

  // Enamel matte black dial face with subtle radial depth
  const bg = ctx.createRadialGradient(cx, cy, 20, cx, cy, 250);
  bg.addColorStop(0, "#1c1a18");
  bg.addColorStop(1, "#0b0a09");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  const startAngle = Math.PI * 0.78;
  const sweepAngle = Math.PI * 1.44;
  const valToAngle = (v: number) => startAngle + (v / maxBar) * sweepAngle;

  // Optimal extraction zone arc (warm brass-gold)
  ctx.strokeStyle = "#d99f54";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, 198, valToAngle(greenStart), valToAngle(greenEnd));
  ctx.stroke();

  // High-pressure danger zone arc (crimson)
  ctx.strokeStyle = "#d94336";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, 198, valToAngle(redStart), valToAngle(maxBar));
  ctx.stroke();

  // Graduated tick marks & numbers
  const majorSteps = maxBar <= 3 ? 6 : 8;
  const totalTicks = majorSteps * 5;
  for (let i = 0; i <= totalTicks; i++) {
    const frac = i / totalTicks;
    const ang = startAngle + frac * sweepAngle;
    const isMajor = i % 5 === 0;
    const rOuter = 216;
    const rInner = isMajor ? 182 : 198;

    ctx.strokeStyle = isMajor ? "#f4ede2" : "rgba(244,237,226,0.45)";
    ctx.lineWidth = isMajor ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * rInner, cy + Math.sin(ang) * rInner);
    ctx.lineTo(cx + Math.cos(ang) * rOuter, cy + Math.sin(ang) * rOuter);
    ctx.stroke();

    if (isMajor) {
      const val = (frac * maxBar).toFixed(maxBar <= 3 ? 1 : 0);
      const rTxt = 152;
      ctx.fillStyle = "#f4ede2";
      ctx.font = "600 24px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(val, cx + Math.cos(ang) * rTxt, cy + Math.sin(ang) * rTxt);
    }
  }

  // Dial typography
  ctx.fillStyle = "#e0b46a";
  ctx.font = "700 24px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("VALDORO", cx, cy - 52);

  ctx.fillStyle = "rgba(244,237,226,0.75)";
  ctx.font = "500 18px sans-serif";
  ctx.fillText(label, cx, cy + 82);
  ctx.font = "500 16px monospace";
  ctx.fillText("BAR", cx, cy + 112);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates an engraved astronomical brass degree scale strip for Celestia Armillary rings.
 */
export function createEngravedScaleTexture(
  baseHex: string,
  inkHex: string,
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const w = 1024;
  const h = 128;
  const cMap = document.createElement("canvas");
  cMap.width = w;
  cMap.height = h;
  const ctx = cMap.getContext("2d");

  const cBump = document.createElement("canvas");
  cBump.width = w;
  cBump.height = h;
  const bCtx = cBump.getContext("2d");
  if (!ctx || !bCtx) throw new Error("Unable to create engraved scale canvas");

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, w, h);
  bCtx.fillStyle = "#b0b0b0";
  bCtx.fillRect(0, 0, w, h);

  // Subtle horizontal brushed lathe lines
  for (let y = 0; y < h; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)";
    ctx.fillRect(0, y, w, 1);
  }

  // Border hairlines
  ctx.fillStyle = inkHex;
  ctx.fillRect(0, 12, w, 3);
  ctx.fillRect(0, h - 15, w, 3);
  bCtx.fillStyle = "#404040";
  bCtx.fillRect(0, 12, w, 3);
  bCtx.fillRect(0, h - 15, w, 3);

  // 72 engraved astronomical degree divisions (every 5°)
  const divisions = 72;
  const step = w / divisions;
  for (let i = 0; i < divisions; i++) {
    const x = i * step;
    const isMajor = i % 6 === 0;
    const tickH = isMajor ? 34 : 18;

    ctx.fillStyle = inkHex;
    ctx.fillRect(x, 15, isMajor ? 3 : 1.5, tickH);
    ctx.fillRect(x, h - 15 - tickH, isMajor ? 3 : 1.5, tickH);

    bCtx.fillStyle = "#303030";
    bCtx.fillRect(x, 15, isMajor ? 3 : 1.5, tickH);
    bCtx.fillRect(x, h - 15 - tickH, isMajor ? 3 : 1.5, tickH);

    if (isMajor) {
      const deg = `${(i * 5) % 360}°`;
      ctx.font = "600 22px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(deg, x + step * 3, h / 2);
      bCtx.font = "600 22px Georgia, serif";
      bCtx.textAlign = "center";
      bCtx.textBaseline = "middle";
      bCtx.fillText(deg, x + step * 3, h / 2);
    }
  }

  const map = new THREE.CanvasTexture(cMap);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 1);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 1);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

/**
 * Generates high-detail planetary mineral textures for the Celestia Grand Orrery.
 */
export function createPlanetMineralTexture(
  kind: "earth" | "mars" | "saturn" | "jupiter",
): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Unable to create planet canvas");

  if (kind === "earth") {
    // Horological lapis-lazuli ocean with fine gold-veined continents
    ctx.fillStyle = "#163b75";
    ctx.fillRect(0, 0, w, h);
    let seed = 9182;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 60; i++) {
      const x = rand() * w;
      const y = 30 + rand() * (h - 60);
      const rx = 18 + rand() * 55;
      const ry = 10 + rand() * 28;
      ctx.fillStyle = i % 3 === 0 ? "#c8a35c" : "#24578f";
      ctx.globalAlpha = i % 3 === 0 ? 0.55 : 0.45;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (kind === "mars") {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#d4c3b2");
    g.addColorStop(0.14, "#b85d38");
    g.addColorStop(0.5, "#8f3c22");
    g.addColorStop(0.86, "#b85d38");
    g.addColorStop(1, "#d4c3b2");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) {
      ctx.fillStyle = "rgba(42,16,8,0.12)";
      ctx.fillRect(0, y, w, 1 + Math.sin(y * 0.2) * 1.5);
    }
  } else {
    // Banded gas giant (Saturn / Jupiter)
    const bands =
      kind === "saturn"
        ? ["#dec89b", "#c5a976", "#e8d7b5", "#a88b5b", "#d6be90", "#b89968"]
        : ["#d8b58a", "#9c5634", "#e3cfb2", "#b87447", "#7d4429", "#d4b082"];
    for (let y = 0; y < h; y++) {
      const idx = Math.floor((y / h) * bands.length * 2.5) % bands.length;
      ctx.fillStyle = bands[idx];
      ctx.fillRect(0, y, w, 1);
      const swirl = Math.sin(y * 0.35) * 0.14;
      ctx.fillStyle = swirl > 0 ? "rgba(255,245,220,0.14)" : "rgba(45,25,10,0.12)";
      ctx.fillRect(0, y, w, 1);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}
