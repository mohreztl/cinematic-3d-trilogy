"use client";

import { useState } from "react";
import { Compass, Layers, Maximize2 } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { useLanguageStore } from "@/store/useLanguageStore";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/cn";

type FloorKey = "L1" | "L2" | "Roof";

interface RoomPin {
  id: string;
  x: number;
  y: number;
  area: string;
  sun: string;
  name: Record<Locale, string>;
  finish: Record<Locale, string>;
}

const FLOOR_ROOMS: Record<FloorKey, RoomPin[]> = {
  L1: [
    {
      id: "courtyard",
      x: 190,
      y: 120,
      area: "148 m²",
      sun: "S / E",
      name: { fa: "حیاط مرکزی و حوض آینه", en: "Mirror Courtyard", ar: "الفناء المركزي والمرآة المائية" },
      finish: { fa: "سنگ تراورتن تیشه‌ای و آب ساکن", en: "Bush-hammered travertine & reflecting pool", ar: "ترافرتين مصقول وحوض ماء ساكن" },
    },
    {
      id: "gallery",
      x: 340,
      y: 165,
      area: "96 m²",
      sun: "N",
      name: { fa: "گالری نشیمن اصلی", en: "Main Salon Gallery", ar: "صالة العرض الرئيسية" },
      finish: { fa: "بتن اکسپوز گرم و سقف بلوط", en: "Warm board-formed concrete & white oak", ar: "خرسانة دافئة وسقف بلوط" },
    },
  ],
  L2: [
    {
      id: "library",
      x: 155,
      y: 135,
      area: "62 m²",
      sun: "W",
      name: { fa: "کتابخانه معلق", en: "Cantilever Library", ar: "مكتبة معلّقة" },
      finish: { fa: "قفسه‌های گردو و شیشه کم‌آهن", en: "Walnut millwork & low-iron glazing", ar: "رفوف جوز وزجاج منخفض الحديد" },
    },
    {
      id: "suite",
      x: 355,
      y: 120,
      area: "84 m²",
      sun: "E",
      name: { fa: "سوییت افق شرقی", en: "East Horizon Suite", ar: "جناح الأفق الشرقي" },
      finish: { fa: "گچ معدنی مات و پرده کتان", en: "Mineral lime plaster & raw linen", ar: "جص معدني مطفي وكتان طبيعي" },
    },
  ],
  Roof: [
    {
      id: "pavilion",
      x: 250,
      y: 130,
      area: "110 m²",
      sun: "360°",
      name: { fa: "پاویون آسمان و تراس", en: "Sky Pavilion Terrace", ar: "جناح السماء والشرفة" },
      finish: { fa: "پرگولای برنز اکسیدشده و باغ بام", en: "Oxidized bronze pergola & native gravel", ar: "برغولا برونزية وحديقة سطح" },
    },
  ],
};

