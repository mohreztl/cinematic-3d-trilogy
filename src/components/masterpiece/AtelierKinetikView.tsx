"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Cpu } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { MASTERPIECE_EDITIONS } from "@/i18n/masterpieceMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface HardwareLayer {
  code: string;
  title: string;
  spec: string;
  detail: string;
  xPct: number;
  yPct: number;
}

interface KinetikCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  heroPrice: string;
  heroSpecs: Array<{ v: string; k: string }>;
  xrayHeading: string;
  xraySub: string;
  layers: HardwareLayer[];
  detailHeading: string;
  detailBody: string;
  benchHeading: string;
  benchmarks: Array<{ label: string; kinetik: number; other: number; unit: string }>;
  orderBtn: string;
  orderDone: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, KinetikCopy> = {
  fa: {
    brand: "کینتیک ۰۱",
    ctaNav: "پیش‌سفارش سری اول",
    heroTitle: "تیتانیوم گرید ۵. هوشِ بدون صفحه.",
    heroSub:
      "دستگاه پوشیدنی هوش مصنوعی با شیشهٔ یاقوت خمیده، چرخانک مکانیکی نارنجی آنودایز و تراشهٔ عصبی محلی بدون نیاز به کلود.",
    heroCta: "کالبدشکافی لایه‌های سخت‌افزار",
    heroPrice: "$690 · Batch 01",
    heroSpecs: [
      { v: "28 g", k: "وزن کل بدنهٔ تیتانیوم" },
      { v: "42 TOPS", k: "پردازش عصبی آفلاین" },
      { v: "18 ms", k: "تأخیر پاسخ صوتی" },
      { v: "48 h", k: "شارژدهی باتری جامد" },
    ],
    xrayHeading: "بازرس تعاملی لایه‌های مهندسی",
    xraySub: "روی هر پین نارنجی در نمای انفجاری کلیک کنید تا مشخصات لایهٔ داخلی نمایش داده شود.",
    layers: [
      {
        code: "L-01",
        title: "شیشهٔ یاقوت ضدبازتاب (Sapphire)",
        spec: "Mohs 9 · 0.8 mm Curved",
        detail: "پوشش ۹ لایهٔ نانو ضدبازتاب برای دید شفاف حسگرهای اپتیکال زیر نور مستقیم آفتاب.",
        xPct: 30,
        yPct: 26,
      },
      {
        code: "L-02",
        title: "تراشهٔ عصبی N1 با مدار طلایی",
        spec: "3 nm · 42 TOPS On-Device",
        detail: "اجرای کامل مدل‌های صوتی و بینایی به‌صورت محلی با رمزنگاری سخت‌افزاری بدون ارسال داده به ابر.",
        xPct: 50,
        yPct: 48,
      },
      {
        code: "L-03",
        title: "شاسی تیتانیوم و چرخانک الماس‌تراش",
        spec: "Grade-5 Ti · 24 Detents",
        detail: "فیدبک لمسی مکانیکی دقیق برای تغییر فوری حالت سکوت، ضبط و دستور صوتی بدون نگاه کردن.",
        xPct: 68,
        yPct: 62,
      },
      {
        code: "L-04",
        title: "آرایهٔ ۶ میکروفون جهت‌دار آکوستیک",
        spec: "Beamforming · -38 dB Noise",
        detail: "جداسازی صدای شما در شلوغ‌ترین خیابان‌ها و کافه‌ها با شیارهای موج‌بر ماشین‌کاری‌شده.",
        xPct: 36,
        yPct: 74,
      },
    ],
    detailHeading: "دقت ماشین‌کاری سوئیسی در مقیاس میکرو",
    detailBody:
      "پخ‌تراشی ۴۵ درجه روی تیتانیوم سندبلاست‌شده که بی‌وقفه به چرخانک نارنجی آلومینیوم هوافضا می‌رسد؛ طراحی‌شده برای ماندگاری یک دهه.",
    benchHeading: "مقایسهٔ سرعت پردازش محلی (میلی‌ثانیه — کمتر بهتر است)",
    benchmarks: [
      { label: "بیدارباش صوتی آفلاین", kinetik: 18, other: 140, unit: "ms" },
      { label: "ترجمهٔ هم‌زمان سه‌زبانه", kinetik: 95, other: 420, unit: "ms" },
      { label: "تشخیص شیء و متن محیط", kinetik: 62, other: 310, unit: "ms" },
    ],
    orderBtn: "رزرو سری اول کینتیک ۰۱",
    orderDone: "جایگاه شما در لیست تحویل سری اول (#0142) ثبت شد.",
    footerLeft: "کینتیک ۰۱ · طراحی صنعتی و سخت‌افزار هوش مصنوعی",
    footerRight: "طراحی گرافیکی با الهام از Teenage Engineering و Apple Industrial",
  },
  en: {
    brand: "Kinetik 01",
    ctaNav: "Reserve Batch 01",
    heroTitle: "Grade-5 Titanium. Screenless Intelligence.",
    heroSub:
      "A sculpted spatial AI companion milled from bead-blasted titanium with curved sapphire optics, a knurled safety-orange crown, and offline neural silicon.",
    heroCta: "Inspect Exploded Layers",
    heroPrice: "$690 · Batch 01",
    heroSpecs: [
      { v: "28 g", k: "Total titanium weight" },
      { v: "42 TOPS", k: "On-device neural engine" },
      { v: "18 ms", k: "Local voice response" },
      { v: "48 h", k: "Solid-state battery" },
    ],
    xrayHeading: "Interactive Exploded Layer Inspector",
    xraySub: "Select any callout pin on the industrial assembly to inspect optical, silicon, and acoustic architecture.",
    layers: [
      {
        code: "L-01",
        title: "Curved Anti-Reflective Sapphire",
        spec: "Mohs 9 · 0.8 mm Optics",
        detail: "Nine-layer optical coating shielding dual micro-vision sensors with zero daylight glare.",
        xPct: 30,
        yPct: 26,
      },
      {
        code: "L-02",
        title: "N1 Neural Silicon & Gold Traces",
        spec: "3 nm · 42 TOPS Offline",
        detail: "Runs multimodal speech and spatial memory locally inside hardware-enclave encryption.",
        xPct: 50,
        yPct: 48,
      },
      {
        code: "L-03",
        title: "Titanium Shell & Knurled Crown",
        spec: "Grade-5 Ti · 24 Detents",
        detail: "Crisp mechanical clicks let you mute, capture, or query eyes-free inside your pocket.",
        xPct: 68,
        yPct: 62,
      },
      {
        code: "L-04",
        title: "6-Mic Acoustic Waveguide Array",
        spec: "Beamforming · -38 dB Cancel",
        detail: "Precision-milled acoustic channels isolate your whisper even on a windy boulevard.",
        xPct: 36,
        yPct: 74,
      },
    ],
    detailHeading: "CNC Precision Measured in Microns",
    detailBody:
      "Diamond-chamfered titanium meets safety-orange anodized aerospace aluminum—engineered to age gracefully over ten years of daily carry.",
    benchHeading: "On-Device Latency Benchmark (ms — lower is faster)",
    benchmarks: [
      { label: "Offline voice wake", kinetik: 18, other: 140, unit: "ms" },
      { label: "Live trilingual translation", kinetik: 95, other: 420, unit: "ms" },
      { label: "Optical scene & text parse", kinetik: 62, other: 310, unit: "ms" },
    ],
    orderBtn: "Reserve Batch 01 Unit",
    orderDone: "Unit #0142 reserved in the inaugural Batch 01 production queue.",
    footerLeft: "Kinetik 01 · Spatial AI Industrial Hardware",
    footerRight: "Art-directed after Teenage Engineering & Dieter Rams",
  },
  ar: {
    brand: "كينيتك 01",
    ctaNav: "حجز الدفعة الأولى",
    heroTitle: "تيتانيوم الدرجة الخامسة. ذكاء بلا شاشة.",
    heroSub:
      "رفيق ذكاء اصطناعي مكاني منحوت من التيتانيوم المصقول وزجاج الياقوت مع قرص برتقالي ميكانيكي وشريحة عصبية محلية.",
    heroCta: "استكشف الطبقات الهندسية",
    heroPrice: "$690 · Batch 01",
    heroSpecs: [
      { v: "28 g", k: "الوزن الكلي للتيتانيوم" },
      { v: "42 TOPS", k: "معالجة عصبية محلية" },
      { v: "18 ms", k: "زمن الاستجابة الصوتية" },
      { v: "48 h", k: "بطارية صلبة ممتدة" },
    ],
    xrayHeading: "مستكشف الطبقات الهندسية التفاعلي",
    xraySub: "انقر على أي دبوس برتقالي في المقطع التفجيري لمعاينة العتاد الداخلي.",
    layers: [
      {
        code: "L-01",
        title: "زجاج ياقوت منحنٍ مضاد للانعكاس",
        spec: "Mohs 9 · 0.8 mm Optics",
        detail: "طلاء بصري من ٩ طبقات لحماية الحساسات بدقة صافية تحت أشعة الشمس.",
        xPct: 30,
        yPct: 26,
      },
      {
        code: "L-02",
        title: "شريحة N1 العصبية بمسارات ذهبية",
        spec: "3 nm · 42 TOPS Offline",
        detail: "تشغيل نماذج الصوت والرؤية محلياً بتشفير عتادي كامل دون الحاجة للسحابة.",
        xPct: 50,
        yPct: 48,
      },
      {
        code: "L-03",
        title: "هيكل التيتانيوم والقرص الميكانيكي",
        spec: "Grade-5 Ti · 24 Detents",
        detail: "نقرات ميكانيكية واضحة للتحكم بالصمت والتسجيل دون النظر للجهاز.",
        xPct: 68,
        yPct: 62,
      },
      {
        code: "L-04",
        title: "مصفوفة ٦ ميكروفونات موجهة",
        spec: "Beamforming · -38 dB Cancel",
        detail: "عزل صوتي فائق يلتقط همسك بوضوح حتى في الشوارع المزدحمة.",
        xPct: 36,
        yPct: 74,
      },
    ],
    detailHeading: "دقة تصنيع CNC بالميكرون",
    detailBody:
      "تلتقي حواف التيتانيوم المشطوفة بالقرص البرتقالي المؤكسد في جسم متين صُمم ليدوم عقداً كاملاً.",
    benchHeading: "مقارنة سرعة الاستجابة المحلية (مللي ثانية — الأقل أسرع)",
    benchmarks: [
      { label: "الاستيقاظ الصوتي المحلي", kinetik: 18, other: 140, unit: "ms" },
      { label: "الترجمة الفورية لثلاث لغات", kinetik: 95, other: 420, unit: "ms" },
      { label: "فهم المشهد والنصوص", kinetik: 62, other: 310, unit: "ms" },
    ],
    orderBtn: "احجز وحدتك من الدفعة الأولى",
    orderDone: "تم تسجيل حجزك للوحدة رقم #0142 في الدفعة الأولى.",
    footerLeft: "كينيتك 01 · عتاد ذكاء اصطناعي وتصميم صناعي",
    footerRight: "مستوحى من Teenage Engineering وDieter Rams",
  },
};

