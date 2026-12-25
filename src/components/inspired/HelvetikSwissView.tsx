"use client";

import { useState } from "react";
import { Check, Minus, Plus, Type } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { useLanguageStore } from "@/store/useLanguageStore";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/cn";

interface SwissCopy {
  brand: string;
  headline: string;
  subtitle: string;
  defaultSample: string;
  testerLabel: string;
  sizeLabel: string;
  weightLabel: string;
  trackingLabel: string;
  specimenTitle: string;
  glyphsLabel: string;
  licensesTitle: string;
  licenses: Array<{ name: string; scope: string; price: string; note: string }>;
  cartBtn: string;
  addedLabel: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, SwissCopy> = {
  fa: {
    brand: "هلوتیک تایپ",
    headline: "نظمِ ریاضی، وضوحِ بی‌واسطه",
    subtitle:
      "کارگاه تایپوگرافی معاصر با الهام از طراحی بین‌المللی سوئیس (۱۹۵۷). خطوط ۱ پیکسلی، کنتراست حداکثری و آزمایشگر زنده برای زبان‌های فارسی، انگلیسی و عربی.",
    defaultSample: "تایپوگرافیِ دقیق، معماریِ خواندن است.",
    testerLabel: "متن خود را تایپ کنید و اندازه، وزن و فاصلهٔ حروف را زنده تنظیم نمایید:",
    sizeLabel: "اندازه",
    weightLabel: "وزن",
    trackingLabel: "فاصلهٔ حروف",
    specimenTitle: "نمونه‌نامهٔ وزن‌ها و ساختار گرید",
    glyphsLabel: "تطابق فارسی، عربی و لاتین در یک خانواده",
    licensesTitle: "ماتریس لایسنس تجاری",
    licenses: [
      { name: "استودیو مستقل", scope: "تا ۳ طراح · وب و چاپ", price: "$180", note: "خرید یک‌باره و دائمی" },
      { name: "تیم محصول", scope: "تا ۱۵ نفر · اپ و SaaS", price: "$490", note: "شامل فایل‌های WOFF2 و Variable" },
      { name: "لایسنس سازمانی", scope: "نامحدود · تمام برندها", price: "$1,400", note: "پشتیبانی فنی و سفارشی‌سازی گلیف" },
    ],
    cartBtn: "افزودن به سفارش",
    addedLabel: "انتخاب شد",
    footerLeft: "هلوتیک تایپ · شبکهٔ بین‌المللی سوئیس",
    footerRight: "YekanBakh · Dana · IRANSansX · Grid System",
  },
  en: {
    brand: "Helvetik Type",
    headline: "Mathematical order, unmediated clarity.",
    subtitle:
      "An independent type foundry inspired by the 1957 International Typographic Style. Hairline rules, stark polarity, and a live specimen engine across Persian, English, and Arabic.",
    defaultSample: "Precision typography is the architecture of reading.",
    testerLabel: "Type directly inside the poster canvas and adjust scale, weight, and tracking:",
    sizeLabel: "Size",
    weightLabel: "Weight",
    trackingLabel: "Tracking",
    specimenTitle: "Weight scale & grid anatomy",
    glyphsLabel: "Harmonized Latin, Persian & Arabic rhythm",
    licensesTitle: "Commercial license matrix",
    licenses: [
      { name: "Independent", scope: "Up to 3 seats · Web & Print", price: "$180", note: "One-time perpetual license" },
      { name: "Product Team", scope: "Up to 15 seats · Apps & SaaS", price: "$490", note: "Includes WOFF2 & Variable cuts" },
      { name: "Enterprise", scope: "Unlimited · Multi-brand", price: "$1,400", note: "Custom kerning & priority support" },
    ],
    cartBtn: "Select license",
    addedLabel: "Selected",
    footerLeft: "Helvetik Type · Swiss International Grid",
    footerRight: "1px Hairline Architecture · Live Type Specimen",
  },
  ar: {
    brand: "هلفتيك تايب",
    headline: "نظامٌ رياضيّ، وضوحٌ بلا وسائط.",
    subtitle:
      "مسبك خطوط مستقل مستوحى من المدرسة السويسرية الدولية (١٩٥٧). خطوط تقسيم ١ بكسل، تباين حاد ومختبر حي للطباعة العربية والفارسية والإنجليزية.",
    defaultSample: "التايبوغرافي الدقيق هو عمارة القراءة.",
    testerLabel: "اكتب النص مباشرة وعدّل الحجم والوزن والتباعد فورياً:",
    sizeLabel: "الحجم",
    weightLabel: "الوزن",
    trackingLabel: "التباعد",
    specimenTitle: "مقياس الأوزان وتشريح الشبكة",
    glyphsLabel: "تناغم العربية والفارسية واللاتينية في عائلة واحدة",
    licensesTitle: "جدول التراخيص التجارية",
    licenses: [
      { name: "استوديو مستقل", scope: "حتى ٣ مصممين · ويب وطباعة", price: "$180", note: "ترخيص دائم بدفعة واحدة" },
      { name: "فريق منتج", scope: "حتى ١٥ عضواً · تطبيقات", price: "$490", note: "يشمل ملفات WOFF2 والمتغيرة" },
      { name: "مؤسسات", scope: "غير محدود · متعدد العلامات", price: "$1,400", note: "دعم فني وتخصيص الحروف" },
    ],
    cartBtn: "اختيار الترخيص",
    addedLabel: "تم الاختيار",
    footerLeft: "هلفتيك تايب · الشبكة السويسرية الدولية",
    footerRight: "هندسة ١ بكسل · مختبر خطوط تفاعلي",
  },
};

export function HelvetikSwissView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const [sampleText, setSampleText] = useState("");
  const [fontSize, setFontSize] = useState(64);
  const [weight, setWeight] = useState(700);
  const [tracking, setTracking] = useState(-0.02);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const displayed = sampleText.length > 0 ? sampleText : copy.defaultSample;

