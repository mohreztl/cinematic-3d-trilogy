"use client";

import { useState } from "react";
import { Check, Droplets, Leaf, Sparkles } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { useLanguageStore } from "@/store/useLanguageStore";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/cn";

type RitualKey = "morning" | "barrier" | "night";

interface RitualStep {
  name: string;
  texture: string;
  time: string;
  price: number;
}

interface SableCopy {
  brand: string;
  headline: string;
  lead: string;
  ctaPrimary: string;
  ritualsTitle: string;
  rituals: Record<RitualKey, { label: string; summary: string; steps: RitualStep[] }>;
  totalLabel: string;
  orderBtn: string;
  orderedMsg: string;
  ingredientsTitle: string;
  ingredients: Array<{ name: string; origin: string; role: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, SableCopy> = {
  fa: {
    brand: "سابل بوتانیکال",
    headline: "مراقبتِ خاموشِ پوست با عصاره‌های سردِ مدیترانه‌ای",
    lead: "فرمولاسیون گیاهی بدون عطر مصنوعی در بطری‌های شیشهٔ کهربایی. روتین شخصی خود را انتخاب کنید و ترکیب، بافت و هزینه را به‌صورت زنده ببینید.",
    ctaPrimary: "ساخت روتین شخصی",
    ritualsTitle: "سازندهٔ روتین روز و شب",
    rituals: {
      morning: {
        label: "درخشش صبحگاهی",
        summary: "پاک‌سازی ملایم، آبرسانی عمیق هیالورونیک و محافظت آنتی‌اکسیدانی در ۳ دقیقه.",
        steps: [
          { name: "ژل شویندهٔ برگ زیتون", texture: "فوم ابریشمی بی‌سولفات", time: "45s", price: 34 },
          { name: "سرم ویتامین C و انجیر تیغی", texture: "قطرهٔ سبک سریع‌جذب", time: "30s", price: 68 },
          { name: "امولسیون مرطوب‌کننده جو دوسر", texture: "بافت مخملی مات", time: "45s", price: 52 },
        ],
      },
      barrier: {
        label: "ترمیم سد دفاعی",
        summary: "مناسب پوست‌های حساس و خشک با سرامید گیاهی و اسکوالان خالص زیتون.",
        steps: [
          { name: "بالم پاک‌کنندهٔ بادام شیرین", texture: "روغن به شیر لطیف", time: "60s", price: 42 },
          { name: "اسنس آرام‌بخش گل بابونه", texture: "آبرسان بدون چسبندگی", time: "30s", price: 48 },
          { name: "کرم ترمیم‌کننده سرامید", texture: "بافت غنی بازسازی‌کننده", time: "60s", price: 74 },
        ],
      },
      night: {
        label: "بازسازی شبانه",
        summary: "تجدید سلولی آرام هنگام خواب با باکوچیول گیاهی و روغن دانهٔ گل رز.",
        steps: [
          { name: "تونیک گلاب کوهستانی", texture: "اسپری خنک‌کننده", time: "20s", price: 29 },
          { name: "اکسیر شبانه باکوچیول ۱٪", texture: "جایگزین ملایم رتینول", time: "40s", price: 82 },
          { name: "روغن خشک دانه رز وحشی", texture: "قفل رطوبت شبانه", time: "45s", price: 64 },
        ],
      },
    },
    totalLabel: "جمع مجموعهٔ روتین",
    orderBtn: "افزودن ست روتین به سبد",
    orderedMsg: "ست روتین انتخابی شما با ارسال رایگان و ۲ نمونهٔ سفر ثبت شد.",
    ingredientsTitle: "لغت‌نامهٔ عصاره‌های گیاهی",
    ingredients: [
      { name: "اسکوالان زیتون", origin: "اندلس · پرس سرد", role: "هم‌خوانی کامل با چربی طبیعی پوست و نرم‌کنندگی بی‌سنگینی." },
      { name: "باکوچیول خالص", origin: "گیاه بابچی · ارگانیک", role: "تحریک ملایم کلاژن‌سازی شبانه بدون خشکی یا حساسیت." },
      { name: "انجیر تیغی وحشی", origin: "مراکش · برداشت دستی", role: "سرشار از ویتامین E و اسیدهای چرب برای روشنایی طبیعی." },
    ],
    footerLeft: "سابل بوتانیکال · ادیتوریال روشن گیاهی",
    footerRight: "الهام از Quiet Luxury Editorial در Dribbble",
  },
  en: {
    brand: "Maison Sable",
    headline: "Quiet botanical skincare cold-pressed from the Mediterranean",
    lead: "Unfragranced small-batch formulations bottled in UV-protective amber glass. Compose your morning, barrier, or night ritual live below.",
    ctaPrimary: "Build your ritual",
    ritualsTitle: "Interactive daily ritual builder",
    rituals: {
      morning: {
        label: "Morning Glow",
        summary: "Gentle cleansing, prickly-pear antioxidants, and weightless hydration in three calm steps.",
        steps: [
          { name: "Olive Leaf Gel Cleanser", texture: "Sulfate-free silk foam", time: "45s", price: 34 },
          { name: "Prickly Pear Vitamin C Serum", texture: "Water-light fast absorb", time: "30s", price: 68 },
          { name: "Oat Milk Barrier Emulsion", texture: "Velvet matte finish", time: "45s", price: 52 },
        ],
      },
      barrier: {
        label: "Barrier Repair",
        summary: "Formulated for sensitive or winter-depleted skin using plant ceramides and pure olive squalane.",
        steps: [
          { name: "Sweet Almond Melt Balm", texture: "Oil-to-milk cleanser", time: "60s", price: 42 },
          { name: "Chamomile Calm Essence", texture: "Zero-tack hydrating mist", time: "30s", price: 48 },
          { name: "Triple-Ceramide Recovery Cream", texture: "Rich cushion balm", time: "60s", price: 74 },
        ],
      },
      night: {
        label: "Night Renewal",
        summary: "Restorative overnight cellular turnover powered by 1% botanical bakuchiol and rosehip oil.",
        steps: [
          { name: "Mountain Rosewater Tonic", texture: "Cooling fine mist", time: "20s", price: 29 },
          { name: "1% Bakuchiol Night Elixir", texture: "Gentle retinol alternative", time: "40s", price: 82 },
          { name: "Wild Rosehip Dry Oil", texture: "Breathable moisture seal", time: "45s", price: 64 },
        ],
      },
    },
    totalLabel: "Complete ritual total",
    orderBtn: "Add ritual set to bag",
    orderedMsg: "Your curated ritual set has been saved with complimentary travel vials.",
    ingredientsTitle: "Botanical ingredient glossary",
    ingredients: [
      { name: "Olive Squalane", origin: "Andalusia · Cold-Pressed", role: "Biomimetic lipid restoring suppleness without clogging pores." },
      { name: "Pure Bakuchiol", origin: "Organic Babchi Seed", role: "Supports overnight collagen renewal with zero irritation." },
      { name: "Prickly Pear Seed", origin: "Morocco · Hand-Harvested", role: "Concentrated vitamin E brightening tired complexions." },
    ],
    footerLeft: "Maison Sable · Light Editorial Skincare Lookbook",
    footerRight: "Inspired by Quiet Luxury Editorial on Dribbble",
  },
  ar: {
    brand: "دار سابل",
    headline: "عناية نباتية هادئة معصورة على البارد من حوض المتوسط",
    lead: "تركيبات طبيعية خالية من العطور الصناعية في عبوات زجاجية كهرمانية. اختر روتينك الصباحي أو الليلي وشاهد الخطوات والخامات مباشرة.",
    ctaPrimary: "اصنع روتينك اليومي",
    ritualsTitle: "منشئ الروتين اليومي التفاعلي",
    rituals: {
      morning: {
        label: "إشراقة الصباح",
        summary: "تنظيف لطيف ومضادات أكسدة وترطيب خفيف خلال ثلاث دقائق هادئة.",
        steps: [
          { name: "غسول ورق الزيتون اللطيف", texture: "رغوة حريرية خالية من السلفات", time: "45s", price: 34 },
          { name: "سيروم فيتامين C بالتين الشوكي", texture: "قوام مائي سريع الامتصاص", time: "30s", price: 68 },
          { name: "مستحلب الشوفان المرطب", texture: "لمسة مخملية مطفية", time: "45s", price: 52 },
        ],
      },
      barrier: {
        label: "ترميم الحاجز الواقي",
        summary: "مخصص للبشرة الحساسة والجافة بفضل السيراميد النباتي والسكوالان النقي.",
        steps: [
          { name: "بلسم تنظيف اللوز الحلو", texture: "يتحول من زيت إلى حليب ناعم", time: "60s", price: 42 },
          { name: "خلاصة البابونج المهدئة", texture: "ترطيب خفيف بلا لزوجة", time: "30s", price: 48 },
          { name: "كريم السيراميد الثلاثي", texture: "قوام غني مرمّم للبشرة", time: "60s", price: 74 },
        ],
      },
      night: {
        label: "تجدد ليلي",
        summary: "عناية عميقة أثناء النوم بالباكوتشيول النباتي وزيت بذور الورد البري.",
        steps: [
          { name: "تونيك ماء الورد الجبلي", texture: "رذاذ منعش لطيف", time: "20s", price: 29 },
          { name: "إكسير الباكوتشيول الليلي ١٪", texture: "بديل لطيف للريتينول", time: "40s", price: 82 },
          { name: "زيت الورد البري الجاف", texture: "حفظ الرطوبة طوال الليل", time: "45s", price: 64 },
        ],
      },
    },
    totalLabel: "إجمالي طقم الروتين",
    orderBtn: "أضف طقم الروتين للسلة",
    orderedMsg: "تم حفظ طقم الروتين المخصص مع عينتين مجانيتين للسفر.",
    ingredientsTitle: "معجم المكونات النباتية",
    ingredients: [
      { name: "سكوالان الزيتون", origin: "الأندلس · عصر بارد", role: "يحاكي دهون البشرة الطبيعية لترطيب عميق وخفيف." },
      { name: "الباكوتشيول النقي", origin: "بذور بابتشي عضوية", role: "يعزز الكولاجين ليلاً دون تهيّج أو جفاف." },
      { name: "بذور التين الشوكي", origin: "المغرب · قطف يدوي", role: "غني بفيتامين E لإشراقة طبيعية ومتوازنة." },
    ],
    footerLeft: "دار سابل · تصميم تحريري فاتح للعناية بالبشرة",
    footerRight: "مستوحى من Quiet Luxury Editorial في Dribbble",
  },
};

export function SableNoirView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const [ritualKey, setRitualKey] = useState<RitualKey>("morning");
  const [ordered, setOrdered] = useState(false);

  const active = copy.rituals[ritualKey];
  const total = active.steps.reduce((acc, s) => acc + s.price, 0);

  return (
    <div className="theme-sable-noir min-h-screen bg-[#faf8f4] font-sans-body text-[#1f2b21]">
      <TopNav
        brand={copy.brand}
        world="sable-noir"
        ctaLabel={copy.ctaPrimary}
        ctaHref="#ritual"
        accentClass="border-[#1f2b21]/30 text-[#1f2b21] hover:bg-[#1f2b21] hover:text-[#faf8f4]"
      />

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        {/* Asymmetric Split Editorial Hero */}
        <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <h1 className="font-serif-editorial display-leading text-4xl font-semibold text-[#1a241c] sm:text-6xl">
              {copy.headline}
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-[#4f5c51]">
              {copy.lead}
            </p>
            <a
              href="#ritual"
              className="inline-flex items-center gap-2 rounded-full bg-[#1f2b21] px-7 py-3.5 text-sm font-medium text-[#faf8f4] transition hover:bg-[#2f5238]"
            >
              <span>{copy.ctaPrimary}</span>
            </a>
          </div>

          {/* Bespoke Botanical Editorial Artwork Panel */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-[#1f2b21]/10 bg-[#ece5d8] p-8 sm:p-14">
              <svg
                viewBox="0 0 420 420"
                className="mx-auto h-auto w-full max-w-sm"
                role="img"
                aria-label={copy.brand}
              >
                <defs>
                  <linearGradient id="amberBottle" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#9c6a3c" />
                    <stop offset="50%" stopColor="#6f4421" />
                    <stop offset="100%" stopColor="#3d2210" />
                  </linearGradient>
                </defs>
                {/* Botanical arch */}
                <path
                  d="M60 390 L60 190 A150 150 0 0 1 360 190 L360 390 Z"
                  fill="#e1d8c6"
                />
                {/* Olive branch line art */}
                <path
                  d="M110 340 Q150 220 120 120"
                  fill="none"
                  stroke="#2f5238"
                  strokeWidth="2.2"
                />
                {[
                  [130, 290, -30],
                  [118, 250, 35],
                  [135, 210, -28],
                  [128, 170, 32],
                ].map(([cx, cy, rot]) => (
                  <ellipse
                    key={`${cx}-${cy}`}
                    cx={cx}
                    cy={cy}
                    rx="18"
                    ry="7"
                    fill="#6e8371"
                    opacity="0.78"
                    transform={`rotate(${rot} ${cx} ${cy})`}
                  />
                ))}
                {/* Apothecary amber dropper bottle */}
                <rect x="172" y="156" width="110" height="202" rx="22" fill="url(#amberBottle)" />
                <rect x="188" y="218" width="78" height="86" rx="4" fill="#faf8f4" opacity="0.94" />
                <rect x="205" y="132" width="44" height="28" rx="4" fill="#1a1917" />
                <rect x="215" y="96" width="24" height="38" rx="12" fill="#2c2924" />
                <text
                  x="227"
                  y="258"
                  textAnchor="middle"
                  fill="#1f2b21"
                  fontSize="13"
                  fontWeight="600"
                >
                  SABLE
                </text>
                <text
                  x="227"
                  y="276"
                  textAnchor="middle"
                  fill="#6e8371"
                  fontSize="9"
                >
                  No. 04 · 30 ml
                </text>
              </svg>
            </div>
          </div>
        </section>

        {/* Interactive Daily Ritual Builder */}
        <section id="ritual" className="mt-24 scroll-mt-28">
          <div className="flex flex-col gap-5 border-b border-[#1f2b21]/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-serif-editorial text-3xl font-semibold sm:text-4xl">
              {copy.ritualsTitle}
            </h2>
            <div className="flex flex-wrap gap-2">
              {(["morning", "barrier", "night"] as RitualKey[]).map((key) => {
                const activeBtn = ritualKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setRitualKey(key);
                      setOrdered(false);
                    }}
                    aria-pressed={activeBtn}
                    className={cn(
                      "cursor-pointer rounded-full border px-5 py-2 text-xs font-medium transition",
                      activeBtn
                        ? "border-[#1f2b21] bg-[#1f2b21] text-[#faf8f4]"
                        : "border-[#1f2b21]/20 bg-white/70 text-[#1f2b21] hover:border-[#1f2b21]/50",
                    )}
                  >
                    {copy.rituals[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="divide-y divide-[#1f2b21]/12 rounded-3xl border border-[#1f2b21]/10 bg-white/75 p-6 lg:col-span-8">
              <p className="pb-5 text-sm leading-relaxed text-[#4f5c51]">
                {active.summary}
              </p>
              {active.steps.map((step, i) => (
                <div
                  key={step.name}
                  className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ece5d8] text-[#1f2b21]">
                      {i === 0 ? (
                        <Droplets className="h-4 w-4" />
                      ) : i === 1 ? (
                        <Sparkles className="h-4 w-4" />
                      ) : (
                        <Leaf className="h-4 w-4" />
                      )}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#1f2b21]">
                        {step.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#647066]">{step.texture}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-5 self-end sm:self-center">
                    <span dir="ltr" className="font-mono-telemetry text-xs text-[#6e8371]">
                      {step.time}
                    </span>
                    <span dir="ltr" className="font-mono-telemetry text-base font-semibold text-[#1f2b21]">
                      ${step.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <aside className="flex flex-col justify-between rounded-3xl bg-[#1f2b21] p-7 text-[#faf8f4] lg:col-span-4">
              <div>
                <p className="text-xs text-[#c7d2c8]">{active.label}</p>
                <p className="mt-3 text-sm text-[#e4ebe5]">{copy.totalLabel}</p>
                <p dir="ltr" className="mt-2 font-mono-telemetry text-4xl font-semibold">
                  ${total}
                </p>
              </div>
              {ordered ? (
                <div
                  role="status"
                  className="mt-8 flex items-start gap-2 rounded-2xl bg-white/10 p-4 text-xs leading-relaxed text-[#e6f2e8]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#a7f3d0]" />
                  <span>{copy.orderedMsg}</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setOrdered(true)}
                  className="mt-8 w-full cursor-pointer rounded-full bg-[#faf8f4] py-3.5 text-sm font-semibold text-[#1f2b21] transition hover:bg-[#ece5d8]"
                >
                  {copy.orderBtn}
                </button>
              )}
            </aside>
          </div>
        </section>

        {/* Botanical Glossary */}
        <section className="mt-24 space-y-8">
          <h2 className="font-serif-editorial text-3xl font-semibold sm:text-4xl">
            {copy.ingredientsTitle}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {copy.ingredients.map((item) => (
              <article
                key={item.name}
                className="rounded-3xl border border-[#1f2b21]/10 bg-[#ece5d8]/65 p-7"
              >
                <h3 className="font-serif-editorial text-2xl font-semibold text-[#1f2b21]">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#2f5238]">{item.origin}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#4f5c51]">{item.role}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-20 flex flex-col gap-2 border-t border-[#1f2b21]/15 pt-6 text-xs text-[#647066] sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </footer>
      </main>
    </div>
  );
}
