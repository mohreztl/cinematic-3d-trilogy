"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Play, RotateCcw, Square } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { VANGUARD_EDITIONS } from "@/i18n/vanguardMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface BrewMethod {
  id: string;
  name: string;
  grams: string;
  waterMl: string;
  tempC: string;
  seconds: number;
  note: string;
}

interface MatchaCopy {
  brand: string;
  ctaNav: string;
  sealChar: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  heroMeta: string;
  ritualHeading: string;
  ritualSub: string;
  labels: { dose: string; water: string; temp: string; timer: string };
  startTimer: string;
  stopTimer: string;
  resetTimer: string;
  doneTimer: string;
  methods: BrewMethod[];
  harvestTitle: string;
  harvestBody: string;
  pavilionTitle: string;
  pavilionBody: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, MatchaCopy> = {
  fa: {
    brand: "کوئن ماچا",
    ctaNav: "تایمر دم‌آوری",
    sealChar: "茶",
    heroTitle: "سبزِ سایه‌پرورد، آرامشِ چاسِن و کاغذِ واشی.",
    heroSub:
      "چای آیینی برداشت اولِ اوجی در کیوتو؛ بیست‌وهشت روز در سایهٔ بامبو رشد یافته و روی آسیاب سنگی گرانیتی با سرعت ۳۰ گرم در ساعت پودر شده است.",
    heroCta: "آغاز آیین دم‌آوری زنده",
    heroMeta: "برداشت اول اوجی · کیوتو · آسیاب سنگی گرانیت",
    ritualHeading: "راهنمای دم‌آوری و تایمر زندهٔ هم‌زنی",
    ritualSub: "سبک دم‌آوری را انتخاب کنید تا دما، نسبت آب و شمارشگر زندهٔ هم‌زنی با چاسِن بامبو تنظیم شود.",
    labels: { dose: "پودر ماچا", water: "حجم آب", temp: "دمای آب", timer: "زمان هم‌زنی" },
    startTimer: "شروع هم‌زنی",
    stopTimer: "توقف",
    resetTimer: "بازنشانی",
    doneTimer: "کفِ یشمی آمادهٔ نوشیدن است",
    methods: [
      {
        id: "usucha",
        name: "اوسوچا (چای لطیف)",
        grams: "2.0 g",
        waterMl: "70 ml",
        tempC: "78 °C",
        seconds: 25,
        note: "هم‌زنی سریع با حرکت زیگزاگ W تا شکل‌گیری کف ریز و مخملی یشمی.",
      },
      {
        id: "koicha",
        name: "کویچا (عصارهٔ غلیظ)",
        grams: "4.0 g",
        waterMl: "40 ml",
        tempC: "76 °C",
        seconds: 40,
        note: "ورز دادن آرام و چرخشی برای بافتی شبیه شهد گرم با شیرینی طبیعی اومامی.",
      },
      {
        id: "cold",
        name: "کلدویسک (دم‌آوری سرد)",
        grams: "2.5 g",
        waterMl: "90 ml",
        tempC: "12 °C",
        seconds: 30,
        note: "بدون کوچک‌ترین تلخی؛ عطر تازهٔ برگ بهاری روی یخ شفاف.",
      },
    ],
    harvestTitle: "آسیاب سنگی آهسته برای حفظ کلروفیل زنده",
    harvestBody:
      "اصطکاک پایین سنگ گرانیت از داغ‌شدن برگ جلوگیری می‌کند تا رنگ یشمی درخشان و اسیدآمینهٔ L-Theanine دست‌نخورده بماند.",
    pavilionTitle: "چایخانهٔ چوب هینوکی در حاشیهٔ باغ خزه",
    pavilionBody:
      "چیدمان مینیمال چوب سرو ژاپنی و پنجره‌های کشویی شوجی برای نوشیدن یک فنجان چای در سکوت باران.",
    footerLeft: "کوئن ماچا · خانهٔ چای آیینی کیوتو",
    footerRight: "پالت سبز ماچا، کاغذ واشی (#F4F1E8) و مهر شنگرفی",
  },
  en: {
    brand: "Kōen Matcha",
    ctaNav: "Brew Timer",
    sealChar: "茶",
    heroTitle: "Shade-Grown Jade, Bamboo Whisk & Washi Calm.",
    heroSub:
      "Single-cultivar first-harvest Uji ceremonial matcha—shaded for twenty-eight days beneath reed screens and granite-milled at 30 grams per hour.",
    heroCta: "Open Live Brew Ritual",
    heroMeta: "FIRST HARVEST UJI · KYOTO · GRANITE STONE-MILLED",
    ritualHeading: "Ceremonial Ratios & Live Whisk Timer",
    ritualSub: "Select your preparation style to calibrate water temperature, dosage, and the live bamboo chasen countdown.",
    labels: { dose: "Matcha Dose", water: "Water Volume", temp: "Temperature", timer: "Whisk Time" },
    startTimer: "Start Whisk",
    stopTimer: "Pause",
    resetTimer: "Reset",
    doneTimer: "Jade micro-foam ready to serve",
    methods: [
      {
        id: "usucha",
        name: "Usucha (Thin Tea)",
        grams: "2.0 g",
        waterMl: "70 ml",
        tempC: "78 °C",
        seconds: 25,
        note: "Brisk W-motion wrist whisking until fine, luminous jade micro-foam blankets the bowl.",
      },
      {
        id: "koicha",
        name: "Koicha (Thick Tea)",
        grams: "4.0 g",
        waterMl: "40 ml",
        tempC: "76 °C",
        seconds: 40,
        note: "Slow circular kneading producing warm, glossy nectar steeped in natural sweet umami.",
      },
      {
        id: "cold",
        name: "Mizudashi Cold Whisk",
        grams: "2.5 g",
        waterMl: "90 ml",
        tempC: "12 °C",
        seconds: 30,
        note: "Zero astringency—bright emerald sweetness whisked gently over crystal spring ice.",
      },
    ],
    harvestTitle: "Slow Granite Milling Preserving Living Chlorophyll",
    harvestBody:
      "Low-heat stone rotation prevents oxidation so vivid spring green pigment and calming L-Theanine remain intact.",
    pavilionTitle: "Hinoki Cypress Pavilion Facing Moss & Rain",
    pavilionBody:
      "Sliding wooden screens open onto raked white gravel and rain-washed Kyoto moss for an unhurried daily pause.",
    footerLeft: "Kōen Matcha · Kyoto Ceremonial Tea House",
    footerRight: "Ceremonial Matcha Green, Washi Paper (#F4F1E8) & Vermilion Seal",
  },
  ar: {
    brand: "كوين ماتشا",
    ctaNav: "مؤقت التحضير",
    sealChar: "茶",
    heroTitle: "أخضرٌ مُظلَّل، سكونُ الخيزران وورقُ الواشي.",
    heroSub:
      "ماتشا طقوسية من القطفة الأولى في أوجي بكيوتو؛ نمت ٢٨ يوماً في الظل وطُحنت ببطء على رحى الغرانيت.",
    heroCta: "ابدأ طقس التحضير الحي",
    heroMeta: "قطفة أولى أوجي · كيوتو · مطحون بالحجر",
    ritualHeading: "نسب التحضير ومؤقت الخفق الحي",
    ritualSub: "اختر أسلوب التحضير لضبط حرارة الماء والكمية وتشغيل مؤقت الخفق التنازلي.",
    labels: { dose: "الماتشا", water: "حجم الماء", temp: "الحرارة", timer: "مدة الخفق" },
    startTimer: "بدء الخفق",
    stopTimer: "إيقاف",
    resetTimer: "إعادة",
    doneTimer: "الرغوة الزمردية جاهزة للتقديم",
    methods: [
      {
        id: "usucha",
        name: "أوسوتشا (شاي خفيف)",
        grams: "2.0 g",
        waterMl: "70 ml",
        tempC: "78 °C",
        seconds: 25,
        note: "خفق سريع بحركة W حتى تتشكّل رغوة مخملية خضراء متجانسة.",
      },
      {
        id: "koicha",
        name: "كويتشا (خلاصة كثيفة)",
        grams: "4.0 g",
        waterMl: "40 ml",
        tempC: "76 °C",
        seconds: 40,
        note: "تقليب دائري هادئ لقوام حريري غني بحلاوة الأومامي الطبيعية.",
      },
      {
        id: "cold",
        name: "خفق بارد (ميزوداشي)",
        grams: "2.5 g",
        waterMl: "90 ml",
        tempC: "12 °C",
        seconds: 30,
        note: "خالٍ تماماً من المرارة بنكهة ربيعية منعشة فوق الثلج.",
      },
    ],
    harvestTitle: "طحن حجري بطيء لحفظ الكلوروفيل الحي",
    harvestBody:
      "تمنع سرعة الغرانيت المنخفضة احتراق الأوراق لتحافظ على اللون الأخضر المشرق والهدوء الذهني.",
    pavilionTitle: "جناح خشب الهينوكي المطل على حديقة الطحالب",
    pavilionBody:
      "أبواب خشبية منزلقة تنفتح على حديقة كيوتو الهادئة لتذوق فنجان شاي في صمت المطر.",
    footerLeft: "كوين ماتشا · بيت الشاي الطقوسي في كيوتو",
    footerRight: "لوحة أخضر الماتشا وورق الواشي (#F4F1E8) والختم القرمزي",
  },
};

export function MatchaCeremonyView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = VANGUARD_EDITIONS["matcha-ceremony"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [methodIdx, setMethodIdx] = useState(0);
  const [remaining, setRemaining] = useState(copy.methods[0].seconds);
  const [running, setRunning] = useState(false);

  const method = copy.methods[methodIdx] ?? copy.methods[0];
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setRunning(false);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const selectMethod = (idx: number) => {
    setMethodIdx(idx);
    setRunning(false);
    setRemaining(copy.methods[idx].seconds);
  };

  return (
    <div
      ref={rootRef}
      className="theme-matcha-ceremony min-h-screen bg-[#f4f1e8] font-sans-body text-[#1d2e17]"
    >
      <TopNav
        brand={copy.brand}
        world="matcha-ceremony"
        ctaLabel={copy.ctaNav}
        ctaHref="#whisk-ritual"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. KYOTO WASHI-PAPER EDITORIAL HERO WITH VERMILION HANKO SEAL */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 sm:pt-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div data-hero-stagger className="space-y-6 lg:col-span-5">
            <div className="flex items-center gap-3">
              {/* Traditional Vermilion Square Hanko Stamp */}
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center border-2 border-[#c93b2b] bg-[#c93b2b]/8 font-serif-editorial text-lg font-bold text-[#c93b2b]"
              >
                {copy.sealChar}
              </span>
              <span className="font-mono-telemetry text-[11px] tracking-widest text-[#4b6340]">
                {copy.heroMeta}
              </span>
            </div>

            <h1 className="font-serif-editorial display-leading text-[clamp(2.4rem,5vw,4.4rem)] font-semibold text-[#1d2e17]">
              {copy.heroTitle}
            </h1>
            <p className="text-sm leading-relaxed text-[#45543e] sm:text-base">{copy.heroSub}</p>

            <div>
              <a
                href="#whisk-ritual"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#2d4a22] px-6 py-3.5 text-xs font-semibold text-[#f4f1e8] transition hover:bg-[#c93b2b] active:scale-[0.97]"
              >
                <span>{copy.heroCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[28px] border border-[#2d4a22]/18 bg-[#e8e3d4] shadow-[0_28px_72px_rgba(29,46,23,0.12)]">
              <img
                src={resolveAssetUrl("/art/matcha-ceremony/matcha-hero.webp")}
                alt={copy.brand}
                data-parallax="5"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. DEEP CEREMONIAL MATCHA BAND — LIVE WHISK TIMER & BREW CALCULATOR */}
      <section id="whisk-ritual" className="bg-[#2d4a22] px-5 py-20 text-[#f4f1e8] sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="space-y-2">
              <h2 className="font-serif-editorial display-leading text-3xl font-semibold sm:text-5xl">
                {copy.ritualHeading}
              </h2>
              <p className="max-w-xl text-sm text-[#d4dec9]">{copy.ritualSub}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {copy.methods.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => selectMethod(idx)}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition active:scale-95",
                    idx === methodIdx
                      ? "border-[#f4f1e8] bg-[#f4f1e8] text-[#1d2e17]"
                      : "border-white/25 text-[#e6edd9] hover:border-white/60",
                  )}
                >
                  {m.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 rounded-[30px] border border-white/16 bg-[#233b1a] p-6 sm:p-10 lg:grid-cols-12">
            <div className="grid grid-cols-3 gap-4 lg:col-span-7">
              {[
                { k: copy.labels.dose, v: method.grams },
                { k: copy.labels.water, v: method.waterMl },
                { k: copy.labels.temp, v: method.tempC },
              ].map((stat) => (
                <div key={stat.k} className="rounded-2xl border border-white/14 bg-black/15 p-4 sm:p-5">
                  <p className="text-xs text-[#c7d6b9]">{stat.k}</p>
                  <p dir="ltr" className="mt-2 font-mono-telemetry text-2xl font-bold text-[#a3d46a] sm:text-3xl">
                    {stat.v}
                  </p>
                </div>
              ))}
              <p className="col-span-3 text-sm leading-relaxed text-[#e3ebd9]">{method.note}</p>
            </div>

            {/* Live Countdown Whisk Timer */}
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-[#1b2f14] p-6 text-center lg:col-span-5">
              <p className="font-mono-telemetry text-[11px] tracking-widest text-[#a3d46a]">
                {copy.labels.timer}
              </p>
              <p dir="ltr" className="mt-2 font-mono-telemetry text-5xl font-bold text-[#f4f1e8]">
                00:{String(remaining).padStart(2, "0")}
              </p>
              {remaining === 0 && (
                <p className="mt-2 text-xs font-medium text-[#a3d46a]">{copy.doneTimer}</p>
              )}
              <div className="mt-5 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    if (remaining === 0) setRemaining(method.seconds);
                    setRunning((r) => !r);
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#c93b2b] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#a3d46a] hover:text-[#1d2e17]"
                >
                  {running ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{running ? copy.stopTimer : copy.startTimer}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setRemaining(method.seconds);
                  }}
                  aria-label={copy.resetTimer}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. UJI MILLING & HINOKI PAVILION DIPTYCH */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <article className="overflow-hidden rounded-[26px] border border-[#2d4a22]/15 bg-[#faf8f1]">
            <img
              src={resolveAssetUrl("/art/matcha-ceremony/matcha-powder.webp")}
              alt={copy.harvestTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-serif-editorial text-2xl font-semibold text-[#1d2e17]">
                {copy.harvestTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#485741]">{copy.harvestBody}</p>
            </div>
          </article>

          <article className="overflow-hidden rounded-[26px] border border-[#2d4a22]/15 bg-[#faf8f1]">
            <img
              src={resolveAssetUrl("/art/matcha-ceremony/matcha-pavilion.webp")}
              alt={copy.pavilionTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-serif-editorial text-2xl font-semibold text-[#1d2e17]">
                {copy.pavilionTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#485741]">{copy.pavilionBody}</p>
            </div>
          </article>
        </div>
      </section>

      <footer className="border-t border-[#2d4a22]/16 px-5 py-8 text-xs text-[#54634c] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
