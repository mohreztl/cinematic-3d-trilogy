"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Compass, Plane } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { MASTERPIECE_EDITIONS } from "@/i18n/masterpieceMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface FlightRoute {
  id: string;
  city: string;
  iata: string;
  duration: string;
  distanceNm: string;
  cruiseMach: string;
  cabinAlt: string;
  targetX: number;
  targetY: number;
  note: string;
}

interface AeroCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  metrics: Array<{ v: string; k: string }>;
  mapHeading: string;
  mapSub: string;
  originCode: string;
  labels: { duration: string; distance: string; mach: string; cabinAlt: string };
  routes: FlightRoute[];
  cabinHeading: string;
  cabinBody: string;
  horizonHeading: string;
  horizonBody: string;
  dispatchBtn: string;
  dispatchDone: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, AeroCopy> = {
  fa: {
    brand: "آئرو هورایزن",
    ctaNav: "درخواست پرواز",
    heroTitle: "قاره‌ها، در سکوتِ ۴۵٬۰۰۰ پایی.",
    heroSub:
      "ناوگان جت‌های فرابرد اختصاصی با بُرد بدون توقف ۷٬۷۰۰ مایل دریایی، کابین ترمه و تراورتن و اعزام پروازی در کمتر از ۴ ساعت.",
    heroCta: "محاسبهٔ مسیر پروازی",
    metrics: [
      { v: "7,700 NM", k: "بُرد بدون توقف فرابرد" },
      { v: "Mach 0.925", k: "حداکثر سرعت کروز" },
      { v: "45,000 ft", k: "سقف پرواز بالای طوفان" },
      { v: "14", k: "صندلی تخت‌شو در ۴ زون" },
    ],
    mapHeading: "نقشهٔ پرواز بدون توقف از مبدأ تهران / دبی",
    mapSub: "مقصد را انتخاب کنید تا قوس مسیر، زمان پرواز در سرعت ماخ و فشار کابین محاسبه شود.",
    originCode: "THR / DXB",
    labels: { duration: "مدت پرواز", distance: "مسافت", mach: "سرعت کروز", cabinAlt: "ارتفاع حسی کابین" },
    routes: [
      {
        id: "zurich",
        city: "زوریخ",
        iata: "ZRH",
        duration: "05h 20m",
        distanceNm: "2,240 NM",
        cruiseMach: "M 0.90",
        cabinAlt: "3,200 ft",
        targetX: 255,
        targetY: 112,
        note: "پرواز صبحگاهی بدون توقف با دسترسی مستقیم به ترمینال خصوصی زوریخ.",
      },
      {
        id: "london",
        city: "لندن فارنبورو",
        iata: "FAB",
        duration: "06h 05m",
        distanceNm: "2,560 NM",
        cruiseMach: "M 0.92",
        cabinAlt: "3,400 ft",
        targetX: 185,
        targetY: 94,
        note: "فرود در فرودگاه اختصاصی Farnborough با تشریفات ۳ دقیقه‌ای گمرک.",
      },
      {
        id: "singapore",
        city: "سنگاپور",
        iata: "XSP",
        duration: "07h 15m",
        distanceNm: "3,570 NM",
        cruiseMach: "M 0.90",
        cabinAlt: "3,500 ft",
        targetX: 525,
        targetY: 222,
        note: "پرواز شبانه با سوئیت خواب تمام‌تخت و سرویس غذای فصلی گرم.",
      },
      {
        id: "tokyo",
        city: "توکیو هاندا",
        iata: "HND",
        duration: "09h 10m",
        distanceNm: "4,480 NM",
        cruiseMach: "M 0.925",
        cabinAlt: "3,800 ft",
        targetX: 585,
        targetY: 136,
        note: "تصفیهٔ هوای ۱۰۰٪ تازه هر ۲ دقیقه برای رسیدن بدون خستگی پرواز.",
      },
    ],
    cabinHeading: "کابین دست‌ساز از ترمهٔ عاجی، گردوی دودی و تراورتن",
    cabinBody:
      "شانزده پنجرهٔ بیضی پانورامیک، عایق صوتی ۴۸ دسی‌بلی و چهار فضای مجزا برای جلسه، استراحت و شام در ارتفاع ۴۵ هزار پایی.",
    horizonHeading: "بالاتر از ابرها و ترافیک تجاری",
    horizonBody:
      "پرواز در لایهٔ استراتوسفر به معنای آسمانی آرام، صرفه‌جویی تا ۲ ساعت در مسیرهای طولانی و کنترل کامل برنامهٔ سفر شماست.",
    dispatchBtn: "درخواست آمادهٔ پرواز برای همین مسیر",
    dispatchDone: "درخواست دیسپچ پروازی ثبت شد — تیم عملیات ۲۴ ساعته آماده پاسخ‌گویی است.",
    footerLeft: "آئرو هورایزن · هوانوردی خصوصی فرابرد",
    footerRight: "طراحی گرافیکی با الهام از Gulfstream و VistaJet",
  },
  en: {
    brand: "Aero Horizon",
    ctaNav: "Flight Dispatch",
    heroTitle: "Continents, Quietly Compressed at 45,000 Feet.",
    heroSub:
      "Ultra-long-range private aviation offering 7,700 NM nonstop reach, bespoke cashmere-and-travertine cabins, and 4-hour global dispatch.",
    heroCta: "Calculate Nonstop Route",
    metrics: [
      { v: "7,700 NM", k: "Nonstop ultra-long range" },
      { v: "Mach 0.925", k: "High-speed cruise ceiling" },
      { v: "45,000 ft", k: "Above commercial turbulence" },
      { v: "14", k: "Sleeper seats across 4 zones" },
    ],
    mapHeading: "Nonstop Flight Arc Calculator",
    mapSub: "Select a destination to inspect flight time, Mach cruise profile, and low cabin altitude.",
    originCode: "THR / DXB",
    labels: { duration: "Flight Time", distance: "Distance", mach: "Cruise Speed", cabinAlt: "Cabin Altitude" },
    routes: [
      {
        id: "zurich",
        city: "Zurich",
        iata: "ZRH",
        duration: "05h 20m",
        distanceNm: "2,240 NM",
        cruiseMach: "M 0.90",
        cabinAlt: "3,200 ft",
        targetX: 255,
        targetY: 112,
        note: "Direct morning departure arriving straight at Zurich's private general aviation terminal.",
      },
      {
        id: "london",
        city: "London Farnborough",
        iata: "FAB",
        duration: "06h 05m",
        distanceNm: "2,560 NM",
        cruiseMach: "M 0.92",
        cabinAlt: "3,400 ft",
        targetX: 185,
        targetY: 94,
        note: "Three-minute tarmac-to-car clearance at dedicated business aviation hub Farnborough.",
      },
      {
        id: "singapore",
        city: "Singapore Seletar",
        iata: "XSP",
        duration: "07h 15m",
        distanceNm: "3,570 NM",
        cruiseMach: "M 0.90",
        cabinAlt: "3,500 ft",
        targetX: 525,
        targetY: 222,
        note: "Overnight lie-flat stateroom configuration with bespoke cellar & warm dining service.",
      },
      {
        id: "tokyo",
        city: "Tokyo Haneda",
        iata: "HND",
        duration: "09h 10m",
        distanceNm: "4,480 NM",
        cruiseMach: "M 0.925",
        cabinAlt: "3,800 ft",
        targetX: 585,
        targetY: 136,
        note: "100% fresh ionized air renewed every two minutes so you land restored without jet lag.",
      },
    ],
    cabinHeading: "Ivory Cashmere, Smoked Walnut & Honed Travertine",
    cabinBody:
      "Sixteen signature panoramic oval windows, whisper-quiet 48 dB acoustics, and four living zones tailored for board meetings or sleep.",
    horizonHeading: "Above Weather & Commercial Corridors",
    horizonBody:
      "Cruising smoothly through the lower stratosphere trims up to two hours off intercontinental journeys on your exact schedule.",
    dispatchBtn: "Request Dispatch for This Route",
    dispatchDone: "Flight brief logged — 24/7 dispatch operations will respond immediately.",
    footerLeft: "Aero Horizon · Ultra-Long-Range Private Aviation",
    footerRight: "Art-directed after Gulfstream & VistaJet flagships",
  },
  ar: {
    brand: "آيرو هورايزن",
    ctaNav: "حجز رحلة خاصة",
    heroTitle: "القارّات تختصر مسافتها في هدوء ٤٥٬٠٠٠ قدم.",
    heroSub:
      "أسطول طائرات خاصة بعيدة المدى بقدرة ٧٬٧٠٠ ميل بحري دون توقف وكابينة كشمير وترافرتين مخصصة.",
    heroCta: "احسب مسار الرحلة",
    metrics: [
      { v: "7,700 NM", k: "مدى طيران دون توقف" },
      { v: "Mach 0.925", k: "سرعة التحليق القصوى" },
      { v: "45,000 ft", k: "ارتفاع فوق الاضطرابات" },
      { v: "14", k: "مقعد نوم في ٤ مقصورات" },
    ],
    mapHeading: "حاسبة قوس الرحلات المباشرة",
    mapSub: "اختر وجهتك لعرض مدة الرحلة وسرعة ماخ وضغط الكابينة المريح.",
    originCode: "THR / DXB",
    labels: { duration: "مدة الرحلة", distance: "المسافة", mach: "سرعة ماخ", cabinAlt: "ارتفاع الكابينة" },
    routes: [
      {
        id: "zurich",
        city: "زيورخ",
        iata: "ZRH",
        duration: "05h 20m",
        distanceNm: "2,240 NM",
        cruiseMach: "M 0.90",
        cabinAlt: "3,200 ft",
        targetX: 255,
        targetY: 112,
        note: "رحلة صباحية مباشرة إلى صالة الطيران الخاص في زيورخ.",
      },
      {
        id: "london",
        city: "لندن فارنبورو",
        iata: "FAB",
        duration: "06h 05m",
        distanceNm: "2,560 NM",
        cruiseMach: "M 0.92",
        cabinAlt: "3,400 ft",
        targetX: 185,
        targetY: 94,
        note: "وصول مباشر إلى مطار الطيران الخاص مع إنهاء الإجراءات خلال ٣ دقائق.",
      },
      {
        id: "singapore",
        city: "سنغافورة",
        iata: "XSP",
        duration: "07h 15m",
        distanceNm: "3,570 NM",
        cruiseMach: "M 0.90",
        cabinAlt: "3,500 ft",
        targetX: 525,
        targetY: 222,
        note: "جناح نوم ليلي متكامل مع خدمة ضيافة ساخنة مخصصة.",
      },
      {
        id: "tokyo",
        city: "طوكيو هانيدا",
        iata: "HND",
        duration: "09h 10m",
        distanceNm: "4,480 NM",
        cruiseMach: "M 0.925",
        cabinAlt: "3,800 ft",
        targetX: 585,
        targetY: 136,
        note: "تجديد ١٠٠٪ للهواء النقي كل دقيقتين للوصول بكامل النشاط.",
      },
    ],
    cabinHeading: "كابينة الكشمير العاجي والجوز المدخّن والترافرتين",
    cabinBody:
      "ست عشرة نافذة بانورامية بيضاوية وعزل صوتي هادئ وأربع مناطق مستقلة للاجتماع والراحة.",
    horizonHeading: "فوق السحب ومسارات الطيران التجاري",
    horizonBody:
      "التحليق الهادئ على ارتفاع ٤٥ ألف قدم يختصر ساعات السفر ويمنحك حرية الجدول الكاملة.",
    dispatchBtn: "اطلب تجهيز الرحلة لهذا المسار",
    dispatchDone: "تم تسجيل طلب التشغيل — فريق العمليات على مدار الساعة في خدمتك.",
    footerLeft: "آيرو هورايزن · الطيران الخاص بعيد المدى",
    footerRight: "مستوحى من Gulfstream وVistaJet",
  },
};

