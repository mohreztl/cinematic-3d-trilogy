"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Film } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { MASTERPIECE_EDITIONS } from "@/i18n/masterpieceMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import {
  FilmGrainOverlay,
  useFlagshipScroll,
} from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface CinemaReel {
  id: string;
  code: string;
  title: string;
  director: string;
  format: string;
  year: string;
  still: string;
  synopsis: string;
}

interface LutProfile {
  id: string;
  label: string;
  filterCss: string;
  stock: string;
}

interface LumenCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  lutHeading: string;
  lutSub: string;
  guideToggle: string;
  luts: LutProfile[];
  rosterHeading: string;
  reels: CinemaReel[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, LumenCopy> = {
  fa: {
    brand: "لومن فیلم",
    ctaNav: "کاتالوگ فیلم‌ها",
    heroTitle: "سینمای ۳۵ میلی‌متری برای قصه‌های ماندگار.",
    heroSub:
      "خانهٔ تولید فیلم، تبلیغات سینمایی و کالِرگرید آنامورفیک — فیلم‌برداری با لنزهای ۲.۳۹:۱ و نگاتیو کداک Vision3.",
    heroCta: "آزمایشگاه زندهٔ رنگ LUT",
    lutHeading: "میز کالِرگرید زنده و ویزور آنامورفیک ۲.۳۹:۱",
    lutSub: "بین ۴ پروفایل رنگ ۳۵ میلی‌متری و ۳ فریم سینمایی جابه‌جا شوید و خطوط قاب ویزور دوربین را روشن یا خاموش کنید.",
    guideToggle: "خطوط ویزور 2.39:1",
    luts: [
      { id: "kodak", label: "Kodak 2383 Warm", filterCss: "contrast(1.08) saturate(1.12) sepia(0.12)", stock: "VISION3 500T" },
      { id: "bleach", label: "Bleach Bypass", filterCss: "contrast(1.26) saturate(0.58) brightness(0.96)", stock: "SILVER RETENTION" },
      { id: "noir", label: "Monochrome Noir", filterCss: "grayscale(1) contrast(1.32) brightness(0.95)", stock: "DOUBLE-X 5222" },
      { id: "tungsten", label: "Cobalt Tungsten", filterCss: "contrast(1.12) saturate(1.18) hue-rotate(-14deg)", stock: "CINE 800T" },
    ],
    rosterHeading: "فهرست فیلم‌ها و کارگردانان",
    reels: [
      {
        id: "observatory",
        code: "REEL 01",
        title: "رصدخانهٔ باران",
        director: "مازیار شریفی",
        format: "35MM ANAMORPHIC · 2.39:1",
        year: "2026",
        still: "/art/lumen-cinema/lumen-hero.webp",
        synopsis: "مطالعهٔ نور و تنهایی در یک رصدخانهٔ بتنی زیر باران شبانه، فیلم‌برداری‌شده با لنز ۵۰ میلی‌متر پانافلکس.",
      },
      {
        id: "salt-flat",
        code: "REEL 02",
        title: "جادهٔ کویر نمک",
        director: "نیلوفر کاظمی",
        format: "65MM LARGE FORMAT · 2.20:1",
        year: "2026",
        still: "/art/lumen-cinema/lumen-desert.webp",
        synopsis: "سفر سحرگاهی یک کوپهٔ کلاسیک در دشت مه‌آلود نمک پیش از طلوع آفتاب.",
      },
      {
        id: "glass-bridge",
        code: "REEL 03",
        title: "پل شیشه‌ای نیمه‌شب",
        director: "سورن هدایتی",
        format: "35MM VISION3 · 2.39:1",
        year: "2025",
        still: "/art/lumen-cinema/lumen-noir.webp",
        synopsis: "تلاقی نور سدیم کهربایی و باران کبالتی در معماری شبانهٔ کلان‌شهر.",
      },
    ],
    footerLeft: "لومن فیلم · خانهٔ سینمای مستقل و کالِرگرید",
    footerRight: "طراحی گرافیکی با الهام از A24 و Division Paris",
  },
  en: {
    brand: "Lumen Film",
    ctaNav: "Director Roster",
    heroTitle: "35mm Anamorphic Cinema for Singular Stories.",
    heroSub:
      "Boutique production studio and optical color-grading lab shooting 2.39:1 anamorphic narratives on Kodak Vision3 celluloid.",
    heroCta: "Open Live LUT Suite",
    lutHeading: "Live 35mm Color-Grade Suite & 2.39:1 Viewfinder",
    lutSub: "Switch film-stock LUT profiles and cinema stills in real time, and toggle Panavision framing guides.",
    guideToggle: "2.39:1 Guides",
    luts: [
      { id: "kodak", label: "Kodak 2383 Warm", filterCss: "contrast(1.08) saturate(1.12) sepia(0.12)", stock: "VISION3 500T" },
      { id: "bleach", label: "Bleach Bypass", filterCss: "contrast(1.26) saturate(0.58) brightness(0.96)", stock: "SILVER RETENTION" },
      { id: "noir", label: "Monochrome Noir", filterCss: "grayscale(1) contrast(1.32) brightness(0.95)", stock: "DOUBLE-X 5222" },
      { id: "tungsten", label: "Cobalt Tungsten", filterCss: "contrast(1.12) saturate(1.18) hue-rotate(-14deg)", stock: "CINE 800T" },
    ],
    rosterHeading: "Selected Films & Directors",
    reels: [
      {
        id: "observatory",
        code: "REEL 01",
        title: "The Rain Observatory",
        director: "Maziar Sharifi",
        format: "35MM ANAMORPHIC · 2.39:1",
        year: "2026",
        still: "/art/lumen-cinema/lumen-hero.webp",
        synopsis: "A study in tungsten searchlight and concrete solitude shot at night on 50mm C-Series anamorphic glass.",
      },
      {
        id: "salt-flat",
        code: "REEL 02",
        title: "Ochre Salt Crossing",
        director: "Niloofar Kazemi",
        format: "65MM LARGE FORMAT · 2.20:1",
        year: "2026",
        still: "/art/lumen-cinema/lumen-desert.webp",
        synopsis: "A lone grand tourer tracing fog-draped salt flats beneath towering sandstone monoliths at dawn.",
      },
      {
        id: "glass-bridge",
        code: "REEL 03",
        title: "Nocturne Glass Bridge",
        director: "Soren Hedayati",
        format: "35MM VISION3 · 2.39:1",
        year: "2025",
        still: "/art/lumen-cinema/lumen-noir.webp",
        synopsis: "Sodium streetlamps colliding with cobalt rainfall across an elevated modernist walkway.",
      },
    ],
    footerLeft: "Lumen Film · Boutique Anamorphic Cinema House",
    footerRight: "Art-directed after A24 & Division Paris",
  },
  ar: {
    brand: "لومن فيلم",
    ctaNav: "أرشيف الأفلام",
    heroTitle: "سينما ٣٥ مم أنامورفيك لقصصٍ لا تُنسى.",
    heroSub:
      "بيت إنتاج سينمائي ومختبر تلوين بصري يلتقط الأعمال السردية بعدسات 2.39:1 وأفلام كوداك 35مم.",
    heroCta: "افتح غرفة تلوين LUT",
    lutHeading: "غرفة التلوين السينمائي وإطار الكاميرا 2.39:1",
    lutSub: "بدّل بين ٤ أنماط تلوين سينمائي و٣ لقطات أصلية مع خيار إظهار خطوط الكادر الاحترافي.",
    guideToggle: "خطوط 2.39:1",
    luts: [
      { id: "kodak", label: "Kodak 2383 Warm", filterCss: "contrast(1.08) saturate(1.12) sepia(0.12)", stock: "VISION3 500T" },
      { id: "bleach", label: "Bleach Bypass", filterCss: "contrast(1.26) saturate(0.58) brightness(0.96)", stock: "SILVER RETENTION" },
      { id: "noir", label: "Monochrome Noir", filterCss: "grayscale(1) contrast(1.32) brightness(0.95)", stock: "DOUBLE-X 5222" },
      { id: "tungsten", label: "Cobalt Tungsten", filterCss: "contrast(1.12) saturate(1.18) hue-rotate(-14deg)", stock: "CINE 800T" },
    ],
    rosterHeading: "الأفلام المختارة والمخرجون",
    reels: [
      {
        id: "observatory",
        code: "REEL 01",
        title: "مرصد المطر",
        director: "مازيار شريفي",
        format: "35MM ANAMORPHIC · 2.39:1",
        year: "2026",
        still: "/art/lumen-cinema/lumen-hero.webp",
        synopsis: "دراسة بصرية للضوء الدافئ وسط عمارة خرسانية تحت المطر الليلي.",
      },
      {
        id: "salt-flat",
        code: "REEL 02",
        title: "عبور الملح الذهبي",
        director: "نيلوفر كاظمي",
        format: "65MM LARGE FORMAT · 2.20:1",
        year: "2026",
        still: "/art/lumen-cinema/lumen-desert.webp",
        synopsis: "سيارة كلاسيكية تشق سهل الملح الضبابي عند الفجر تحت جبال الرمل الأحمر.",
      },
      {
        id: "glass-bridge",
        code: "REEL 03",
        title: "جسر الزجاج الليلي",
        director: "سورن هدايتي",
        format: "35MM VISION3 · 2.39:1",
        year: "2025",
        still: "/art/lumen-cinema/lumen-noir.webp",
        synopsis: "انعكاس مصابيح الصوديوم الدافئة مع قطرات المطر الأزرق في ليل المدينة.",
      },
    ],
    footerLeft: "لومن فيلم · بيت إنتاج سينمائي وتلوين 35مم",
    footerRight: "مستوحى من A24 وDivision Paris",
  },
};

export function LumenCinemaView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = MASTERPIECE_EDITIONS["lumen-cinema"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [reelIdx, setReelIdx] = useState(0);
  const [lutIdx, setLutIdx] = useState(0);
  const [showGuides, setShowGuides] = useState(true);

  const activeReel = copy.reels[reelIdx] ?? copy.reels[0];
  const activeLut = copy.luts[lutIdx] ?? copy.luts[0];
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-lumen-cinema min-h-screen bg-[#070708] font-sans-body text-[#f4f3ef]"
    >
      <FilmGrainOverlay opacity={0.065} />

      <TopNav
        brand={copy.brand}
        world="lumen-cinema"
        ctaLabel={copy.ctaNav}
        ctaHref="#director-roster"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. ANAMORPHIC SEARCHLIGHT HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-black">
        <img
          src={resolveAssetUrl("/art/lumen-cinema/lumen-hero.webp")}
          alt={copy.brand}
          data-parallax="7"
          className="absolute inset-0 h-[112%] w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(7,7,8,0.62) 0%, rgba(7,7,8,0.14) 46%, rgba(7,7,8,0.95) 100%)",
          }}
        />

        <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-14 pt-32 sm:px-8 sm:pb-20">
          <div data-hero-stagger className="max-w-3xl space-y-5">
            <span dir="ltr" className="inline-flex items-center gap-2 font-mono-telemetry text-xs tracking-widest text-[#f59e0b]">
              <Film className="h-4 w-4" />
              <span>35MM ANAMORPHIC · 24 FPS · KODAK VISION3</span>
            </span>
            <h1 className="font-poster-condensed text-[clamp(2.8rem,6.8vw,6.4rem)] font-bold leading-[0.98] tracking-[-0.02em] text-white">
              {copy.heroTitle}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#d4d2cc] sm:text-base">
              {copy.heroSub}
            </p>
            <div>
              <a
                href="#lut-suite"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#f59e0b] px-7 py-3.5 text-xs font-bold text-[#070708] transition hover:bg-white active:scale-[0.97]"
              >
                <span>{copy.heroCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIVE 35MM COLOR-GRADE LUT & 2.39:1 VIEWFINDER SUITE */}
      <section id="lut-suite" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <h2 className="font-poster-condensed text-3xl font-bold text-white sm:text-5xl">
              {copy.lutHeading}
            </h2>
            <p className="max-w-2xl text-sm text-[#a6a49d]">{copy.lutSub}</p>
          </div>

          <button
            type="button"
            onClick={() => setShowGuides((v) => !v)}
            className={cn(
              "cursor-pointer self-start rounded-full border px-4 py-2 font-mono-telemetry text-xs transition lg:self-auto",
              showGuides
                ? "border-[#f59e0b] bg-[#f59e0b]/15 text-[#fcd34d]"
                : "border-white/20 text-white/65",
            )}
          >
            {copy.guideToggle}
          </button>
        </div>

        {/* Live Optical Color-Graded Cinema Frame */}
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
          <img
            src={resolveAssetUrl(activeReel.still)}
            alt={activeReel.title}
            style={{ filter: activeLut.filterCss }}
            className="aspect-[21/9] w-full object-cover transition-[filter] duration-500"
          />

          {/* Camera Viewfinder Frame Guides HUD */}
          {showGuides && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 p-4 sm:p-6">
              <div className="relative h-full w-full border border-white/25">
                <span className="absolute start-0 top-0 h-5 w-5 border-s-2 border-t-2 border-[#f59e0b]" />
                <span className="absolute end-0 top-0 h-5 w-5 border-e-2 border-t-2 border-[#f59e0b]" />
                <span className="absolute bottom-0 start-0 h-5 w-5 border-b-2 border-s-2 border-[#f59e0b]" />
                <span className="absolute bottom-0 end-0 h-5 w-5 border-b-2 border-e-2 border-[#f59e0b]" />
                <div className="absolute inset-x-3 top-2.5 flex justify-between font-mono-telemetry text-[10px] text-white/80">
                  <span dir="ltr">REC ● 24.000 FPS</span>
                  <span dir="ltr">{activeLut.stock}</span>
                  <span dir="ltr">2.39:1 ANAMORPHIC</span>
                </div>
                <div className="absolute inset-x-3 bottom-2.5 flex justify-between font-mono-telemetry text-[10px] text-[#fcd34d]">
                  <span dir="ltr">{activeReel.code}</span>
                  <span dir="ltr">T2.0 · 50MM C-SERIES</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* LUT Profile Bar + Film Strip Selector */}
        <div className="mt-6 flex flex-col justify-between gap-4 border-b border-white/12 pb-8 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            {copy.luts.map((l, idx) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLutIdx(idx)}
                dir="ltr"
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-2 font-mono-telemetry text-xs font-semibold transition active:scale-95",
                  idx === lutIdx
                    ? "border-[#f59e0b] bg-[#f59e0b] text-black"
                    : "border-white/16 text-white/75 hover:border-white/45",
                )}
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="flex gap-2.5">
            {copy.reels.map((r, idx) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setReelIdx(idx)}
                className={cn(
                  "cursor-pointer overflow-hidden rounded-lg border-2 transition-all",
                  idx === reelIdx
                    ? "border-[#f59e0b] opacity-100"
                    : "border-transparent opacity-55 hover:opacity-90",
                )}
              >
                <img
                  src={resolveAssetUrl(r.still)}
                  alt={r.title}
                  className="h-12 w-20 object-cover sm:h-14 sm:w-24"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DIRECTOR ROSTER & FILM ARCHIVE */}
      <section id="director-roster" className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
        <h2 className="font-poster-condensed text-3xl font-bold text-white sm:text-5xl">
          {copy.rosterHeading}
        </h2>

        <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
          {copy.reels.map((r, idx) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setReelIdx(idx)}
              className={cn(
                "grid w-full cursor-pointer grid-cols-1 items-center gap-4 py-6 text-start transition-colors hover:bg-white/[0.03] sm:grid-cols-12",
                idx === reelIdx && "bg-white/[0.04]",
              )}
            >
              <span dir="ltr" className="font-mono-telemetry text-xs text-[#f59e0b] sm:col-span-2">
                {r.code}
              </span>
              <span className="font-poster-condensed text-2xl font-bold text-white sm:col-span-4 sm:text-3xl">
                {r.title}
              </span>
              <span className="text-sm text-[#c4c2bb] sm:col-span-3">{r.director}</span>
              <span dir="ltr" className="font-mono-telemetry text-xs text-[#8f8d87] sm:col-span-3 sm:text-end">
                {r.format} · {r.year}
              </span>
            </button>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-xs text-[#8c8a83] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
