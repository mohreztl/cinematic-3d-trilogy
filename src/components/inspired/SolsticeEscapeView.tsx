"use client";

import { useState } from "react";
import { Calendar, Check, MapPin, Users } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { useLanguageStore } from "@/store/useLanguageStore";
import type { Locale } from "@/i18n/types";

type DestKey = "aegean" | "desert" | "alpine";

interface DestTheme {
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  accentFg: string;
  line: string;
  path: string;
  stops: Array<[number, number]>;
}

const DEST_THEMES: Record<DestKey, DestTheme> = {
  aegean: {
    bg: "#eef5f7",
    surface: "rgba(255,255,255,0.82)",
    text: "#0d3b4c",
    muted: "#446a78",
    accent: "#0d9488",
    accentFg: "#ffffff",
    line: "rgba(13,59,76,0.14)",
    path: "M40,210 C120,160 150,90 230,115 C310,140 340,70 430,85",
    stops: [
      [40, 210],
      [230, 115],
      [430, 85],
    ],
  },
  desert: {
    bg: "#1e120c",
    surface: "rgba(44,26,18,0.84)",
    text: "#fbf1e6",
    muted: "#d2b49c",
    accent: "#e07a3f",
    accentFg: "#1e120c",
    line: "rgba(251,241,230,0.16)",
    path: "M45,190 C130,220 190,120 265,130 C335,140 365,65 435,95",
    stops: [
      [45, 190],
      [265, 130],
      [435, 95],
    ],
  },
  alpine: {
    bg: "#0e1a16",
    surface: "rgba(22,42,35,0.84)",
    text: "#eff7f3",
    muted: "#aec7ba",
    accent: "#34d399",
    accentFg: "#071a13",
    line: "rgba(239,247,243,0.15)",
    path: "M35,205 C110,130 175,180 245,100 C320,30 375,115 440,68",
    stops: [
      [35, 205],
      [245, 100],
      [440, 68],
    ],
  },
};

