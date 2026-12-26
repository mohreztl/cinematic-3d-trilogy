"use client";

import { useRef, useState } from "react";
import { Compass, Sun, Waves, Zap } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { PREMIER_EDITIONS } from "@/i18n/premierMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface DeckSpec {
  id: "flybridge" | "main" | "hulls";
  name: string;
  area: string;
  detail: string;
}

interface YachtCopy {
  brand: string;
  ctaNav: string;
  rivieraTag: string;
  heroTitle: string;
  heroSub: string;
  speedLabel: string;
  sunLabel: string;
  sunModes: Array<{ label: string; kw: number }>;
  solarInputLabel: string;
  motorDrawLabel: string;
  rangeLabel: string;
  infiniteRange: string;
  decksHeading: string;
  decks: DeckSpec[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, YachtCopy> = {
  fa: {
    brand: "سولاریس کت ۸۸",
    ctaNav: "سفارش ساخت بدنه",
    rivieraTag: "MONACO YACHT LAB · 26.8M SOLAR-ELECTRIC CATAMARAN",
    heroTitle: "کروزِ بی‌صدای اقیانوس؛ بدون یک قطره سوخت فسیلی.",
    heroSub:
      "کاتاماران ۸۸ فوتی با سقف ۶۸ مترمربعی پنل خورشیدی؛ سرعت کروز و شدت آفتاب مدیترانه را تنظیم کنید تا تراز زندهٔ کیلووات، حالت «بُرد بی‌نهایت ∞» و نقشهٔ ۳ عرشه را ببینید.",
    speedLabel: "سرعت کروز دریانوردی (گره)",
    sunLabel: "شدت تابش خورشید روی عرشهٔ بالا",
    sunModes: [
      { label: "ابری ملایم (۹ kW)", kw: 9 },
      { label: "آفتاب مدیترانه (۲۲ kW)", kw: 22 },
      { label: "اوج ظهر تابستان (۳۴ kW)", kw: 34 },
    ],
    solarInputLabel: "تولید زندهٔ خورشیدی",
    motorDrawLabel: "مصرف موتور برقی",
    rangeLabel: "بُرد خودکفای دریایی",
    infiniteRange: "∞ بی‌نهایت (خودکفا)",
    decksHeading: "نقشهٔ معماری سه‌عرشهٔ کاتاماران",
    decks: [
      { id: "flybridge", name: "عرشهٔ خورشیدی بالا (Flybridge)", area: "68 m² Solar Glass", detail: "سقف شیشه‌ای یکپارچه با سلول‌های مونوکریستال ۳۴ کیلوواتی و سکوی هدایت ۳۶۰ درجه." },
      { id: "main", name: "سالن پانورامای اصلی و عرشهٔ چوب ساج", area: "94 m² Teak Salon", detail: "پنجره‌های سرتاسری بدون ستون، میز ناهارخوری ۱۲ نفره و آشپزخانهٔ تمام‌برقی." },
      { id: "hulls", name: "دو بدنهٔ کاتاماران (سوئیت مالک و مهمان)", area: "4 Private Suites", detail: "چهار سوئیت پنجره-اقیانوس با عایق صوتی ۲۹ دسی‌بل و باتری ۵۸۰ کیلووات‌ساعت." },
    ],
    footerLeft: "سولاریس کت ۸۸ · دریانوردی خورشیدی بدون آلایندگی",
    footerRight: "محاسبه‌گر زندهٔ تراز انرژی خورشیدی + پلان معماری ۳ عرشه SVG",
  },
  en: {
    brand: "Solaris Cat 88",
    ctaNav: "Commission Hull",
    rivieraTag: "MONACO YACHT LAB · 26.8M SOLAR-ELECTRIC CATAMARAN",
    heroTitle: "Silent Ocean Voyaging With Zero Diesel.",
    heroSub:
      "An 88-foot Riviera catamaran crowned by 68 m² of flush monocrystalline solar glass—adjust cruising knots and irradiance to inspect live net kW autonomy and our 3-deck layout.",
    speedLabel: "Cruising Speed (Knots)",
    sunLabel: "Solar Roof Irradiance",
    sunModes: [
      { label: "Overcast (9 kW)", kw: 9 },
      { label: "Riviera Sun (22 kW)", kw: 22 },
      { label: "Peak Noon (34 kW)", kw: 34 },
    ],
    solarInputLabel: "Live Solar Harvest",
    motorDrawLabel: "Electric Prop Draw",
    rangeLabel: "Autonomous Range",
    infiniteRange: "∞ Infinite Solar",
    decksHeading: "Interactive 3-Deck Yacht Blueprint",
    decks: [
      { id: "flybridge", name: "Solar Glass Flybridge", area: "68 m² Solar Array", detail: "Flush 34 kW solar roof shading an open-air helm, lounge, and sunpad terrace." },
      { id: "main", name: "Main Teak Panoramic Salon", area: "94 m² Open Deck", detail: "Wrap-around structural glass salon flowing seamlessly onto warm Burmese teak aft decks." },
      { id: "hulls", name: "Twin Hull Owner Suites", area: "4 Ocean Cabins", detail: "Four whisper-quiet staterooms nestled beside a 580 kWh lithium-iron battery bank." },
    ],
    footerLeft: "Solaris Cat 88 · Zero-Emission Solar-Electric Catamaran",
    footerRight: "Live Solar Autonomy Calculator & 3-Deck Architectural SVG Blueprint",
  },
  ar: {
    brand: "سولاريس كات ٨٨",
    ctaNav: "طلب بناء اليخت",
    rivieraTag: "MONACO YACHT LAB · 26.8M SOLAR-ELECTRIC CATAMARAN",
    heroTitle: "إبحارٌ محيطيٌ صامت دون قطرة وقود واحدة.",
    heroSub:
      "كاتاماران بطول ٨٨ قدماً بسقف زجاجي شمسي ٦٨ م²؛ اضبط سرعة الإبحار وسطوع الشمس لمراقبة توازن الطاقة الحي والمدى اللانهائي (∞) ومخطّط الطوابق الثلاثة.",
    speedLabel: "سرعة الإبحار (عقدة)",
    sunLabel: "إشعاع السقف الشمسي",
    sunModes: [
      { label: "غائم (٩ kW)", kw: 9 },
      { label: "شمس المتوسط (٢٢ kW)", kw: 22 },
      { label: "ذروة الظهيرة (٣٤ kW)", kw: 34 },
    ],
    solarInputLabel: "التوليد الشمسي الحي",
    motorDrawLabel: "استهلاك المحرك الكهربائي",
    rangeLabel: "المدى الذاتي",
    infiniteRange: "∞ مدى لانهائي",
    decksHeading: "مخطّط هندسي تفاعلي لـ٣ طوابق",
    decks: [
      { id: "flybridge", name: "السطح الشمسي العلوي", area: "68 m² Solar Glass", detail: "سقف خلايا شمسية مدمج بقدرة ٣٤ كيلوواط ومنصة قيادة بانورامية." },
      { id: "main", name: "الصالون الرئيسي بخشب الساج", area: "94 m² Teak Salon", detail: "صالون زجاجي مفتوح يتصل مباشرة بشرفة الاستجمام الخلفية." },
      { id: "hulls", name: "أجنحة المالك والضيوف المزدوجة", area: "4 Private Suites", detail: "أربع كبائن هادئة ببطاريات ٥٨٠ كيلوواط/ساعة لإبحار ليلي صامت." },
    ],
    footerLeft: "سولاريس كات ٨٨ · يخوت شمسية كهربائية بلا انبعاثات",
    footerRight: "محاكي الاكتفاء الشمسي الحي + مخطّط SVG لـ٣ طوابق",
  },
};

export function SolarYachtView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = PREMIER_EDITIONS["solar-yacht"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [knots, setKnots] = useState(7);
  const [sunIdx, setSunIdx] = useState(1);
  const [deckIdx, setDeckIdx] = useState(0);

  const sunKw = (copy.sunModes[sunIdx] ?? copy.sunModes[1]).kw;
  const motorKw = Math.round(0.42 * Math.pow(knots, 2.25));
  const netKw = sunKw - motorKw;
  const isInfinite = netKw >= 0;
  const rangeNm = isInfinite ? copy.infiniteRange : `${Math.round((580 / Math.abs(netKw)) * knots)} NM`;
  const activeDeck = copy.decks[deckIdx] ?? copy.decks[0];

  return (
    <div
      ref={rootRef}
      className="theme-solar-yacht min-h-screen bg-[#fafcfe] font-sans-body text-[#0a3642]"
    >
      <TopNav
        brand={copy.brand}
        world="solar-yacht"
        ctaLabel={copy.ctaNav}
        ctaHref="#deck-blueprint"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. SUNLIT RIVIERA HERO + LIVE SOLAR ENERGY AUTONOMY ENGINE */}
      <section className="mx-auto max-w-[1440px] px-5 pb-14 pt-24 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Typography + Live Energy Controls */}
          <div className="space-y-6 lg:col-span-5">
            <div dir="ltr" className="inline-flex items-center gap-2 rounded-full border border-[#0a3642]/18 bg-[#eef7fa] px-3.5 py-1 font-mono-telemetry text-[11px] font-bold text-[#0a3642]">
              <Compass className="h-3.5 w-3.5 text-[#b67b48]" />
              <span>{copy.rivieraTag}</span>
            </div>

            <h1
              data-hero-stagger
              className="font-display-marine marine-leading text-[clamp(2.35rem,4.3vw,4rem)] font-black text-[#0a3642]"
            >
              {copy.heroTitle}
            </h1>

            <p data-hero-stagger className="text-sm leading-relaxed text-[#46636d] sm:text-base">
              {copy.heroSub}
            </p>

            {/* Solar vs Speed Simulator */}
            <div className="space-y-5 rounded-3xl border border-[#0a3642]/15 bg-white p-6 shadow-[0_24px_60px_rgba(10,54,66,0.08)]">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="inline-flex items-center gap-1.5">
                    <Waves className="h-4 w-4 text-[#0a3642]" />
                    <span>{copy.speedLabel}</span>
                  </span>
                  <span dir="ltr" className="font-mono-telemetry text-base text-[#b67b48]">
                    {knots} kn
                  </span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={16}
                  step={1}
                  value={knots}
                  onChange={(e) => setKnots(Number(e.target.value))}
                  className="w-full accent-[#0a3642]"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <Sun className="h-4 w-4 text-[#f59e0b]" />
                  <span>{copy.sunLabel}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {copy.sunModes.map((m, idx) => (
                    <button
                      key={m.label}
                      type="button"
                      onClick={() => setSunIdx(idx)}
                      className={cn(
                        "rounded-xl border px-2.5 py-2 text-[11px] font-bold transition active:scale-95",
                        sunIdx === idx
                          ? "border-[#f59e0b] bg-[#fef3c7] text-[#92400e]"
                          : "border-[#0a3642]/15 bg-[#fafcfe] text-[#0a3642]",
                      )}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live kW Autonomy Readout */}
              <div className="grid grid-cols-3 gap-3 border-t border-[#0a3642]/12 pt-4">
                <div>
                  <div className="text-[11px] text-[#5c7882]">{copy.solarInputLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-base font-black text-[#d97706]">
                    <span dir="ltr" className="inline-block">+{sunKw} kW</span>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#5c7882]">{copy.motorDrawLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-base font-black text-[#0a3642]">
                    <span dir="ltr" className="inline-block">−{motorKw} kW</span>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#5c7882]">{copy.rangeLabel}</div>
                  <div className={cn("mt-1 font-mono-telemetry text-sm font-black", isInfinite ? "text-[#059669]" : "text-[#b67b48]")}>
                    {rangeNm}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Top-Down Architectural Yacht Blueprint Stage */}
          <div id="deck-blueprint" className="lg:col-span-7">
            <div className="overflow-hidden rounded-[32px] border border-[#0a3642]/18 bg-[#0a3642] text-white shadow-[0_32px_90px_rgba(10,54,66,0.2)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 px-6 py-4">
                <div className="flex flex-wrap gap-2">
                  {copy.decks.map((d, idx) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDeckIdx(idx)}
                      className={cn(
                        "rounded-full px-3.5 py-1.5 text-xs font-bold transition active:scale-95",
                        deckIdx === idx
                          ? "bg-[#f59e0b] text-[#0a3642]"
                          : "bg-white/10 text-[#d8eef2] hover:bg-white/20",
                      )}
                    >
                      {d.name}
                    </button>
                  ))}
                </div>
                <span dir="ltr" className="inline-flex items-center gap-1.5 font-mono-telemetry text-[11px] text-[#fbbf24]">
                  <Zap className="h-3.5 w-3.5" />
                  <span>{activeDeck.area}</span>
                </span>
              </div>

              {/* Clean Architectural Top-Down Catamaran Blueprint SVG */}
              <div className="relative p-6 sm:p-8">
                <svg viewBox="0 0 680 340" className="w-full">
                  {/* Subtle ocean wave grid */}
                  {[60, 120, 180, 240, 300].map((y) => (
                    <line key={y} x1="0" y1={y} x2="680" y2={y} stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1" />
                  ))}
                  {/* Port & Starboard Twin Catamaran Hulls */}
                  <path d="M56 84 C160 44 470 46 626 94 L626 130 C470 120 180 120 56 84 Z" fill={deckIdx === 2 ? "#b67b48" : "#155161"} stroke="#7dd3fc" strokeWidth="1.5" />
                  <path d="M56 256 C160 296 470 294 626 246 L626 210 C470 220 180 220 56 256 Z" fill={deckIdx === 2 ? "#b67b48" : "#155161"} stroke="#7dd3fc" strokeWidth="1.5" />
                  {/* Main Teak Deck Superstructure */}
                  <rect x="168" y="96" width="420" height="148" rx="22" fill={deckIdx === 1 ? "#b67b48" : "#104554"} stroke="#f8fafc" strokeWidth="1.8" />
                  {/* Solar Glass Flybridge Canopy Array */}
                  <rect
                    x="228"
                    y="112"
                    width="302"
                    height="116"
                    rx="14"
                    fill={deckIdx === 0 ? "#f59e0b" : "#072832"}
                    fillOpacity={deckIdx === 0 ? "0.88" : "0.75"}
                    stroke="#fbbf24"
                    strokeWidth="2"
                  />
                  {/* Solar cell panel divisions */}
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <line key={i} x1={268 + i * 42} y1="112" x2={268 + i * 42} y2="228" stroke="#0a3642" strokeOpacity="0.55" strokeWidth="1.5" />
                  ))}
                  <line x1="228" y1="170" x2="530" y2="170" stroke="#0a3642" strokeOpacity="0.55" strokeWidth="1.5" />
                  {/* Bow Trampoline Netting */}
                  <rect x="92" y="122" width="64" height="96" rx="8" fill="none" stroke="#7dd3fc" strokeDasharray="4 4" strokeWidth="1.4" />
                  {/* Dimension line */}
                  <line x1="56" y1="316" x2="626" y2="316" stroke="#fbbf24" strokeWidth="1.2" />
                  <text x="340" y="308" textAnchor="middle" fill="#fbbf24" fontSize="12" fontFamily="monospace" fontWeight="bold">
                    LOA 26.8M (88 FT) · BEAM 11.4M · 580 KWH
                  </text>
                </svg>

                <div className="mt-4 rounded-2xl border border-white/12 bg-[#07262f] p-4">
                  <div className="text-sm font-bold text-[#fbbf24]">{activeDeck.name}</div>
                  <p className="mt-1 text-xs leading-relaxed text-[#cce4ea]">{activeDeck.detail}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#0a3642]/15 bg-[#0a3642] px-5 py-6 text-xs text-[#d6edf2] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="font-bold text-[#fbbf24]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
