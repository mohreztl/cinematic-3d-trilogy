"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_WAVE2_EDITIONS } from "@/i18n/easternWave2Meta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import type { Locale } from "@/i18n/types";

interface AwakeCopy {
  brand: string;
  ctaNav: string;
  cityWeather: string;
  heroLines: [string, string, string];
  heroSub: string;
  servicesHeading: string;
  services: Array<{ num: string; name: string; desc: string; stack: string }>;
  builderPrompt: string;
  options: string[];
  builderConfirm: string;
  builderDone: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, AwakeCopy> = {
  fa: {
    brand: "اِوِیک کینتیک",
    ctaNav: "شروع همکاری",
    cityWeather: "WARSAW · 0°C",
    heroLines: ["ما وب‌سایت‌هایی", "می‌سازیم که", "در ذهن می‌مانند."],
    heroSub:
      "الهام‌گرفته از Awake Agency ورشو؛ بوم سفید سرد (#F2F2F3)، تایپوگرافی پهن Syne، خطوط هندسی بزیه واکنش‌پذیر به ماوس و انتخابگر تعاملی نیاز پروژه.",
    servicesHeading: "تخصص‌های اصلی (۰۱ — ۰۴)",
    services: [
      { num: "01", name: "وب‌سایت‌های پرچم‌دار Next.js", desc: "ساخت تجربه‌های سریع با App Router، اسکرول روان Lenis و سئوی کامل.", stack: "Next.js · TypeScript · Vercel" },
      { num: "02", name: "کارگردانی حرکت و WebGL", desc: "انیمیشن‌های هدفمند GSAP و گرافیک سه‌بعدی سبک برای تمایز برند.", stack: "Three.js · GSAP · Shaders" },
      { num: "03", name: "معماری هویت و دیزاین سیستم", desc: "ساخت زبان بصری یکپارچه، توکن‌های رنگ و کامپوننت‌های مقیاس‌پذیر.", stack: "Figma · Design Tokens" },
      { num: "04", name: "هدلس CMS و مدیریت محتوا", desc: "اتصال تمیز به Sanity یا Strapi برای ویرایش فوری توسط تیم مارکتینگ.", stack: "Sanity · Headless API" },
    ],
    builderPrompt: "من نیاز دارم به:",
    options: ["طراحی وب پرچم‌دار", "توسعه Next.js و ۳D", "هویت برند", "دیزاین سیستم"],
    builderConfirm: "ثبت اولویت بریف",
    builderDone: "پکیج پیشنهادی شما آماده شد — تیم ورشو در ۲۴ ساعت پاسخ می‌دهد.",
    footerLeft: "اِوِیک کینتیک · استودیوی دیجیتال ورشو",
    footerRight: "Neo-Swiss #F2F2F3 · Live Bezier Geometry Canvas",
  },
  en: {
    brand: "Awake Kinetic",
    ctaNav: "get in touch.",
    cityWeather: "WARSAW · 0°C",
    heroLines: ["We build", "websites people", "remember."],
    heroSub:
      "Inspired by Warsaw's Awake Agency Honorable Mention—cool off-white (#F2F2F3), bold staggered Syne display type, live interactive Bezier construction curves, and a kinetic scope selector.",
    servicesHeading: "Core Capabilities (01 — 04)",
    services: [
      { num: "01", name: "Flagship Next.js Engineering", desc: "App Router architecture paired with Lenis smooth scroll and sub-second transitions.", stack: "Next.js · TypeScript · Vercel" },
      { num: "02", name: "Creative Motion & WebGL", desc: "Tactile GSAP choreography and custom vector/3D canvases built for 60 FPS.", stack: "Three.js · GSAP · Canvas" },
      { num: "03", name: "Identity & Design Systems", desc: "Neo-Swiss visual systems, typographic hierarchies, and durable component tokens.", stack: "Figma · Tokens" },
      { num: "04", name: "Headless Sanity CMS", desc: "Structured editorial workflows letting your team ship pages without developer bottlenecks.", stack: "Sanity · GROQ" },
    ],
    builderPrompt: "I need:",
    options: ["web design", "next.js development", "branding", "3d motion"],
    builderConfirm: "next",
    builderDone: "Scope locked — Warsaw studio lead will send your sprint outline within 24h.",
    footerLeft: "Awake Kinetic · Creative Digital Studio in Warsaw",
    footerRight: "Neo-Swiss #F2F2F3 · Reactive Bezier Construction Canvas",
  },
  ar: {
    brand: "أويك كينتيك",
    ctaNav: "تواصل معنا",
    cityWeather: "WARSAW · 0°C",
    heroLines: ["نصنع مواقع", "يبقى أثرها", "في الذاكرة."],
    heroSub:
      "مستوحى من Awake Agency في وارسو؛ أبيض بارد (#F2F2F3)، عناوين Syne عريضة، خطوط هندسية حية تستجيب للمؤشر ومخصّص نطاق عمل تفاعلي.",
    servicesHeading: "القدرات الأساسية (٠١ — ٠٤)",
    services: [
      { num: "01", name: "هندسة مواقع Next.js الرائدة", desc: "بنية App Router حديثة مع انتقالات فائقة السلاسة وأداء متكامل.", stack: "Next.js · TypeScript" },
      { num: "02", name: "الحركة الإبداعية و WebGL", desc: "مؤثرات GSAP ورسومات تفاعلية خفيفة تمنح علامتك حضوراً فورياً.", stack: "Three.js · GSAP" },
      { num: "03", name: "الهوية وأنظمة التصميم", desc: "أنظمة بصرية سويسرية ومكونات قابلة للتوسع لفرق المنتجات.", stack: "Figma · Tokens" },
      { num: "04", name: "أنظمة إدارة محتوى مرنة", desc: "ربط متقن مع Sanity للنشر السريع دون تعقيد تقني.", stack: "Sanity CMS" },
    ],
    builderPrompt: "أحتاج إلى:",
    options: ["تصميم موقع رائد", "تطوير Next.js", "هوية بصرية", "حركة 3D"],
    builderConfirm: "التالي",
    builderDone: "تم تأكيد اختياراتك — سيتواصل فريقنا خلال ٢٤ ساعة بخطة العمل.",
    footerLeft: "أويك كينتيك · استوديو رقمي إبداعي في وارسو",
    footerRight: "أبيض سويسري #F2F2F3 · كانفاس خطوط بيزييه حيّ",
  },
};

export function AwakeKineticView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = EASTERN_WAVE2_EDITIONS["awake-kinetic"];
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [openIdx, setOpenIdx] = useState(0);
  const [selectedScopes, setSelectedScopes] = useState<string[]>([copy.options[0]]);
  const [submitted, setSubmitted] = useState(false);
  const [warsawTime, setWarsawTime] = useState("10:00");

