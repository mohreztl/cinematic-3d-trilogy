"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Layers, Printer, Sparkles } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EXPERIMENTAL_EDITIONS } from "@/i18n/experimentalMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface InkCombo {
  id: string;
  label: string;
  inkA: string;
  inkB: string;
  paper: string;
  badgeText: string;
}

interface ZineCopy {
  brand: string;
  ctaNav: string;
  editionStamp: string;
  heroTitle: string;
  heroSub: string;
  ctaPrimary: string;
  studioHeading: string;
  studioLead: string;
  offsetLabel: string;
  halftoneLabel: string;
  posterWordLabel: string;
  defaultPosterWord: string;
  inkLabel: string;
  printBtn: string;
  printedMsg: (n: number) => string;
  platesHeading: string;
  plates: Array<{ kind: "rings" | "steps"; code: string; title: string; detail: string }>;
  footerLeft: string;
  footerRight: string;
  combos: InkCombo[];
}

const COPY: Record<Locale, ZineCopy> = {
  fa: {
    brand: "کینتیکا پرینت",
    ctaNav: "سفارش تیراژ",
    editionStamp: "نسخهٔ محدود ۲۵۰ عددی · چاپ سویا",
    heroTitle: "جوهرِ ناتراز، کاغذِ کاهی و پوسترهای بی‌تعارف.",
    heroSub:
      "کارگاه چاپ ریسوگراف و زین‌های گرافیکی با جوهرهای فلورسنت گیاهی؛ جایی که خطای میلی‌متری رجیستر، امضای زندهٔ هر نسخه است.",
    ctaPrimary: "آزمایش رجیستر زندهٔ چاپ",
    studioHeading: "میز تست زندهٔ خطای رجیستر ریسوگراف",
    studioLead:
      "مقدار جابه‌جایی درام جوهر را بلغزانید، ترکیب رنگ سویا را عوض کنید و تیتر دلخواهتان را روی پوستر زنده چاپ کنید.",
    offsetLabel: "میزان خطای رجیستر (جابه‌جایی لایهٔ جوهر)",
    halftoneLabel: "بافت ترامِ هافتون",
    posterWordLabel: "تیتر روی پوستر زنده",
    defaultPosterWord: "ریسو ۲۰۲۶",
    inkLabel: "ترکیب دو درام جوهر سویا",
    printBtn: "اجرای یک برگ چاپ آزمایشی",
    printedMsg: (n) => `برگ شماره #${String(n).padStart(3, "0")} از درام ریسوگراف خارج شد.`,
    platesHeading: "آرشیو استودیو و ماشین چاپ",
    plates: [
      {
        kind: "rings",
        code: "DRUM 01 / COBALT + ACID",
        title: "درام‌های جوهر سویای ژاپنی",
        detail: "چاپ سرد بدون حرارت روی کاغذ کتان ۱۶۰ گرمی با غلظت رنگ فلورسنت و خطای رجیستر زنده.",
      },
      {
        kind: "steps",
        code: "WALL 02 / BERLIN EDITION",
        title: "سری پوسترهای هندسی شماره‌گذاری‌شده",
        detail: "تمام پوسترها به صورت دستی شماره‌گذاری و با مهر خشک کارگاه ثبت می‌شوند.",
      },
    ],
    footerLeft: "کینتیکا پرینت · آتلیهٔ ریسوگراف و نشریات گرافیکی",
    footerRight: "چاپ ۲ رنگ زنده با افکت mix-blend-multiply",
    combos: [
      { id: "cobalt-acid", label: "کبالت + زرد اسیدی", inkA: "#0d25b8", inkB: "#e8ff52", paper: "#f7f4ea", badgeText: "#0d25b8" },
      { id: "pink-cobalt", label: "سرخابی + آبی ریسو", inkA: "#ff1e6e", inkB: "#0d25b8", paper: "#faf6ed", badgeText: "#ff1e6e" },
      { id: "acid-ink", label: "سیاه + زرد فلورسنت", inkA: "#121212", inkB: "#e8ff52", paper: "#f2efe4", badgeText: "#121212" },
      { id: "teal-pink", label: "فیروزه‌ای + سرخابی", inkA: "#009e8c", inkB: "#ff1e6e", paper: "#f7f4ea", badgeText: "#009e8c" },
    ],
  },
  en: {
    brand: "Kinetika Press",
    ctaNav: "Commission Run",
    editionStamp: "EDITION OF 250 · SOY-INK RISO",
    heroTitle: "Misregistered Ink, Raw Stock & Loud Posters.",
    heroSub:
      "An independent Risograph zine press and poster foundry where tactile halftone grain and millimeter ink drift make every sheet one-of-a-kind.",
    ctaPrimary: "Test Live Ink Registration",
    studioHeading: "Live Risograph Ink-Offset Press Table",
    studioLead:
      "Scrub the soy-ink drum misregistration slider, switch two-drum ink pairs, and stamp your own headline live onto the print proof.",
    offsetLabel: "Drum Misregistration Offset",
    halftoneLabel: "Halftone Dot Screen",
    posterWordLabel: "Live Proof Headline",
    defaultPosterWord: "RISO 2026",
    inkLabel: "Two-Drum Soy Ink Pairing",
    printBtn: "Pull Test Sheet From Press",
    printedMsg: (n) => `Proof sheet #${String(n).padStart(3, "0")} pulled off the drum.`,
    platesHeading: "Press Room & Wall Archive",
    plates: [
      {
        kind: "rings",
        code: "DRUM 01 / COBALT + ACID",
        title: "Cold-Process Soy Ink Drums",
        detail: "Zero-heat stencil duplication onto toothy 160gsm uncoated cotton rag with live ink shift.",
      },
      {
        kind: "steps",
        code: "WALL 02 / BERLIN EDITION",
        title: "Numbered Collector Print Runs",
        detail: "Every edition is hand-numbered, blind-embossed, and archived in flat steel drawers.",
      },
    ],
    footerLeft: "Kinetika Press · Independent Risograph & Poster Foundry",
    footerRight: "Live dual-drum overprint registration simulator",
    combos: [
      { id: "cobalt-acid", label: "Cobalt + Acid", inkA: "#0d25b8", inkB: "#e8ff52", paper: "#f7f4ea", badgeText: "#0d25b8" },
      { id: "pink-cobalt", label: "Fluo Pink + Cobalt", inkA: "#ff1e6e", inkB: "#0d25b8", paper: "#faf6ed", badgeText: "#ff1e6e" },
      { id: "acid-ink", label: "Carbon + Acid", inkA: "#121212", inkB: "#e8ff52", paper: "#f2efe4", badgeText: "#121212" },
      { id: "teal-pink", label: "Teal + Fluo Pink", inkA: "#009e8c", inkB: "#ff1e6e", paper: "#f7f4ea", badgeText: "#009e8c" },
    ],
  },
  ar: {
    brand: "كينيتيكا برس",
    ctaNav: "طلب طباعة",
    editionStamp: "إصدار محدود ٢٥٠ نسخة · حبر نباتي",
    heroTitle: "حبرٌ مزاح، ورقٌ خام وملصقاتٌ بلا مساومة.",
    heroSub:
      "مطبعة ريسوغراف مستقلة لإصدار الملصقات والمجلات الفنية؛ حيث تمنح إزاحة طبقات الحبر وملمس النقاط كل نسخة هوية فريدة.",
    ctaPrimary: "جرّب محاكي إزاحة الحبر",
    studioHeading: "طاولة اختبار إزاحة حبر الريسوغراف الحيّة",
    studioLead:
      "حرّك شريط إزاحة أسطوانة الحبر، بدّل ثنائيات الألوان، واكتب عنوانك الخاص لطباعة بروفة فورية.",
    offsetLabel: "مقدار إزاحة طبقات الحبر",
    halftoneLabel: "شبكة نقاط هافتون",
    posterWordLabel: "عنوان الملصق الحي",
    defaultPosterWord: "ريسو ٢٠٢٦",
    inkLabel: "ثنائية أسطوانات الحبر النباتي",
    printBtn: "سحب نسخة اختبار من المطبعة",
    printedMsg: (n) => `تم سحب البروفة رقم #${String(n).padStart(3, "0")} بنجاح.`,
    platesHeading: "ورشة الطباعة وجدار الأرشيف",
    plates: [
      {
        kind: "rings",
        code: "DRUM 01 / COBALT + ACID",
        title: "أسطوانات الحبر النباتي اليابانية",
        detail: "طباعة باردة على ورق قطني ١٦٠ غرام بألوان فلورسنت وإزاحة حبر حيّة.",
      },
      {
        kind: "steps",
        code: "WALL 02 / BERLIN EDITION",
        title: "سلسلة الملصقات الهندسية المرقّمة",
        detail: "كل إصدار مرقّم ومختوم بختم الورشة الجاف ومحفوظ في أدراج الأرشيف.",
      },
    ],
    footerLeft: "كينيتيكا برس · ورشة ملصقات ريسوغراف مستقلة",
    footerRight: "محاكي إزاحة طبقات الطباعة المباشر",
    combos: [
      { id: "cobalt-acid", label: "كوبالت + أصفر حمضي", inkA: "#0d25b8", inkB: "#e8ff52", paper: "#f7f4ea", badgeText: "#0d25b8" },
      { id: "pink-cobalt", label: "فوشيا + كوبالت", inkA: "#ff1e6e", inkB: "#0d25b8", paper: "#faf6ed", badgeText: "#ff1e6e" },
      { id: "acid-ink", label: "أسود + أصفر حمضي", inkA: "#121212", inkB: "#e8ff52", paper: "#f2efe4", badgeText: "#121212" },
      { id: "teal-pink", label: "فيروزي + فوشيا", inkA: "#009e8c", inkB: "#ff1e6e", paper: "#f7f4ea", badgeText: "#009e8c" },
    ],
  },
};

