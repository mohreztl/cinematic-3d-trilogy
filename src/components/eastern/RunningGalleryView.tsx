"use client";

import { useEffect, useRef, useState } from "react";
import { Eraser, Paintbrush, Sparkles } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_EDITIONS } from "@/i18n/easternMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { resolveAssetUrl } from "@/lib/assets";
import type { Locale } from "@/i18n/types";

type BrushTint = "#f24998" | "#d9f94e" | "#e5e7eb";

interface ArtworkItem {
  idx: string;
  title: string;
  size: string;
  status: string;
  image: string;
  materials: string[];
  tilt: string;
}

interface GalleryCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  paintHint: string;
  clearWall: string;
  colors: Array<{ hex: BrushTint; label: string }>;
  worksHeading: string;
  works: ArtworkItem[];
  stepsHeading: string;
  steps: Array<{ letter: string; title: string; detail: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, GalleryCopy> = {
  fa: {
    brand: "دیوارِ هنرِ زنده",
    ctaNav: "مشاهدهٔ آثار",
    heroTitle: "هنر به خیابان می‌آید؛ بومِ خام زیر ضربه‌های فلوئو.",
    heroSub:
      "الهام‌گرفته از Biegająca Sztuka لهستان؛ دیوار ذغالی مات (#2B2B2A)، کارت‌های استیکری کاغذی (#EDEBE6) و رنگ صورتی نئون (#F24998) — با ماوس مستقیم روی دیوار نقاشی بکشید.",
    paintHint: "ماوس را روی دیوار بکشید و ضربهٔ قلم‌مو بزنید",
    clearWall: "پاک‌کردن دیوار",
    colors: [
      { hex: "#f24998", label: "فلوئو صورتی" },
      { hex: "#d9f94e", label: "زرد اسیدی" },
      { hex: "#e5e7eb", label: "فویل نقره‌ای" },
    ],
    worksHeading: "آرشیو کلکسیونی ۰۱ / ۰۳ — کارت‌های استیکری",
    works: [
      {
        idx: "01 / 03",
        title: "ضربهٔ فلوئو روی کتان خام",
        size: "2026 / 60 × 70 cm",
        status: "فروخته شد",
        image: "/images/eastern/street_art_1.jpg",
        materials: ["رنگ اکریلیک فلوئو", "فویل آلومینیوم مچاله", "کتان خام"],
        tilt: "-rotate-1",
      },
      {
        idx: "02 / 03",
        title: "مهر حبابی و کبالت شهری",
        size: "2026 / 80 × 100 cm",
        status: "موجود در گالری",
        image: "/images/eastern/street_art_2.jpg",
        materials: ["اسپری کبالت", "نایلون حباب‌دار", "گسو بتنی"],
        tilt: "rotate-1",
      },
      {
        idx: "03 / 03",
        title: "قوس‌های جوهر و ورق کروم",
        size: "2026 / 70 × 90 cm",
        status: "نسخهٔ ویژه",
        image: "/images/eastern/street_art_3.jpg",
        materials: ["کاردک ایمپاستو", "ورق کروم", "جوهر ذغالی"],
        tilt: "-rotate-1",
      },
    ],
    stepsHeading: "روند خلق هر تابلو",
    steps: [
      { letter: "A", title: "آماده‌سازی کتان خام", detail: "کشیدن بوم بدون آستر با چسب طبیعی برای حفظ بافت ملموس پارچه." },
      { letter: "R", title: "لایه‌های فویل و حباب", detail: "چاپ بافت نایلون حباب‌دار و فویل آلومینیوم پیش از پاشش رنگ نئون." },
      { letter: "T", title: "ضربه‌های نهایی فلوئو", detail: "ثبت ریتم سریع کاردک و ثبت کد شناسنامهٔ تک‌نسخه در آرشیو." },
    ],
    footerLeft: "دیوارِ هنرِ زنده · گالری معاصر و هنر خیابانی",
    footerRight: "بوم نقاشی زندهٔ Canvas · دیوار #2B2B2A و فلوئو #F24998",
  },
  en: {
    brand: "Kinetik Wall",
    ctaNav: "See the Works",
    heroTitle: "Art takes to the streets—raw linen under fluo strokes.",
    heroSub:
      "Inspired by Poland's Biegająca Sztuka Honorable Mention—textured charcoal wall (#2B2B2A), tilted cream sticker cards (#EDEBE6), and electric fluo pink (#F24998). Drag across the wall to paint live impasto strokes.",
    paintHint: "Drag directly across the charcoal wall to paint",
    clearWall: "Clear Wall",
    colors: [
      { hex: "#f24998", label: "Fluo Pink" },
      { hex: "#d9f94e", label: "Acid Yellow" },
      { hex: "#e5e7eb", label: "Chrome Foil" },
    ],
    worksHeading: "Curated Editions 01 / 03 — Tactile Sticker Cards",
    works: [
      {
        idx: "01 / 03",
        title: "Fluo Slash on Raw Linen",
        size: "2026 / 60 × 70 cm",
        status: "Sold",
        image: "/images/eastern/street_art_1.jpg",
        materials: ["Fluo paint", "Aluminium foil", "Raw linen"],
        tilt: "-rotate-1",
      },
      {
        idx: "02 / 03",
        title: "Cobalt Drip & Bubble Stamp",
        size: "2026 / 80 × 100 cm",
        status: "Available",
        image: "/images/eastern/street_art_2.jpg",
        materials: ["Cobalt spray", "Bubble wrap", "Concrete gesso"],
        tilt: "rotate-1",
      },
      {
        idx: "03 / 03",
        title: "Charcoal Arc & Chrome Leaf",
        size: "2026 / 70 × 90 cm",
        status: "Exhibition Piece",
        image: "/images/eastern/street_art_3.jpg",
        materials: ["Impasto knife", "Chrome leaf", "Charcoal ink"],
        tilt: "-rotate-1",
      },
    ],
    stepsHeading: "How Each Piece Is Made",
    steps: [
      { letter: "A", title: "Raw Unprimed Linen", detail: "Hand-stretched Belgian linen left exposed to trap gritty charcoal gesso." },
      { letter: "R", title: "Foil & Bubble-Wrap Relief", detail: "Torn aluminium foil and stamped bubble wrap build physical street texture." },
      { letter: "T", title: "Single-Pass Fluo Gestures", detail: "High-pigment fluorescent magenta applied with wide steel palette knives." },
    ],
    footerLeft: "Kinetik Wall · Tactile Contemporary Street-Art Gallery",
    footerRight: "Live Interactive Brush Canvas · #2B2B2A / #EDEBE6 / #F24998",
  },
  ar: {
    brand: "جدار الفنّ الحيّ",
    ctaNav: "استعراض الأعمال",
    heroTitle: "الفن ينزل إلى الشارع؛ قماش خام تحت ضربات الفلوري.",
    heroSub:
      "مستوحى من المعرض البولندي الفائز في Awwwards؛ جدار فحمي مطفي (#2B2B2A)، بطاقات ورقية مائلة (#EDEBE6) ووردي فلوري (#F24998) مع كانفاس رسم مباشر بالمؤشر.",
    paintHint: "اسحب المؤشر فوق الجدار للرسم بفرشاة فلورية حية",
    clearWall: "مسح الجدار",
    colors: [
      { hex: "#f24998", label: "وردي فلوري" },
      { hex: "#d9f94e", label: "أصفر حامضي" },
      { hex: "#e5e7eb", label: "رقائق كروم" },
    ],
    worksHeading: "الأعمال المختارة ٠١ / ٠٣ — بطاقات الملصقات",
    works: [
      {
        idx: "01 / 03",
        title: "ضربة فلورية على كتان خام",
        size: "2026 / 60 × 70 cm",
        status: "مُباع",
        image: "/images/eastern/street_art_1.jpg",
        materials: ["طلاء فلوري", "رقائق ألمنيوم", "كتان خام"],
        tilt: "-rotate-1",
      },
      {
        idx: "02 / 03",
        title: "كوبالت حضري وبصمة فقاعية",
        size: "2026 / 80 × 100 cm",
        status: "متاح للاقتناء",
        image: "/images/eastern/street_art_2.jpg",
        materials: ["بخاخ كوبالت", "غلاف فقاعي", "جيسو إسمنتي"],
        tilt: "rotate-1",
      },
      {
        idx: "03 / 03",
        title: "أقواس فحمية وأوراق كروم",
        size: "2026 / 70 × 90 cm",
        status: "نسخة معرض",
        image: "/images/eastern/street_art_3.jpg",
        materials: ["سكين ألوان", "ورق كروم", "حبر فحمي"],
        tilt: "-rotate-1",
      },
    ],
    stepsHeading: "كيف تُصنع كل لوحة",
    steps: [
      { letter: "A", title: "كتان خام غير مطلي", detail: "شدّ يدوي للكتان مع الحفاظ على ملمسه الخشن والحقيقي." },
      { letter: "R", title: "طبقات الألمنيوم والفقاعات", detail: "دمج الرقائق المعدنية وختم الغلاف الفقاعي لبناء عمق بارز." },
      { letter: "T", title: "ضربات فلورية حاسمة", detail: "تطبيق الصبغة الوردية المضيئة بسكين عريض وتوثيق النسخة الفريدة." },
    ],
    footerLeft: "جدار الفنّ الحيّ · معرض فن الشارع المعاصر",
    footerRight: "كانفاس رسم فلوري حيّ · #2B2B2A / #F24998",
  },
};

export function RunningGalleryView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_EDITIONS["running-gallery"];
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [brush, setBrush] = useState<BrushTint>("#f24998");
  const [activeWork, setActiveWork] = useState(0);
  const [strokeCount, setStrokeCount] = useState(3);
  const brushRef = useRef<BrushTint>("#f24998");
  brushRef.current = brush;

  useFlagshipScroll(rootRef);

  const paintInitialStrokes = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.clearRect(0, 0, w, h);
    // Expressive initial fluo pink & foil diagonal slashes
    const presets: Array<{ color: string; y0: number; y1: number; width: number }> = [
      { color: "rgba(242,73,152,0.72)", y0: h * 0.28, y1: h * 0.62, width: 22 },
      { color: "rgba(242,73,152,0.42)", y0: h * 0.56, y1: h * 0.34, width: 12 },
      { color: "rgba(229,231,235,0.28)", y0: h * 0.72, y1: h * 0.44, width: 9 },
    ];
    presets.forEach((p) => {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(w * 0.12, p.y0);
      ctx.bezierCurveTo(w * 0.38, p.y0 - 45, w * 0.64, p.y1 + 45, w * 0.88, p.y1);
      ctx.stroke();
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintInitialStrokes(ctx, rect.width, rect.height);
    };
    resize();

    let drawing = false;
    let lastX = 0;
    let lastY = 0;

    const getPos = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onDown = (e: PointerEvent) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      const p = getPos(e);
      lastX = p.x;
      lastY = p.y;
      setStrokeCount((c) => c + 1);
    };

    const onMove = (e: PointerEvent) => {
      if (!drawing) return;
      const p = getPos(e);
      const speed = Math.hypot(p.x - lastX, p.y - lastY);
      const width = Math.max(6, Math.min(28, 22 - speed * 0.2));
      ctx.strokeStyle = brushRef.current;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.globalAlpha = 0.88;
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      // Tactile paint splatter droplets
      if (speed > 8) {
        ctx.fillStyle = brushRef.current;
        for (let i = 0; i < 3; i++) {
          const sx = p.x + (Math.random() - 0.5) * 34;
          const sy = p.y + (Math.random() - 0.5) * 34;
          ctx.beginPath();
          ctx.arc(sx, sy, 1.5 + Math.random() * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      lastX = p.x;
      lastY = p.y;
    };

    const onUp = () => {
      drawing = false;
    };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("resize", resize);

    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    setStrokeCount(0);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#2b2b2a] text-white font-sans-body">
      <TopNav
        brand={copy.brand}
        world="running-gallery"
        ctaLabel={copy.ctaNav}
        ctaHref="#works"
        accentClass={meta.navAccentBtn}
      />

      {/* Tactile Concrete Sticker Wall Hero with Live Interactive Paint Canvas */}
      <section className="relative pt-28 pb-16 px-6 sm:px-10 overflow-hidden border-b border-white/10">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#333332] min-h-[460px] flex flex-col justify-between p-6 sm:p-10">
            {/* Live Interactive Paint Layer */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 h-full w-full touch-none cursor-crosshair"
            />

            <div className="relative z-10 pointer-events-none flex flex-wrap items-center justify-between gap-3">
              <span className="inline-block -rotate-2 rounded-sm bg-[#edebe6] px-3.5 py-1 font-mono-telemetry text-xs font-semibold text-[#1a1a1a] shadow-md">
                {meta.romanIndex} · STREET EDITION · STROKES: {strokeCount}
              </span>
              <span className="rounded-full bg-[#1a1a1a]/75 px-3.5 py-1 text-xs text-[#edebe6] backdrop-blur-sm">
                {copy.paintHint}
              </span>
            </div>

            <div className="relative z-10 pointer-events-none my-8 max-w-3xl space-y-4" data-hero-stagger>
              <h1 className="font-display-marine italic text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.02] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
                {copy.heroTitle}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#edebe6]/90">
                {copy.heroSub}
              </p>
            </div>

            {/* Tactile Brush Palette Bar */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {copy.colors.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => setBrush(c.hex)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-transform active:scale-[0.96] ${
                      brush === c.hex
                        ? "bg-[#edebe6] text-[#1a1a1a] ring-2 ring-[#f24998]"
                        : "bg-[#1a1a1a]/80 text-white hover:bg-[#1a1a1a]"
                    }`}
                  >
                    <Paintbrush className="h-3.5 w-3.5" style={{ color: c.hex }} />
                    <span>{c.label}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={clearCanvas}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#1a1a1a]/75 px-4 py-2 text-xs font-medium text-white hover:bg-[#f24998] hover:text-[#1a1a1a] hover:border-[#f24998] transition-colors"
              >
                <Eraser className="h-3.5 w-3.5" />
                <span>{copy.clearWall}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Tilted Paper Sticker Cards Gallery */}
      <section id="works" className="mx-auto max-w-6xl px-6 sm:px-10 py-20 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display-marine italic text-3xl sm:text-4xl font-bold text-white">
            {copy.worksHeading}
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f24998] px-4 py-1.5 font-mono-telemetry text-xs font-bold text-[#1a1a1a]">
            <Sparkles className="h-3.5 w-3.5" />
            FLUO ARCHIVE 2026
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {copy.works.map((work, idx) => {
            const selected = idx === activeWork;
            return (
              <div
                key={work.idx}
                onClick={() => setActiveWork(idx)}
                className={`cursor-pointer rounded-sm bg-[#edebe6] p-5 text-[#1a1a1a] shadow-[0_24px_50px_rgba(0,0,0,0.42)] transition-all duration-300 ${work.tilt} ${
                  selected ? "ring-4 ring-[#f24998] scale-[1.02] rotate-0" : "hover:rotate-0"
                }`}
              >
                <div className="flex items-center justify-between font-mono-telemetry text-[11px] text-[#555] pb-3 border-b border-[#1a1a1a]/15">
                  <span>{work.idx}</span>
                  <span className="rounded-sm bg-[#f24998] px-2 py-0.5 font-bold text-[#1a1a1a]">
                    {work.status}
                  </span>
                </div>

                <div className="mt-4 overflow-hidden bg-[#1a1a1a] aspect-[3/4]">
                  <img
                    src={resolveAssetUrl(work.image)}
                    alt={work.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <div className="mt-4 space-y-2">
                  <h3 className="font-display-marine italic text-xl font-bold text-[#1a1a1a]">{work.title}</h3>
                  <div className="font-mono-telemetry text-xs text-[#5c5c5a]">{work.size}</div>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {work.materials.map((m) => (
                      <span
                        key={m}
                        className="border border-[#1a1a1a]/25 bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#1a1a1a]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Vertical-Letter Stacked Process Band */}
      <section className="border-t border-white/10 bg-[#232322] py-16 px-6 sm:px-10">
        <div className="mx-auto max-w-6xl space-y-8">
          <h2 className="font-mono-telemetry text-xs tracking-widest text-[#f24998]">{copy.stepsHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {copy.steps.map((s) => (
              <div key={s.letter} className="border border-white/12 bg-[#2b2b2a] p-7 space-y-3">
                <div className="font-display-marine italic text-5xl font-black text-[#f24998]">{s.letter}</div>
                <h3 className="text-xl font-bold text-white">{s.title}</h3>
                <p className="text-sm leading-relaxed text-[#edebe6]/80">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-xs text-[#edebe6]/65">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