  return (
    <div className="theme-helvetik-swiss min-h-screen bg-[#f5f5f0] font-sans-body text-[#0d0d0d]">
      <TopNav
        brand={copy.brand}
        world="helvetik-swiss"
        ctaLabel={copy.licensesTitle}
        ctaHref="#licenses"
        accentClass="border-[#0d0d0d]/35 text-[#0d0d0d] hover:bg-[#0044ff] hover:text-white hover:border-[#0044ff]"
      />

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        {/* Strict Swiss Grid Hero Header */}
        <section className="grid grid-cols-1 border-y border-[#0d0d0d] lg:grid-cols-12">
          <div className="border-b border-[#0d0d0d] py-10 lg:col-span-8 lg:border-b-0 lg:border-e lg:pe-10">
            <h1 className="font-display-marine text-5xl font-extrabold leading-[1.08] tracking-tight text-[#0d0d0d] sm:text-7xl">
              {copy.headline}
            </h1>
          </div>
          <div className="flex flex-col justify-between gap-8 py-10 lg:col-span-4 lg:ps-8">
            <p className="text-sm leading-relaxed text-[#2c2c28] sm:text-base">
              {copy.subtitle}
            </p>
            <div className="flex items-end justify-between border-t border-[#0d0d0d]/20 pt-4">
              <span dir="ltr" className="font-mono-telemetry text-xs text-[#0044ff]">
                GRID 12 × 24px
              </span>
              <span dir="ltr" className="font-mono-telemetry text-3xl font-bold text-[#0044ff]">
                1957
              </span>
            </div>
          </div>
        </section>

        {/* Live Interactive Type Specimen Poster */}
        <section className="border-b border-[#0d0d0d] py-10">
          <div className="flex flex-col gap-5 border-b border-[#0d0d0d]/20 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[#2c2c28]">
              <Type className="h-4 w-4 text-[#0044ff]" />
              {copy.testerLabel}
            </span>

            <div className="flex flex-wrap items-center gap-6 text-xs">
              {/* Size Controls */}
              <div className="flex items-center gap-2">
                <span className="text-[#52524c]">{copy.sizeLabel}</span>
                <button
                  type="button"
                  onClick={() => setFontSize((v) => Math.max(32, v - 8))}
                  aria-label="Decrease size"
                  className="cursor-pointer border border-[#0d0d0d] p-1 hover:bg-[#0d0d0d] hover:text-white"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span dir="ltr" className="w-11 text-center font-mono-telemetry font-semibold">
                  {fontSize}px
                </span>
                <button
                  type="button"
                  onClick={() => setFontSize((v) => Math.min(112, v + 8))}
                  aria-label="Increase size"
                  className="cursor-pointer border border-[#0d0d0d] p-1 hover:bg-[#0d0d0d] hover:text-white"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>

              {/* Weight Selector */}
              <div className="flex items-center gap-2">
                <span className="text-[#52524c]">{copy.weightLabel}</span>
                {[400, 600, 800].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWeight(w)}
                    aria-pressed={weight === w}
                    className={cn(
                      "cursor-pointer border px-2.5 py-1 font-mono-telemetry transition",
                      weight === w
                        ? "border-[#0044ff] bg-[#0044ff] text-white"
                        : "border-[#0d0d0d]/30 hover:border-[#0d0d0d]",
                    )}
                  >
                    {w}
                  </button>
                ))}
              </div>

              {/* Tracking Slider */}
              <label className="flex items-center gap-2">
                <span className="text-[#52524c]">{copy.trackingLabel}</span>
                <input
                  type="range"
                  min={-0.05}
                  max={0.08}
                  step={0.005}
                  value={tracking}
                  onChange={(e) => setTracking(Number(e.target.value))}
                  className="w-20 accent-[#0044ff]"
                />
              </label>
            </div>
          </div>

          <textarea
            rows={2}
            value={displayed}
            onChange={(e) => setSampleText(e.target.value)}
            aria-label={copy.testerLabel}
            className="mt-8 w-full resize-none bg-transparent font-display-marine text-[#0d0d0d] focus:outline-none"
            style={{
              fontSize: `${fontSize}px`,
              fontWeight: weight,
              letterSpacing: locale === "en" ? `${tracking}em` : "0em",
              lineHeight: locale === "en" ? 1.08 : 1.32,
            }}
          />
        </section>

        {/* Mathematical Weight Scale Matrix */}
        <section className="grid grid-cols-1 border-b border-[#0d0d0d] lg:grid-cols-12">
          <div className="border-b border-[#0d0d0d] py-8 lg:col-span-4 lg:border-b-0 lg:border-e lg:pe-8">
            <h2 className="font-display-marine text-2xl font-bold">{copy.specimenTitle}</h2>
            <p className="mt-2 text-sm text-[#45453f]">{copy.glyphsLabel}</p>
            <div className="mt-8 border-t border-[#0d0d0d]/20 pt-6 font-display-marine text-5xl font-bold text-[#0044ff]">
              ابپ Aa ضط
            </div>
          </div>
          <div className="divide-y divide-[#0d0d0d]/20 lg:col-span-8 lg:ps-8">
            {[
              { w: 400, name: "Regular 400", text: "فرم از کارکرد پیروی می‌کند · Form follows function" },
              { w: 500, name: "Medium 500", text: "فضای خالی ابزار ساختار است · Whitespace is structure" },
              { w: 700, name: "Bold 700", text: "تباین مطلق و خوانایی · Stark contrast & clarity" },
              { w: 800, name: "ExtraBold 800", text: "هندسهٔ ۱ پیکسلی · 1px Hairline Precision" },
            ].map((row) => (
              <div
                key={row.w}
                className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span dir="ltr" className="shrink-0 font-mono-telemetry text-xs text-[#52524c]">
                  {row.name}
                </span>
                <span
                  className="text-xl text-[#0d0d0d] sm:text-2xl"
                  style={{ fontWeight: row.w }}
                >
                  {row.text}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* License Matrix */}
        <section id="licenses" className="scroll-mt-28 py-12">
          <h2 className="font-display-marine text-3xl font-bold">{copy.licensesTitle}</h2>
          <div className="mt-8 grid grid-cols-1 border-y border-s border-[#0d0d0d] md:grid-cols-3">
            {copy.licenses.map((lic) => {
              const active = selectedPlan === lic.name;
              return (
                <div
                  key={lic.name}
                  className={cn(
                    "flex flex-col justify-between border-e border-[#0d0d0d] p-7 transition-colors",
                    active ? "bg-[#0044ff] text-white" : "bg-[#f5f5f0] text-[#0d0d0d]",
                  )}
                >
                  <div>
                    <h3 className="text-xl font-bold">{lic.name}</h3>
                    <p
                      className={cn(
                        "mt-1 text-xs",
                        active ? "text-white/85" : "text-[#52524c]",
                      )}
                    >
                      {lic.scope}
                    </p>
                    <p
                      dir="ltr"
                      className="mt-8 font-mono-telemetry text-4xl font-extrabold"
                    >
                      {lic.price}
                    </p>
                    <p
                      className={cn(
                        "mt-2 text-xs",
                        active ? "text-white/85" : "text-[#52524c]",
                      )}
                    >
                      {lic.note}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPlan(lic.name)}
                    className={cn(
                      "mt-8 inline-flex cursor-pointer items-center justify-center gap-2 border py-3 text-xs font-semibold transition",
                      active
                        ? "border-white bg-white text-[#0044ff]"
                        : "border-[#0d0d0d] text-[#0d0d0d] hover:bg-[#0d0d0d] hover:text-white",
                    )}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                    <span>{active ? copy.addedLabel : copy.cartBtn}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <footer className="mt-8 flex flex-col gap-2 border-t border-[#0d0d0d] pt-6 text-xs text-[#52524c] sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </footer>
      </main>
    </div>
  );
}
