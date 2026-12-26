"use client";

import { useRef, useState } from "react";
import { Compass, Moon, Sun, Sunrise, Sunset } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EXPERIMENTAL_EDITIONS } from "@/i18n/experimentalMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface SolarPreset {
  hour: number;
  label: string;
  phase: string;
  tempC: number;
}

interface DesertCopy {
  brand: string;
  ctaNav: string;
  coords: string;
  heroTitle: string;
  heroSub: string;
  scrubberTitle: string;
  presets: SolarPreset[];
  metrics: Array<{ label: string; value: (h: number) => string }>;
  pavilionsHeading: string;
  pavilions: Array<{ code: string; title: string; detail: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, DesertCopy> = {
  fa: {
    brand: "رصدخانهٔ کویر",
    ctaNav: "رزرو شب رصد",
    coords: "۳۳°۴۶′ شمالی · ۵۴°۵۲′ شرقی · کویر مرکزی",
    heroTitle: "یک دایرهٔ خشتی رو به آسمان؛ از سپیده‌دم تا کهکشان.",
    heroSub:
      "معماری مدرن کاهگلی با نورگیر دایره‌ای مرکزی؛ ساعت خورشیدی زیر را بین ۵ صبح تا نیمه‌شب بلغزانید تا آسمان کل صفحه، زاویهٔ خورشید، دمای شن و ستارگان راه شیری زنده دگرگون شوند.",
    scrubberTitle: "ساعت خورشیدی ۲۴ ساعته (تم زندهٔ کل صفحه)",
    presets: [
      { hour: 6, label: "۰۶:۰۰ سپیده‌دم", phase: "نور رزگلد فجر", tempC: 15 },
      { hour: 13, label: "۱۳:۰۰ اوج ظهر", phase: "آفتاب خالص کویر", tempC: 37 },
      { hour: 18.5, label: "۱۸:۳۰ غروب زعفرانی", phase: "سایه‌های کشیدهٔ اخرایی", tempC: 24 },
      { hour: 23, label: "۲۳:۰۰ راه شیری", phase: "آسمان بورتل کلاس ۱", tempC: 11 },
    ],
    metrics: [
      { label: "دمای سطح شن", value: (h) => `${Math.round(11 + Math.max(0, Math.sin(((h - 6) / 14) * Math.PI)) * 27)}°C` },
      { label: "زاویهٔ تابش", value: (h) => `${Math.round(Math.max(0, Math.sin(((h - 5.5) / 13.5) * Math.PI)) * 78)}°` },
      { label: "وضوح آسمان شب", value: (h) => (h >= 20 || h <= 5 ? "Bortle 1 · 99%" : "Daylight Clear") },
    ],
    pavilionsHeading: "فضاهای معماری رصدخانهٔ خشتی",
    pavilions: [
      { code: "01", title: "تالار نورگیر دایره‌ای", detail: "سقف گنبدی از خاک کوبیده با دهانهٔ ۶ متری که مسیر ماه و خورشید را روی کف سنگی می‌تاباند." },
      { code: "02", title: "تراس تلسکوپ‌های دابسونی", detail: "سکوی بدون آلودگی نوری با ۴ تلسکوپ ۲۰ اینچی برای رصد سحابی‌ها و کهکشان آندرومدا." },
      { code: "03", title: "خلوتگاه شبانهٔ کاهگل", detail: "هشت سوئیت نیمه‌زیرزمینی با عایق حرارتی طبیعی خاک که در اوج تابستان خنک می‌مانند." },
    ],
    footerLeft: "رصدخانهٔ کویر · معماری مدرن خشت و آسمان تاریک",
    footerRight: "تغییر زندهٔ ۲۴ ساعتهٔ اتمسفر صفحه با ساعت خورشیدی",
  },
  en: {
    brand: "Kavir Observatory",
    ctaNav: "Book Stargazing",
    coords: "33°46′N · 54°52′E · CENTRAL DESERT",
    heroTitle: "One Earthen Oculus Framed Against Infinite Sky.",
    heroSub:
      "Iranian-modernist rammed-earth astronomy lodge—drag the 24-hour solar dial below to transform the entire page live from rose dawn and high zenith to saffron dusk and Milky Way midnight.",
    scrubberTitle: "Live 24-Hour Solar Azimuth Scrubber",
    presets: [
      { hour: 6, label: "06:00 Dawn", phase: "Rose-Gold Horizon", tempC: 15 },
      { hour: 13, label: "13:00 Zenith", phase: "High Desert Sun", tempC: 37 },
      { hour: 18.5, label: "18:30 Dusk", phase: "Saffron Ochre Glow", tempC: 24 },
      { hour: 23, label: "23:00 Midnight", phase: "Bortle 1 Milky Way", tempC: 11 },
    ],
    metrics: [
      { label: "Dune Temp", value: (h) => `${Math.round(11 + Math.max(0, Math.sin(((h - 6) / 14) * Math.PI)) * 27)}°C` },
      { label: "Solar Altitude", value: (h) => `${Math.round(Math.max(0, Math.sin(((h - 5.5) / 13.5) * Math.PI)) * 78)}°` },
      { label: "Sky Transparency", value: (h) => (h >= 20 || h <= 5 ? "Bortle 1 · 99%" : "Zero Haze") },
    ],
    pavilionsHeading: "Rammed-Earth Observatory Wings",
    pavilions: [
      { code: "01", title: "The Solar Oculus Chamber", detail: "A 6-meter circular aperture carved through vaulted adobe casting a moving sundial disc across limestone." },
      { code: "02", title: "Dobsonian Telescope Terrace", detail: "Zero light-pollution viewing deck housing four 20-inch reflectors calibrated for deep-sky nebulae." },
      { code: "03", title: "Subterranean Adobe Suites", detail: "Eight thermally buffered earth suites naturally cool at noon and warmly radiant at desert midnight." },
    ],
    footerLeft: "Kavir Observatory · Rammed-Earth Architecture & Dark-Sky Reserve",
    footerRight: "Live 24-hour solar sky & starfield theme transformation",
  },
  ar: {
    brand: "مرصد كوير",
    ctaNav: "حجز ليلة رصد",
    coords: "٣٣°٤٦′ شمالاً · ٥٤°٥٢′ شرقاً · الصحراء الوسطى",
    heroTitle: "قبةٌ طينيةٌ دائرية تفتح السماء من الفجر إلى المجرة.",
    heroSub:
      "عمارة طينية حديثة ومرصد فلكي في قلب الصحراء؛ حرّك الساعة الشمسية أدناه لتتحوّل سماء الصفحة بأكملها حياً من الفجر والظهيرة إلى الغروب ودرب التبانة.",
    scrubberTitle: "الساعة الشمسية التفاعلية (٢٤ ساعة حيّة)",
    presets: [
      { hour: 6, label: "٠٦:٠٠ الفجر", phase: "شفق وردي هادئ", tempC: 15 },
      { hour: 13, label: "١٣:٠٠ الظهيرة", phase: "شمس الصحراء الساطعة", tempC: 37 },
      { hour: 18.5, label: "١٨:٣٠ الغروب", phase: "توهّج زعفراني دافئ", tempC: 24 },
      { hour: 23, label: "٢٣:٠٠ المجرة", phase: "سماء مظلمة بورتل ١", tempC: 11 },
    ],
    metrics: [
      { label: "حرارة الرمال", value: (h) => `${Math.round(11 + Math.max(0, Math.sin(((h - 6) / 14) * Math.PI)) * 27)}°C` },
      { label: "ارتفاع الشمس", value: (h) => `${Math.round(Math.max(0, Math.sin(((h - 5.5) / 13.5) * Math.PI)) * 78)}°` },
      { label: "صفاء السماء", value: (h) => (h >= 20 || h <= 5 ? "Bortle 1 · 99%" : "نهار صافٍ") },
    ],
    pavilionsHeading: "أجنحة المرصد الطيني",
    pavilions: [
      { code: "01", title: "قاعة القبة الشمسية", detail: "فتحة دائرية بقطر ٦ أمتار في سقف الطين المضغوط ترسم مسار الشمس والقمر على الأرضية." },
      { code: "02", title: "شرفة التلسكوبات الفلكية", detail: "منصة خالية من التلوث الضوئي لرصد السدم ومجرة أندروميدا بالعين والتلسكوب." },
      { code: "03", title: "أجنحة الطين المعزولة", detail: "ثمانية أجنحة محفورة في التربة تحافظ على برودة طبيعية في ذروة الظهيرة." },
    ],
    footerLeft: "مرصد كوير · عمارة الصحراء الحديثة ومحمية السماء المظلمة",
    footerRight: "تحوّل حي لسمة الصفحة والنجوم على مدار ٢٤ ساعة",
  },
};

const STARS = Array.from({ length: 58 }, (_, i) => {
  const h1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  const h2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
  const rx = h1 - Math.floor(h1);
  const ry = h2 - Math.floor(h2);
  return {
    cx: Math.round(24 + rx * 352),
    cy: Math.round(20 + ry * 215),
    r: Number(((i % 3) * 0.55 + 0.75).toFixed(2)),
  };
});

export function DesertCinemaView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EXPERIMENTAL_EDITIONS["desert-cinema"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  // Default to dramatic Saffron Dusk (18.5h) so first fold immediately shines with rich desert sky contrast
  const [hour, setHour] = useState(18.5);

  const isDay = hour >= 8 && hour < 17;
  const isDawn = hour >= 5 && hour < 8;
  const isDusk = hour >= 17 && hour < 20;
  const starOpacity = hour >= 19.5 || hour <= 5.5 ? 0.92 : isDusk ? 0.45 : isDawn ? 0.28 : 0;

  const skyGradient = isDay
    ? "linear-gradient(180deg, #5d8fb5 0%, #c6b69b 52%, #e7d5bc 100%)"
    : isDawn
      ? "linear-gradient(180deg, #273459 0%, #9b5b6b 45%, #e5a97c 100%)"
      : isDusk
        ? "linear-gradient(180deg, #1b2242 0%, #8c3d32 48%, #d48c46 100%)"
        : "linear-gradient(180deg, #070b18 0%, #131b2e 58%, #262135 100%)";

  const pageBg = isDay ? "#e7d5bc" : isDawn ? "#242230" : isDusk ? "#1c151c" : "#0b1020";
  const fgColor = isDay ? "#261c15" : "#f7efe3";
  const mutedFg = isDay ? "#5a4637" : "#cfc2b2";

  // Celestial orb position across the circular oculus
  const normDay = Math.max(0, Math.min(1, (hour - 5.5) / 14));
  const orbX = isDay || isDawn || isDusk ? 65 + normDay * 270 : 265;
  const orbY = isDay || isDawn || isDusk ? 225 - Math.sin(normDay * Math.PI) * 145 : 95;
  const orbColor = isDay ? "#fff7d6" : isDusk || isDawn ? "#ffb566" : "#e2e8f0";

  const hh = Math.floor(hour);
  const mm = Math.round((hour - hh) * 60);
  const clockStr = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;

  return (
    <div
      ref={rootRef}
      className="theme-desert-cinema min-h-screen font-sans-body transition-colors duration-700"
      style={{ backgroundColor: pageBg, color: fgColor }}
    >
      <TopNav
        brand={copy.brand}
        world="desert-cinema"
        ctaLabel={copy.ctaNav}
        ctaHref="#pavilions"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. CIRCULAR MODERNIST OCULUS & LIVE 24-HOUR SOLAR SCRUBBER */}
      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-24 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Monumental Circular Adobe Oculus Skylight */}
          <div className="flex flex-col items-center lg:col-span-6">
            <div className="relative aspect-square w-full max-w-[490px] overflow-hidden rounded-full border-[14px] border-[#a44a28]/85 shadow-[0_36px_110px_rgba(0,0,0,0.48)]">
              <div
                className="absolute inset-0 transition-all duration-700"
                style={{ background: skyGradient }}
              />
              <svg viewBox="0 0 400 400" className="relative z-10 h-full w-full">
                {/* Twinkling Constellations */}
                <g style={{ opacity: starOpacity, transition: "opacity 600ms ease" }}>
                  {STARS.map((s, i) => (
                    <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="#fff8eb" />
                  ))}
                  <path d="M90 88 L138 66 L186 92 L228 62 L280 96" stroke="#d48c46" strokeOpacity="0.45" strokeWidth="1" fill="none" />
                </g>

                {/* Celestial Orb (Sun / Moon) */}
                <circle cx={orbX} cy={orbY} r="44" fill={orbColor} fillOpacity="0.22" />
                <circle cx={orbX} cy={orbY} r="22" fill={orbColor} />

                {/* Layered Desert Dunes + Modernist Adobe Arch Silhouette */}
                <path
                  d="M0 280 Q110 232 215 266 T400 250 L400 400 L0 400 Z"
                  fill={isDay ? "#c99a6b" : isDusk ? "#6e3325" : "#1c2238"}
                />
                <path
                  d="M0 315 Q140 278 265 312 T400 296 L400 400 L0 400 Z"
                  fill={isDay ? "#a4663c" : isDusk ? "#421e1b" : "#101526"}
                />
                {/* Minimalist observatory spire */}
                <rect x="184" y="258" width="32" height="60" fill={isDay ? "#824528" : "#22161c"} />
                <circle cx="200" cy="258" r="16" fill={isDay ? "#d48c46" : "#a44a28"} />
              </svg>

              {/* Floating Live Clock Badge at Bottom of Oculus */}
              <div className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/25 bg-[#131b2e]/85 px-4 py-1.5 font-mono-telemetry text-xs font-bold text-[#f7efe3] backdrop-blur-md">
                <span dir="ltr">{clockStr} · KAVIR SKY</span>
              </div>
            </div>
          </div>

          {/* Right Typography + 24-Hour Solar Dial */}
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono-telemetry text-xs font-semibold text-[#d48c46]">
              <Compass className="h-4 w-4" />
              <span>{copy.coords}</span>
            </div>

            <h1
              data-hero-stagger
              className="font-serif-editorial display-leading text-[clamp(2.4rem,4.4vw,4.1rem)] font-bold"
            >
              {copy.heroTitle}
            </h1>

            <p data-hero-stagger className="max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: mutedFg }}>
              {copy.heroSub}
            </p>

            {/* Interactive 24-Hour Solar Scrubber Panel */}
            <div
              className="space-y-4 rounded-3xl border p-6 backdrop-blur-md"
              style={{
                borderColor: isDay ? "rgba(38,28,21,0.18)" : "rgba(231,213,188,0.22)",
                backgroundColor: isDay ? "rgba(255,250,242,0.72)" : "rgba(19,27,46,0.68)",
              }}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{copy.scrubberTitle}</span>
                <span dir="ltr" className="font-mono-telemetry text-base text-[#d48c46]">
                  {clockStr}
                </span>
              </div>

              <input
                type="range"
                min={5}
                max={23.5}
                step={0.5}
                value={hour}
                onChange={(e) => setHour(Number(e.target.value))}
                className="w-full accent-[#d48c46]"
              />

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {copy.presets.map((p, idx) => {
                  const Icon = idx === 0 ? Sunrise : idx === 1 ? Sun : idx === 2 ? Sunset : Moon;
                  const active = Math.abs(hour - p.hour) < 1.2;
                  return (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setHour(p.hour)}
                      className={cn(
                        "flex flex-col items-start gap-1 rounded-2xl border p-3 text-start text-xs font-bold transition active:scale-[0.97]",
                        active
                          ? "border-[#d48c46] bg-[#d48c46] text-[#131b2e]"
                          : isDay
                            ? "border-[#261c15]/15 bg-white/60 text-[#261c15]"
                            : "border-white/15 bg-white/5 text-[#f7efe3]",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{p.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Atmospheric Metrics */}
              <div className="grid grid-cols-3 gap-3 border-t border-current/15 pt-4">
                {copy.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-[11px] opacity-70">{m.label}</div>
                    <div className="mt-1 font-mono-telemetry text-base font-bold text-[#d48c46]">
                      <span dir="ltr" className="inline-block">{m.value(hour)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. RAMMED-EARTH OBSERVATORY WINGS */}
      <section id="pavilions" className="mx-auto max-w-[1440px] px-5 pb-20 pt-4 sm:px-10">
        <h2 className="font-serif-editorial text-2xl font-bold sm:text-3xl">
          {copy.pavilionsHeading}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {copy.pavilions.map((w) => (
            <article
              key={w.code}
              className="rounded-3xl border p-7"
              style={{
                borderColor: isDay ? "rgba(38,28,21,0.16)" : "rgba(231,213,188,0.18)",
                backgroundColor: isDay ? "rgba(255,250,242,0.58)" : "rgba(255,255,255,0.04)",
              }}
            >
              <div dir="ltr" className="font-mono-telemetry text-xs font-bold text-[#d48c46]">
                CHAMBER {w.code}
              </div>
              <h3 className="mt-3 font-serif-editorial text-xl font-bold">{w.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed" style={{ color: mutedFg }}>
                {w.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-current/15 px-5 py-6 text-xs sm:px-10" style={{ color: mutedFg }}>
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="font-bold text-[#d48c46]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
