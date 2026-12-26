"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Minus, Plus, Waves } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { MASTERPIECE_EDITIONS } from "@/i18n/masterpieceMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface SanctuarySuite {
  id: string;
  name: string;
  area: string;
  nightlyEur: number;
  highlight: string;
  description: string;
  image: string;
}

interface MeridianCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  heroMeta: string;
  suitesHeading: string;
  suitesSub: string;
  nightsLabel: string;
  thermalAddon: string;
  thermalPriceLabel: string;
  totalLabel: string;
  perNight: string;
  reserveBtn: string;
  reserveDone: string;
  suites: SanctuarySuite[];
  ritualsHeading: string;
  rituals: Array<{ time: string; title: string; detail: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, MeridianCopy> = {
  fa: {
    brand: "مِریدیَن سنچوری",
    ctaNav: "رزرو اقامت",
    heroTitle: "سنگِ ساحل، مهِ سپیده‌دم و چشمهٔ خاموش.",
    heroSub:
      "هشت پاویون سنگی بر فراز صخرهٔ فیروزه‌ای دریا با استخرهای آب‌گرم طبیعی در دل غار و سکوت بی‌وقفه‌ای که زمان را متوقف می‌کند.",
    heroCta: "طراحی اقامت شما",
    heroMeta: "۸ پاویون صخره‌ای · چشمهٔ معدنی ۳۹ درجه · ورود با قایق خصوصی",
    suitesHeading: "انتخاب سوئیت و سازندهٔ اقامت",
    suitesSub: "سوئیت معماری و تعداد شب را انتخاب کنید تا هزینهٔ اقامت و دسترسی به غار حرارتی آنی محاسبه شود.",
    nightsLabel: "تعداد شب اقامت",
    thermalAddon: "پکیج کامل غار آب‌گرم و ماساژ سنگ داغ",
    thermalPriceLabel: "+ €380",
    totalLabel: "برآورد کل اقامت",
    perNight: "در هر شب",
    reserveBtn: "ارسال درخواست رزرو اقامت",
    reserveDone: "درخواست اقامت شما ثبت شد — میزبان خصوصی مِریدیَن با شما تماس می‌گیرد.",
    suites: [
      {
        id: "cliff-pavilion",
        name: "پاویون صخره‌ای افق",
        area: "145 m²",
        nightlyEur: 1250,
        highlight: "تاق تراورتن مشرف به دریا",
        description: "تخت کتان روشن، کرکره‌های چوب سرو و استخر آب‌گرم خصوصی لبهٔ صخره.",
        image: "/art/meridian-hotel/meridian-suite.webp",
      },
      {
        id: "thermal-sanctuary",
        name: "سوئیت غار حرارتی",
        area: "180 m²",
        nightlyEur: 1680,
        highlight: "ورودی مستقیم به استخر غار",
        description: "تراش‌خورده در سنگ آهک ساحلی با نورگیر دایره‌ای سقفی و بخار معدنی طبیعی.",
        image: "/art/meridian-hotel/meridian-spa.webp",
      },
      {
        id: "horizon-villa",
        name: "ویلای معلق مِریدیَن",
        area: "290 m²",
        nightlyEur: 2450,
        highlight: "حوض بی‌نهایت و اسکلهٔ اختصاصی",
        description: "دو اتاق خواب، سرآشپز خصوصی و چشم‌انداز ۳۶۰ درجه به خلیج مه‌آلود.",
        image: "/art/meridian-hotel/meridian-hero.webp",
      },
    ],
    ritualsHeading: "ریتم یک روز در مِریدیَن",
    rituals: [
      { time: "06:30", title: "غوطه‌وری سحرگاهی در غار ۳۹ درجه", detail: "نخستین پرتو خورشید از نورگیر سنگی روی آب معدنی زمردی می‌تابد." },
      { time: "13:00", title: "ناهار ساحلی با صید روز و روغن زیتون", detail: "سرو روی تراس سنگ آهک در سایهٔ درختان سرو کهنسال." },
      { time: "18:45", title: "آیین سکوت و شمع در حوض بی‌نهایت", detail: "چای گیاهان کوهی هم‌زمان با محو شدن خط افق در گرگ‌ومیش." },
    ],
    footerLeft: "مِریدیَن سنچوری · هتل معماری صخره‌ای و اسپای حرارتی",
    footerRight: "طراحی گرافیکی با الهام از Aman Resorts و Six Senses",
  },
  en: {
    brand: "Meridian Sanctuary",
    ctaNav: "Reserve Stay",
    heroTitle: "Coastal Limestone, Dawn Mist & Still Thermal Water.",
    heroSub:
      "Eight cantilevered stone pavilions perched above a turquoise cove—anchored by a carved mineral bath cave where the outside world recedes.",
    heroCta: "Compose Your Stay",
    heroMeta: "8 Cliffside Pavilions · 39°C Mineral Cave · Private Tender Arrival",
    suitesHeading: "Architectural Suites & Stay Builder",
    suitesSub: "Choose a stone sanctuary and length of stay to tailor your private thermal itinerary.",
    nightsLabel: "Nights",
    thermalAddon: "Private Thermal Cave & Volcanic Stone Ritual",
    thermalPriceLabel: "+ €380",
    totalLabel: "Estimated Sanctuary Stay",
    perNight: "per night",
    reserveBtn: "Request Sanctuary Reservation",
    reserveDone: "Your stay brief has been received — your Meridian host will respond shortly.",
    suites: [
      {
        id: "cliff-pavilion",
        name: "Horizon Cliff Pavilion",
        area: "145 m²",
        nightlyEur: 1250,
        highlight: "Raw travertine sea arches",
        description: "Pale-linen platform daybed, warm cypress louvers, and a heated cliff-edge plunge terrace.",
        image: "/art/meridian-hotel/meridian-suite.webp",
      },
      {
        id: "thermal-sanctuary",
        name: "Thermal Cave Suite",
        area: "180 m²",
        nightlyEur: 1680,
        highlight: "Direct oculus bath access",
        description: "Carved into coastal limestone beneath a circular daylight shaft over steaming mineral pools.",
        image: "/art/meridian-hotel/meridian-spa.webp",
      },
      {
        id: "horizon-villa",
        name: "Cantilevered Meridian Villa",
        area: "290 m²",
        nightlyEur: 2450,
        highlight: "Infinity basin & private jetty",
        description: "Two stone suites, dedicated private chef, and sweeping 360-degree dawn sea views.",
        image: "/art/meridian-hotel/meridian-hero.webp",
      },
    ],
    ritualsHeading: "Dawn to Dusk at Meridian",
    rituals: [
      { time: "06:30", title: "Oculus Thermal Immersion (39°C)", detail: "A solitary morning beam illuminates steam rising across emerald mineral water." },
      { time: "13:00", title: "Line-Caught Coastal Table", detail: "Harvested sea herbs, stone-pressed olive oil, and grilled catch under cypress shade." },
      { time: "18:45", title: "Candlelit Horizon Quiet", detail: "Wild mountain infusions served beside the mirror basin as sea and sky merge." },
    ],
    footerLeft: "Meridian Sanctuary · Cliffside Architecture & Thermal Spa",
    footerRight: "Art-directed after Aman Resorts & Six Senses",
  },
  ar: {
    brand: "ميريديان سانكتشوري",
    ctaNav: "احجز إقامتك",
    heroTitle: "حجرُ الساحل، ضبابُ الفجر والينبوع الصامت.",
    heroSub:
      "ثمانية أجنحة حجرية معلّقة فوق جرفٍ فيروزي مع كهف حمامات حرارية منحوت في الصخر لسكينة تامة.",
    heroCta: "صمّم إقامتك الآن",
    heroMeta: "٨ أجنحة جرفية · مياه معدنية ٣٩° · وصول بقارب خاص",
    suitesHeading: "الأجنحة المعمارية ومنشئ الإقامة",
    suitesSub: "اختر الجناح وعدد الليالي لحساب تكلفة إقامتك وتجربة الكهف الحراري.",
    nightsLabel: "عدد الليالي",
    thermalAddon: "باقة الكهف الحراري الخاص وطقوس الحجر الساخن",
    thermalPriceLabel: "+ €380",
    totalLabel: "التكلفة التقديرية للإقامة",
    perNight: "لليلة الواحدة",
    reserveBtn: "إرسال طلب حجز الإقامة",
    reserveDone: "تم استلام طلبك — سيتواصل معك مضيف ميريديان الخاص قريباً.",
    suites: [
      {
        id: "cliff-pavilion",
        name: "جناح الأفق الجرفي",
        area: "145 m²",
        nightlyEur: 1250,
        highlight: "أقواس ترافرتين مطلّة على البحر",
        description: "سرير كتان طبيعي وشرائح خشب السرو ومسبح دافئ على حافة الجرف.",
        image: "/art/meridian-hotel/meridian-suite.webp",
      },
      {
        id: "thermal-sanctuary",
        name: "جناح الكهف الحراري",
        area: "180 m²",
        nightlyEur: 1680,
        highlight: "وصول مباشر إلى الحمام الصخري",
        description: "منحوت في الحجر الجيري الساحلي تحت فتحة ضوء سماوية ومياه معدنية دافئة.",
        image: "/art/meridian-hotel/meridian-spa.webp",
      },
      {
        id: "horizon-villa",
        name: "فيلا ميريديان المعلّقة",
        area: "290 m²",
        nightlyEur: 2450,
        highlight: "حوض لانهائي ورصيف خاص",
        description: "جناحان حجريان وشيف خاص وإطلالة بانورامية كاملة على الخليج الضبابي.",
        image: "/art/meridian-hotel/meridian-hero.webp",
      },
    ],
    ritualsHeading: "إيقاع يومٍ هادئ في ميريديان",
    rituals: [
      { time: "06:30", title: "استحمام الفجر الحراري (٣٩°)", detail: "شعاع شمس وحيد يخترق فتحة الكهف فوق البخار المتصاعد." },
      { time: "13:00", title: "غداء ساحلي بصيد اليوم", detail: "أعشاب بحرية وزيت زيتون معصور بالحجر تحت ظلال السرو." },
      { time: "18:45", title: "سكينة الغروب والشموع", detail: "شاي الأعشاب الجبلية على حافة حوض المرآة مع ذوبان الأفق." },
    ],
    footerLeft: "ميريديان سانكتشوري · منتجع معماري وسبا حراري",
    footerRight: "مستوحى من Aman Resorts وSix Senses",
  },
};

export function MeridianHotelView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = MASTERPIECE_EDITIONS["meridian-hotel"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [suiteIdx, setSuiteIdx] = useState(0);
  const [nights, setNights] = useState(3);
  const [withThermal, setWithThermal] = useState(true);
  const [booked, setBooked] = useState(false);

  const suite = copy.suites[suiteIdx] ?? copy.suites[0];
  const totalEur = suite.nightlyEur * nights + (withThermal ? 380 : 0);
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-meridian-hotel min-h-screen bg-[#f3efe8] font-sans-body text-[#24201c]"
    >
      <TopNav
        brand={copy.brand}
        world="meridian-hotel"
        ctaLabel={copy.ctaNav}
        ctaHref="#stay-builder"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. SERENE LIMESTONE CLIFFSIDE DAWN HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#d8cfc2]">
        <img
          src={resolveAssetUrl("/art/meridian-hotel/meridian-hero.webp")}
          alt={copy.brand}
          data-parallax="7"
          className="absolute inset-0 h-[112%] w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(36,32,28,0.34) 0%, rgba(36,32,28,0.08) 45%, rgba(36,32,28,0.78) 100%)",
          }}
        />

        <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-14 pt-32 text-[#faf7f2] sm:px-8 sm:pb-20">
          <div data-hero-stagger className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#24201c]/45 px-4 py-1.5 text-xs backdrop-blur-md">
              <Waves className="h-3.5 w-3.5 text-[#e2ceb5]" />
              <span>{copy.heroMeta}</span>
            </span>
            <h1 className="font-serif-editorial display-leading text-[clamp(2.6rem,6vw,5.4rem)] font-semibold text-white drop-shadow-[0_10px_32px_rgba(0,0,0,0.38)]">
              {copy.heroTitle}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#f1e9de] sm:text-base">
              {copy.heroSub}
            </p>
            <div>
              <a
                href="#stay-builder"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#faf7f2] px-7 py-3.5 text-xs font-semibold text-[#24201c] transition hover:bg-[#d8c0a2] active:scale-[0.97]"
              >
                <span>{copy.heroCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ARCHITECTURAL SUITES & INTERACTIVE STAY CALCULATOR */}
      <section id="stay-builder" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-12 max-w-2xl space-y-2.5">
          <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#24201c] sm:text-5xl">
            {copy.suitesHeading}
          </h2>
          <p className="text-sm text-[#61574c]">{copy.suitesSub}</p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Suite Cards & Live Visual Stage */}
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-[28px] border border-[#24201c]/12 bg-[#e5ddd1] shadow-[0_24px_60px_rgba(36,32,28,0.12)]">
              <img
                src={resolveAssetUrl(suite.image)}
                alt={suite.name}
                className="aspect-[16/10] w-full object-cover transition-opacity duration-300"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {copy.suites.map((s, idx) => {
                const active = idx === suiteIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSuiteIdx(idx);
                      setBooked(false);
                    }}
                    className={cn(
                      "cursor-pointer rounded-2xl border p-4 text-start transition-all active:scale-[0.98]",
                      active
                        ? "border-[#24201c] bg-[#24201c] text-[#f3efe8]"
                        : "border-[#24201c]/14 bg-white text-[#24201c] hover:border-[#24201c]/45",
                    )}
                  >
                    <p className="font-serif-editorial text-lg font-semibold">{s.name}</p>
                    <p className={cn("mt-1 text-[11px]", active ? "text-[#d4c7b7]" : "text-[#6d6257]")}>
                      {s.highlight}
                    </p>
                    <p dir="ltr" className="mt-3 font-mono-telemetry text-xs font-semibold">
                      €{s.nightlyEur.toLocaleString("en-US")} · {s.area}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Stay Calculator Panel */}
          <div className="flex flex-col justify-between rounded-[28px] border border-[#24201c]/14 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="font-mono-telemetry text-xs text-[#9a7b5c]">{suite.highlight}</p>
                <h3 className="mt-1 font-serif-editorial text-3xl font-semibold text-[#24201c]">
                  {suite.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5c534a]">{suite.description}</p>
              </div>

              {/* Nights Stepper */}
              <div className="flex items-center justify-between border-y border-[#24201c]/12 py-4">
                <span className="text-sm font-medium text-[#24201c]">{copy.nightsLabel}</span>
                <div className="inline-flex items-center gap-3 rounded-full border border-[#24201c]/18 px-3 py-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setNights((n) => Math.max(2, n - 1));
                      setBooked(false);
                    }}
                    aria-label="Decrease nights"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-[#24201c]/10"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span dir="ltr" className="min-w-6 text-center font-mono-telemetry text-sm font-bold">
                    {nights}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setNights((n) => Math.min(10, n + 1));
                      setBooked(false);
                    }}
                    aria-label="Increase nights"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-[#24201c]/10"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Thermal Spa Addon Switch */}
              <button
                type="button"
                onClick={() => {
                  setWithThermal((v) => !v);
                  setBooked(false);
                }}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 text-start transition",
                  withThermal
                    ? "border-[#9a7b5c] bg-[#f8f4ed]"
                    : "border-[#24201c]/14 bg-white",
                )}
              >
                <span className="text-xs font-medium text-[#24201c]">{copy.thermalAddon}</span>
                <span dir="ltr" className="shrink-0 font-mono-telemetry text-xs font-bold text-[#9a7b5c]">
                  {copy.thermalPriceLabel}
                </span>
              </button>

              {/* Live Total Readout */}
              <div className="flex items-baseline justify-between pt-2">
                <span className="text-xs text-[#6c6156]">{copy.totalLabel}</span>
                <div className="text-end">
                  <span dir="ltr" className="font-serif-editorial text-3xl font-bold text-[#24201c]">
                    €{totalEur.toLocaleString("en-US")}
                  </span>
                  <span className="ms-2 text-xs text-[#7c7165]">
                    (<span dir="ltr">€{suite.nightlyEur}</span> {copy.perNight})
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              {booked ? (
                <div className="flex items-center gap-2.5 rounded-2xl border border-[#24201c] bg-[#24201c] p-4 text-xs font-medium text-[#f3efe8]">
                  <Check className="h-4 w-4 shrink-0 text-[#d8c0a2]" />
                  <span>{copy.reserveDone}</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setBooked(true)}
                  className="w-full cursor-pointer rounded-2xl bg-[#24201c] py-4 text-xs font-semibold text-[#f3efe8] transition hover:bg-[#9a7b5c] active:scale-[0.98]"
                >
                  {copy.reserveBtn}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. THERMAL BATH CAVE & DAWN-TO-DUSK SANCTUARY RHYTHM */}
      <section className="border-t border-[#24201c]/12 bg-[#ebe5db] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="overflow-hidden rounded-[28px] lg:col-span-6">
            <img
              src={resolveAssetUrl("/art/meridian-hotel/meridian-spa.webp")}
              alt={copy.ritualsHeading}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="space-y-6 lg:col-span-6">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#24201c] sm:text-5xl">
              {copy.ritualsHeading}
            </h2>
            <div className="divide-y divide-[#24201c]/14 border-y border-[#24201c]/14">
              {copy.rituals.map((r) => (
                <div key={r.time} className="grid grid-cols-12 gap-4 py-5">
                  <span dir="ltr" className="col-span-3 font-mono-telemetry text-xs font-semibold text-[#9a7b5c]">
                    {r.time}
                  </span>
                  <div className="col-span-9 space-y-1">
                    <h3 className="font-serif-editorial text-xl font-semibold text-[#24201c]">
                      {r.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#5c534a] sm:text-sm">{r.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#24201c]/14 bg-[#f3efe8] px-5 py-8 text-xs text-[#6d6358] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