interface SolsticeCopy {
  brand: string;
  headline: string;
  lead: string;
  searchDest: string;
  searchNights: string;
  searchGuests: string;
  bookBtn: string;
  bookedMsg: string;
  itineraryTitle: string;
  nightlyUnit: string;
  totalLabel: string;
  dests: Record<
    DestKey,
    { label: string; region: string; nightly: number; summary: string; stops: [string, string, string] }
  >;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, SolsticeCopy> = {
  fa: {
    brand: "سولستیس ریتریت",
    headline: "مقصد را عوض کن؛ کل حال‌وهوای صفحه تغییر می‌کند",
    lead: "اقامتگاه‌های بوتیک در ساحل اژه، صحرای مراکش و آلپ سوئیس با نوار جست‌وجوی شناور و نقشهٔ توپوگرافی مسیر.",
    searchDest: "مقصد",
    searchNights: "شب اقامت",
    searchGuests: "مهمان",
    bookBtn: "رزرو این سفر",
    bookedMsg: "پیش‌رزرو اقامتگاه ثبت شد و برنامهٔ سفر PDF به ایمیل شما ارسال می‌شود.",
    itineraryTitle: "مسیر پیشنهادی و ایستگاه‌های سفر",
    nightlyUnit: "دلار / شب",
    totalLabel: "برآورد کل اقامت",
    dests: {
      aegean: {
        label: "جزایر اژه",
        region: "یونان · آب‌های فیروزه‌ای",
        nightly: 420,
        summary: "سوییت‌های سنگ‌آهکی سفید مشرف به خلیج آرام با قایق‌سواری غروب.",
        stops: ["میکلوس · ویلای صخره‌ای", "فولگاندروس · شام ساحلی", "میلوس · خلیج بلورین"],
      },
      desert: {
        label: "صحرای مراکش",
        region: "مرزوقا · شب‌های پرستاره",
        nightly: 360,
        summary: "کمپ‌های لوکس کاهگلی میان تپه‌های شنی نارنجی و رصدگاه اختصاصی آسمان.",
        stops: ["مراکش · ریاض باغ‌دار", "دره دادس · شامگاه زعفران", "مرزوقا · چادر ستاره‌نگر"],
      },
      alpine: {
        label: "کوهستان آلپ",
        region: "سوئیس · هوای کاج و برف",
        nightly: 510,
        summary: "شاله چوبی مینیمال با اسپا بخار آب‌گرم رو به قله‌های یخ‌زده.",
        stops: ["زرمات · شاله پانوراما", "ریفل‌آلپ · مسیر پیاده‌روی", "سن‌موریتز · اسپا کوهستان"],
      },
    },
    footerLeft: "سولستیس ریتریت · رابط تغییر رنگ زندهٔ سفر",
    footerRight: "الهام از Travel Mood-Shift UI در Dribbble",
  },
  en: {
    brand: "Solstice Retreats",
    headline: "Pick a horizon and watch the entire world shift",
    lead: "Architectural hideaways across the Aegean, Moroccan Sahara, and Swiss Alps — complete with a floating search pill and live topographic route map.",
    searchDest: "Destination",
    searchNights: "Nights",
    searchGuests: "Guests",
    bookBtn: "Reserve retreat",
    bookedMsg: "Retreat hold confirmed. Your bespoke itinerary dossier is on its way.",
    itineraryTitle: "Curated topographic route",
    nightlyUnit: "/ night",
    totalLabel: "Estimated stay",
    dests: {
      aegean: {
        label: "Aegean Isles",
        region: "Cyclades · Greece",
        nightly: 420,
        summary: "Whitewashed limestone suites suspended above turquoise coves with sunset sailing.",
        stops: ["Milos · Cliffside Suite", "Folegandros · Cove Dinner", "Sifnos · Ceramic Village"],
      },
      desert: {
        label: "Sahara Dunes",
        region: "Merzouga · Morocco",
        nightly: 360,
        summary: "Hand-plastered earthen pavilions amid saffron dunes and private dark-sky stargazing.",
        stops: ["Marrakech · Riad Courtyard", "Dades Valley · Lantern Evening", "Merzouga · Star Camp"],
      },
      alpine: {
        label: "Swiss Alps",
        region: "Valais · Switzerland",
        nightly: 510,
        summary: "Minimalist larch-timber chalets with steaming thermal pools facing glacial ridges.",
        stops: ["Zermatt · Ridge Chalet", "Riffelalp · Pine Trail", "St. Moritz · Thermal Spa"],
      },
    },
    footerLeft: "Solstice Retreats · Mood-Shifting Travel UI",
    footerRight: "Inspired by Dribbble Travel & Hospitality",
  },
  ar: {
    brand: "سولستيس للسفر",
    headline: "اختر وجهتك وشاهد ألوان الصفحة تتبدّل فوراً",
    lead: "منتجعات بوتيك في بحر إيجه وصحراء المغرب وجبال الألب السويسرية مع شريط بحث عائم وخريطة مسار طبوغرافية.",
    searchDest: "الوجهة",
    searchNights: "ليالٍ",
    searchGuests: "ضيوف",
    bookBtn: "احجز الرحلة",
    bookedMsg: "تم تسجيل حجزك المبدئي وسيصلك برنامج الرحلة عبر البريد الإلكتروني.",
    itineraryTitle: "المسار الطبوغرافي المقترح",
    nightlyUnit: "دولار / ليلة",
    totalLabel: "التكلفة التقديرية",
    dests: {
      aegean: {
        label: "جزر إيجه",
        region: "اليونان · مياه فيروزية",
        nightly: 420,
        summary: "أجنحة حجرية بيضاء مطلة على الخلجان الهادئة مع رحلة بحرية وقت الغروب.",
        stops: ["ميلوس · جناح الجرف", "فوليغاندروس · عشاء ساحلي", "سيفنوس · قرية الخزف"],
      },
      desert: {
        label: "صحراء المغرب",
        region: "مرزوقة · ليالي النجوم",
        nightly: 360,
        summary: "مخيمات فاخرة من الطين الطبيعي وسط الكثبان الذهبية ومرصد خاص للنجوم.",
        stops: ["مراكش · رياض الحديقة", "وادي دادس · أمسية الزعفران", "مرزوقة · مخيم النجوم"],
      },
      alpine: {
        label: "جبال الألب",
        region: "سويسرا · هواء الصنوبر",
        nightly: 510,
        summary: "شاليهات خشبية بسيطة مع مسبح حراري يطل على القمم الثلجية.",
        stops: ["زيرمات · شاليه القمة", "ريفيلالب · مسار الصنوبر", "سانت موريتز · سبا حراري"],
      },
    },
    footerLeft: "سولستيس للسفر · واجهة سفر متبدلة الأجواء",
    footerRight: "مستوحى من تصاميم السفر في Dribbble",
  },
};

export function SolsticeEscapeView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const [dest, setDest] = useState<DestKey>("aegean");
  const [nights, setNights] = useState(4);
  const [guests, setGuests] = useState(2);
  const [booked, setBooked] = useState(false);

