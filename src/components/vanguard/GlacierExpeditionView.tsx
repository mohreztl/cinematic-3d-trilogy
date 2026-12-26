"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Compass, Snowflake, Sparkles } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { VANGUARD_EDITIONS } from "@/i18n/vanguardMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface ArcticSeason {
  id: string;
  month: string;
  title: string;
  kpIndex: string;
  auroraPct: number;
  tempC: string;
  daylight: string;
  snowCm: string;
  excursion: string;
}

interface GlacierCopy {
  brand: string;
  ctaNav: string;
  coords: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  plannerHeading: string;
  plannerSub: string;
  labels: { kp: string; prob: string; temp: string; daylight: string; snow: string };
  seasons: ArcticSeason[];
  auroraTitle: string;
  auroraBody: string;
  loungeTitle: string;
  loungeBody: string;
  bookBtn: string;
  bookDone: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, GlacierCopy> = {
  fa: {
    brand: "نورلند آرکتیک",
    ctaNav: "برنامهٔ شفق قطبی",
    coords: "69°38′N · 18°57′E · TROMSØ FJORD",
    heroTitle: "شیشه، برفِ سپید و سکوتِ مدار قطبی.",
    heroSub:
      "شش کابین معمارانه از چوب سوخته و شیشهٔ سه‌جداره بر لبهٔ گرانیت فیورد نروژ؛ مشرف به آب‌های یخی و پرده‌های شفق قطبی.",
    heroCta: "مشاهدهٔ شاخص زندهٔ شفق قطبی",
    plannerHeading: "پیش‌بینی فصلی شفق قطبی (Kp-Index)",
    plannerSub: "ماه سفر خود را انتخاب کنید تا احتمال رویت شفق، ساعات روشنایی قطبی و دمای فیورد محاسبه شود.",
    labels: { kp: "شاخص ژئومغناطیسی", prob: "احتمال رویت شفق", temp: "میانگین دما", daylight: "روشنایی روز", snow: "عمق برف" },
    seasons: [
      {
        id: "nov",
        month: "نوامبر",
        title: "گرگ‌ومیش آبی فیورد",
        kpIndex: "Kp 4.6",
        auroraPct: 78,
        tempC: "-3 °C",
        daylight: "3.5 h",
        snowCm: "45 cm",
        excursion: "گشت دریایی بی‌صدا با شناور برقی در میان نهنگ‌های ارکا.",
      },
      {
        id: "jan",
        month: "ژانویه",
        title: "اوج شبِ قطبی و شفق",
        kpIndex: "Kp 6.2",
        auroraPct: 94,
        tempC: "-9 °C",
        daylight: "1.2 h",
        snowCm: "110 cm",
        excursion: "رصد شفق قطبی از سقف شیشه‌ای گرم و سونای چوب سدر کنار یخ.",
      },
      {
        id: "mar",
        month: "مارس",
        title: "نور خورشید و یخ کریستالی",
        kpIndex: "Kp 5.4",
        auroraPct: 86,
        tempC: "-4 °C",
        daylight: "11.5 h",
        snowCm: "135 cm",
        excursion: "اسکی کوهستانی با هلیکوپتر از قلهٔ فیورد تا ساحل یخی.",
      },
    ],
    auroraTitle: "پردهٔ سیان و زمردی بر آینهٔ یخ‌زدهٔ فیورد",
    auroraBody:
      "دور از هرگونه آلودگی نوری؛ پنجره‌های پانورامای کابین طوری جهت‌یابی شده‌اند که شفق قطبی مستقیم از روی تخت دیده می‌شود.",
    loungeTitle: "گرمای چوب کاج نوردیک و شومینهٔ معلق",
    loungeBody:
      "بازگشت از سرمای قطبی به سالنی با پوستین طبیعی، شومینهٔ فولادی معلق و نوشیدنی داغ تمشک قطبی.",
    bookBtn: "رزرو کابین شیشه‌ای برای این فصل",
    bookDone: "درخواست اقامت قطبی ثبت شد — راهنمای اعزام نورلند با شما تماس می‌گیرد.",
    footerLeft: "نورلند آرکتیک · معماری قطبی و اقامتگاه فیورد",
    footerRight: "پالت یخ قطبی (#F0F5F9)، سنگ فیورد و شفق سیان",
  },
  en: {
    brand: "Norrland Arctic",
    ctaNav: "Aurora Planner",
    coords: "69°38′N · 18°57′E · TROMSØ FJORD",
    heroTitle: "Frameless Glass, Glacial Ice & Polar Silence.",
    heroSub:
      "Six charred-timber architectural sanctuaries anchored into Norwegian fjord granite—suspended between icy waters and luminous northern skies.",
    heroCta: "Open Aurora Kp Forecast",
    plannerHeading: "Seasonal Aurora Kp-Index & Daylight Planner",
    plannerSub: "Select your expedition window to inspect geomagnetic aurora probability, snowpack depth, and polar light.",
    labels: { kp: "Geomagnetic Index", prob: "Aurora Probability", temp: "Mean Temp", daylight: "Polar Daylight", snow: "Snow Depth" },
    seasons: [
      {
        id: "nov",
        month: "November",
        title: "Blue-Hour Fjord Twilight",
        kpIndex: "Kp 4.6",
        auroraPct: 78,
        tempC: "-3 °C",
        daylight: "3.5 h",
        snowCm: "45 cm",
        excursion: "Silent electric fjord navigation alongside winter orca pods.",
      },
      {
        id: "jan",
        month: "January",
        title: "Deep Polar Night Peak",
        kpIndex: "Kp 6.2",
        auroraPct: 94,
        tempC: "-9 °C",
        daylight: "1.2 h",
        snowCm: "110 cm",
        excursion: "Uninterrupted aurora viewing from heated skylights & cedar ice sauna.",
      },
      {
        id: "mar",
        month: "March",
        title: "Solar Ice & Crystal Peaks",
        kpIndex: "Kp 5.4",
        auroraPct: 86,
        tempC: "-4 °C",
        daylight: "11.5 h",
        snowCm: "135 cm",
        excursion: "Summit-to-sea ski touring descending straight to our fjord jetty.",
      },
    ],
    auroraTitle: "Cyan & Emerald Curtains Reflected Across Still Ice",
    auroraBody:
      "Zero light pollution across forty nautical miles—every cabin roof aligns northward toward the auroral oval.",
    loungeTitle: "Pale Nordic Pine & Suspended Steel Hearth",
    loungeBody:
      "Step in from sub-zero winds to sheepskin warmth, crackling birch wood, and hot cloudberry infusions.",
    bookBtn: "Reserve Glass Cabin for This Season",
    bookDone: "Arctic expedition request logged — our Tromsø concierge will respond shortly.",
    footerLeft: "Norrland Arctic · Polar Architecture & Expedition Lodge",
    footerRight: "Glacial White (#F0F5F9), Deep Fjord Slate & Aurora Cyan",
  },
  ar: {
    brand: "نورلاند أركتيك",
    ctaNav: "مخطط الشفق",
    coords: "69°38′N · 18°57′E · TROMSØ FJORD",
    heroTitle: "زجاجٌ نقي، جليدٌ قطبي وسكونُ المضايق.",
    heroSub:
      "ستة أجنحة معمارية من الخشب المحروق والزجاج البانورامي فوق صخور المضايق النرويجية تحت سماء الشفق القطبي.",
    heroCta: "استعرض مؤشر الشفق الحي",
    plannerHeading: "المخطط الفصلي لمؤشر الشفق القطبي (Kp)",
    plannerSub: "اختر شهر رحلتك لمشاهدة احتمالية الشفق القطبي وساعات الضوء وعمق الثلوج.",
    labels: { kp: "المؤشر المغناطيسي", prob: "احتمال الشفق", temp: "الحرارة", daylight: "ساعات الضوء", snow: "عمق الثلج" },
    seasons: [
      {
        id: "nov",
        month: "نوفمبر",
        title: "غسق المضايق الأزرق",
        kpIndex: "Kp 4.6",
        auroraPct: 78,
        tempC: "-3 °C",
        daylight: "3.5 h",
        snowCm: "45 cm",
        excursion: "إبحار كهربائي صامت في المضيق لمشاهدة الحيتان الشتوية.",
      },
      {
        id: "jan",
        month: "يناير",
        title: "ذروة الليل القطبي والشفق",
        kpIndex: "Kp 6.2",
        auroraPct: 94,
        tempC: "-9 °C",
        daylight: "1.2 h",
        snowCm: "110 cm",
        excursion: "مراقبة الشفق القطبي من السقف الزجاجي الدافئ وساونا الأرز.",
      },
      {
        id: "mar",
        month: "مارس",
        title: "شمس الجليد والقمم البلورية",
        kpIndex: "Kp 5.4",
        auroraPct: 86,
        tempC: "-4 °C",
        daylight: "11.5 h",
        snowCm: "135 cm",
        excursion: "تزلج جبلي من القمم الجليدية نزولاً حتى رصيف المضيق.",
      },
    ],
    auroraTitle: "ستائر الشفق السماوي فوق مرآة البحيرة المتجمدة",
    auroraBody:
      "انعدام تام للتلوث الضوئي مع توجيه كل نافذة نحو الشمال لرؤية الشفق مباشرة من السرير.",
    loungeTitle: "دفء خشب الصنوبر الشمالي والمدفأة المعلّقة",
    loungeBody:
      "عودة دافئة من الصقيع إلى صالة خشبية إسكندنافية وموقد حطب معلّق ومشروب التوت القطبي.",
    bookBtn: "احجز الكابينة الزجاجية لهذا الموسم",
    bookDone: "تم تسجيل طلب رحلتك القطبية — سيتواصل معك فريق ترومسو قريباً.",
    footerLeft: "نورلاند أركتيك · عمارة قطبية وملاذ المضايق",
    footerRight: "لوحة الثلج القطبي (#F0F5F9) وأردواز الفيورد والشفق السماوي",
  },
};

export function GlacierExpeditionView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = VANGUARD_EDITIONS["glacier-expedition"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [seasonIdx, setSeasonIdx] = useState(1);
  const [booked, setBooked] = useState(false);

  const season = copy.seasons[seasonIdx] ?? copy.seasons[1];
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-glacier-expedition min-h-screen bg-[#f0f5f9] font-sans-body text-[#142636]"
    >
      <TopNav
        brand={copy.brand}
        world="glacier-expedition"
        ctaLabel={copy.ctaNav}
        ctaHref="#aurora-planner"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. CRISP NORDIC DAYLIGHT FJORD HERO */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 sm:pt-28">
        <div className="grid grid-cols-1 items-end gap-6 pb-7 lg:grid-cols-12">
          <div data-hero-stagger className="space-y-3 lg:col-span-8">
            <span dir="ltr" className="inline-flex items-center gap-2 rounded-full border border-[#142636]/18 bg-white px-3.5 py-1 font-mono-telemetry text-[11px] font-semibold text-[#0284c7]">
              <Snowflake className="h-3.5 w-3.5" />
              <span>{copy.coords}</span>
            </span>
            <h1 className="font-display-marine marine-leading text-[clamp(2.4rem,5.4vw,4.9rem)] font-bold tracking-[-0.03em] text-[#142636]">
              {copy.heroTitle}
            </h1>
          </div>
          <div data-hero-stagger className="space-y-4 lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#465b6e]">{copy.heroSub}</p>
            <a
              href="#aurora-planner"
              className="inline-flex items-center gap-2 rounded-full bg-[#142636] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#0284c7] active:scale-[0.97]"
            >
              <span>{copy.heroCta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[28px] border border-[#142636]/12 bg-[#dce7f0] shadow-[0_28px_72px_rgba(20,38,54,0.14)]">
          <img
            src={resolveAssetUrl("/art/glacier-expedition/glacier-hero.webp")}
            alt={copy.brand}
            data-parallax="6"
            className="aspect-[16/9] max-h-[62vh] w-full object-cover"
          />
        </div>
      </section>

      {/* 2. DEEP FJORD SLATE (#142636) AURORA KP-INDEX PLANNER */}
      <section
        id="aurora-planner"
        className="bg-[#142636] px-5 py-20 text-[#f0f5f9] sm:px-8 sm:py-28"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 18%, rgba(56,189,248,0.22) 0%, transparent 48%), radial-gradient(circle at 18% 82%, rgba(16,185,129,0.16) 0%, transparent 45%)",
        }}
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 font-mono-telemetry text-xs text-[#38bdf8]">
                <Sparkles className="h-3.5 w-3.5" />
                <span dir="ltr">AURORA TELEMETRY · 69°N</span>
              </span>
              <h2 className="font-display-marine text-3xl font-bold text-white sm:text-5xl">
                {copy.plannerHeading}
              </h2>
              <p className="max-w-xl text-sm text-[#b7cadb]">{copy.plannerSub}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {copy.seasons.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setSeasonIdx(idx);
                    setBooked(false);
                  }}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition active:scale-95",
                    idx === seasonIdx
                      ? "border-[#38bdf8] bg-[#38bdf8] text-[#0c1b29]"
                      : "border-white/20 text-[#d4e3f0] hover:border-[#38bdf8]/60",
                  )}
                >
                  {s.month}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 rounded-[28px] border border-white/14 bg-[#0f1f2d]/85 p-6 backdrop-blur-xl sm:p-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div>
                <h3 className="font-display-marine text-2xl font-bold text-white sm:text-3xl">
                  {season.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#c6d8e8]">{season.excursion}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { k: copy.labels.kp, v: season.kpIndex },
                  { k: copy.labels.temp, v: season.tempC },
                  { k: copy.labels.daylight, v: season.daylight },
                  { k: copy.labels.snow, v: season.snowCm },
                ].map((m) => (
                  <div key={m.k} className="rounded-xl border border-white/12 bg-black/20 p-3.5">
                    <p className="text-[11px] text-[#9cb5ca]">{m.k}</p>
                    <p dir="ltr" className="mt-1.5 font-mono-telemetry text-lg font-bold text-[#38bdf8]">
                      {m.v}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs text-[#cde0f0]">
                  <span>{copy.labels.prob}</span>
                  <span dir="ltr" className="font-mono-telemetry font-bold text-[#38bdf8]">
                    {season.auroraPct}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/12">
                  <div
                    style={{ width: `${season.auroraPct}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-[#38bdf8] to-[#34d399] transition-all duration-500"
                  />
                </div>
              </div>

              {booked ? (
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#38bdf8]/45 bg-[#38bdf8]/15 px-5 py-3 text-xs font-medium text-white">
                  <Check className="h-4 w-4 text-[#38bdf8]" />
                  <span>{copy.bookDone}</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setBooked(true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#38bdf8] px-6 py-3.5 text-xs font-bold text-[#0c1b29] transition hover:bg-white active:scale-[0.97]"
                >
                  <Compass className="h-4 w-4" />
                  <span>{copy.bookBtn}</span>
                </button>
              )}
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/14 lg:col-span-5">
              <img
                src={resolveAssetUrl("/art/glacier-expedition/glacier-aurora.webp")}
                alt={copy.auroraTitle}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. NORDIC PINE LOUNGE & ARCTIC AURORA STORY */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="overflow-hidden rounded-[28px] border border-[#142636]/12 lg:col-span-7">
            <img
              src={resolveAssetUrl("/art/glacier-expedition/glacier-lounge.webp")}
              alt={copy.loungeTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="space-y-5 lg:col-span-5">
            <h2 className="font-display-marine text-3xl font-bold text-[#142636] sm:text-4xl">
              {copy.loungeTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#465b6e] sm:text-base">{copy.loungeBody}</p>
            <div className="border-t border-[#142636]/15 pt-5">
              <h3 className="font-display-marine text-xl font-bold text-[#0284c7]">
                {copy.auroraTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#465b6e]">{copy.auroraBody}</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#142636]/15 px-5 py-8 text-xs text-[#54687a] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
