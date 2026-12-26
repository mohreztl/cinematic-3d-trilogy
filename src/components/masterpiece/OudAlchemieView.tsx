"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Droplets, Sparkles } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { MASTERPIECE_EDITIONS } from "@/i18n/masterpieceMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import {
  FilmGrainOverlay,
  useFlagshipScroll,
} from "@/components/flagship/GraphicPrimitives";
import type { Locale } from "@/i18n/types";

interface OudCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  concentration: string;
  mixerHeading: string;
  mixerSub: string;
  sliders: { saffron: string; rose: string; oud: string };
  metrics: { longevity: string; sillage: string; character: string };
  characters: { warm: string; floral: string; smoked: string };
  engraveLabel: string;
  engravePlaceholder: string;
  labelEdition: string;
  orderBtn: string;
  orderDone: string;
  botanicalTitle: string;
  botanicalBody: string;
  atelierTitle: string;
  atelierBody: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, OudCopy> = {
  fa: {
    brand: "عود آلشیمی",
    ctaNav: "ساخت ترکیب اختصاصی",
    heroTitle: "رزینِ سوخته، زعفرانِ سرخ و کهربای مایع.",
    heroSub:
      "اکستریت دِ پارفوم با غلظت ۳۸ درصد؛ تقطیرشده در بطری‌های کریستال دودی با درپوش چوب آبنوس سوخته و برچسب دست‌نویس اختصاصی شما.",
    heroCta: "آزمایشگاه میکس عطر",
    concentration: "EXTRAIT DE PARFUM · 38% OIL · 100 ML",
    mixerHeading: "میکسر زندهٔ هرم بویایی و حکاکی برچسب",
    mixerSub: "نسبت زعفران، رز دمشقی و عود کهنه را تنظیم کنید تا ماندگاری، پراکندگی و برچسب اختصاصی بطری شما زنده ساخته شود.",
    sliders: { saffron: "نت آغازین · زعفران قائنات", rose: "نت میانی · رز محمدی سحرچین", oud: "نت پایه · عود کهنهٔ کامبوج" },
    metrics: { longevity: "ماندگاری روی پوست", sillage: "پراکندگی رایحه", character: "شخصیت غالب" },
    characters: { warm: "ادویه‌ای و درخشان", floral: "مخملی و گل‌فام", smoked: "دودی و عمیق" },
    engraveLabel: "نام یا مونوگرام روی برچسب بطری",
    engravePlaceholder: "نام شما (مثلاً A. K.)",
    labelEdition: "تقطیر اختصاصی شماره ۰۴۲",
    orderBtn: "ثبت سفارش بطری سفارشی — €290",
    orderDone: "فرمول اختصاصی و برچسب بطری شما در کارگاه عطر ثبت شد.",
    botanicalTitle: "مواد خامِ بدون سنتتیک — از قائنات تا گراس",
    botanicalBody:
      "کلالهٔ زعفران برداشت اول، پوست درخت عود ۱۲ ساله و گلبرگ رز دمشقی که شش ماه در خمره‌های شیشه‌ای تیره می‌رسند.",
    atelierTitle: "پرکردنِ دستی و مهر موم برای هر سفارش",
    atelierBody:
      "هیچ بطری‌ای از پیش پر نمی‌شود؛ پس از ثبت نسبت دلخواه شما، عطار آتلیه بطری را با پیپت شیشه‌ای پر و امضا می‌کند.",
    footerLeft: "عود آلشیمی · خانهٔ عطرسازی نیش و تقطیر دستی",
    footerRight: "طراحی گرافیکی با الهام از Byredo و Serge Lutens",
  },
  en: {
    brand: "Oud Alchemie",
    ctaNav: "Bespoke Blend",
    heroTitle: "Charred Resin, Crimson Saffron & Molten Amber.",
    heroSub:
      "A 38% Extrait de Parfum housed in faceted smoked crystal with a charred-ebony cap—blended to order and hand-labeled with your initials.",
    heroCta: "Open Olfactory Lab",
    concentration: "EXTRAIT DE PARFUM · 38% OIL · 100 ML",
    mixerHeading: "Live Olfactory Pyramid & Label Monogram",
    mixerSub: "Dial Saffron, Damask Rose, and Aged Oud ratios to calibrate skin longevity, sillage, and your custom apothecary label.",
    sliders: { saffron: "Top · Crimson Saffron", rose: "Heart · Dawn Damask Rose", oud: "Base · 12-Year Aged Oud" },
    metrics: { longevity: "Skin Longevity", sillage: "Sillage Trail", character: "Dominant Accord" },
    characters: { warm: "Spiced Luminous", floral: "Velvet Floral", smoked: "Smoked Resinous" },
    engraveLabel: "Custom Bottle Label Inscription",
    engravePlaceholder: "Your initials (e.g. A. K.)",
    labelEdition: "COMPOUNDED TO ORDER · NO. 042",
    orderBtn: "Commission Bespoke Flacon — €290",
    orderDone: "Your bespoke formula & custom label have been sent to our perfumer.",
    botanicalTitle: "Raw Harvest Botanicals — Zero Synthetic Fillers",
    botanicalBody:
      "First-pick saffron threads, resinous agarwood chips, and dawn-pressed Damask petals macerated for six months in dark glass.",
    atelierTitle: "Hand-Pipetted & Wax-Sealed Per Commission",
    atelierBody:
      "Nothing sits pre-bottled. Once your accord ratios are locked, our Grasse atelier compounds, fills, and signs your flacon by hand.",
    footerLeft: "Oud Alchemie · Artisanal Haute Parfumerie",
    footerRight: "Art-directed after Byredo & Serge Lutens flagships",
  },
  ar: {
    brand: "عود ألكيمي",
    ctaNav: "مزج مخصص",
    heroTitle: "راتنج محترق، زعفران قرمزي وعنبر مصهور.",
    heroSub:
      "إكستريت عطر بتركيز ٣٨٪ داخل زجاجة كريستال مدخّنة بغطاء خشب الأبنوس المحروق وملصق يحمل اسمك الخاص.",
    heroCta: "افتح مختبر العطور",
    concentration: "EXTRAIT DE PARFUM · 38% OIL · 100 ML",
    mixerHeading: "خلاط الهرم العطري والنقش الشخصي للزجاجة",
    mixerSub: "اضبط نسب الزعفران والورد الدمشقي والعود المعتّق لحساب الثبات والفوحان وتخصيص ملصقك فوراً.",
    sliders: { saffron: "المقدمة · زعفران قرمزي", rose: "القلب · ورد دمشقي فجري", oud: "القاعدة · عود معتّق ١٢ عاماً" },
    metrics: { longevity: "الثبات على البشرة", sillage: "انتشار الفوحان", character: "الطابع الغالب" },
    characters: { warm: "توابلي مشرق", floral: "مخملي زهري", smoked: "مدخّن وعميق" },
    engraveLabel: "الاسم أو الأحرف على ملصق الزجاجة",
    engravePlaceholder: "أحرفك الخاصة (مثال: A. K.)",
    labelEdition: "تقطير حسب الطلب · رقم ٠٤٢",
    orderBtn: "اطلب زجاجتك المخصصة — €290",
    orderDone: "تم إرسال تركيبتك والملصق الشخصي إلى دار العطور.",
    botanicalTitle: "مكوّنات نباتية خام بلا إضافات صناعية",
    botanicalBody:
      "خيوط زعفران قطفة أولى ورقائق عود راتنجي وبتلات ورد تُنقع ستة أشهر في أوانٍ زجاجية معتمة.",
    atelierTitle: "تعبئة يدوية بالقطّارة لكل طلب خاص",
    atelierBody:
      "تُعبأ كل زجاجة يدوياً فور تأكيد نسب النوتات وتُختم وتُوقّع باسمك في الأتيليه.",
    footerLeft: "عود ألكيمي · دار العطور الرفيعة والتقطير اليدوي",
    footerRight: "مستوحى من Byredo وSerge Lutens",
  },
};