export function KineticZineView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = EXPERIMENTAL_EDITIONS["kinetic-zine"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [offsetPx, setOffsetPx] = useState(6);
  const [halftone, setHalftone] = useState(true);
  const [comboIdx, setComboIdx] = useState(0);
  const [customTitle, setCustomTitle] = useState<string | null>(null);
  const [pullCount, setPullCount] = useState(42);

  const combo = copy.combos[comboIdx] ?? copy.combos[0];
  const activeHeadline = customTitle !== null ? customTitle : copy.defaultPosterWord;
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-kinetic-zine min-h-screen bg-[#f7f4ea] font-sans-body text-[#121212] selection:bg-[#e8ff52]"
      style={{
        backgroundImage: halftone
          ? "radial-gradient(rgba(13,37,184,0.12) 1px, transparent 0)"
          : "none",
        backgroundSize: "14px 14px",
      }}
    >
      <TopNav
        brand={copy.brand}
        world="kinetic-zine"
        ctaLabel={copy.ctaNav}
        ctaHref="#riso-lab"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. RISOGRAPH STREET-ZINE ASYMMETRIC HERO WITH LIVE MISREGISTERED LAYERS */}
      <section className="mx-auto max-w-[1440px] px-4 pb-12 pt-24 sm:px-8 sm:pt-28">
        <div className="grid grid-cols-1 border-2 border-[#121212] bg-[#f7f4ea] shadow-[8px_8px_0px_#121212] lg:grid-cols-12">
          {/* Left/Right Poster Copy Chamber */}
          <div className="flex flex-col justify-between border-b-2 border-[#121212] p-6 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-e-2">
            <div>
              <div className="inline-block -rotate-2 border-2 border-[#121212] bg-[#e8ff52] px-3 py-1 font-mono-telemetry text-[11px] font-bold text-[#121212] shadow-[3px_3px_0px_#121212]">
                {copy.editionStamp}
              </div>

              <h1
                data-hero-stagger
                className="mt-7 font-display-marine marine-leading text-[clamp(2.4rem,4.6vw,4.4rem)] font-black text-[#121212]"
              >
                {copy.heroTitle}
              </h1>

              <p data-hero-stagger className="mt-5 max-w-md text-sm leading-relaxed text-[#2c2b28] sm:text-base">
                {copy.heroSub}
              </p>
            </div>

            <div data-hero-stagger className="mt-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {copy.combos.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setComboIdx(idx)}
                    className={cn(
                      "inline-flex items-center gap-2 border-2 border-[#121212] px-3 py-1.5 text-xs font-bold transition-transform active:scale-[0.97]",
                      comboIdx === idx
                        ? "bg-[#121212] text-[#e8ff52] shadow-[3px_3px_0px_#ff1e6e]"
                        : "bg-white text-[#121212] hover:bg-[#e8ff52]",
                    )}
                  >
                    <span className="h-3 w-3 rounded-full border border-[#121212]" style={{ backgroundColor: c.inkA }} />
                    <span className="h-3 w-3 rounded-full border border-[#121212]" style={{ backgroundColor: c.inkB }} />
                    <span>{c.label}</span>
                  </button>
                ))}
              </div>

              <a
                href="#riso-lab"
                className="inline-flex w-full items-center justify-between border-2 border-[#121212] bg-[#0d25b8] px-5 py-3.5 text-sm font-bold text-[#e8ff52] shadow-[4px_4px_0px_#121212] transition hover:bg-[#ff1e6e] hover:text-white active:scale-[0.98]"
              >
                <span>{copy.ctaPrimary}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Monumental Risograph Plate with Real-Time Registration Offset Overlay */}
          <div className="relative overflow-hidden bg-[#0d25b8] p-4 sm:p-6 lg:col-span-7">
            <div className="relative h-full min-h-[360px] overflow-hidden border-2 border-[#121212] bg-[#f7f4ea]">
              {/* Shifted Drum B ghost layer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mix-blend-multiply transition-transform duration-150"
                style={{
                  backgroundColor: combo.inkB,
                  opacity: 0.24,
                  transform: `translate(${offsetPx}px, ${offsetPx * 0.65}px)`,
                }}
              />
              <img
                src={resolveAssetUrl("/art/kinetic-zine/zine-hero.webp")}
                alt={copy.brand}
                className="h-full max-h-[540px] w-full object-cover transition-transform duration-150"
                style={{
                  transform: `translate(${-offsetPx * 0.35}px, ${-offsetPx * 0.25}px) scale(1.04)`,
                }}
              />
              {/* Floating Riso Proof Stamp */}
              <div
                className="absolute bottom-4 start-4 border-2 border-[#121212] px-4 py-2 font-mono-telemetry text-xs font-bold shadow-[4px_4px_0px_#121212]"
                style={{ backgroundColor: combo.inkB, color: "#121212" }}
              >
                <span dir="ltr">OFFSET +{offsetPx}px · DRUM A/B ACTIVE</span>
              </div>
              <div
                className="absolute end-4 top-4 rotate-3 border-2 border-[#121212] px-3 py-1 font-mono-telemetry text-[11px] font-bold text-white shadow-[3px_3px_0px_#121212]"
                style={{ backgroundColor: combo.inkA }}
              >
                <span dir="ltr">PRINT #{String(pullCount).padStart(3, "0")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE LIVE RISOGRAPH POSTER COMPOSER & MISREGISTRATION LAB */}
      <section id="riso-lab" className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-2 border-[#121212] bg-white p-6 shadow-[8px_8px_0px_#0d25b8] sm:p-10 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2 border-2 border-[#121212] bg-[#ff1e6e] px-3 py-1 text-xs font-bold text-white">
              <Layers className="h-3.5 w-3.5" />
              <span>RISOGRAPH DRUM SIMULATOR</span>
            </div>
            <h2 className="font-display-marine marine-leading text-3xl font-black text-[#121212] sm:text-4xl">
              {copy.studioHeading}
            </h2>
            <p className="text-sm leading-relaxed text-[#383632]">{copy.studioLead}</p>

            {/* Offset Slider */}
            <div className="space-y-2 border-2 border-[#121212] bg-[#f7f4ea] p-4">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{copy.offsetLabel}</span>
                <span dir="ltr" className="bg-[#121212] px-2 py-0.5 font-mono-telemetry text-[#e8ff52]">
                  {offsetPx} px
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={16}
                step={1}
                value={offsetPx}
                onChange={(e) => setOffsetPx(Number(e.target.value))}
                className="w-full accent-[#0d25b8]"
              />
            </div>

            {/* Custom Headline Input */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#121212]">
                {copy.posterWordLabel}
              </label>
              <input
                type="text"
                maxLength={22}
                value={activeHeadline}
                onChange={(e) => setCustomTitle(e.target.value)}
                className="w-full border-2 border-[#121212] bg-[#f7f4ea] px-4 py-2.5 font-display-marine text-base font-bold text-[#121212] focus:border-[#ff1e6e] focus:outline-none"
              />
            </div>

            {/* Halftone toggle + Print Action */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setHalftone((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-2 border-2 border-[#121212] px-4 py-2.5 text-xs font-bold transition active:scale-[0.97]",
                  halftone ? "bg-[#e8ff52] text-[#121212]" : "bg-white text-[#121212]",
                )}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{copy.halftoneLabel}: {halftone ? "ON" : "OFF"}</span>
              </button>

              <button
                type="button"
                onClick={() => setPullCount((n) => n + 1)}
                className="inline-flex flex-1 items-center justify-center gap-2 border-2 border-[#121212] bg-[#121212] px-5 py-2.5 text-xs font-bold text-[#e8ff52] shadow-[4px_4px_0px_#ff1e6e] transition hover:bg-[#0d25b8] active:scale-[0.97]"
              >
                <Printer className="h-4 w-4" />
                <span>{copy.printBtn}</span>
              </button>
            </div>

            <p className="font-mono-telemetry text-xs font-semibold text-[#0d25b8]">
              {copy.printedMsg(pullCount)}
            </p>
          </div>

          {/* Live Interactive Dual-Drum Proof Canvas */}
          <div className="lg:col-span-7">
            <div
              className="relative flex min-h-[380px] flex-col justify-between overflow-hidden border-2 border-[#121212] p-8 sm:p-12"
              style={{
                backgroundColor: combo.paper,
                backgroundImage: halftone
                  ? `radial-gradient(${combo.inkA}33 1.3px, transparent 0)`
                  : "none",
                backgroundSize: "10px 10px",
              }}
            >
              {/* Decorative Riso Geometric Shapes with Physical Ink Offset */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 220"
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="xMidYMid slice"
              >
                <circle
                  cx={285 + offsetPx * 1.4}
                  cy={95 + offsetPx * 0.9}
                  r="76"
                  fill={combo.inkB}
                  style={{ mixBlendMode: "multiply" }}
                />
                <circle
                  cx={275 - offsetPx * 0.8}
                  cy={90 - offsetPx * 0.5}
                  r="76"
                  fill={combo.inkA}
                  fillOpacity="0.82"
                  style={{ mixBlendMode: "multiply" }}
                />
                <rect
                  x={26 + offsetPx}
                  y={145 - offsetPx * 0.6}
                  width="130"
                  height="38"
                  fill={combo.inkB}
                  style={{ mixBlendMode: "multiply" }}
                />
              </svg>

              <div className="relative z-10 flex items-center justify-between font-mono-telemetry text-[11px] font-bold text-[#121212]">
                <span dir="ltr">KINETIKA PRESS · PROOF #{String(pullCount).padStart(3, "0")}</span>
                <span dir="ltr">{combo.inkA.toUpperCase()} + {combo.inkB.toUpperCase()}</span>
              </div>

              {/* Layered Misregistered Display Headline */}
              <div className="relative z-10 my-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none font-display-marine marine-leading text-[clamp(2.8rem,7vw,6.2rem)] font-black"
                  style={{
                    color: combo.inkB,
                    transform: `translate(${offsetPx}px, ${offsetPx * 0.7}px)`,
                    mixBlendMode: "multiply",
                  }}
                >
                  {activeHeadline || copy.defaultPosterWord}
                </div>
                <div
                  className="absolute inset-0 font-display-marine marine-leading text-[clamp(2.8rem,7vw,6.2rem)] font-black"
                  style={{
                    color: combo.inkA,
                    transform: `translate(${-offsetPx * 0.45}px, ${-offsetPx * 0.35}px)`,
                    mixBlendMode: "multiply",
                  }}
                >
                  {activeHeadline || copy.defaultPosterWord}
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t-2 border-[#121212] pt-3 font-mono-telemetry text-[11px] font-bold">
                <span>160GSM COTTON RAG · SOY DUPLICATOR</span>
                <span dir="ltr">SHIFT: {offsetPx}PX</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRESS ROOM & WALL ARCHIVE */}
      <section className="mx-auto max-w-[1440px] px-4 pb-16 pt-4 sm:px-8">
        <div className="mb-6 flex items-baseline justify-between border-b-2 border-[#121212] pb-3">
          <h2 className="font-display-marine text-2xl font-black sm:text-3xl">
            {copy.platesHeading}
          </h2>
          <span dir="ltr" className="font-mono-telemetry text-xs font-bold text-[#0d25b8]">
            BERLIN · KYOTO · TEHRAN
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {copy.plates.map((plate) => (
            <article
              key={plate.code}
              className="overflow-hidden border-2 border-[#121212] bg-white shadow-[6px_6px_0px_#121212]"
            >
              <div
                className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-[#121212]"
                style={{
                  backgroundColor: combo.paper,
                  backgroundImage: halftone
                    ? `radial-gradient(${combo.inkA}2b 1.2px, transparent 0)`
                    : "none",
                  backgroundSize: "10px 10px",
                }}
              >
                {plate.kind === "rings" ? (
                  <svg viewBox="0 0 640 400" className="h-full w-full">
                    <g transform={`translate(${offsetPx * 1.4}, ${offsetPx * 0.9})`} style={{ mixBlendMode: "multiply" }}>
                      {[160, 128, 96, 64, 32].map((r) => (
                        <circle key={r} cx="320" cy="200" r={r} fill="none" stroke={combo.inkB} strokeWidth="22" />
                      ))}
                      <rect x="60" y="60" width="90" height="280" fill={combo.inkB} />
                    </g>
                    <g transform={`translate(${-offsetPx * 0.8}, ${-offsetPx * 0.5})`} style={{ mixBlendMode: "multiply" }}>
                      {[150, 114, 78, 42].map((r) => (
                        <circle key={r} cx="332" cy="194" r={r} fill="none" stroke={combo.inkA} strokeWidth="14" />
                      ))}
                      <polygon points="480,70 590,330 410,330" fill={combo.inkA} fillOpacity="0.88" />
                    </g>
                  </svg>
                ) : (
                  <svg viewBox="0 0 640 400" className="h-full w-full">
                    <g transform={`translate(${offsetPx * 1.3}, ${-offsetPx * 0.7})`} style={{ mixBlendMode: "multiply" }}>
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <rect key={i} x={56 + i * 74} y={290 - i * 42} width="120" height="58" fill={combo.inkB} />
                      ))}
                    </g>
                    <g transform={`translate(${-offsetPx * 0.7}, ${offsetPx * 0.8})`} style={{ mixBlendMode: "multiply" }}>
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <rect key={i} x={72 + i * 74} y={278 - i * 42} width="120" height="58" fill={combo.inkA} fillOpacity="0.85" />
                      ))}
                      <circle cx="155" cy="120" r="56" fill="#ff1e6e" fillOpacity="0.85" />
                    </g>
                  </svg>
                )}
                <span
                  dir="ltr"
                  className="absolute bottom-3 end-3 border-2 border-[#121212] bg-[#e8ff52] px-2.5 py-0.5 font-mono-telemetry text-[10px] font-bold text-[#121212]"
                >
                  LIVE RISO PROOF · +{offsetPx}PX
                </span>
              </div>
              <div className="p-6">
                <div dir="ltr" className="font-mono-telemetry text-[11px] font-bold text-[#ff1e6e]">
                  {plate.code}
                </div>
                <h3 className="mt-2 font-display-marine text-xl font-black text-[#121212]">
                  {plate.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3a3833]">{plate.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t-2 border-[#121212] bg-[#e8ff52] px-4 py-6 text-xs font-bold text-[#121212] sm:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
