"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, FlaskConical } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { VANGUARD_EDITIONS } from "@/i18n/vanguardMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface ClinicalWeek {
  week: string;
  headline: string;
  collagen: number;
  hydration: number;
  elasticity: number;
  summary: string;
  plate: string;
}

interface VioletCopy {
  brand: string;
  ctaNav: string;
  badge: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  timelineHeading: string;
  timelineSub: string;
  metrics: { collagen: string; hydration: string; elasticity: string };
  weeks: ClinicalWeek[];
  pipetteTitle: string;
  pipetteBody: string;
  prismTitle: string;
  prismBody: string;
  kitBtn: string;
  kitDone: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, VioletCopy> = {
  fa: {
    brand: "هِلیکس بوتانیکا",
    ctaNav: "سفارش سرم بالینی",
    badge: "SWISS CELLULAR LAB · PEPTIDE HX-9",
    heroTitle: "زیست‌فناوریِ پپتید در شفافیتِ محض.",
    heroSub:
      "سرم سلولی زیست‌فعال با مولکول‌های کپسوله‌شدهٔ بنفش زنبق؛ آزمایش‌شده در کارآزمایی ۱۲ هفته‌ای زوریخ برای بازسازی تراکم کلاژن.",
    heroCta: "بررسی نتایج ۱۲ هفته کارآزمایی",
    timelineHeading: "تایم‌لاین زندهٔ کارآزمایی کلینیکی (هفته ۱ تا ۱۲)",
    timelineSub: "روی هر بازهٔ زمانی کلیک کنید تا تغییرات واقعی تراکم کلاژن، آبرسانی و کشسانی پوست را ببینید.",
    metrics: { collagen: "تراکم کلاژن درم", hydration: "آبرسانی سلولی", elasticity: "کشسانی سد پوستی" },
    weeks: [
      {
        week: "WEEK 01",
        headline: "آبرسانی فوری و آرامش میکروبیوم",
        collagen: 18,
        hydration: 54,
        elasticity: 26,
        summary: "کپسول‌های ریز هیالورونیک و عصارهٔ زنبق در همان ۷۲ ساعت نخست هدررفت آب پوست را متوقف می‌کنند.",
        plate: "/art/violet-biolab/violet-pipette.webp",
      },
      {
        week: "WEEK 04",
        headline: "شفافیت یکدست و کاهش خطوط ریز",
        collagen: 46,
        hydration: 74,
        elasticity: 52,
        summary: "فعال‌سازی مسیر سیگنال پپتید HX-9 بافت سطحی را یکدست و درخشش طبیعی را احیا می‌کند.",
        plate: "/art/violet-biolab/violet-prism.webp",
      },
      {
        week: "WEEK 08",
        headline: "تقویت شبکهٔ الاستین و سفتی پوست",
        collagen: 73,
        hydration: 86,
        elasticity: 78,
        summary: "سنجش اولتراسوند درم افزایش محسوس ضخامت ماتریس سلولی را در ۸۹٪ داوطلبان نشان داد.",
        plate: "/art/violet-biolab/violet-hero.webp",
      },
      {
        week: "WEEK 12",
        headline: "بازسازی کامل سد دفاعی و کلاژن",
        collagen: 91,
        hydration: 96,
        elasticity: 88,
        summary: "ثبات کامل نتایج کلینیکی با +۴۱٪ تراکم کلاژن بیشتر و +۶۸٪ حفظ رطوبت ۲۴ ساعته.",
        plate: "/art/violet-biolab/violet-pipette.webp",
      },
    ],
    pipetteTitle: "پیپت دقیق آزمایشگاهی با دوز ۰.۴ میلی‌لیتری",
    pipetteBody:
      "بطری شیشه‌ای ضد‌فرابنفش و پیپت کروم درجه‌بندی‌شده از اکسیدشدن پپتیدهای حساس در برابر هوا جلوگیری می‌کند.",
    prismTitle: "پالایش اپتیکال بدون سیلیکون و پارابن",
    prismBody:
      "هر سری تولید پیش از ارسال تحت طیف‌سنجی نوری آزمایشگاه زوریخ برای خلوص ۹۹.۸٪ تأیید می‌شود.",
    kitBtn: "سفارش کیت ۱۲ هفته‌ای HX-9 — €165",
    kitDone: "کیت کلینیکی HX-9 به سبد ارسال آزمایشگاه اضافه شد.",
    footerLeft: "هِلیکس بوتانیکا · آزمایشگاه پپتید سلولی زوریخ",
    footerRight: "پالت سپید کلینیکی (#FFFFFF) و فرابنفش الکتریک (#6D28D9)",
  },
  en: {
    brand: "Helix Botanica",
    ctaNav: "Clinical Kit",
    badge: "SWISS CELLULAR LAB · PEPTIDE HX-9",
    heroTitle: "Cellular Peptide Science in Optical Clarity.",
    heroSub:
      "Encapsulated ultraviolet iris peptides formulated in Zurich and clinically tracked over twelve weeks for measurable dermal density.",
    heroCta: "Inspect 12-Week Clinical Data",
    timelineHeading: "Interactive 12-Week Clinical Trial Timeline",
    timelineSub: "Step through Week 1 to Week 12 to inspect ultrasound-verified collagen, hydration, and barrier lift.",
    metrics: { collagen: "Dermal Collagen Index", hydration: "Cellular Hydration", elasticity: "Barrier Elasticity" },
    weeks: [
      {
        week: "WEEK 01",
        headline: "Immediate Barrier Seal & Calm",
        collagen: 18,
        hydration: 54,
        elasticity: 26,
        summary: "Micro-encapsulated hyaluronic spheres curb transepidermal water loss within the first 72 hours.",
        plate: "/art/violet-biolab/violet-pipette.webp",
      },
      {
        week: "WEEK 04",
        headline: "Optical Tone & Surface Refinement",
        collagen: 46,
        hydration: 74,
        elasticity: 52,
        summary: "HX-9 signal peptides visibly smooth micro-texture and restore crisp light reflectance.",
        plate: "/art/violet-biolab/violet-prism.webp",
      },
      {
        week: "WEEK 08",
        headline: "Elastin Matrix Reinforcement",
        collagen: 73,
        hydration: 86,
        elasticity: 78,
        summary: "High-frequency dermal ultrasound recorded significant matrix thickening in 89% of subjects.",
        plate: "/art/violet-biolab/violet-hero.webp",
      },
      {
        week: "WEEK 12",
        headline: "Sustained Dermal Density Lift",
        collagen: 91,
        hydration: 96,
        elasticity: 88,
        summary: "Full protocol completion delivering +41% measured collagen density and +68% 24h hydration.",
        plate: "/art/violet-biolab/violet-pipette.webp",
      },
    ],
    pipetteTitle: "Calibrated 0.4 ml Chrome & Frosted Glass Pipette",
    pipetteBody:
      "Airless ultraviolet-shielded glassware keeps active botanical peptides potent down to the final drop.",
    prismTitle: "Spectroscopy-Verified 99.8% Purity",
    prismBody:
      "Zero silicones or synthetic fragrance—every batch passes optical clarity verification in Zurich.",
    kitBtn: "Order 12-Week HX-9 Protocol — €165",
    kitDone: "HX-9 Clinical Kit reserved for cold-chain laboratory dispatch.",
    footerLeft: "Helix Botanica · Zurich Cellular Skincare Lab",
    footerRight: "Clinical Pure White (#FFFFFF) & Electric Ultraviolet (#6D28D9)",
  },
  ar: {
    brand: "هيليكس بوتانيكا",
    ctaNav: "اطلب السيروم",
    badge: "SWISS CELLULAR LAB · PEPTIDE HX-9",
    heroTitle: "علم الببتيدات الخلوية بنقاءٍ بصري فائق.",
    heroSub:
      "سيروم ببتيدات خلوية مطوّر في زيورخ ومختبر سريرياً على مدى ١٢ أسبوعاً لتعزيز كثافة الكولاجين والترطيب.",
    heroCta: "استعرض نتائج ١٢ أسبوعاً",
    timelineHeading: "الخط الزمني التفاعلي للتجارب السريرية",
    timelineSub: "تنقل بين الأسابيع ١ إلى ١٢ لمراقبة تحسن الكولاجين والترطيب ومرونة البشرة.",
    metrics: { collagen: "كثافة الكولاجين", hydration: "الترطيب الخلوي", elasticity: "مرونة الحاجز" },
    weeks: [
      {
        week: "WEEK 01",
        headline: "تهدئة فورية وإغلاق فقدان الرطوبة",
        collagen: 18,
        hydration: 54,
        elasticity: 26,
        summary: "كبسولات دقيقة تحبس الرطوبة خلال أول ٧٢ ساعة وتهدئ البشرة.",
        plate: "/art/violet-biolab/violet-pipette.webp",
      },
      {
        week: "WEEK 04",
        headline: "تجانس الإشراقة وتنعيم الملمس",
        collagen: 46,
        hydration: 74,
        elasticity: 52,
        summary: "تنشيط مسار ببتيد HX-9 يعيد النضارة والوضوح الطبيعي للسطح.",
        plate: "/art/violet-biolab/violet-prism.webp",
      },
      {
        week: "WEEK 08",
        headline: "تعزيز شبكة الإيلاستين والشدّ",
        collagen: 73,
        hydration: 86,
        elasticity: 78,
        summary: "سجّل الفحص بالموجات فوق الصوتية زيادة واضحة في سماكة الأدمة لدى ٨٩٪.",
        plate: "/art/violet-biolab/violet-hero.webp",
      },
      {
        week: "WEEK 12",
        headline: "ترميم خلوي متكامل ومستدام",
        collagen: 91,
        hydration: 96,
        elasticity: 88,
        summary: "زيادة موثقة في كثافة الكولاجين بنسبة +41% وترطيب مستمر ٢٤ ساعة.",
        plate: "/art/violet-biolab/violet-pipette.webp",
      },
    ],
    pipetteTitle: "قطّارة كروم معايرة بدقة 0.4 مل",
    pipetteBody:
      "زجاج محمي من الأشعة فوق البنفسجية يحفظ فعالية الببتيدات الحساسة حتى آخر قطرة.",
    prismTitle: "نقاء مخبري 99.8% خالٍ من السيليكون",
    prismBody:
      "تخضع كل دفعة لفحص الطيف البصري في زيورخ قبل الشحن المبرّد.",
    kitBtn: "اطلب مجموعة ١٢ أسبوعاً HX-9 — €165",
    kitDone: "تم حجز مجموعة HX-9 للشحن المبرّد المباشر من المختبر.",
    footerLeft: "هيليكس بوتانيكا · مختبر الببتيدات الخلوية بزيورخ",
    footerRight: "لوحة الأبيض السريري (#FFFFFF) والبنفسجي الفائق (#6D28D9)",
  },
};

export function VioletBiolabView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = VANGUARD_EDITIONS["violet-biolab"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [weekIdx, setWeekIdx] = useState(3);
  const [ordered, setOrdered] = useState(false);

  const wk = copy.weeks[weekIdx] ?? copy.weeks[3];
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-violet-biolab min-h-screen bg-white font-sans-body text-[#1b102e]"
    >
      <TopNav
        brand={copy.brand}
        world="violet-biolab"
        ctaLabel={copy.ctaNav}
        ctaHref="#clinical-timeline"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. CLINICAL PURE-WHITE & ULTRAVIOLET BIOTECH HERO */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 sm:pt-28">
        <div className="grid grid-cols-1 items-end gap-6 pb-8 lg:grid-cols-12">
          <div data-hero-stagger className="space-y-3 lg:col-span-8">
            <span dir="ltr" className="inline-flex items-center gap-2 rounded-full bg-[#ede9fe] px-3.5 py-1 font-mono-telemetry text-[11px] font-bold text-[#6d28d9]">
              <FlaskConical className="h-3.5 w-3.5" />
              <span>{copy.badge}</span>
            </span>
            <h1 className="font-display-marine marine-leading text-[clamp(2.4rem,5.4vw,5rem)] font-bold tracking-[-0.03em] text-[#1b102e]">
              {copy.heroTitle}
            </h1>
          </div>

          <div data-hero-stagger className="space-y-4 lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#4f4366]">{copy.heroSub}</p>
            <a
              href="#clinical-timeline"
              className="inline-flex items-center gap-2 rounded-full bg-[#6d28d9] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#1b102e] active:scale-[0.97]"
            >
              <span>{copy.heroCta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[32px] border border-[#6d28d9]/15 bg-[#f7f4ff] shadow-[0_28px_72px_rgba(109,40,217,0.12)]">
          <img
            src={resolveAssetUrl("/art/violet-biolab/violet-hero.webp")}
            alt={copy.brand}
            data-parallax="5"
            className="aspect-[16/9] max-h-[60vh] w-full object-cover"
          />
        </div>
      </section>

      {/* 2. SOFT LAVENDER MIST — 12-WEEK CLINICAL TIMELINE */}
      <section
        id="clinical-timeline"
        className="border-y border-[#6d28d9]/14 bg-[#f5f3ff] px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="space-y-2">
              <h2 className="font-display-marine text-3xl font-bold text-[#1b102e] sm:text-5xl">
                {copy.timelineHeading}
              </h2>
              <p className="max-w-xl text-sm text-[#574a70]">{copy.timelineSub}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {copy.weeks.map((w, idx) => (
                <button
                  key={w.week}
                  type="button"
                  onClick={() => setWeekIdx(idx)}
                  dir="ltr"
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 font-mono-telemetry text-xs font-bold transition active:scale-95",
                    idx === weekIdx
                      ? "border-[#6d28d9] bg-[#6d28d9] text-white shadow-md"
                      : "border-[#6d28d9]/25 bg-white text-[#1b102e] hover:border-[#6d28d9]",
                  )}
                >
                  {w.week}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 rounded-[30px] border border-[#6d28d9]/16 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <span dir="ltr" className="font-mono-telemetry text-xs font-bold text-[#6d28d9]">
                {wk.week} · DOUBLE-BLIND ZURICH STUDY
              </span>
              <h3 className="font-display-marine text-2xl font-bold text-[#1b102e] sm:text-3xl">
                {wk.headline}
              </h3>
              <p className="text-sm leading-relaxed text-[#4f4366]">{wk.summary}</p>

              <div className="space-y-4 pt-2">
                {[
                  { label: copy.metrics.collagen, pct: wk.collagen },
                  { label: copy.metrics.hydration, pct: wk.hydration },
                  { label: copy.metrics.elasticity, pct: wk.elasticity },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>{bar.label}</span>
                      <span dir="ltr" className="font-mono-telemetry text-[#6d28d9]">
                        {bar.pct}%
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#ede9fe]">
                      <div
                        style={{ width: `${bar.pct}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#6d28d9] transition-all duration-500"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                {ordered ? (
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#1b102e] px-6 py-3.5 text-xs font-semibold text-white">
                    <Check className="h-4 w-4 text-[#a78bfa]" />
                    <span>{copy.kitDone}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setOrdered(true)}
                    className="cursor-pointer rounded-full bg-[#6d28d9] px-7 py-3.5 text-xs font-bold text-white transition hover:bg-[#1b102e] active:scale-[0.97]"
                  >
                    {copy.kitBtn}
                  </button>
                )}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#6d28d9]/14 lg:col-span-5">
              <img
                src={resolveAssetUrl(wk.plate)}
                alt={wk.headline}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. PIPETTE & BIO-PRISM LABORATORY DIPTYCH */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <article className="overflow-hidden rounded-[28px] border border-[#6d28d9]/14 bg-[#faf9ff]">
            <img
              src={resolveAssetUrl("/art/violet-biolab/violet-pipette.webp")}
              alt={copy.pipetteTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-display-marine text-2xl font-bold text-[#1b102e]">
                {copy.pipetteTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#524669]">{copy.pipetteBody}</p>
            </div>
          </article>

          <article className="overflow-hidden rounded-[28px] border border-[#6d28d9]/14 bg-[#faf9ff]">
            <img
              src={resolveAssetUrl("/art/violet-biolab/violet-prism.webp")}
              alt={copy.prismTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-display-marine text-2xl font-bold text-[#1b102e]">
                {copy.prismTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#524669]">{copy.prismBody}</p>
            </div>
          </article>
        </div>
      </section>

      <footer className="border-t border-[#6d28d9]/14 px-5 py-8 text-xs text-[#64577d] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