  useFlagshipScroll(rootRef);
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    const update = () => {
      try {
        setWarsawTime(
          new Intl.DateTimeFormat("en-GB", {
            timeZone: "Europe/Warsaw",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date()),
        );
      } catch {
        setWarsawTime("10:00");
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  // Interactive Bezier construction-line geometry canvas behind hero
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let mx = 0.55;
    let my = 0.45;
    const start = performance.now();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(r.width * dpr));
      canvas.height = Math.max(1, Math.floor(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = (e.clientX - r.left) / Math.max(1, r.width);
      my = (e.clientY - r.top) / Math.max(1, r.height);
    };
    window.addEventListener("pointermove", onMove);

    const draw = (now: number) => {
      const t = (now - start) * 0.001;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w * mx;
      const cy = h * my;

      // 7 sweeping Bezier architectural construction curves
      for (let i = 0; i < 7; i++) {
        const yOff = (i - 3) * 48;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.5 + yOff);
        ctx.bezierCurveTo(
          w * 0.3,
          cy + Math.sin(t + i) * 70,
          w * 0.7,
          h - cy + Math.cos(t * 0.8 + i) * 70,
          w,
          h * 0.5 - yOff,
        );
        ctx.strokeStyle = i === 3 ? "rgba(20,22,26,0.22)" : "rgba(20,22,26,0.08)";
        ctx.lineWidth = i === 3 ? 1.5 : 1;
        ctx.stroke();
      }

      // Control handle nodes
      ctx.strokeStyle = "rgba(20,22,26,0.28)";
      ctx.beginPath();
      ctx.arc(cx, cy, 24 + Math.sin(t * 2) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#14161a";
      ctx.fillRect(cx - 2.5, cy - 2.5, 5, 5);

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const toggleScope = (opt: string) => {
    setSubmitted(false);
    setSelectedScopes((prev) =>
      prev.includes(opt) ? (prev.length > 1 ? prev.filter((x) => x !== opt) : prev) : [...prev, opt],
    );
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#f2f2f3] text-[#14161a] font-sans-body">
      <TopNav
        brand={copy.brand}
        world="awake-kinetic"
        ctaLabel={copy.ctaNav}
        ctaHref="#scope-builder"
        accentClass={meta.navAccentBtn}
      />

      {/* Kinetic Staggered Syne Manifesto + Bezier Geometry Canvas */}
      <section className="relative min-h-[82svh] flex flex-col justify-between pt-28 pb-16 px-6 sm:px-10 overflow-hidden border-b border-[#14161a]/12">
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

        <div className="relative z-10 mx-auto w-full max-w-6xl flex flex-wrap items-center justify-between gap-4 font-mono-telemetry text-xs text-[#5a606b]">
          <span>
            {copy.cityWeather} · {warsawTime}
          </span>
          <span>{meta.romanIndex} · NEO-SWISS MOTION</span>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl my-12 space-y-8">
          <h1
            data-hero-stagger
            className="font-display-marine text-5xl sm:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight leading-[0.98] text-[#14161a] space-y-1"
          >
            <span className="block">{copy.heroLines[0]}</span>
            <span className="block sm:ps-16 lg:ps-28">{copy.heroLines[1]}</span>
            <span className="block sm:ps-6 lg:ps-12">{copy.heroLines[2]}</span>
          </h1>
          <p data-hero-stagger className="max-w-xl text-base leading-relaxed text-[#5a606b]">
            {copy.heroSub}
          </p>
        </div>
      </section>

      {/* 01-04 Accordion Services */}
      <section className="mx-auto max-w-6xl px-6 sm:px-10 py-20 space-y-6">
        <h2 className="font-mono-telemetry text-xs tracking-widest text-[#5a606b]">{copy.servicesHeading}</h2>
        <div className="divide-y divide-[#14161a]/14 border-y border-[#14161a]/14">
          {copy.services.map((s, idx) => {
            const isOpen = idx === openIdx;
            return (
              <div key={s.num} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(idx)}
                  className="w-full flex items-center justify-between gap-4 text-start"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono-telemetry text-xs text-[#5a606b]">{s.num}</span>
                    <span className="font-display-marine text-2xl sm:text-3xl font-bold text-[#14161a]">
                      {s.name}
                    </span>
                  </div>
                  <span className="font-mono-telemetry text-xl text-[#14161a]">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div className="mt-4 ps-10 flex flex-wrap items-center justify-between gap-4">
                    <p className="max-w-xl text-sm leading-relaxed text-[#5a606b]">{s.desc}</p>
                    <span className="rounded-full border border-[#14161a]/20 bg-white px-3.5 py-1 font-mono-telemetry text-xs">
                      {s.stack}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive "I need..." Scope Selector */}
      <section id="scope-builder" className="mx-auto max-w-6xl px-6 sm:px-10 pb-20">
        <div className="rounded-3xl border border-[#14161a]/15 bg-white p-8 sm:p-12 space-y-6">
          <div className="font-display-marine text-3xl sm:text-5xl font-bold text-[#14161a]">
            {copy.builderPrompt}
          </div>
          <div className="flex flex-wrap gap-3">
            {copy.options.map((opt) => {
              const active = selectedScopes.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleScope(opt)}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-transform duration-150 active:scale-[0.97] ${
                    active
                      ? "border-[#14161a] bg-[#14161a] text-white"
                      : "border-[#14161a]/25 bg-[#f2f2f3] text-[#14161a] hover:border-[#14161a]"
                  }`}
                >
                  {active && <Check className="h-4 w-4" />}
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#14161a] px-7 py-3.5 text-sm font-semibold text-white transition-transform active:scale-[0.97] hover:bg-[#32363e]"
            >
              <span>{copy.builderConfirm}</span>
              <ArrowIcon className="h-4 w-4" />
            </button>
            {submitted && (
              <span className="text-sm font-medium text-[#14161a]">{copy.builderDone}</span>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#14161a]/12 px-6 py-8 text-xs text-[#5a606b]">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