export function AtelierKinetikView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = MASTERPIECE_EDITIONS["atelier-kinetik"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [layerIdx, setLayerIdx] = useState(1);
  const [ordered, setOrdered] = useState(false);

  const activeLayer = copy.layers[layerIdx] ?? copy.layers[0];
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-atelier-kinetik min-h-screen bg-[#f2f2ef] font-sans-body text-[#141413]"
    >
      <TopNav
        brand={copy.brand}
        world="atelier-kinetik"
        ctaLabel={copy.ctaNav}
        ctaHref="#reserve"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. DAYLIGHT ALABASTER INDUSTRIAL DESIGN HERO */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
        <div className="grid grid-cols-1 items-end gap-6 pb-8 lg:grid-cols-12">
          <div data-hero-stagger className="space-y-4 lg:col-span-8">
            <span dir="ltr" className="inline-flex items-center gap-2 rounded-full bg-[#ff4d00] px-3.5 py-1 font-mono-telemetry text-[11px] font-bold text-white">
              {copy.heroPrice}
            </span>
            <h1 className="font-display-marine marine-leading text-[clamp(2.5rem,5.8vw,5.3rem)] font-bold tracking-[-0.03em] text-[#141413]">
              {copy.heroTitle}
            </h1>
          </div>
          <div data-hero-stagger className="space-y-4 lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#4f4f4b]">{copy.heroSub}</p>
            <a
              href="#exploded-inspector"
              className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#ff4d00] active:scale-[0.97]"
            >
              <span>{copy.heroCta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[32px] border border-[#141413]/12 bg-[#e8e8e3] shadow-[0_32px_80px_rgba(20,20,19,0.1)]">
          <img
            src={resolveAssetUrl("/art/atelier-kinetik/kinetik-hero.webp")}
            alt={copy.brand}
            data-parallax="5"
            className="aspect-[16/9] max-h-[64vh] w-full object-cover"
          />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {copy.heroSpecs.map((s) => (
            <div key={s.v} className="rounded-2xl border border-[#141413]/12 bg-white p-5">
              <p dir="ltr" className="font-mono-telemetry text-2xl font-bold text-[#141413] sm:text-3xl">
                {s.v}
              </p>
              <p className="mt-1 text-xs text-[#63635d]">{s.k}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. PITCH-BLACK SILICON CONTRAST FLIP — INTERACTIVE EXPLODED LAYER INSPECTOR */}
      <section
        id="exploded-inspector"
        className="bg-[#0c0c0e] px-5 py-20 text-[#f5f5f2] sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <h2 className="font-display-marine text-3xl font-bold text-white sm:text-5xl">
                {copy.xrayHeading}
              </h2>
              <p className="text-sm text-[#9e9ea6]">{copy.xraySub}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {copy.layers.map((l, idx) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLayerIdx(idx)}
                  dir="ltr"
                  className={cn(
                    "cursor-pointer rounded-full px-3.5 py-1.5 font-mono-telemetry text-xs font-semibold transition",
                    idx === layerIdx
                      ? "bg-[#ff4d00] text-white"
                      : "border border-white/16 text-white/75 hover:border-white/40",
                  )}
                >
                  {l.code}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Exploded Hardware Canvas with Interactive Callout Pins */}
            <div className="relative overflow-hidden rounded-[28px] border border-white/12 bg-black lg:col-span-8">
              <img
                src={resolveAssetUrl("/art/atelier-kinetik/kinetik-exploded.webp")}
                alt={copy.xrayHeading}
                className="aspect-[16/9] w-full object-cover"
              />
              {copy.layers.map((l, idx) => {
                const active = idx === layerIdx;
                return (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLayerIdx(idx)}
                    style={{ left: `${l.xPct}%`, top: `${l.yPct}%` }}
                    aria-label={l.title}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border-2 px-3 py-1 font-mono-telemetry text-[11px] font-bold transition-all",
                      active
                        ? "scale-110 border-white bg-[#ff4d00] text-white shadow-[0_0_28px_rgba(255,77,0,0.75)]"
                        : "border-[#ff4d00]/75 bg-black/80 text-white hover:bg-[#ff4d00]",
                    )}
                  >
                    <span dir="ltr">{l.code}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Layer Engineering Dossier */}
            <div className="flex flex-col justify-between rounded-[28px] border border-white/14 bg-[#141418] p-6 sm:p-8 lg:col-span-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span dir="ltr" className="inline-flex items-center gap-2 font-mono-telemetry text-xs font-bold text-[#ff4d00]">
                    <Cpu className="h-4 w-4" />
                    <span>{activeLayer.code}</span>
                  </span>
                  <span dir="ltr" className="font-mono-telemetry text-[11px] text-white/60">
                    {activeLayer.spec}
                  </span>
                </div>
                <h3 className="font-display-marine text-2xl font-bold text-white">
                  {activeLayer.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#c6c6ce]">{activeLayer.detail}</p>
              </div>
              <p dir="ltr" className="mt-8 border-t border-white/10 pt-4 font-mono-telemetry text-[11px] text-white/50">
                TOLERANCE ±0.005 mm · ZERO CLOUD LOGGING
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MACRO CROWN DETAIL + LATENCY BENCHMARKS + RESERVE */}
      <section id="reserve" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="overflow-hidden rounded-[28px] border border-[#141413]/12 bg-white lg:col-span-6">
            <img
              src={resolveAssetUrl("/art/atelier-kinetik/kinetik-detail.webp")}
              alt={copy.detailHeading}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="space-y-6 lg:col-span-6">
            <h2 className="font-display-marine text-3xl font-bold text-[#141413] sm:text-4xl">
              {copy.detailHeading}
            </h2>
            <p className="text-sm leading-relaxed text-[#4f4f4b] sm:text-base">
              {copy.detailBody}
            </p>

            <div className="rounded-2xl border border-[#141413]/12 bg-white p-6">
              <p className="text-xs font-semibold text-[#5d5d58]">{copy.benchHeading}</p>
              <div className="mt-5 space-y-4">
                {copy.benchmarks.map((b) => (
                  <div key={b.label} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span>{b.label}</span>
                      <span dir="ltr" className="font-mono-telemetry font-bold text-[#ff4d00]">
                        {b.kinetik} {b.unit}{" "}
                        <span className="font-normal text-[#8e8e88]">vs {b.other} {b.unit}</span>
                      </span>
                    </div>
                    <div className="flex h-2 w-full gap-1 overflow-hidden rounded-full bg-[#e8e8e3]">
                      <div
                        style={{ width: `${Math.max(10, (b.kinetik / b.other) * 100)}%` }}
                        className="rounded-full bg-[#ff4d00]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {ordered ? (
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#141413] bg-[#141413] px-6 py-3.5 text-xs font-semibold text-white">
                <Check className="h-4 w-4 text-[#ff4d00]" />
                <span>{copy.orderDone}</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setOrdered(true)}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#ff4d00] px-7 py-3.5 text-xs font-bold text-white transition hover:bg-[#141413] active:scale-[0.97]"
              >
                <span>{copy.orderBtn}</span>
                <ArrowIcon className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#141413]/14 px-5 py-8 text-xs text-[#63635d] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