export function AeroHorizonView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = MASTERPIECE_EDITIONS["aero-horizon"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [routeIdx, setRouteIdx] = useState(0);
  const [dispatched, setDispatched] = useState(false);

  const route = copy.routes[routeIdx] ?? copy.routes[0];
  const originX = 368;
  const originY = 166;
  const ctrlX = (originX + route.targetX) / 2;
  const ctrlY = Math.min(originY, route.targetY) - 64;
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-aero-horizon min-h-screen bg-[#0a0f18] font-sans-body text-[#f2f5fa]"
    >
      <TopNav
        brand={copy.brand}
        world="aero-horizon"
        ctaLabel={copy.ctaNav}
        ctaHref="#flight-map"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. TWILIGHT TARMAC AVIATION HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#080c14]">
        <img
          src={resolveAssetUrl("/art/aero-horizon/aero-hero.webp")}
          alt={copy.brand}
          data-parallax="7"
          className="absolute inset-0 h-[112%] w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,15,24,0.62) 0%, rgba(10,15,24,0.16) 45%, rgba(10,15,24,0.94) 100%)",
          }}
        />

        <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-between px-5 pb-12 pt-28 sm:px-8 sm:pb-16">
          <div data-hero-stagger className="max-w-3xl space-y-4">
            <h1 className="font-display-marine marine-leading text-[clamp(2.4rem,5.6vw,5rem)] font-semibold text-white">
              {copy.heroTitle}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#cfd8e6] sm:text-base">
              {copy.heroSub}
            </p>
            <div className="pt-2">
              <a
                href="#flight-map"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#d4b07c] px-6 py-3.5 text-xs font-semibold text-[#0a0f18] transition hover:bg-white active:scale-[0.97]"
              >
                <span>{copy.heroCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div data-hero-stagger className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {copy.metrics.map((m) => (
              <div
                key={m.v}
                className="rounded-2xl border border-white/14 bg-[#0a0f18]/65 p-4 backdrop-blur-xl sm:p-5"
              >
                <p dir="ltr" className="font-mono-telemetry text-xl font-semibold text-[#d4b07c] sm:text-2xl">
                  {m.v}
                </p>
                <p className="mt-1.5 text-xs text-[#c5d0e0]">{m.k}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE SVG FLIGHT-ARC RANGE MAP */}
      <section id="flight-map" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col justify-between gap-6 pb-8 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <h2 className="font-display-marine text-3xl font-semibold text-white sm:text-5xl">
              {copy.mapHeading}
            </h2>
            <p className="text-sm text-[#a6b3c7]">{copy.mapSub}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {copy.routes.map((r, idx) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setRouteIdx(idx);
                  setDispatched(false);
                }}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition active:scale-95",
                  idx === routeIdx
                    ? "border-[#d4b07c] bg-[#d4b07c] text-[#0a0f18]"
                    : "border-white/16 text-[#cbd5e1] hover:border-[#d4b07c]/60",
                )}
              >
                <span>{r.city}</span>{" "}
                <span dir="ltr" className="font-mono-telemetry opacity-75">
                  ({r.iata})
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Radar & Great-Circle Arc Map */}
          <div className="relative overflow-hidden rounded-[28px] border border-white/14 bg-[#0d1422] p-4 sm:p-6 lg:col-span-8">
            <svg viewBox="0 0 680 300" className="h-auto w-full" aria-hidden="true">
              {/* Subtle lat/lon radar grid */}
              {[60, 120, 180, 240].map((y) => (
                <line key={y} x1="0" y1={y} x2="680" y2={y} stroke="rgba(212,176,124,0.09)" />
              ))}
              {[110, 220, 330, 440, 550].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="300" stroke="rgba(212,176,124,0.09)" />
              ))}
              {/* Range rings centered on THR/DXB */}
              <circle cx={originX} cy={originY} r="95" fill="none" stroke="rgba(212,176,124,0.16)" strokeDasharray="3 5" />
              <circle cx={originX} cy={originY} r="185" fill="none" stroke="rgba(212,176,124,0.14)" strokeDasharray="3 5" />
              <circle cx={originX} cy={originY} r="275" fill="none" stroke="rgba(212,176,124,0.1)" strokeDasharray="3 5" />

              {/* All route nodes */}
              {copy.routes.map((r, idx) => (
                <g key={r.id}>
                  <circle
                    cx={r.targetX}
                    cy={r.targetY}
                    r={idx === routeIdx ? 6 : 3.5}
                    fill={idx === routeIdx ? "#d4b07c" : "rgba(255,255,255,0.4)"}
                  />
                  <text
                    x={r.targetX}
                    y={r.targetY - 12}
                    textAnchor="middle"
                    fill={idx === routeIdx ? "#f8fafc" : "rgba(255,255,255,0.5)"}
                    fontSize="11"
                    direction="ltr"
                    unicodeBidi="bidi-override"
                  >
                    {r.iata}
                  </text>
                </g>
              ))}

              {/* Active Great-Circle Flight Arc */}
              <path
                d={`M ${originX} ${originY} Q ${ctrlX} ${ctrlY} ${route.targetX} ${route.targetY}`}
                fill="none"
                stroke="#d4b07c"
                strokeWidth="2.5"
              />
              <circle cx={originX} cy={originY} r="6" fill="#ffffff" />
              <text
                x={originX}
                y={originY + 20}
                textAnchor="middle"
                fill="#d4b07c"
                fontSize="11"
                direction="ltr"
                unicodeBidi="bidi-override"
              >
                {copy.originCode}
              </text>
            </svg>
          </div>

          {/* Flight Telemetry Summary Panel */}
          <div className="flex flex-col justify-between rounded-[28px] border border-[#d4b07c]/28 bg-[#0f1726] p-6 sm:p-7 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-white/12 pb-4">
                <span className="inline-flex items-center gap-2 font-mono-telemetry text-xs text-[#d4b07c]">
                  <Plane className="h-4 w-4" />
                  <span dir="ltr">
                    {copy.originCode} → {route.iata}
                  </span>
                </span>
                <Compass className="h-4 w-4 text-white/50" />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                {[
                  { k: copy.labels.duration, v: route.duration },
                  { k: copy.labels.distance, v: route.distanceNm },
                  { k: copy.labels.mach, v: route.cruiseMach },
                  { k: copy.labels.cabinAlt, v: route.cabinAlt },
                ].map((d) => (
                  <div key={d.k} className="rounded-xl border border-white/10 bg-black/25 p-3.5">
                    <p className="text-[11px] text-[#95a4ba]">{d.k}</p>
                    <p dir="ltr" className="mt-1 font-mono-telemetry text-base font-semibold text-white">
                      {d.v}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[#cfd8e6]">{route.note}</p>
            </div>

            <div className="mt-6">
              {dispatched ? (
                <div className="flex items-center gap-2.5 rounded-2xl border border-[#d4b07c]/45 bg-[#d4b07c]/14 p-3.5 text-xs text-[#f2f5fa]">
                  <Check className="h-4 w-4 shrink-0 text-[#d4b07c]" />
                  <span>{copy.dispatchDone}</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setDispatched(true)}
                  className="w-full cursor-pointer rounded-2xl bg-[#d4b07c] py-3.5 text-xs font-bold text-[#0a0f18] transition hover:bg-white active:scale-[0.98]"
                >
                  {copy.dispatchBtn}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. BESPOKE CABIN & STRATOSPHERE GALLERY */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-[28px] border border-white/12 bg-[#0e1522] lg:col-span-7">
            <img
              src={resolveAssetUrl("/art/aero-horizon/aero-cabin.webp")}
              alt={copy.cabinHeading}
              data-reveal-img
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-display-marine text-2xl font-semibold text-white">
                {copy.cabinHeading}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#b2bfd3]">{copy.cabinBody}</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-white/12 bg-[#0e1522] lg:col-span-5">
            <img
              src={resolveAssetUrl("/art/aero-horizon/aero-horizon.webp")}
              alt={copy.horizonHeading}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-display-marine text-2xl font-semibold text-white">
                {copy.horizonHeading}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#b2bfd3]">{copy.horizonBody}</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-xs text-[#8694aa] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
