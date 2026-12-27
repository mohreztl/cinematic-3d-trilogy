"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_EDITIONS } from "@/i18n/easternMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { resolveAssetUrl } from "@/lib/assets";
import type { Locale } from "@/i18n/types";

interface CaseSystem {
  id: string;
  client: string;
  sector: string;
  year: string;
  metric: string;
  palette: [string, string, string];
  shape: "rings" | "monolith" | "grid" | "prism";
  summary: string;
}

interface BaselineCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  ctaPrimary: string;
  ctaSecondary: string;
  soundOn: string;
  soundOff: string;
  metrics: Array<{ value: string; label: string }>;
  thesis: string;
  systemHeading: string;
  cases: CaseSystem[];
  disciplines: Array<{ code: string; name: string; detail: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, BaselineCopy> = {
  fa: {
    brand: "بیس‌لاین آتلیه",
    ctaNav: "رزرو جلسهٔ معرفی",
    heroTitle: "سیستم‌های هویت برند که برای دهه‌ها ساخته و مهندسی می‌شوند.",
    heroSub:
      "مشاورهٔ طراحی و مهندسی سیستم‌های بصری؛ الهام‌گرفته از برندهٔ Site of the Day رومانی روی شبکهٔ دقیق سنگ‌خاکستری با پوستر کینتیک زنده و بازخورد صوتی.",
    ctaPrimary: "رزرو جلسهٔ معرفی",
    ctaSecondary: "ارسال بریف پروژه",
    soundOn: "صدا روشن",
    soundOff: "صدا خاموش",
    metrics: [
      { value: "75+", label: "سیستم هویت برند اجراشده در اروپا و خاورمیانه" },
      { value: "3–4", label: "هفته تا تحویل سیستم طراحی و کتابچهٔ زنده" },
      { value: "100%", label: "ساخته‌شده با کد تمیز، تایپوگرافی دقیق و مقیاس‌پذیر" },
    ],
    thesis:
      "ما هویت برند را مثل یک شابلون تزئینی نمی‌سازیم؛ هر گرید، فونت، حرکت و کامپوننت کد به‌عنوان یک زیرساخت قابل تکثیر برای تیم محصول شما طراحی می‌شود.",
    systemHeading: "سیستم‌های منتخب برند (پیش‌نمایش کینتیک زنده)",
    cases: [
      {
        id: "nordic",
        client: "نوردیک اپتیکس",
        sector: "اپتیک دقیق و سخت‌افزار",
        year: "۲۰۲۶",
        metric: "+۱۴۲٪ نرخ تبدیل",
        palette: ["#1e1e1e", "#c8c8c6", "#f4f4f2"],
        shape: "rings",
        summary: "هویت بصری ماژولار، سیستم بسته‌بندی و وب‌اپلیکیشن Next.js با دقت میکرونی.",
      },
      {
        id: "monolith-cap",
        client: "مونولیت کپیتال",
        sector: "سرمایه‌گذاری زیرساخت",
        year: "۲۰۲۶",
        metric: "€۴۸۰M سرمایه تحت مدیریت",
        palette: ["#1e1e1e", "#767672", "#e8e8e5"],
        shape: "monolith",
        summary: "زبان گرافیکی معماری، گزارش‌های سالانهٔ دیجیتال و داشبورد شفاف سرمایه‌گذاران.",
      },
      {
        id: "forma-ai",
        client: "فورما رباتیکس",
        sector: "اتوماسیون صنعتی",
        year: "۲۰۲۶",
        metric: "۳.۲× سرعت ورود به بازار",
        palette: ["#121212", "#d8d8d4", "#ff4d2e"],
        shape: "grid",
        summary: "سیستم طراحی صنعتی از برچسب شاسی سخت‌افزار تا رابط کاربری وب و نمایشگاه.",
      },
      {
        id: "solstice-arch",
        client: "سولستیس استودیو",
        sector: "معماری معاصر بخارست",
        year: "۲۰۲۶",
        metric: "برندهٔ Awwwards SOTD",
        palette: ["#1e1e1e", "#a8a8a6", "#f7f5f0"],
        shape: "prism",
        summary: "آرشیو تعاملی پروژه‌های معماری با شبکه‌بندی Crosshair و سرعت بارگذاری زیر ۱ ثانیه.",
      },
    ],
    disciplines: [
      { code: "01", name: "معماری هویت و سیستم برند", detail: "نشان‌واره، گرید سوئیسی، سیستم رنگ، تایپوگرافی سه‌زبانه و راهنمای دیجیتال." },
      { code: "02", name: "وب‌سایت‌های پرچم‌دار Next.js", detail: "توسعهٔ دقیق با App Router، انیمیشن‌های کنترل‌شده و پرفورمنس کامل Lighthouse." },
      { code: "03", name: "زبان حرکت و میکروتعامل", detail: "قواعد حرکتی مبتنی بر فیزیک، ترنزیشن‌های غیرمخرب و بازخورد لمسی دکمه‌ها." },
    ],
    footerLeft: "بیس‌لاین آتلیه · سیستم‌های هویت برند و مهندسی وب",
    footerRight: "شبکهٔ Crosshair سنگ‌خاکستری #C8C8C6 · بوم پوستر کینتیک زنده",
  },
  en: {
    brand: "Baseline Atelier",
    ctaNav: "Schedule intro call",
    heroTitle: "Brand identity systems designed and engineered to endure.",
    heroSub:
      "A disciplined Swiss-grid brand consultancy inspired by Romania's SOTD winner—architectural stone gray (#C8C8C6), crosshair intersections, oversized serif KPIs, and live kinetic brand canvases.",
    ctaPrimary: "Schedule an intro call",
    ctaSecondary: "Send a message",
    soundOn: "Sound on",
    soundOff: "Sound off",
    metrics: [
      { value: "75+", label: "Identity systems shipped across Europe & MENA" },
      { value: "3–4", label: "Weeks from brand thesis to live design system" },
      { value: "100%", label: "Engineered in clean code with scalable tokens" },
    ],
    thesis:
      "We reject disposable visual ornament. Every grid line, typographic ratio, motion curve, and production component is constructed as durable infrastructure your team can ship with daily.",
    systemHeading: "Selected identity systems (live kinetic canvas)",
    cases: [
      {
        id: "nordic",
        client: "Nordic Optics",
        sector: "Precision Hardware",
        year: "2026",
        metric: "+142% conversion",
        palette: ["#1e1e1e", "#c8c8c6", "#f4f4f2"],
        shape: "rings",
        summary: "Modular optical brand geometry, industrial packaging, and flagship Next.js storefront.",
      },
      {
        id: "monolith-cap",
        client: "Monolith Capital",
        sector: "Infrastructure Fund",
        year: "2026",
        metric: "€480M AUM",
        palette: ["#1e1e1e", "#767672", "#e8e8e5"],
        shape: "monolith",
        summary: "Architectural editorial identity, digital annual reports, and investor telemetry portal.",
      },
      {
        id: "forma-ai",
        client: "Forma Robotics",
        sector: "Industrial AI",
        year: "2026",
        metric: "3.2× faster rollout",
        palette: ["#121212", "#d8d8d4", "#ff4d2e"],
        shape: "grid",
        summary: "Unified industrial markings from aluminum chassis stencils to live web documentation.",
      },
      {
        id: "solstice-arch",
        client: "Solstice Arch",
        sector: "Bucharest Architecture",
        year: "2026",
        metric: "Awwwards SOTD",
        palette: ["#1e1e1e", "#a8a8a6", "#f7f5f0"],
        shape: "prism",
        summary: "Swiss crosshair monograph with sub-second page transitions and tactile archival grids.",
      },
    ],
    disciplines: [
      { code: "01", name: "Brand Identity Architecture", detail: "Marks, Swiss grids, calibrated color systems, trilingual type scales, and living guidelines." },
      { code: "02", name: "Flagship Next.js Engineering", detail: "App Router production builds engineered for fluid typography, motion clarity, and 99+ vitals." },
      { code: "03", name: "Motion & Tactile Systems", detail: "Purposeful ease-out curves, micro-audio feedback, and interactive brand tools." },
    ],
    footerLeft: "Baseline Atelier · Brand Identity Systems, Designed & Built",
    footerRight: "Architectural Stone #C8C8C6 · 2×2 Crosshair Grid & Kinetic Canvas",
  },
  ar: {
    brand: "بيسلاين أتيليه",
    ctaNav: "حجز مكالمة تعريفية",
    heroTitle: "أنظمة هوية بصرية مُصمَّمة ومُهندَسة لتدوم لعقود.",
    heroSub:
      "استوديو أنظمة الهوية البصرية مستوحى من فائز رومانيا بجائزة SOTD؛ شبكة حجرية سويسرية (#C8C8C6)، أرقام Serif ضخمة، وملصق تفاعلي حي مع صوت لمسي.",
    ctaPrimary: "جدولة مكالمة تعريفية",
    ctaSecondary: "إرسال موجز المشروع",
    soundOn: "الصوت مفعّل",
    soundOff: "الصوت صامت",
    metrics: [
      { value: "75+", label: "نظام هوية بصرية أُطلق في أوروبا والشرق الأوسط" },
      { value: "3–4", label: "أسابيع لتسليم نظام تصميم رقمي متكامل" },
      { value: "100%", label: "مبني بشيفرة نظيفة وتيبوغرافيا قابلة للتوسع" },
    ],
    thesis:
      "لا نصمم زخارف مؤقتة؛ كل خط شبكة ونسبة خطّية ومنحنى حركة يُبنى كبنية تحتية حقيقية تعمل بها فرقكم يومياً.",
    systemHeading: "أنظمة هوية مختارة (معاينة كانفاس حية)",
    cases: [
      {
        id: "nordic",
        client: "نورديك أوبتكس",
        sector: "أجهزة بصرية دقيقة",
        year: "٢٠٢٦",
        metric: "+١٤٢٪ معدل التحويل",
        palette: ["#1e1e1e", "#c8c8c6", "#f4f4f2"],
        shape: "rings",
        summary: "هوية هندسية متماسكة وتغليف صناعي وموقع Next.js فائق السرعة.",
      },
      {
        id: "monolith-cap",
        client: "مونوليث كابيتال",
        sector: "صندوق بنية تحتية",
        year: "٢٠٢٦",
        metric: "€٤٨٠M أصول مدارة",
        palette: ["#1e1e1e", "#767672", "#e8e8e5"],
        shape: "monolith",
        summary: "لغة بصرية معمارية وتقارير سنوية تفاعلية وبوابة مستثمرين واضحة.",
      },
      {
        id: "forma-ai",
        client: "فورما روبوتيكس",
        sector: "ذكاء اصطناعي صناعي",
        year: "٢٠٢٦",
        metric: "٣.٢× سرعة الإطلاق",
        palette: ["#121212", "#d8d8d4", "#ff4d2e"],
        shape: "grid",
        summary: "توحيد الهوية الصناعية من الهيكل المعدني حتى منصة الويب والوثائق.",
      },
      {
        id: "solstice-arch",
        client: "سولستيس للعمارة",
        sector: "عمارة معاصرة — بوخارست",
        year: "٢٠٢٦",
        metric: "فائز Awwwards SOTD",
        palette: ["#1e1e1e", "#a8a8a6", "#f7f5f0"],
        shape: "prism",
        summary: "أرشيف معماري بشبكة تقاطعات سويسرية وانتقالات فورية.",
      },
    ],
    disciplines: [
      { code: "01", name: "معمارية الهوية ونظام العلامة", detail: "الشعار، الشبكة السويسرية، لوحة الألوان المعايرة وأنظمة الخطوط." },
      { code: "02", name: "تطوير مواقع Next.js الرائدة", detail: "هندسة App Router بأداء كامل وتفاصيل تيبوغرافية متقنة." },
      { code: "03", name: "لغة الحركة والتفاعل الدقيق", detail: "منحنيات حركة هادفة مع استجابة لمسية وصوتية متزنة." },
    ],
    footerLeft: "بيسلاين أتيليه · أنظمة الهوية البصرية والهندسة الرقمية",
    footerRight: "رمادي حجري #C8C8C6 · شبكة تقاطعات ٢×٢ وكانفاس حيّ",
  },
};

export function SwissBaselineView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = EASTERN_EDITIONS["swiss-baseline"];
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useFlagshipScroll(rootRef);

  const playClick = useCallback(
    (freq = 520) => {
      if (!soundEnabled || typeof window === "undefined") return;
      try {
        const AudioCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!audioCtxRef.current) audioCtxRef.current = new AudioCtor();
        const ctx = audioCtxRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.42, ctx.currentTime + 0.065);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.075);
      } catch {
        // Ignore audio autoplay constraints
      }
    },
    [soundEnabled],
  );

  const activeCase = copy.cases[activeCaseIdx] ?? copy.cases[0];
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  // Live Swiss kinetic poster Canvas inside the right quadrant
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let mx = 0.5;
    let my = 0.5;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mx = (e.clientX - rect.left) / Math.max(1, rect.width);
      my = (e.clientY - rect.top) / Math.max(1, rect.height);
    };
    canvas.addEventListener("pointermove", onMove);

    const draw = (now: number) => {
      const t = (now - start) * 0.001;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const [dark, mid, light] = activeCase.palette;

      ctx.fillStyle = dark;
      ctx.fillRect(0, 0, w, h);

      // Architectural hairlines
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.lineWidth = 1;
      for (let i = 1; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo((w / 4) * i, 0);
        ctx.lineTo((w / 4) * i, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, (h / 4) * i);
        ctx.lineTo(w, (h / 4) * i);
        ctx.stroke();
      }

      const cx = w * (0.5 + (mx - 0.5) * 0.14);
      const cy = h * (0.5 + (my - 0.5) * 0.14);

      if (activeCase.shape === "rings") {
        for (let i = 0; i < 6; i++) {
          const r = Math.min(w, h) * (0.1 + i * 0.068) + Math.sin(t * 1.4 + i * 0.7) * 6;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(t + i) * 8, cy + Math.sin(t + i) * 6, Math.max(8, r), 0, Math.PI * 2);
          ctx.strokeStyle = i === 2 ? light : mid;
          ctx.lineWidth = i === 2 ? 2.5 : 1.2;
          ctx.stroke();
        }
      } else if (activeCase.shape === "monolith") {
        const cols = 7;
        const barW = (w * 0.64) / cols;
        for (let i = 0; i < cols; i++) {
          const bh = h * (0.28 + 0.36 * (0.5 + 0.5 * Math.sin(t * 1.6 + i * 0.55 + mx * 3)));
          ctx.fillStyle = i % 2 === 0 ? light : mid;
          ctx.fillRect(w * 0.18 + i * barW + 4, h * 0.8 - bh, barW - 8, bh);
        }
      } else if (activeCase.shape === "grid") {
        const rows = 5;
        const cols = 7;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = w * (0.14 + (c / (cols - 1)) * 0.72);
            const y = h * (0.2 + (r / (rows - 1)) * 0.6);
            const d = Math.hypot(x - cx, y - cy);
            const sz = Math.max(4, 18 - d * 0.055 + Math.sin(t * 2 + r + c) * 3);
            ctx.fillStyle = d < 95 ? light : mid;
            ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
          }
        }
      } else {
        ctx.save();
        ctx.translate(cx, cy);
        for (let i = 0; i < 8; i++) {
          ctx.rotate(t * 0.08 + Math.PI / 8);
          const side = Math.min(w, h) * (0.18 + i * 0.048);
          ctx.strokeStyle = i % 2 === 0 ? light : mid;
          ctx.lineWidth = 1.4;
          ctx.strokeRect(-side / 2, -side / 2, side, side);
        }
        ctx.restore();
      }

      // Crosshair marker at pointer focus
      ctx.strokeStyle = light;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy);
      ctx.lineTo(cx + 10, cy);
      ctx.moveTo(cx, cy - 10);
      ctx.lineTo(cx, cy + 10);
      ctx.stroke();

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onMove);
    };
  }, [activeCase]);

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[#c8c8c6] text-[#1e1e1e] font-sans-body selection:bg-[#1e1e1e] selection:text-[#f4f4f2]"
    >
      <TopNav
        brand={copy.brand}
        world="swiss-baseline"
        ctaLabel={copy.ctaNav}
        ctaHref="#systems"
        accentClass={meta.navAccentBtn}
      />

      {/* Full-viewport 2x2 Swiss Crosshair Grid Hero */}
      <section className="relative pt-24 sm:pt-28">
        <div className="mx-auto max-w-[1440px] border-t border-[#a8a8a6]">
          <div className="relative grid grid-cols-1 lg:grid-cols-2">
            {/* Center Swiss Crosshair '+' */}
            <span
              aria-hidden="true"
              className="pointer-events-none hidden lg:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 h-7 w-7 text-[#1e1e1e] font-mono-telemetry text-lg leading-none select-none"
            >
              +
            </span>

            {/* Quadrant 1: Statement + Dual Pills + Sound Toggle */}
            <div className="flex flex-col justify-between border-b border-[#a8a8a6] lg:border-e p-6 sm:p-10 lg:p-14 min-h-[380px] sm:min-h-[440px]">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono-telemetry text-xs tracking-wider text-[#5a5a58]">
                  {meta.romanIndex} / BUCHAREST · ZURICH · DUBAI
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const next = !soundEnabled;
                    setSoundEnabled(next);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1e1e1e]/25 bg-[#d4d4d2] px-3.5 py-1.5 text-xs font-medium text-[#1e1e1e] transition-transform duration-150 ease-out active:scale-[0.97] hover:bg-[#1e1e1e] hover:text-[#f4f4f2]"
                >
                  {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                  <span>{soundEnabled ? copy.soundOn : copy.soundOff}</span>
                </button>
              </div>

              <div className="mt-10 space-y-6">
                <h1 className="font-display-marine text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight leading-[1.08] text-[#1e1e1e]">
                  {copy.heroTitle}
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-[#454543]">
                  {copy.heroSub}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href="#systems"
                  onClick={() => playClick(640)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1e1e1e] px-6 py-3 text-sm font-medium text-[#f4f4f2] transition-transform duration-150 ease-out active:scale-[0.97] hover:bg-[#333330]"
                >
                  <span>{copy.ctaPrimary}</span>
                  <ArrowIcon className="h-4 w-4" />
                </a>
                <a
                  href="#disciplines"
                  onClick={() => playClick(460)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1e1e1e]/30 bg-transparent px-6 py-3 text-sm font-medium text-[#1e1e1e] transition-transform duration-150 ease-out active:scale-[0.97] hover:bg-[#1e1e1e] hover:text-[#f4f4f2]"
                >
                  <span>{copy.ctaSecondary}</span>
                </a>
              </div>
            </div>

            {/* Quadrant 2: Architectural Still + Live Kinetic Identity Frame */}
            <div className="relative border-b border-[#a8a8a6] bg-[#d4d4d2] p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="relative overflow-hidden border border-[#1e1e1e]/15 bg-[#1e1e1e] aspect-[16/10]">
                <img
                  src={resolveAssetUrl("/images/eastern/baseline_brand.jpg")}
                  alt={copy.brand}
                  className="h-full w-full object-cover opacity-92 transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute bottom-3 start-3 rounded-full bg-[#1e1e1e]/86 px-3.5 py-1 text-[11px] font-mono-telemetry text-[#f4f4f2] backdrop-blur-sm">
                  SYS · 2026 MONOGRAPH
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-[#a8a8a6] pt-4 text-xs text-[#4a4a48]">
                <span>{activeCase.client}</span>
                <span className="font-mono-telemetry">{activeCase.metric}</span>
              </div>
            </div>

            {/* Quadrant 3: Oversized Editorial Serif KPI Metrics */}
            <div className="border-b border-[#a8a8a6] lg:border-e p-6 sm:p-10 lg:p-14 grid grid-cols-1 sm:grid-cols-3 gap-8">
              {copy.metrics.map((m) => (
                <div key={m.value} className="space-y-2">
                  <div dir="ltr" className="inline-block font-serif-editorial text-5xl sm:text-6xl font-medium tracking-tight text-[#1e1e1e] leading-none">
                    {m.value}
                  </div>
                  <p className="text-xs leading-relaxed text-[#4f4f4d]">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Quadrant 4: Founder Thesis */}
            <div className="border-b border-[#a8a8a6] p-6 sm:p-10 lg:p-14 flex items-center">
              <p className="text-lg sm:text-xl leading-relaxed text-[#1e1e1e] max-w-xl">
                {copy.thesis}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Identity Systems + Live Kinetic Poster Canvas */}
      <section id="systems" className="mx-auto max-w-[1440px] border-b border-[#a8a8a6]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-e border-[#a8a8a6] p-6 sm:p-10 lg:p-12 space-y-6">
            <h2 className="text-sm font-mono-telemetry tracking-wider text-[#5a5a58]">
              {copy.systemHeading}
            </h2>
            <div className="divide-y divide-[#a8a8a6] border-y border-[#a8a8a6]">
              {copy.cases.map((item, idx) => {
                const selected = idx === activeCaseIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveCaseIdx(idx);
                      playClick(420 + idx * 80);
                    }}
                    className={`w-full text-start py-5 px-4 transition-colors duration-200 flex items-center justify-between gap-4 ${
                      selected
                        ? "bg-[#1e1e1e] text-[#f4f4f2]"
                        : "bg-transparent text-[#1e1e1e] hover:bg-[#d4d4d2]"
                    }`}
                  >
                    <div>
                      <div className="text-lg font-semibold">{item.client}</div>
                      <div className={`text-xs mt-1 ${selected ? "text-[#c8c8c6]" : "text-[#5a5a58]"}`}>
                        {item.sector}
                      </div>
                    </div>
                    <span className="font-mono-telemetry text-xs">{item.year}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-sm leading-relaxed text-[#3e3e3c]">{activeCase.summary}</p>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 bg-[#d4d4d2] flex flex-col justify-between gap-5">
            <div className="relative w-full aspect-[16/10] overflow-hidden border border-[#1e1e1e]/20 bg-[#1e1e1e]">
              <canvas ref={canvasRef} className="h-full w-full block cursor-crosshair" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono-telemetry text-[#454543]">
              <span>ACTIVE SYSTEM: {activeCase.client.toUpperCase()}</span>
              <span>{activeCase.metric}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Disciplines Band */}
      <section id="disciplines" className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#a8a8a6] rtl:md:divide-x-reverse">
          {copy.disciplines.map((d) => (
            <div key={d.code} className="p-6 sm:p-10 space-y-4">
              <span className="font-serif-editorial text-3xl text-[#1e1e1e]">{d.code}</span>
              <h3 className="text-xl font-semibold text-[#1e1e1e]">{d.name}</h3>
              <p className="text-sm leading-relaxed text-[#4b4b49]">{d.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#a8a8a6] px-6 py-8 text-xs text-[#4b4b49]">
        <div className="mx-auto max-w-[1440px] flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
