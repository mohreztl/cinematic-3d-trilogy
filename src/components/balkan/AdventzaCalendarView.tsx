"use client";

import { useRef, useState } from "react";
import { Gift, RotateCcw, Sparkles } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_WAVE2_EDITIONS } from "@/i18n/easternWave2Meta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { resolveAssetUrl } from "@/lib/assets";
import type { Locale } from "@/i18n/types";

interface AdventCopy {
  brand: string;
  ctaNav: string;
  ticker: string;
  heroTitle: string;
  heroSub: string;
  unlockAll: string;
  resetAll: string;
  openedLabel: string;
  gifts: string[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, AdventCopy> = {
  fa: {
    brand: "تقویمِ ۲۴ هدیه",
    ctaNav: "باز کردن ۲۴ هدیه",
    ticker: "هر ۲۴ درِ تقویم آمادهٔ بازشدن است · کلیک کنید و هدیهٔ طراحی را ببینید",
    heroTitle: "تقویمِ کلکسیونی ۲۴ هدیه برای طراحان و استودیوهای خلاق.",
    heroSub:
      "الهام‌گرفته از Adventza چک؛ قاب زرشکی بافتنی (#6A0400)، کارت بلیتی کرم (#F5EFEA) و طلای متالیک (#D4AF37) با ۲۴ درِ تعاملی که هر کدام یک هدیهٔ طراحی را آشکار می‌کند.",
    unlockAll: "باز کردن همه ۲۴ در (€35)",
    resetAll: "بستن درها",
    openedLabel: "درِ بازشده",
    gifts: [
      "فونت نمایشی Serif", "شیدر مه GLSL", "پک ۱۲۰ آیکون خطی", "توکن‌های رنگ سوئیسی",
      "ماکاپ چاپ نامه", "منحنی‌های فنر GSAP", "قالب گرید مجله", "تکسچر کاغذ کتان",
      "موتور ذرات سه‌بعدی", "کیت دکمهٔ شیشه‌ای", "پالت طلای متالیک", "پوستر تایپوگرافی",
      "فایل Blender مجسمه", "کامپوننت اسکرول نرم", "افکت صوتی کلیک", "آیکون‌های نجومی",
      "قالب ارائه بریف", "شیدر ابریشم مایع", "برچسب‌های چاپ برجسته", "فونت مونو تله‌متری",
      "ماکاپ موبایل زاویه‌دار", "گرید Crosshair", "کیت کارت کلکسیونی", "پکیج کامل ۲۰۲۷",
    ],
    footerLeft: "تقویمِ ۲۴ هدیه · کمپین چاپی لوکس ویژهٔ طراحان",
    footerRight: "24 Interactive Flip Doors · #6A0400 / #F5EFEA / #D4AF37",
  },
  en: {
    brand: "Atelier Advent 24",
    ctaNav: "Unlock 24 Gifts",
    ticker: "ALL 24 DOORS ARE OPEN · CLICK ANY DOOR TO REVEAL ITS CURATED DESIGN GIFT",
    heroTitle: "A tactile 24-door Advent calendar crafted for designers.",
    heroSub:
      "Inspired by Czechia's Adventza—deep oxblood-crimson knit framing (#6A0400), notched parchment ticket card (#F5EFEA), metallic gold seals (#D4AF37), and 24 interactive flip-open gift doors.",
    unlockAll: "Unlock all 24 gifts (€35)",
    resetAll: "Close doors",
    openedLabel: "doors revealed",
    gifts: [
      "Editorial Serif Cut", "GLSL Mist Shader", "120 Hairline Icons", "Swiss Color Tokens",
      "Letterpress Mockup", "GSAP Spring Curves", "Magazine Grid Kit", "Raw Linen Texture",
      "3D Particle Preset", "Frosted Pill Kit", "Brushed Gold Foil", "Kinetic Type Poster",
      "Blender Plinth Mesh", "Lenis Scroll Recipe", "Micro-Audio Clicks", "Celestial Glyphs",
      "Client Pitch Deck", "Liquid Silk Shader", "Wax Seal Stamps", "Telemetry Mono Pack",
      "Skewed UI Mockups", "Crosshair Grid CSS", "Collector Ticket Kit", "2027 Archive Pass",
    ],
    footerLeft: "Atelier Advent 24 · Luxury Print Campaign for Designers",
    footerRight: "Interactive 24-Door Calendar · #6A0400 / #F5EFEA / #D4AF37",
  },
  ar: {
    brand: "تقويم الهدايا ٢٤",
    ctaNav: "فتح الـ ٢٤ هدية",
    ticker: "جميع الأبواب الـ ٢٤ مفتوحة · انقر على أي باب لاكتشاف هدية التصميم",
    heroTitle: "تقويمٌ طباعي فاخر من ٢٤ هدية حصرية للمصممين.",
    heroSub:
      "مستوحى من Adventza التشيكية؛ إطار قرمزي عميق (#6A0400)، بطاقة عاجية فاخرة (#F5EFEA) ولمسات ذهب مطفي (#D4AF37) مع ٢٤ باباً تفاعلياً.",
    unlockAll: "فتح جميع الـ ٢٤ باباً (€35)",
    resetAll: "إغلاق الأبواب",
    openedLabel: "أبواب مفتوحة",
    gifts: [
      "خط Serif تحريري", "مظلّل ضباب GLSL", "١٢٠ أيقونة خطّية", "لوحات ألوان سويسرية",
      "موكاب طباعة بارزة", "منحنيات GSAP", "شبكة مجلة فاخرة", "خامة كتان طبيعي",
      "مؤثر ذرات ٣D", "أزرار زجاجية", "تدرّج ذهب مطفي", "ملصق تيبوغرافي",
      "مجسم Blender", "إعداد تمرير ناعم", "نقرات صوتية دقيقة", "رموز فلكية",
      "عرض بريف عملاء", "مظلّل حرير سائل", "أختام شمع نحاسية", "خط أرقام مونو",
      "واجهات مائلة", "شبكة تقاطعات CSS", "بطاقات تذاكر فاخرة", "حزمة ٢٠٢٧ الكاملة",
    ],
    footerLeft: "تقويم الهدايا ٢٤ · حملة طباعية فاخرة للمصممين",
    footerRight: "٢٤ باباً تفاعلياً · #6A0400 / #F5EFEA / #D4AF37",
  },
};

export function AdventzaCalendarView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_WAVE2_EDITIONS["adventza-calendar"];
  const rootRef = useRef<HTMLDivElement>(null);

  const [opened, setOpened] = useState<number[]>([0, 6, 23]);
  useFlagshipScroll(rootRef);

  const toggleDoor = (i: number) => {
    setOpened((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  };

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[#6a0400] text-[#f5efea] font-sans-body"
      style={{
        backgroundImage:
          "repeating-linear-gradient(45deg, rgba(212,175,55,0.06) 0px, rgba(212,175,55,0.06) 2px, transparent 2px, transparent 10px)",
      }}
    >
      <TopNav
        brand={copy.brand}
        world="adventza-calendar"
        ctaLabel={copy.ctaNav}
        ctaHref="#doors"
        accentClass={meta.navAccentBtn}
      />

      {/* Luxury Notched-Ticket Print Hero */}
      <section className="pt-28 pb-12 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl rounded-[2rem] border-2 border-[#d4af37]/50 bg-[#f5efea] text-[#2a0908] shadow-[0_32px_90px_rgba(20,2,0,0.55)] overflow-hidden">
          <div className="bg-[#8b110c] px-6 py-2.5 text-center font-mono-telemetry text-[11px] tracking-widest text-[#f5efea]">
            {copy.ticker}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 lg:p-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#c89b3c] bg-[#6a0400]/5 px-4 py-1 text-xs font-semibold text-[#6a0400]">
                <Sparkles className="h-3.5 w-3.5 text-[#c89b3c]" />
                {meta.romanIndex} · COLLECTOR PRINT EDITION
              </span>

              <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] text-[#2a0908]">
                {copy.heroTitle}
              </h1>
              <p className="text-base leading-relaxed text-[#543230]">{copy.heroSub}</p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setOpened(Array.from({ length: 24 }, (_, i) => i))}
                  className="inline-flex items-center gap-2 rounded-full bg-[#6a0400] px-6 py-3 text-sm font-semibold text-[#f5efea] transition-transform active:scale-[0.97] hover:bg-[#8b110c]"
                >
                  <Gift className="h-4 w-4 text-[#d4af37]" />
                  <span>{copy.unlockAll}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOpened([])}
                  className="inline-flex items-center gap-2 rounded-full border border-[#6a0400]/30 px-5 py-3 text-sm font-medium text-[#6a0400] transition-transform active:scale-[0.97] hover:bg-[#6a0400]/8"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{copy.resetAll}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border-2 border-[#d4af37]/60 shadow-xl">
                <img
                  src={resolveAssetUrl("/images/eastern/adventza_hero.jpg")}
                  alt={copy.brand}
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 24-Door Calendar Grid */}
      <section id="doors" className="mx-auto max-w-6xl px-4 sm:px-8 pb-20 space-y-6">
        <div className="flex items-center justify-between font-mono-telemetry text-xs text-[#d4af37]">
          <span>DOORS 01 — 24</span>
          <span>
            {opened.length} / 24 {copy.openedLabel}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {copy.gifts.map((gift, idx) => {
            const isOpen = opened.includes(idx);
            const num = String(idx + 1).padStart(2, "0");
            return (
              <button
                key={num}
                type="button"
                onClick={() => toggleDoor(idx)}
                className={`group relative h-32 rounded-2xl border p-4 text-start transition-all duration-300 active:scale-[0.96] flex flex-col justify-between ${
                  isOpen
                    ? "border-[#d4af37] bg-[#f5efea] text-[#2a0908] shadow-[0_14px_30px_rgba(0,0,0,0.3)]"
                    : "border-[#d4af37]/40 bg-[#4f0300]/90 text-[#f5efea] hover:border-[#d4af37] hover:bg-[#8b110c]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-serif-editorial text-2xl ${isOpen ? "text-[#8b110c]" : "text-[#d4af37]"}`}>
                    {num}
                  </span>
                  <Gift className={`h-3.5 w-3.5 ${isOpen ? "text-[#c89b3c]" : "opacity-55"}`} />
                </div>
                <div className="text-xs font-medium leading-snug">
                  {isOpen ? gift : "···"}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-[#d4af37]/25 px-6 py-8 text-xs text-[#f5efea]/75">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry text-[#d4af37]">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
