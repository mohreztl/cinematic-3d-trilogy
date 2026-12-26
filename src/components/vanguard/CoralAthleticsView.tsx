"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Zap } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { VANGUARD_EDITIONS } from "@/i18n/vanguardMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface CoralCopy {
  brand: string;
  ctaNav: string;
  badge: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  heroStat: string;
  calcHeading: string;
  calcSub: string;
  paceLabel: string;
  labels: { k5: string; k10: string; half: string; full: string; energy: string };
  trackTitle: string;
  trackBody: string;
  macroTitle: string;
  macroBody: string;
  sizeLabel: string;
  buyBtn: string;
  buyDone: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, CoralCopy> = {
  fa: {
    brand: "کینو ران کلاب",
    ctaNav: "خرید نسخهٔ پیست",
    badge: "KINO APEX CARBON · 178 GRAMS · DROP 04",
    heroTitle: "۱۷۸ گرمِ خالص. بازگشتِ انرژی ۹۳٪.",
    heroSub:
      "کفش مسابقه با صفحهٔ کامل فیبرکربن دوشاخه، فوم نیتروژنی مرجانی و رویهٔ مونو‌فیلامنت شفاف برای شکستن رکورد شخصی.",
    heroCta: "محاسبه‌گر سرعت و زمان ماراتن",
    heroStat: "02:58 / KM",
    calcHeading: "محاسبه‌گر زندهٔ رکورد مسابقه و انرژی کربن",
    calcSub: "سرعت هدف هر کیلومتر را با اسلایدر تنظیم کنید تا زمان دقیق ۵K، ۱۰K، نیمه‌ماراتن و ماراتن محاسبه شود.",
    paceLabel: "سرعت هدف در هر کیلومتر",
    labels: { k5: "زمان ۵ کیلومتر", k10: "زمان ۱۰ کیلومتر", half: "نیمه‌ماراتن", full: "ماراتن کامل", energy: "بازگشت انرژی کربن" },
    trackTitle: "آزموده‌شده در ۴٬۲۰۰ کیلومتر پیست مسابقه",
    trackBody:
      "هندسهٔ قوسی زیره در مرحلهٔ کنده‌شدن پنجه، گشتاور جلوبرنده را بدون خستگی ساق پا تا کیلومتر چهل‌ودوم حفظ می‌کند.",
    macroTitle: "رویهٔ شفاف تک‌رشته و صفحهٔ کربن فورج",
    macroBody:
      "تهویهٔ ۳۶۰ درجه با وزن کمتر از یک سیب و چسبندگی میکرو‌الماس روی آسفالت خیس.",
    sizeLabel: "انتخاب سایز EU",
    buyBtn: "افزودن به سبد مسابقه — €260",
    buyDone: "کفش Kino Apex سایز انتخابی شما رزرو شد.",
    footerLeft: "کینو ران کلاب · مهندسی کفش مسابقه و صفحهٔ کربن",
    footerRight: "پالت مرجانی الکتریک (#FF4F38)، گچی و لیمویی (#CCFF00)",
  },
  en: {
    brand: "Kino Run Club",
    ctaNav: "Shop Race Drop",
    badge: "KINO APEX CARBON · 178 GRAMS · DROP 04",
    heroTitle: "178 Grams. 93% Carbon Propulsion Return.",
    heroSub:
      "Engineered around a full-length forked carbon propulsion plate, supercritical coral foam, and zero-absorb monofilament race mesh.",
    heroCta: "Open Live Pace Calculator",
    heroStat: "02:58 / KM",
    calcHeading: "Live Race-Pace & Carbon Return Calculator",
    calcSub: "Dial your target pace per kilometer to calculate 5K, 10K, Half, and Full Marathon splits instantly.",
    paceLabel: "Target Pace (min:sec / km)",
    labels: { k5: "5K Finish", k10: "10K Finish", half: "Half Marathon", full: "Full Marathon", energy: "Carbon Energy Return" },
    trackTitle: "Validated Across 4,200 Track Kilometers",
    trackBody:
      "Progressive forefoot rocker geometry sustains brisk cadence without calf fade past kilometer thirty-five.",
    macroTitle: "Monofilament Upper & Exposed Carbon Plate",
    macroBody:
      "Breathable race-day translucency fused to high-grip micro-lugs tuned for wet city asphalt.",
    sizeLabel: "Select EU Size",
    buyBtn: "Order Kino Apex Drop — €260",
    buyDone: "Your Kino Apex pair has been reserved in Drop 04.",
    footerLeft: "Kino Run Club · Carbon-Plate Performance Athletics",
    footerRight: "Electric Signal Coral (#FF4F38), Volt Chalk & Kinetic Lime (#CCFF00)",
  },
  ar: {
    brand: "كينو رن كلوب",
    ctaNav: "اطلب إصدار السباق",
    badge: "KINO APEX CARBON · 178 GRAMS · DROP 04",
    heroTitle: "١٧٨ غراماً فقط. عائد طاقة ٩٣٪.",
    heroSub:
      "حذاء سباقات بلوح كربون كامل وفوم نيتروجيني مرجاني ونسيج شفاف فائق التهوية لكسر أرقامك القياسية.",
    heroCta: "افتح حاسبة سرعة السباق",
    heroStat: "02:58 / KM",
    calcHeading: "حاسبة سرعة الماراثون وعائد طاقة الكربون",
    calcSub: "اضبط سرعتك المستهدفة لكل كيلومتر لحساب أزمنة 5K و10K ونصف الماراثون والماراثون فوراً.",
    paceLabel: "السرعة المستهدفة لكل كيلومتر",
    labels: { k5: "زمن 5 كم", k10: "زمن 10 كم", half: "نصف ماراثون", full: "ماراثون كامل", energy: "عائد طاقة الكربون" },
    trackTitle: "مُختبَر عبر ٤٬٢٠٠ كيلومتر على المضمار",
    trackBody:
      "هندسة تقوّس أمامية تحافظ على قوة الدفع وتخفف إجهاد الساق حتى الكيلومتر الثاني والأربعين.",
    macroTitle: "نسيج شفاف أحادي الخيط ولوح كربون مكشوف",
    macroBody:
      "خفة مذهلة وتماسك عالٍ على الأسفلت المبلل أثناء سرعات السباق القصوى.",
    sizeLabel: "اختر المقاس EU",
    buyBtn: "اطلب Kino Apex — €260",
    buyDone: "تم حجز مقاسك من إصدار Drop 04 بنجاح.",
    footerLeft: "كينو رن كلوب · هندسة أحذية الجري الاحترافية",
    footerRight: "المرجاني المشع (#FF4F38) والطباشيري والليموني (#CCFF00)",
  },
};

function fmtTime(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = Math.round(totalSeconds % 60);
  if (h > 0) {
    return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function CoralAthleticsView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = VANGUARD_EDITIONS["coral-athletics"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [paceSec, setPaceSec] = useState(215); // 3:35 / km
  const [sizeEu, setSizeEu] = useState(42);
  const [ordered, setOrdered] = useState(false);

  const energyReturn = Math.min(95, Math.max(87, Math.round(96 - (paceSec - 170) * 0.045)));
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-coral-athletics min-h-screen bg-[#f4f5f0] font-sans-body text-[#16171a]"
    >
      <TopNav
        brand={copy.brand}
        world="coral-athletics"
        ctaLabel={copy.ctaNav}
        ctaHref="#pace-calc"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. ELECTRIC SIGNAL-CORAL & VOLT CHALK PERFORMANCE HERO */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 sm:pt-28">
        <div className="grid grid-cols-1 items-end gap-6 pb-7 lg:grid-cols-12">
          <div data-hero-stagger className="space-y-3 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span dir="ltr" className="rounded-full bg-[#ff4f38] px-3.5 py-1 font-mono-telemetry text-[11px] font-bold text-white">
                {copy.badge}
              </span>
              <span dir="ltr" className="rounded-full bg-[#ccff00] px-3 py-1 font-mono-telemetry text-[11px] font-extrabold text-[#16171a]">
                {copy.heroStat}
              </span>
            </div>
            <h1 className="font-poster-condensed text-[clamp(2.8rem,6.6vw,6.2rem)] font-bold leading-[0.95] tracking-[-0.03em] text-[#16171a]">
              {copy.heroTitle}
            </h1>
          </div>

          <div data-hero-stagger className="space-y-4 lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#484b52]">{copy.heroSub}</p>
            <a
              href="#pace-calc"
              className="inline-flex items-center gap-2 rounded-full bg-[#16171a] px-6 py-3.5 text-xs font-bold text-[#ccff00] transition hover:bg-[#ff4f38] hover:text-white active:scale-[0.97]"
            >
              <span>{copy.heroCta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[32px] border-2 border-[#16171a]/12 bg-[#eaebe5] shadow-[0_28px_72px_rgba(255,79,56,0.16)]">
          <img
            src={resolveAssetUrl("/art/coral-athletics/coral-hero.webp")}
            alt={copy.brand}
            data-parallax="5"
            className="aspect-[16/9] max-h-[60vh] w-full object-cover"
          />
        </div>
      </section>

      {/* 2. TRACK ASPHALT (#16171A) + SIGNAL CORAL & KINETIC LIME PACE CALCULATOR */}
      <section id="pace-calc" className="bg-[#16171a] px-5 py-20 text-[#f4f5f0] sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <span dir="ltr" className="inline-flex items-center gap-2 font-mono-telemetry text-xs font-bold text-[#ccff00]">
                <Zap className="h-4 w-4" />
                <span>CARBON PLATE PROPULSION TELEMETRY</span>
              </span>
              <h2 className="font-poster-condensed text-3xl font-bold text-white sm:text-5xl">
                {copy.calcHeading}
              </h2>
              <p className="max-w-xl text-sm text-[#a6aab4]">{copy.calcSub}</p>
            </div>
            <div dir="ltr" className="rounded-2xl border border-[#ff4f38]/45 bg-[#ff4f38]/15 px-5 py-3 font-mono-telemetry text-3xl font-extrabold text-[#ff4f38]">
              {fmtTime(paceSec)} <span className="text-xs text-white/70">/ KM</span>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/12 bg-[#1e2025] p-6 sm:p-8">
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-[#cfd3dc]">
                <span>{copy.paceLabel}</span>
                <span dir="ltr" className="font-mono-telemetry text-[#ccff00]">
                  {fmtTime(paceSec)} / km
                </span>
              </div>
              <input
                type="range"
                min={170}
                max={330}
                step={5}
                value={paceSec}
                aria-label={copy.paceLabel}
                onChange={(e) => setPaceSec(Number(e.target.value))}
                className="h-2.5 w-full cursor-pointer accent-[#ff4f38]"
              />
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
              {[
                { k: copy.labels.k5, v: fmtTime(paceSec * 5), hi: false },
                { k: copy.labels.k10, v: fmtTime(paceSec * 10), hi: false },
                { k: copy.labels.half, v: fmtTime(paceSec * 21.0975), hi: false },
                { k: copy.labels.full, v: fmtTime(paceSec * 42.195), hi: true },
                { k: copy.labels.energy, v: `${energyReturn}%`, hi: true },
              ].map((cell) => (
                <div
                  key={cell.k}
                  className={cn(
                    "rounded-2xl border p-4 sm:p-5",
                    cell.hi
                      ? "border-[#ccff00]/45 bg-[#ccff00]/10"
                      : "border-white/10 bg-[#141519]",
                  )}
                >
                  <p className="text-xs text-[#a6aab4]">{cell.k}</p>
                  <p
                    dir="ltr"
                    className={cn(
                      "mt-2 font-poster-condensed text-3xl font-bold",
                      cell.hi ? "text-[#ccff00]" : "text-white",
                    )}
                  >
                    {cell.v}
                  </p>
                </div>
              ))}
            </div>

            {/* Size Selector + Drop Order */}
            <div className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-white/12 pt-6 lg:flex-row lg:items-center">
              <div className="flex flex-wrap items-center gap-2">
                <span className="me-2 text-xs text-[#b7bbc5]">{copy.sizeLabel}:</span>
                {[39, 40, 41, 42, 43, 44, 45].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => {
                      setSizeEu(sz);
                      setOrdered(false);
                    }}
                    dir="ltr"
                    className={cn(
                      "h-10 w-10 cursor-pointer rounded-xl font-mono-telemetry text-xs font-bold transition",
                      sizeEu === sz
                        ? "bg-[#ff4f38] text-white"
                        : "border border-white/15 bg-[#141519] text-white/75 hover:border-white",
                    )}
                  >
                    {sz}
                  </button>
                ))}
              </div>

              {ordered ? (
                <div className="inline-flex items-center gap-2 rounded-full bg-[#ccff00] px-6 py-3.5 text-xs font-extrabold text-[#16171a]">
                  <Check className="h-4 w-4" />
                  <span>{copy.buyDone}</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setOrdered(true)}
                  className="cursor-pointer rounded-full bg-[#ff4f38] px-8 py-3.5 text-xs font-extrabold text-white transition hover:bg-[#ccff00] hover:text-[#16171a] active:scale-[0.97]"
                >
                  {copy.buyBtn}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORAL TRACK & CARBON SOLE MACRO DIPTYCH */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <article className="overflow-hidden rounded-[28px] border border-[#16171a]/12 bg-white">
            <img
              src={resolveAssetUrl("/art/coral-athletics/coral-track.webp")}
              alt={copy.trackTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-poster-condensed text-3xl font-bold text-[#16171a]">
                {copy.trackTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4f525a]">{copy.trackBody}</p>
            </div>
          </article>

          <article className="overflow-hidden rounded-[28px] border border-[#16171a]/12 bg-white">
            <img
              src={resolveAssetUrl("/art/coral-athletics/coral-macro.webp")}
              alt={copy.macroTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-poster-condensed text-3xl font-bold text-[#ff4f38]">
                {copy.macroTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4f525a]">{copy.macroBody}</p>
            </div>
          </article>
        </div>
      </section>

      <footer className="border-t border-[#16171a]/14 px-5 py-8 text-xs text-[#5d6069] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