export function OudAlchemieView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = MASTERPIECE_EDITIONS["oud-alchemie"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [saffron, setSaffron] = useState(65);
  const [rose, setRose] = useState(48);
  const [oud, setOud] = useState(82);
  const [monogram, setMonogram] = useState("M. V.");
  const [ordered, setOrdered] = useState(false);

  const longevityHours = Math.round(11 + (oud * 0.08 + saffron * 0.03));
  const sillageMeters = (1.2 + (saffron + oud) / 145).toFixed(1);
  const character =
    oud >= saffron && oud >= rose
      ? copy.characters.smoked
      : saffron >= rose
        ? copy.characters.warm
        : copy.characters.floral;

  const auraTint = `radial-gradient(circle at 50% 35%, rgba(${Math.round(170 + saffron * 0.6)}, ${Math.round(80 + rose * 0.45)}, ${Math.round(35 + rose * 0.35)}, 0.32) 0%, rgba(18,12,9,0.96) 72%)`;
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-oud-alchemie min-h-screen bg-[#120c09] font-sans-body text-[#f7efe6]"
    >
      <FilmGrainOverlay opacity={0.045} />

      <TopNav
        brand={copy.brand}
        world="oud-alchemie"
        ctaLabel={copy.ctaNav}
        ctaHref="#olfactory-lab"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. VOLCANIC OBSIDIAN & SMOKED CRYSTAL HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#0e0907]">
        <img
          src={resolveAssetUrl("/art/oud-alchemie/oud-hero.webp")}
          alt={copy.brand}
          data-parallax="7"
          className="absolute inset-0 h-[112%] w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(18,12,9,0.62) 0%, rgba(18,12,9,0.14) 46%, rgba(18,12,9,0.95) 100%)",
          }}
        />

        <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-14 pt-32 sm:px-8 sm:pb-20">
          <div data-hero-stagger className="max-w-3xl space-y-5">
            <span dir="ltr" className="inline-block font-mono-telemetry text-xs tracking-widest text-[#d99d55]">
              {copy.concentration}
            </span>
            <h1 className="font-serif-editorial display-leading text-[clamp(2.6rem,6vw,5.4rem)] font-semibold text-[#fbf4ec]">
              {copy.heroTitle}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#dfd1c2] sm:text-base">
              {copy.heroSub}
            </p>
            <div>
              <a
                href="#olfactory-lab"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#c9873d] px-7 py-3.5 text-xs font-semibold text-[#120c09] transition hover:bg-[#fbf4ec] active:scale-[0.97]"
              >
                <span>{copy.heroCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE OLFACTORY PYRAMID MIXER & CUSTOM BOTTLE MONOGRAM */}
      <section
        id="olfactory-lab"
        style={{ background: auraTint }}
        className="border-y border-[#c9873d]/20 px-5 py-20 transition-[background] duration-500 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl space-y-2.5">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fbf4ec] sm:text-5xl">
              {copy.mixerHeading}
            </h2>
            <p className="text-sm text-[#cfc0b0]">{copy.mixerSub}</p>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Sliders & Monogram Input */}
            <div className="space-y-6 rounded-[28px] border border-[#c9873d]/25 bg-[#18100c]/85 p-6 backdrop-blur-xl sm:p-8 lg:col-span-7">
              {[
                { label: copy.sliders.saffron, val: saffron, set: setSaffron },
                { label: copy.sliders.rose, val: rose, set: setRose },
                { label: copy.sliders.oud, val: oud, set: setOud },
              ].map((s) => (
                <div key={s.label} className="space-y-2">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-medium text-[#f4e9dc]">{s.label}</span>
                    <span dir="ltr" className="font-mono-telemetry text-[#d99d55]">
                      {s.val}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={100}
                    value={s.val}
                    aria-label={s.label}
                    onChange={(e) => {
                      s.set(Number(e.target.value));
                      setOrdered(false);
                    }}
                    className="h-1.5 w-full cursor-pointer accent-[#c9873d]"
                  />
                </div>
              ))}

              {/* Custom Bottle Monogram Engraver */}
              <div className="border-t border-white/10 pt-5">
                <label className="block text-xs font-medium text-[#cfc0b0]">
                  {copy.engraveLabel}
                </label>
                <input
                  type="text"
                  maxLength={18}
                  value={monogram}
                  onChange={(e) => setMonogram(e.target.value)}
                  placeholder={copy.engravePlaceholder}
                  className="mt-2 w-full rounded-xl border border-[#c9873d]/35 bg-black/45 px-4 py-3 text-sm text-[#fbf4ec] focus:border-[#c9873d] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-xl border border-white/10 bg-black/30 p-3.5">
                  <p className="text-[11px] text-[#b4a392]">{copy.metrics.longevity}</p>
                  <p dir="ltr" className="mt-1 font-mono-telemetry text-lg font-semibold text-[#d99d55]">
                    {longevityHours}h+
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-3.5">
                  <p className="text-[11px] text-[#b4a392]">{copy.metrics.sillage}</p>
                  <p dir="ltr" className="mt-1 font-mono-telemetry text-lg font-semibold text-white">
                    {sillageMeters} m
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-3.5">
                  <p className="text-[11px] text-[#b4a392]">{copy.metrics.character}</p>
                  <p className="mt-1 text-xs font-semibold text-[#f4e9dc]">{character}</p>
                </div>
              </div>

              {ordered ? (
                <div className="flex items-center gap-2.5 rounded-2xl border border-[#c9873d]/50 bg-[#c9873d]/18 p-4 text-xs font-medium text-[#fbf4ec]">
                  <Check className="h-4 w-4 shrink-0 text-[#d99d55]" />
                  <span>{copy.orderDone}</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setOrdered(true)}
                  className="w-full cursor-pointer rounded-2xl bg-[#c9873d] py-4 text-xs font-bold text-[#120c09] transition hover:bg-[#fbf4ec] active:scale-[0.98]"
                >
                  {copy.orderBtn}
                </button>
              )}
            </div>

            {/* Live Apothecary Bottle Label Preview Card */}
            <div className="flex justify-center lg:col-span-5">
              <div className="relative w-full max-w-sm overflow-hidden rounded-[28px] border border-[#c9873d]/35 bg-[#19110d] p-5 shadow-[0_36px_90px_rgba(0,0,0,0.7)]">
                <img
                  src={resolveAssetUrl("/art/oud-alchemie/oud-hero.webp")}
                  alt={copy.brand}
                  className="aspect-[4/5] w-full rounded-2xl object-cover brightness-90"
                />
                {/* Crisp Tactile Linen Apothecary Label Floating Over Lower Bottle */}
                <div className="absolute inset-x-10 bottom-10 border border-[#1c1612]/25 bg-[#f4efe6]/95 p-5 text-center text-[#1c1612] shadow-2xl backdrop-blur-sm">
                  <p dir="ltr" className="font-mono-telemetry text-[9px] tracking-[0.25em] text-[#7a6d5e]">
                    {copy.labelEdition}
                  </p>
                  <p className="mt-2 font-serif-editorial text-2xl font-bold tracking-tight">
                    {copy.brand}
                  </p>
                  <div className="my-2.5 h-[1px] bg-[#1c1612]/18" />
                  <p className="inline-flex items-center gap-1.5 font-mono-telemetry text-xs font-semibold text-[#9a5e22]">
                    <Sparkles className="h-3 w-3" />
                    <span>{monogram.trim() || "BESPOKE"}</span>
                  </p>
                  <p dir="ltr" className="mt-1.5 font-mono-telemetry text-[10px] text-[#6d6255]">
                    SAF {saffron} · ROS {rose} · OUD {oud}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. RAW BOTANICALS & HAND-PIPETTING DIPTYCH */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <article className="overflow-hidden rounded-[28px] border border-white/10 bg-[#17100c]">
            <img
              src={resolveAssetUrl("/art/oud-alchemie/oud-botanicals.webp")}
              alt={copy.botanicalTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#d99d55]">
                <Droplets className="h-3.5 w-3.5" />
                <span dir="ltr">01 / HARVEST</span>
              </p>
              <h3 className="mt-2 font-serif-editorial text-2xl font-semibold text-[#fbf4ec]">
                {copy.botanicalTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#cbbba9]">{copy.botanicalBody}</p>
            </div>
          </article>

          <article className="overflow-hidden rounded-[28px] border border-white/10 bg-[#17100c]">
            <img
              src={resolveAssetUrl("/art/oud-alchemie/oud-atelier.webp")}
              alt={copy.atelierTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#d99d55]">
                <Droplets className="h-3.5 w-3.5" />
                <span dir="ltr">02 / MACERATION</span>
              </p>
              <h3 className="mt-2 font-serif-editorial text-2xl font-semibold text-[#fbf4ec]">
                {copy.atelierTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#cbbba9]">{copy.atelierBody}</p>
            </div>
          </article>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-xs text-[#9c8d7d] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
