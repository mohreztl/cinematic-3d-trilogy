"use client";

import { useEffect, useRef, useState } from "react";
import { Wind } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { PREMIER_EDITIONS } from "@/i18n/premierMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface PalettePreset {
  id: string;
  name: string;
  colors: [string, string, string, string];
}

interface KineticCopy {
  brand: string;
  ctaNav: string;
  exhibitionTag: string;
  heroTitle: string;
  heroSub: string;
  windLabel: string;
  breezeBtn: string;
  paletteLabel: string;
  hint: string;
  presets: PalettePreset[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, KineticCopy> = {
  fa: {
    brand: "آتلیه کالدرا",
    ctaNav: "کاتالوگ گالری",
    exhibitionTag: "MOMA KINETIC HALL · EQUILIBRIUM NO. 08",
    heroTitle: "تعادلِ معلق در هوا؛ مجسمه‌ای که با نسیم نفس می‌کشد.",
    heroSub:
      "نمایشگاه مجسمه‌های متحرک الهام‌گرفته از الکساندر کالدر؛ نشانگر ماوس را روی تالار بکشید یا دکمهٔ وزش نسیم را بزنید تا بازوهای فلزی و دیسک‌های رنگی با فیزیک واقعی آونگ به نوسان درآیند.",
    windLabel: "شدت جریان هوای تالار",
    breezeBtn: "ایجاد موج نسیم لحظه‌ای",
    paletteLabel: "چیدمان رنگ نمایشگاه",
    hint: "ماوس را روی بوم مجسمه حرکت دهید تا جریان هوا بسازید",
    presets: [
      { id: "moma", name: "مومآ شنگرفی و کبالت", colors: ["#d9381e", "#1d4ed8", "#eab308", "#18181b"] },
      { id: "venice", name: "ونیز برنج و استخوان", colors: ["#b87a3d", "#2c4c3b", "#d9c6a5", "#1f1d1a"] },
      { id: "basel", name: "بازل تک‌رنگ سیاه‌وسفید", colors: ["#18181b", "#52525b", "#a1a1aa", "#d9381e"] },
    ],
    footerLeft: "آتلیه کالدرا · گالری مجسمه‌های کینتیک و تعادل معلق",
    footerRight: "شبیه‌سازی فیزیک آونگ ۴بازویی زنده با HTML5 Canvas",
  },
  en: {
    brand: "Atelier Caldera",
    ctaNav: "Exhibition Catalog",
    exhibitionTag: "MOMA KINETIC HALL · EQUILIBRIUM NO. 08",
    heroTitle: "Suspended Poise Sculpted by Gallery Air.",
    heroSub:
      "Inspired by Alexander Calder's weightless mobiles—sweep your cursor across the canvas or pulse a gallery breeze to send four nested iron armatures and painted discs into harmonic motion.",
    windLabel: "Gallery Air Current",
    breezeBtn: "Trigger Breeze Impulse",
    paletteLabel: "Installation Palette",
    hint: "Move pointer across the sculpture canvas to impart gentle air draft",
    presets: [
      { id: "moma", name: "MoMA Primary", colors: ["#d9381e", "#1d4ed8", "#eab308", "#18181b"] },
      { id: "venice", name: "Venice Brass", colors: ["#b87a3d", "#2c4c3b", "#d9c6a5", "#1f1d1a"] },
      { id: "basel", name: "Basel Monochrome", colors: ["#18181b", "#52525b", "#a1a1aa", "#d9381e"] },
    ],
    footerLeft: "Atelier Caldera · Suspended Kinetic Mobile Exhibition",
    footerRight: "Real-Time 4-Arm Harmonic Pendulum Physics on Canvas",
  },
  ar: {
    brand: "أتيليه كالديرا",
    ctaNav: "كتالوج المعرض",
    exhibitionTag: "MOMA KINETIC HALL · EQUILIBRIUM NO. 08",
    heroTitle: "توازنٌ معلّق في الهواء يتنفّس مع النسيم.",
    heroSub:
      "معرض للنحت الحركي المعلّق؛ مرّر مؤشّر الفأرة فوق اللوحة أو أطلق دفعة نسيم لتتمايل الأذرع المعدنية والأقراص الملونة بفيزياء البندول الحقيقية.",
    windLabel: "شدة تيار الهواء في القاعة",
    breezeBtn: "إطلاق نبضة نسيم",
    paletteLabel: "لوحة ألوان التنصيب",
    hint: "حرّك المؤشّر فوق المجسّم لإحداث تيار هواء ناعم",
    presets: [
      { id: "moma", name: "أحمر وكوبالت موما", colors: ["#d9381e", "#1d4ed8", "#eab308", "#18181b"] },
      { id: "venice", name: "نحاس البندقية", colors: ["#b87a3d", "#2c4c3b", "#d9c6a5", "#1f1d1a"] },
      { id: "basel", name: "أحادي بازل", colors: ["#18181b", "#52525b", "#a1a1aa", "#d9381e"] },
    ],
    footerLeft: "أتيليه كالديرا · معرض المنحوتات الحركية المعلّقة",
    footerRight: "محاكاة فيزياء بندول حيّة من ٤ أذرع عبر HTML5 Canvas",
  },
};

export function KineticSculptureView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = PREMIER_EDITIONS["kinetic-sculpture"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const windRef = useRef(0.5);
  const impulseRef = useRef(0);
  const colorsRef = useRef<[string, string, string, string]>(["#d9381e", "#1d4ed8", "#eab308", "#18181b"]);

  useFlagshipScroll(rootRef);

  const [wind, setWind] = useState(50);
  const [presetIdx, setPresetIdx] = useState(0);

  const preset = copy.presets[presetIdx] ?? copy.presets[0];

  useEffect(() => {
    windRef.current = wind / 100;
  }, [wind]);

  useEffect(() => {
    colorsRef.current = preset.colors;
  }, [preset.colors]);

  // Real-Time Physics-Driven Suspended Kinetic Mobile Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let t = 0;
    let raf = 0;
    let ang1 = 0.08;
    let vel1 = 0;
    let ang2 = -0.12;
    let vel2 = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      t += 0.024;

      const drive = Math.sin(t * 0.9) * 0.0022 * windRef.current + impulseRef.current;
      impulseRef.current *= 0.92;

      vel1 += -0.012 * ang1 + drive;
      vel1 *= 0.985;
      ang1 += vel1;

      vel2 += -0.018 * ang2 - drive * 1.4;
      vel2 *= 0.982;
      ang2 += vel2;

      const [c0, c1, c2, c3] = colorsRef.current;

      // Gallery chalk plaster wall with soft skylight gradient
      const bg = ctx.createRadialGradient(w * 0.5, 40, 20, w * 0.5, h * 0.5, 420);
      bg.addColorStop(0, "#f7f5f0");
      bg.addColorStop(1, "#e5e1d8");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Soft cast wall shadow behind mobile
      ctx.save();
      ctx.translate(w * 0.5 + 28, 18);
      ctx.strokeStyle = "rgba(24,24,27,0.08)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 92);
      ctx.stroke();
      ctx.restore();

      // Root ceiling suspension wire
      const rootX = w * 0.5;
      const pivot1Y = 92;
      ctx.strokeStyle = "#18181b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rootX, 0);
      ctx.lineTo(rootX, pivot1Y);
      ctx.stroke();

      // Primary Balance Arm
      const arm1L = 175;
      const arm1R = 135;
      const lx1 = rootX - Math.cos(ang1) * arm1L;
      const ly1 = pivot1Y - Math.sin(ang1) * arm1L;
      const rx1 = rootX + Math.cos(ang1) * arm1R;
      const ry1 = pivot1Y + Math.sin(ang1) * arm1R;

      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(lx1, ly1);
      ctx.quadraticCurveTo(rootX, pivot1Y - 12, rx1, ry1);
      ctx.stroke();

      // Large Vermilion Sculptural Disc (Right end of Arm 1)
      ctx.beginPath();
      ctx.moveTo(rx1, ry1);
      ctx.lineTo(rx1, ry1 + 88);
      ctx.stroke();
      ctx.fillStyle = c0;
      ctx.beginPath();
      ctx.ellipse(rx1, ry1 + 124, 52, 42, ang1 * 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Secondary Sub-Arm hanging from Left end of Arm 1
      const pivot2X = lx1;
      const pivot2Y = ly1 + 98;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(lx1, ly1);
      ctx.lineTo(pivot2X, pivot2Y);
      ctx.stroke();

      const lx2 = pivot2X - Math.cos(ang2) * 105;
      const ly2 = pivot2Y - Math.sin(ang2) * 105;
      const rx2 = pivot2X + Math.cos(ang2) * 118;
      const ry2 = pivot2Y + Math.sin(ang2) * 118;

      ctx.beginPath();
      ctx.moveTo(lx2, ly2);
      ctx.quadraticCurveTo(pivot2X, pivot2Y - 10, rx2, ry2);
      ctx.stroke();

      // Cobalt Crescent Leaf (Left of Arm 2)
      ctx.beginPath();
      ctx.moveTo(lx2, ly2);
      ctx.lineTo(lx2, ly2 + 70);
      ctx.stroke();
      ctx.fillStyle = c1;
      ctx.beginPath();
      ctx.arc(lx2, ly2 + 102, 34, 0.25, Math.PI * 1.75);
      ctx.closePath();
      ctx.fill();

      // Canary Triangle & Counterweight Dot (Right of Arm 2)
      ctx.beginPath();
      ctx.moveTo(rx2, ry2);
      ctx.lineTo(rx2, ry2 + 64);
      ctx.stroke();
      ctx.fillStyle = c2;
      ctx.save();
      ctx.translate(rx2, ry2 + 94);
      ctx.rotate(ang2 * 2);
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(36, 26);
      ctx.lineTo(-36, 26);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Floating dark iron accent dot on main pivot
      ctx.fillStyle = c3;
      ctx.beginPath();
      ctx.arc(rootX, pivot1Y, 7, 0, Math.PI * 2);
      ctx.fill();

      raf = window.requestAnimationFrame(draw);
    };
    draw();
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={rootRef}
      className="theme-kinetic-sculpture min-h-screen bg-[#efece6] font-sans-body text-[#18181b]"
    >
      <TopNav
        brand={copy.brand}
        world="kinetic-sculpture"
        ctaLabel={copy.ctaNav}
        ctaHref="#mobile-stage"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. MUSEUM KINETIC HALL + REAL-TIME PENDULUM PHYSICS CANVAS */}
      <section id="mobile-stage" className="mx-auto max-w-[1440px] px-5 pb-16 pt-24 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Typography & Wind Impulse Console */}
          <div className="space-y-6 lg:col-span-5">
            <div dir="ltr" className="font-mono-telemetry text-[11px] font-bold tracking-widest text-[#d9381e]">
              {copy.exhibitionTag}
            </div>

            <h1
              data-hero-stagger
              className="font-display-marine marine-leading text-[clamp(2.35rem,4.3vw,4rem)] font-black text-[#18181b]"
            >
              {copy.heroTitle}
            </h1>

            <p data-hero-stagger className="text-sm leading-relaxed text-[#4f4e4a] sm:text-base">
              {copy.heroSub}
            </p>

            <div className="space-y-5 border border-[#18181b]/18 bg-[#f7f5f0] p-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="inline-flex items-center gap-1.5">
                    <Wind className="h-4 w-4 text-[#1d4ed8]" />
                    <span>{copy.windLabel}</span>
                  </span>
                  <span dir="ltr" className="font-mono-telemetry text-[#d9381e]">{wind}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={wind}
                  onChange={(e) => setWind(Number(e.target.value))}
                  className="w-full accent-[#d9381e]"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  impulseRef.current += 0.048;
                }}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#18181b] px-5 py-3 text-xs font-bold text-[#efece6] transition hover:bg-[#d9381e] active:scale-[0.98]"
              >
                <Wind className="h-4 w-4" />
                <span>{copy.breezeBtn}</span>
              </button>

              <div className="space-y-2 border-t border-[#18181b]/12 pt-4">
                <div className="text-xs font-bold">{copy.paletteLabel}</div>
                <div className="flex flex-wrap gap-2">
                  {copy.presets.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPresetIdx(i)}
                      className={cn(
                        "inline-flex items-center gap-2 border px-3 py-1.5 text-xs font-semibold transition active:scale-95",
                        presetIdx === i
                          ? "border-[#18181b] bg-[#18181b] text-white"
                          : "border-[#18181b]/20 bg-white text-[#18181b]",
                      )}
                    >
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: p.colors[0] }} />
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: p.colors[1] }} />
                      <span>{p.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Physics-Driven Suspended Sculpture Stage */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden border border-[#18181b]/18 bg-[#f7f5f0] shadow-[0_28px_80px_rgba(24,24,27,0.09)]">
              <canvas
                ref={canvasRef}
                width={680}
                height={520}
                onMouseMove={(e) => {
                  impulseRef.current += Math.max(-0.008, Math.min(0.008, e.movementX * 0.00055));
                }}
                className="h-[460px] w-full cursor-crosshair object-cover sm:h-[540px]"
              />
              <div className="flex items-center justify-between border-t border-[#18181b]/15 bg-white px-5 py-3 text-xs text-[#52525b]">
                <span>{copy.hint}</span>
                <span dir="ltr" className="font-mono-telemetry font-bold text-[#18181b]">
                  4-ARM EQUILIBRIUM · LIVE
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#18181b]/15 bg-[#18181b] px-5 py-6 text-xs text-[#efece6] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="font-bold text-[#eab308]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