interface FormaCopy {
  brand: string;
  headline: string;
  lead: string;
  planTitle: string;
  levels: Record<FloorKey, string>;
  areaLabel: string;
  sunLabel: string;
  finishLabel: string;
  stats: Array<{ label: string; value: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, FormaCopy> = {
  fa: {
    brand: "فورما آرشیتکت",
    headline: "معماریِ نور، بتنِ گرم و تناسب‌های سکوت",
    lead: "دفتر معماری معاصر با الهام از مونوگراف‌های Awwwards. طبقات نقشهٔ زیر را جابه‌جا کنید و روی پین هر فضا کلیک نمایید.",
    planTitle: "مستعرض تعاملی پلان و فضاها",
    levels: { L1: "طبقه همکف", L2: "طبقه اول", Roof: "پاویون بام" },
    areaLabel: "مساحت خالص",
    sunLabel: "جهت تابش",
    finishLabel: "متریال اصلی",
    stats: [
      { label: "زیربنای کل", value: "500 m²" },
      { label: "ارتفاع سقف گالری", value: "4.6 m" },
      { label: "شاخص انرژی", value: "Net-Zero A+" },
    ],
    footerLeft: "فورما آرشیتکت · مونوگراف دیجیتال معماری",
    footerRight: "الهام از Awwwards Architecture Grid",
  },
  en: {
    brand: "Forma Architects",
    headline: "Monolithic light, warm concrete, quiet proportion",
    lead: "A contemporary architectural monograph modeled on Awwwards drafting tables. Switch levels and select any room pin to inspect orientation and finishes.",
    planTitle: "Interactive floor-plan viewer",
    levels: { L1: "Level 01", L2: "Level 02", Roof: "Roof Pavilion" },
    areaLabel: "Net Area",
    sunLabel: "Solar Exposure",
    finishLabel: "Primary Material",
    stats: [
      { label: "Gross Floor Area", value: "500 m²" },
      { label: "Gallery Ceiling", value: "4.6 m" },
      { label: "Energy Rating", value: "Net-Zero A+" },
    ],
    footerLeft: "Forma Architects · Architectural Monograph Grid",
    footerRight: "Inspired by Awwwards Architecture Winners",
  },
  ar: {
    brand: "فورما للعمارة",
    headline: "عمارةُ الضوء والخرسانة الدافئة ونِسَب السكون",
    lead: "ملف معماري مستوحى من طاولات الرسم في Awwwards. تنقّل بين الطوابق واضغط على نقاط الغرف لاستكشاف التوجيه والخامات.",
    planTitle: "مستعرض المخطط الأفقي التفاعلي",
    levels: { L1: "الطابق الأرضي", L2: "الطابق الأول", Roof: "جناح السطح" },
    areaLabel: "المساحة الصافية",
    sunLabel: "التوجيه الشمسي",
    finishLabel: "الخامة الرئيسية",
    stats: [
      { label: "إجمالي المساحة", value: "500 m²" },
      { label: "ارتفاع الصالة", value: "4.6 m" },
      { label: "كفاءة الطاقة", value: "Net-Zero A+" },
    ],
    footerLeft: "فورما للعمارة · ملف معماري رقمي",
    footerRight: "مستوحى من مواقع العمارة في Awwwards",
  },
};

export function FormaGridView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const [floor, setFloor] = useState<FloorKey>("L1");
  const rooms = FLOOR_ROOMS[floor];
  const [pinId, setPinId] = useState<string>(rooms[0].id);

  const selectedRoom = rooms.find((r) => r.id === pinId) ?? rooms[0];

  const handleFloorChange = (f: FloorKey) => {
    setFloor(f);
    setPinId(FLOOR_ROOMS[f][0].id);
  };

  return (
    <div
      className="theme-forma-grid min-h-screen bg-[#111315] font-sans-body text-[#f2f0eb]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <TopNav
        brand={copy.brand}
        world="forma-grid"
        ctaLabel={copy.planTitle}
        ctaHref="#plan"
        accentClass="border-[#d4b483]/45 text-[#f2f0eb] hover:bg-[#d4b483]/18"
      />

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        <section className="grid grid-cols-1 gap-8 border-b border-white/14 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="space-y-5 lg:col-span-8">
            <h1 className="font-serif-editorial display-leading text-4xl font-semibold text-[#f8f6f2] sm:text-6xl">
              {copy.headline}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#b8b4aa]">
              {copy.lead}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 lg:col-span-4">
            {copy.stats.map((st) => (
              <div key={st.label} className="border border-white/14 bg-black/30 p-3.5">
                <p className="text-[11px] text-[#9e9a90]">{st.label}</p>
                <p dir="ltr" className="mt-1 font-mono-telemetry text-sm font-semibold text-[#d4b483]">
                  {st.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive SVG Architectural Floor Plan */}
        <section id="plan" className="mt-12 scroll-mt-28">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm font-medium text-[#d4b483]">
              <Layers className="h-4 w-4" />
              <span>{copy.planTitle}</span>
            </div>
            <div className="flex gap-2">
              {(["L1", "L2", "Roof"] as FloorKey[]).map((key) => {
                const active = floor === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleFloorChange(key)}
                    aria-pressed={active}
                    className={cn(
                      "cursor-pointer border px-4 py-2 text-xs font-medium transition",
                      active
                        ? "border-[#d4b483] bg-[#d4b483] text-[#111315]"
                        : "border-white/18 bg-black/25 text-[#f2f0eb] hover:border-white/40",
                    )}
                  >
                    {copy.levels[key]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="border border-white/14 bg-[#0b0d0f]/88 p-4 sm:p-6 lg:col-span-8">
              <svg
                viewBox="0 0 500 260"
                className="h-auto w-full"
                role="img"
                aria-label={copy.levels[floor]}
              >
                {/* Drafting perimeter walls */}
                <rect x="65" y="42" width="370" height="176" fill="none" stroke="#d4b483" strokeWidth="2.5" />
                {floor === "L1" && (
                  <>
                    <rect x="85" y="60" width="190" height="140" fill="rgba(103,195,208,0.08)" stroke="#67c3d0" strokeWidth="1.2" />
                    <line x1="275" y1="42" x2="275" y2="218" stroke="#f2f0eb" strokeWidth="1.4" strokeDasharray="6 4" />
                    <rect x="290" y="70" width="128" height="122" fill="rgba(212,180,131,0.06)" stroke="#f2f0eb" strokeWidth="1" />
                  </>
                )}
                {floor === "L2" && (
                  <>
                    <rect x="75" y="56" width="165" height="148" fill="rgba(212,180,131,0.08)" stroke="#d4b483" strokeWidth="1.2" />
                    <rect x="265" y="56" width="155" height="126" fill="rgba(103,195,208,0.08)" stroke="#67c3d0" strokeWidth="1.2" />
                  </>
                )}
                {floor === "Roof" && (
                  <>
                    <rect x="115" y="68" width="270" height="124" fill="rgba(212,180,131,0.08)" stroke="#d4b483" strokeWidth="1.4" strokeDasharray="5 5" />
                    {[150, 190, 230, 270, 310, 350].map((lx) => (
                      <line key={lx} x1={lx} y1={68} x2={lx} y2={192} stroke="#d4b483" strokeWidth="0.8" opacity="0.45" />
                    ))}
                  </>
                )}

                {/* Dimension markers */}
                <line x1="65" y1="24" x2="435" y2="24" stroke="#67c3d0" strokeWidth="0.8" />
                <text x="250" y="18" textAnchor="middle" fill="#67c3d0" fontSize="10" direction="ltr" unicodeBidi="bidi-override">
                  24.80 m
                </text>

                {/* Interactive Room Pins */}
                {rooms.map((room) => {
                  const active = room.id === selectedRoom.id;
                  return (
                    <g
                      key={room.id}
                      onClick={() => setPinId(room.id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={room.x}
                        cy={room.y}
                        r={active ? 20 : 14}
                        fill={active ? "#d4b483" : "#67c3d0"}
                        opacity={active ? 0.25 : 0.16}
                      />
                      <circle
                        cx={room.x}
                        cy={room.y}
                        r={active ? 8 : 6}
                        fill={active ? "#d4b483" : "#67c3d0"}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            <aside className="flex flex-col justify-between border border-white/14 bg-[#16191c]/90 p-6 sm:p-8 lg:col-span-4">
              <div>
                <span dir="ltr" className="font-mono-telemetry text-xs text-[#67c3d0]">
                  {copy.levels[floor]} · PIN
                </span>
                <h2 className="mt-3 font-serif-editorial text-2xl font-semibold text-white">
                  {selectedRoom.name[locale]}
                </h2>

                <dl className="mt-6 space-y-4 border-t border-white/12 pt-5 text-xs">
                  <div className="flex items-center justify-between">
                    <dt className="inline-flex items-center gap-2 text-[#9e9a90]">
                      <Maximize2 className="h-3.5 w-3.5 text-[#d4b483]" />
                      {copy.areaLabel}
                    </dt>
                    <dd dir="ltr" className="font-mono-telemetry text-sm font-semibold text-white">
                      {selectedRoom.area}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="inline-flex items-center gap-2 text-[#9e9a90]">
                      <Compass className="h-3.5 w-3.5 text-[#67c3d0]" />
                      {copy.sunLabel}
                    </dt>
                    <dd dir="ltr" className="font-mono-telemetry text-sm font-semibold text-white">
                      {selectedRoom.sun}
                    </dd>
                  </div>
                  <div className="border-t border-white/12 pt-4">
                    <dt className="text-[#9e9a90]">{copy.finishLabel}</dt>
                    <dd className="mt-1.5 text-sm text-[#e8e4dc]">
                      {selectedRoom.finish[locale]}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {rooms.map((room) => (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setPinId(room.id)}
                    className={cn(
                      "cursor-pointer border px-3 py-1.5 text-[11px] transition",
                      room.id === selectedRoom.id
                        ? "border-[#d4b483] text-[#d4b483]"
                        : "border-white/14 text-[#b8b4aa] hover:border-white/35",
                    )}
                  >
                    {room.name[locale]}
                  </button>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-2 border-t border-white/14 pt-6 text-xs text-[#9e9a90] sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </footer>
      </main>
    </div>
  );
}