  const theme = DEST_THEMES[dest];
  const activeDest = copy.dests[dest];
  const total = activeDest.nightly * nights * Math.max(1, Math.ceil(guests / 2));

  return (
    <div
      className="theme-solstice-escape min-h-screen font-sans-body transition-colors duration-700"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      <TopNav
        brand={copy.brand}
        world="solstice-escape"
        ctaLabel={copy.bookBtn}
        ctaHref="#search"
        accentClass="border-[#0d3b4c]/30 text-[#0d3b4c] hover:bg-[#0d3b4c] hover:text-white"
      />

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        {/* Mood-Shifting Hero */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap gap-2">
              {(["aegean", "desert", "alpine"] as DestKey[]).map((key) => {
                const selected = dest === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setDest(key);
                      setBooked(false);
                    }}
                    aria-pressed={selected}
                    className="cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-all"
                    style={
                      selected
                        ? {
                            backgroundColor: theme.accent,
                            color: theme.accentFg,
                            borderColor: theme.accent,
                          }
                        : {
                            borderColor: theme.line,
                            color: theme.text,
                            backgroundColor: theme.surface,
                          }
                    }
                  >
                    {copy.dests[key].label}
                  </button>
                );
              })}
            </div>

            <h1 className="font-serif-editorial display-leading text-4xl font-semibold sm:text-6xl">
              {copy.headline}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed sm:text-lg" style={{ color: theme.muted }}>
              {copy.lead}
            </p>
          </div>

          {/* Floating Unified Search Pill */}
          <div
            id="search"
            className="grid scroll-mt-28 grid-cols-1 gap-3 rounded-3xl border p-4 backdrop-blur-xl sm:grid-cols-4 sm:items-center sm:rounded-full sm:p-2.5 sm:ps-6"
            style={{
              backgroundColor: theme.surface,
              borderColor: theme.line,
              boxShadow: "0 18px 48px rgba(0,0,0,0.08)",
            }}
          >
            <div className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0" style={{ color: theme.accent }} />
              <div className="min-w-0">
                <p className="text-[11px]" style={{ color: theme.muted }}>
                  {copy.searchDest}
                </p>
                <p className="truncate text-sm font-semibold">{activeDest.label}</p>
              </div>
            </div>

            <label className="flex items-center gap-2.5">
              <Calendar className="h-4 w-4 shrink-0" style={{ color: theme.accent }} />
              <div className="min-w-0">
                <p className="text-[11px]" style={{ color: theme.muted }}>
                  {copy.searchNights}
                </p>
                <input
                  type="number"
                  min={2}
                  max={14}
                  value={nights}
                  onChange={(e) => setNights(Math.max(2, Math.min(14, Number(e.target.value) || 2)))}
                  className="w-16 bg-transparent font-mono-telemetry text-sm font-semibold focus:outline-none"
                />
              </div>
            </label>

            <label className="flex items-center gap-2.5">
              <Users className="h-4 w-4 shrink-0" style={{ color: theme.accent }} />
              <div className="min-w-0">
                <p className="text-[11px]" style={{ color: theme.muted }}>
                  {copy.searchGuests}
                </p>
                <input
                  type="number"
                  min={1}
                  max={8}
                  value={guests}
                  onChange={(e) => setGuests(Math.max(1, Math.min(8, Number(e.target.value) || 1)))}
                  className="w-16 bg-transparent font-mono-telemetry text-sm font-semibold focus:outline-none"
                />
              </div>
            </label>

            <button
              type="button"
              onClick={() => setBooked(true)}
              className="w-full cursor-pointer rounded-full px-5 py-3 text-sm font-semibold transition hover:opacity-90"
              style={{
                backgroundColor: theme.accent,
                color: theme.accentFg,
              }}
            >
              {copy.bookBtn}
            </button>
          </div>

          {booked && (
            <div
              role="status"
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2 text-xs font-medium"
              style={{ borderColor: theme.accent, backgroundColor: theme.surface }}
            >
              <Check className="h-4 w-4" style={{ color: theme.accent }} />
              <span>{copy.bookedMsg}</span>
            </div>
          )}
        </section>

        {/* Topographic Route Map + Itinerary Card */}
        <section className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            className="rounded-3xl border p-6 sm:p-8 lg:col-span-7"
            style={{ backgroundColor: theme.surface, borderColor: theme.line }}
          >
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <h2 className="font-serif-editorial text-2xl font-semibold">
                  {copy.itineraryTitle}
                </h2>
                <p className="mt-1 text-xs" style={{ color: theme.muted }}>
                  {activeDest.region}
                </p>
              </div>
              <span className="text-sm font-semibold" style={{ color: theme.accent }}>
                <span dir="ltr" className="font-mono-telemetry">${activeDest.nightly}</span>{" "}
                <span className="text-xs font-normal" style={{ color: theme.muted }}>{copy.nightlyUnit}</span>
              </span>
            </div>

            <svg
              viewBox="0 0 480 260"
              className="mt-6 h-56 w-full rounded-2xl border"
              style={{ borderColor: theme.line }}
              role="img"
              aria-label={activeDest.label}
            >
              {/* Subtle topographic contour rings */}
              {[1, 2, 3, 4].map((r) => (
                <ellipse
                  key={r}
                  cx={240}
                  cy={130}
                  rx={r * 65}
                  ry={r * 32}
                  fill="none"
                  stroke={theme.line}
                  strokeDasharray={r % 2 === 0 ? "5 5" : undefined}
                />
              ))}
              <path
                d={theme.path}
                fill="none"
                stroke={theme.accent}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="6 6"
              />
              {theme.stops.map(([x, y], idx) => (
                <g key={idx}>
                  <circle cx={x} cy={y} r="10" fill={theme.accent} opacity="0.22" />
                  <circle cx={x} cy={y} r="5" fill={theme.accent} />
                </g>
              ))}
            </svg>
          </div>

          <div
            className="flex flex-col justify-between rounded-3xl border p-6 sm:p-8 lg:col-span-5"
            style={{ backgroundColor: theme.surface, borderColor: theme.line }}
          >
            <div>
              <p className="text-sm leading-relaxed" style={{ color: theme.muted }}>
                {activeDest.summary}
              </p>
              <ol className="mt-6 space-y-4">
                {activeDest.stops.map((stop, idx) => (
                  <li key={stop} className="flex items-center gap-3">
                    <span
                      dir="ltr"
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono-telemetry text-xs font-semibold"
                      style={{ backgroundColor: theme.accent, color: theme.accentFg }}
                    >
                      {idx + 1}
                    </span>
                    <span className="text-sm font-medium">{stop}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 flex items-baseline justify-between border-t pt-5" style={{ borderColor: theme.line }}>
              <span className="text-xs" style={{ color: theme.muted }}>
                {copy.totalLabel}
              </span>
              <span dir="ltr" className="font-mono-telemetry text-3xl font-bold" style={{ color: theme.accent }}>
                ${total.toLocaleString("en-US")}
              </span>
            </div>
          </div>
        </section>

        <footer
          className="mt-16 flex flex-col gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: theme.line, color: theme.muted }}
        >
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </footer>
      </main>
    </div>
  );
}
