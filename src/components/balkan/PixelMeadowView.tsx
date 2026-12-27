"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Sun, Sunset } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_WAVE2_EDITIONS } from "@/i18n/easternWave2Meta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import type { Locale } from "@/i18n/types";

interface PixelCopy {
  brand: string;
  ctaNav: string;
  bubble: string;
  heroTitle: string;
  heroSub: string;
  ctaWork: string;
  ctaCall: string;
  skyDay: string;
  skySunset: string;
  appsHeading: string;
  apps: Array<{ name: string; revenue: string; users: string; desc: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, PixelCopy> = {
  fa: {
    brand: "پراگ پیکسل",
    ctaNav: "رزرو جلسه",
    bubble: "سلام! من سازندهٔ مستقل پراگ هستم",
    heroTitle: "اپلیکیشن‌هایی می‌سازم که درآمد دارند و سایت‌هایی که می‌فروشند.",
    heroSub:
      "الهام‌گرفته از پورتفولیوی Tadeas Jalovec پراگ؛ دشت کوهستانی پیکسل‌آرت زنده در Canvas با آبشار متحرک، گذار شطرنجی و کارت‌های اثبات فروش روی کرم کاغذی.",
    ctaWork: "مشاهدهٔ کارها",
    ctaCall: "رزرو جلسهٔ پروژه",
    skyDay: "آسمان روز",
    skySunset: "غروب آلپ",
    appsHeading: "اپلیکیشن‌ها و محصولات درآمدزا (۲۰۲۵–۲۰۲۶)",
    apps: [
      { name: "فوکوس پیکسل iOS", revenue: "\$14.2k MRR", users: "62K دانلود", desc: "تایمر پومودورو با باغچهٔ پیکسلی که با تمرکز روزانه رشد می‌کند." },
      { name: "امپریوم کامرس", revenue: "+185% فروش", users: "Next.js Store", desc: "بازطراحی فروشگاه پوشاک اروپایی با لود زیر ۱ ثانیه و چک‌اوت سریع." },
      { name: "نوت‌بوک کوییک", revenue: "\$8.6k MRR", users: "28K کاربر فعال", desc: "اپلیکیشن یادداشت‌برداری مینیمال با همگام‌سازی فوری مک و آیفون." },
    ],
    footerLeft: "پراگ پیکسل · پورتفولیوی سازندهٔ مستقل اپلیکیشن و وب",
    footerRight: "Live 16-Bit Pixel Meadow Canvas + Checkerboard Dither Edge",
  },
  en: {
    brand: "Prague Pixel",
    ctaNav: "book a call",
    bubble: "hi! welcome to prague meadow",
    heroTitle: "i build apps that make money and websites that sell.",
    heroSub:
      "Inspired by Prague's Tadeas Jalovec—animated 16-bit alpine pixel meadow Canvas (#8CC8F5), checkerboard dithered transition, moss-olive CTAs (#6B8E3D), and crisp warm-cream commercial proof (#F2EFE6).",
    ctaWork: "see my work",
    ctaCall: "book a call →",
    skyDay: "Alpine Day",
    skySunset: "Golden Dusk",
    appsHeading: "Shipped Indie Apps & Client Wins (2025–2026)",
    apps: [
      { name: "Focus Meadow iOS", revenue: "$14.2k MRR", users: "62K downloads", desc: "Cozy pixel-art focus timer where every 25-minute sprint blooms new wildflowers." },
      { name: "Emperium Flagship", revenue: "+185% sales", users: "Next.js Store", desc: "High-converting commerce rebuild blending playful micro-interactions with instant speed." },
      { name: "QuickDraft Mac", revenue: "$8.6k MRR", users: "28K active makers", desc: "Keyboard-first scratchpad with zero latency and offline-first sync." },
    ],
    footerLeft: "Prague Pixel · Indie Maker & Conversion Web Studio",
    footerRight: "Live HTML5 Pixel-Art Waterfall Meadow · #8CC8F5 → #F2EFE6",
  },
  ar: {
    brand: "براغ بيكسل",
    ctaNav: "احجز مكالمة",
    bubble: "أهلاً! مرحباً بك في مرج براغ",
    heroTitle: "أبني تطبيقات تحقق أرباحاً ومواقع تحقّق مبيعات.",
    heroSub:
      "مستوحى من Tadeas Jalovec في براغ؛ مرج جبلي بيكسل آرت متحرك على Canvas (#8CC8F5)، حافة شطرنجية متدرجة وأزرار خضراء طحلبية (#6B8E3D).",
    ctaWork: "شاهد أعمالي",
    ctaCall: "احجز مكالمة ←",
    skyDay: "سماء النهار",
    skySunset: "غروب الألب",
    appsHeading: "التطبيقات والمشاريع التجارية (٢٠٢٥–٢٠٢٦)",
    apps: [
      { name: "فوكس ميدو iOS", revenue: "$14.2k MRR", users: "٦٢ ألف تحميل", desc: "تطبيق تركيز بيكسل آرت تنمو فيه الزهور مع كل جلسة عمل." },
      { name: "متجر إمبيريوم", revenue: "+١٨٥٪ مبيعات", users: "متجر Next.js", desc: "إعادة بناء متجر أوروبي بسرعة فائقة وتجربة شراء سلسة." },
      { name: "كويك درافت ماك", revenue: "$8.6k MRR", users: "٢٨ ألف مستخدم", desc: "تطبيق ملاحظات سريع يعمل بدون إنترنت وبمزامنة فورية." },
    ],
    footerLeft: "براغ بيكسل · استوديو التطبيقات والمواقع المستقل",
    footerRight: "مرج بيكسل آرت حيّ على Canvas + حافة شطرنجية",
  },
};

export function PixelMeadowView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_WAVE2_EDITIONS["pixel-meadow"];
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [sunset, setSunset] = useState(false);
  const sunsetRef = useRef(false);
  sunsetRef.current = sunset;

  useFlagshipScroll(rootRef);

  // Live 16-Bit Pixel-Art Alpine Meadow with Snowy Peaks, Waterfall & Clouds
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const px = 8; // crisp pixel block size
    let raf = 0;
    const start = performance.now();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(r.width));
      canvas.height = Math.max(1, Math.floor(r.height));
      ctx.imageSmoothingEnabled = false;
    };
    resize();
    window.addEventListener("resize", resize);

    const drawPixelRect = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.floor(x / px) * px, Math.floor(y / px) * px, Math.ceil(w / px) * px, Math.ceil(h / px) * px);
    };

    const draw = (now: number) => {
      const t = (now - start) * 0.001;
      const w = canvas.width;
      const h = canvas.height;
      const isSunset = sunsetRef.current;

      // Sky gradient bands (stepped pixel bands)
      const skyBands = isSunset
        ? ["#f29d72", "#f6be8a", "#fcdca4", "#fceac2"]
        : ["#72b8f0", "#8cc8f5", "#a8d7fa", "#cbe8fd"];
      const bandH = Math.ceil((h * 0.65) / skyBands.length);
      skyBands.forEach((col, i) => drawPixelRect(0, i * bandH, w, bandH + px, col));

      // Drifting pixel clouds
      for (let i = 0; i < 4; i++) {
        const cx = ((t * (16 + i * 5) + i * 320) % (w + 180)) - 90;
        const cy = 48 + (i % 2) * 46;
        const cloudCol = isSunset ? "#fff0db" : "#ffffff";
        drawPixelRect(cx, cy, 88, 24, cloudCol);
        drawPixelRect(cx + 16, cy - 16, 56, 16, cloudCol);
      }

      // Stepped pixel snowy alpine peaks
      const peaks = [
        { x: w * 0.16, peakY: h * 0.28, halfW: 210, col: isSunset ? "#7c6578" : "#6c8ba8" },
        { x: w * 0.52, peakY: h * 0.22, halfW: 260, col: isSunset ? "#645368" : "#5a7896" },
        { x: w * 0.85, peakY: h * 0.3, halfW: 220, col: isSunset ? "#786274" : "#6887a3" },
      ];
      peaks.forEach((p) => {
        for (let y = p.peakY; y < h * 0.72; y += px) {
          const prog = (y - p.peakY) / Math.max(1, h * 0.72 - p.peakY);
          const span = prog * p.halfW;
          drawPixelRect(p.x - span, y, span * 2, px, prog < 0.26 ? "#f8fafc" : p.col);
        }
      });

      // Animated cascading pixel waterfall down center peak
      const wfX = w * 0.52 - 12;
      for (let y = h * 0.38; y < h * 0.76; y += px) {
        const shimmer = Math.floor(t * 9 + y / px) % 3 === 0 ? "#ffffff" : "#93e5ff";
        drawPixelRect(wfX, y, 24, px, shimmer);
      }

      // Rolling pixel alpine meadow hills
      const hillTop = h * 0.68;
      drawPixelRect(0, hillTop, w, h - hillTop, "#6b8e3d");
      drawPixelRect(0, hillTop + 32, w, h - hillTop, "#55752d");

      // Swaying pixel wildflowers
      const flowerCols = ["#fde047", "#f472b6", "#ffffff", "#fb923c"];
      for (let i = 0; i < 28; i++) {
        const fx = ((i * 97) % w) + Math.sin(t * 2 + i) * 4;
        const fy = hillTop + 16 + ((i * 53) % Math.max(40, h - hillTop - 32));
        drawPixelRect(fx, fy, px, px, flowerCols[i % flowerCols.length]);
      }

      // Bottom checkerboard dither transition into #f2efe6 paper cream
      for (let x = 0; x < w; x += px * 2) {
        drawPixelRect(x, h - px * 2, px, px, "#f2efe6");
        drawPixelRect(x + px, h - px, px, px, "#f2efe6");
        drawPixelRect(x, h - px, px, px, "#f2efe6");
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#f2efe6] text-[#1b2028] font-sans-body">
      <TopNav
        brand={copy.brand}
        world="pixel-meadow"
        ctaLabel={copy.ctaNav}
        ctaHref="#apps"
        accentClass={meta.navAccentBtn}
      />

      {/* Full-Bleed Animated 16-Bit Pixel Alpine Meadow Hero */}
      <section className="relative min-h-[82svh] flex flex-col justify-between pt-28 pb-16 px-6 sm:px-10 overflow-hidden">
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

        <div className="relative z-10 mx-auto w-full max-w-5xl flex flex-wrap items-center justify-between gap-3">
          <div className="rounded-xl border-2 border-[#1b2028] bg-[#f7f4ec] px-4 py-2 text-xs font-semibold text-[#1b2028] shadow-[4px_4px_0_#1b2028]">
            {copy.bubble}
          </div>
          <button
            type="button"
            onClick={() => setSunset((s) => !s)}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#1b2028] bg-[#f7f4ec] px-4 py-2 text-xs font-semibold text-[#1b2028] shadow-[4px_4px_0_#1b2028] transition-transform active:translate-y-0.5"
          >
            {sunset ? <Sun className="h-3.5 w-3.5 text-[#f59e0b]" /> : <Sunset className="h-3.5 w-3.5 text-[#6b8e3d]" />}
            <span>{sunset ? copy.skyDay : copy.skySunset}</span>
          </button>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-5xl my-10 space-y-6" data-hero-stagger>
          <div className="inline-block rounded-2xl border-2 border-[#1b2028] bg-[#f7f4ec]/94 p-6 sm:p-10 shadow-[8px_8px_0_#1b2028] space-y-5 max-w-3xl">
            <h1 className="font-display-marine text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-[#1b2028]">
              {copy.heroTitle}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#424952]">{copy.heroSub}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#apps"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#1b2028] bg-[#1b2028] px-5 py-2.5 text-sm font-semibold text-[#f7f4ec] shadow-[4px_4px_0_#6b8e3d] transition-transform active:translate-y-0.5"
              >
                <span>{copy.ctaWork}</span>
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#apps"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#1b2028] bg-[#6b8e3d] px-5 py-2.5 text-sm font-semibold text-white shadow-[4px_4px_0_#1b2028] transition-transform active:translate-y-0.5"
              >
                <span>{copy.ctaCall}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Warm Cream Paper Commercial Proof & Shipped Apps */}
      <section id="apps" className="mx-auto max-w-5xl px-6 sm:px-10 py-20 space-y-8">
        <h2 className="font-mono-telemetry text-xs font-bold tracking-widest uppercase text-[#5f8232]">
          {copy.appsHeading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {copy.apps.map((app) => (
            <div
              key={app.name}
              className="rounded-2xl border-2 border-[#1b2028] bg-[#f7f4ec] p-6 shadow-[6px_6px_0_#1b2028] space-y-3"
            >
              <div className="flex items-center justify-between font-mono-telemetry text-xs">
                <span className="rounded-md bg-[#6b8e3d] px-2.5 py-0.5 font-bold text-white">{app.revenue}</span>
                <span className="text-[#5a616b]">{app.users}</span>
              </div>
              <h3 className="text-xl font-bold text-[#1b2028]">{app.name}</h3>
              <p className="text-sm leading-relaxed text-[#4b525c]">{app.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t-2 border-[#1b2028]/15 px-6 py-8 text-xs text-[#4b525c]">
        <div className="mx-auto max-w-5xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry text-[#5f8232]">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
