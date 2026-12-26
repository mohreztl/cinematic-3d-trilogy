"use client";

import { useCallback, useRef, useState } from "react";
import { Eraser, Gamepad2, Monitor, Volume2 } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EXPERIMENTAL_EDITIONS } from "@/i18n/experimentalMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

type ScreenMode = "olive-lcd" | "amber-crt" | "berry-glow";

const GRID_SIZE = 12;

const PRESET_SPRITES: Record<string, number[]> = {
  invader: [
    0,0,1,0,0,0,0,0,0,1,0,0,
    0,0,0,1,0,0,0,0,1,0,0,0,
    0,0,1,1,1,1,1,1,1,1,0,0,
    0,1,1,0,1,1,1,1,0,1,1,0,
    1,1,1,1,1,1,1,1,1,1,1,1,
    1,0,1,1,1,1,1,1,1,1,0,1,
    1,0,1,0,0,0,0,0,0,1,0,1,
    0,0,0,1,1,0,0,1,1,0,0,0,
    0,0,1,0,0,0,0,0,0,1,0,0,
    0,1,0,0,0,0,0,0,0,0,1,0,
    0,0,0,0,0,0,0,0,0,0,0,0,
    0,0,0,0,0,0,0,0,0,0,0,0,
  ],
  heart: [
    0,0,0,0,0,0,0,0,0,0,0,0,
    0,0,1,1,1,0,0,1,1,1,0,0,
    0,1,1,1,1,1,1,1,1,1,1,0,
    0,1,1,0,1,1,1,1,1,1,1,0,
    0,1,1,1,1,1,1,1,1,1,1,0,
    0,0,1,1,1,1,1,1,1,1,0,0,
    0,0,0,1,1,1,1,1,1,0,0,0,
    0,0,0,0,1,1,1,1,0,0,0,0,
    0,0,0,0,0,1,1,0,0,0,0,0,
    0,0,0,0,0,0,0,0,0,0,0,0,
    0,0,0,0,0,0,0,0,0,0,0,0,
    0,0,0,0,0,0,0,0,0,0,0,0,
  ],
  synth: [
    0,0,0,0,0,0,0,0,0,0,0,0,
    0,1,1,1,1,1,1,1,1,1,1,0,
    0,1,0,0,0,0,0,0,0,0,1,0,
    0,1,0,1,0,1,0,1,1,0,1,0,
    0,1,0,0,0,0,0,0,0,0,1,0,
    0,1,1,1,1,1,1,1,1,1,1,0,
    0,1,0,1,0,1,0,1,0,1,1,0,
    0,1,0,1,0,1,0,1,0,1,1,0,
    0,1,0,0,0,0,0,0,0,0,1,0,
    0,1,1,1,1,1,1,1,1,1,1,0,
    0,0,0,0,0,0,0,0,0,0,0,0,
    0,0,0,0,0,0,0,0,0,0,0,0,
  ],
};

interface ArcadeCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  hint: string;
  screenModes: Array<{ id: ScreenMode; label: string }>;
  cartridges: Array<{ id: keyof typeof PRESET_SPRITES; label: string }>;
  playChiptune: string;
  clearCanvas: string;
  hardwareHeading: string;
  cards: Array<{ kind: "chassis" | "cartridge" | "pcb"; tag: string; title: string; detail: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, ArcadeCopy> = {
  fa: {
    brand: "پیکسل‌کرفت او‌اس",
    ctaNav: "سفارش کارتریج",
    heroTitle: "کنسولِ دستی شفاف، پیکسلِ زنده و صدای ۸ بیتی.",
    heroSub:
      "طراحی صنعتی الهام‌گرفته از کنسول‌های دههٔ ۹۰ با بدنهٔ بنفش اتمی شفاف و نمایشگر ماتریسی؛ همین حالا روی صفحهٔ LCD نقاشی پیکسلی بکشید و ملودی ۸ بیتی پخش کنید.",
    hint: "روی خانه‌های صفحهٔ LCD کلیک کنید تا پیکسل روشن یا خاموش شود",
    screenModes: [
      { id: "olive-lcd", label: "LCD زیتونی کلاسیک" },
      { id: "amber-crt", label: "CRT کهربایی" },
      { id: "berry-glow", label: "نور پس‌زمینه بنفش" },
    ],
    cartridges: [
      { id: "invader", label: "کارتریج ۰۱: مهاجم" },
      { id: "heart", label: "کارتریج ۰۲: قلب پیکسلی" },
      { id: "synth", label: "کارتریج ۰۳: چیپ‌سینت" },
    ],
    playChiptune: "پخش ملودی ۸ بیتی",
    clearCanvas: "پاک کردن بوم",
    hardwareHeading: "کالبدشکافی سخت‌افزار و کارتریج‌های شفاف",
    cards: [
      {
        kind: "chassis",
        tag: "CHASSIS · ATOMIC BERRY",
        title: "بدنهٔ دوگانهٔ کرم رترو و بنفش شفاف",
        detail: "نیمی پلاستیک مات قالب‌گیری‌شده و نیمی پلی‌کربنات شفاف با نمایش مدار طلایی.",
      },
      {
        kind: "cartridge",
        tag: "ROM PACKS · 32MB",
        title: "کارتریج‌های کلکسیونی رنگی",
        detail: "حافظهٔ فیزیکی با اتصال طلایی و بدنهٔ تانجرین، بنفش و یخی.",
      },
      {
        kind: "pcb",
        tag: "PCB · DUAL SQUARE SYNTH",
        title: "مدار صوتی دوکاناله ۸ بیتی",
        detail: "کلیدهای مکانیکی کم‌ارتفاع و چیپ تولید موج مربعی خالص.",
      },
    ],
    footerLeft: "پیکسل‌کرفت او‌اس · سخت‌افزار رترو و کارتریج‌های خلاقانه",
    footerRight: "بوم پیکسلی ۱۲×۱۲ تعاملی + سنتزگر Web Audio 8-Bit",
  },
  en: {
    brand: "PixelCraft OS",
    ctaNav: "Reserve Unit",
    heroTitle: "Translucent Shell, Living Pixels & 8-Bit Pulse.",
    heroSub:
      "A collectible 1990s-inspired pocket computer uniting matte cream casing, atomic berry polycarbonate, and a playable dot-matrix LCD right inside your browser.",
    hint: "Click any pixel cell on the handheld LCD screen to draw live",
    screenModes: [
      { id: "olive-lcd", label: "Classic Olive LCD" },
      { id: "amber-crt", label: "Amber CRT" },
      { id: "berry-glow", label: "Berry Backlit" },
    ],
    cartridges: [
      { id: "invader", label: "ROM 01: Invader" },
      { id: "heart", label: "ROM 02: Heart" },
      { id: "synth", label: "ROM 03: Chiptune" },
    ],
    playChiptune: "Play 8-Bit Chiptune",
    clearCanvas: "Clear Grid",
    hardwareHeading: "Translucent Hardware & Physical ROM Cartridges",
    cards: [
      {
        kind: "chassis",
        tag: "CHASSIS · ATOMIC BERRY",
        title: "Split Cream & Translucent Purple Shell",
        detail: "Tactile molded elastomer paired with transparent polycarbonate exposing gold PCB traces.",
      },
      {
        kind: "cartridge",
        tag: "ROM PACKS · 32MB",
        title: "Jewel-Toned Snap Cartridges",
        detail: "Swap physical tangerine, berry, and glacier ROM shells with satisfying mechanical clicks.",
      },
      {
        kind: "pcb",
        tag: "PCB · DUAL SQUARE SYNTH",
        title: "Discrete 8-Bit Sound Board",
        detail: "Matte black gold-plated board driving low-profile tactile switches and amber micro-LEDs.",
      },
    ],
    footerLeft: "PixelCraft OS · Collectible Handheld & Chiptune Foundry",
    footerRight: "Interactive 12×12 LCD Sprite Editor + Web Audio 8-Bit Engine",
  },
  ar: {
    brand: "بيكسل كرافت",
    ctaNav: "حجز الجهاز",
    heroTitle: "هيكلٌ شفاف، بكسلاتٌ حيّة ونبضُ 8-Bit كلاسيكي.",
    heroSub:
      "حاسوب جيب مستوحى من أجهزة التسعينيات بهيكل كريمي وبنفسجي شفاف وشاشة LCD تفاعلية؛ ارسم مباشرة على الشاشة وشغّل نغمة 8-Bit حيّة.",
    hint: "انقر على خلايا شاشة LCD للرسم الحي بالبكسل",
    screenModes: [
      { id: "olive-lcd", label: "شاشة LCD زيتونية" },
      { id: "amber-crt", label: "شاشة CRT كهرمانية" },
      { id: "berry-glow", label: "إضاءة خلفية بنفسجية" },
    ],
    cartridges: [
      { id: "invader", label: "شريط ٠١: فضائي" },
      { id: "heart", label: "شريط ٠٢: قلب بكسل" },
      { id: "synth", label: "شريط ٠٣: سنث 8-Bit" },
    ],
    playChiptune: "عزف نغمة 8-Bit",
    clearCanvas: "مسح اللوحة",
    hardwareHeading: "تفاصيل العتاد والأشرطة الشفافة",
    cards: [
      {
        kind: "chassis",
        tag: "CHASSIS · ATOMIC BERRY",
        title: "هيكل ثنائي كريمي وبنفسجي شفاف",
        detail: "بلاستيك مطفي كلاسيكي وبولي كربونات شفاف يكشف مسارات اللوحة الذهبية.",
      },
      {
        kind: "cartridge",
        tag: "ROM PACKS · 32MB",
        title: "أشرطة ROM ملونة للتحصيل",
        detail: "أغلفة شفافة بلون البرتقال والبنفسجي والجليد بتركيب ميكانيكي متقن.",
      },
      {
        kind: "pcb",
        tag: "PCB · DUAL SQUARE SYNTH",
        title: "لوحة صوت 8-Bit ثنائية القناة",
        detail: "لوحة سوداء مطلية بالذهب ومفاتيح ميكانيكية دقيقة ومؤشرات LED.",
      },
    ],
    footerLeft: "بيكسل كرافت · أجهزة محمولة كلاسيكية ومختبر 8-Bit",
    footerRight: "رسّام بكسل تفاعلي ١٢×١٢ + محرّك صوت Web Audio",
  },
};

export function ArcadeRetroView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EXPERIMENTAL_EDITIONS["arcade-retro"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [pixels, setPixels] = useState<number[]>(() => [...PRESET_SPRITES.invader]);
  const [activeCart, setActiveCart] = useState<keyof typeof PRESET_SPRITES>("invader");
  const [screenMode, setScreenMode] = useState<ScreenMode>("olive-lcd");
  const [audioPulse, setAudioPulse] = useState(false);

  const playNote = useCallback((freq: number, duration = 0.09) => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore if audio is blocked
    }
  }, []);

  const playChiptuneMelody = useCallback(() => {
    setAudioPulse(true);
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      window.setTimeout(() => playNote(n, 0.11), idx * 105);
    });
    window.setTimeout(() => setAudioPulse(false), 700);
  }, [playNote]);

  const togglePixel = (idx: number) => {
    setPixels((prev) => {
      const next = [...prev];
      next[idx] = next[idx] ? 0 : 1;
      return next;
    });
    playNote(320 + (idx % 12) * 42, 0.055);
  };

  const loadCartridge = (id: keyof typeof PRESET_SPRITES) => {
    setActiveCart(id);
    setPixels([...PRESET_SPRITES[id]]);
    playNote(660, 0.08);
  };

  const screenPalette =
    screenMode === "olive-lcd"
      ? { bg: "#9bbc0f", on: "#0f380f", off: "#8bac0f", text: "#0f380f" }
      : screenMode === "amber-crt"
        ? { bg: "#1c1205", on: "#ffb000", off: "#332109", text: "#ffb000" }
        : { bg: "#1b1033", on: "#d8b4fe", off: "#2f1c57", text: "#e9d5ff" };

  return (
    <div
      ref={rootRef}
      className="theme-arcade-retro min-h-screen bg-[#eae5d9] font-sans-body text-[#1e1b24]"
    >
      <TopNav
        brand={copy.brand}
        world="arcade-retro"
        ctaLabel={copy.ctaNav}
        ctaHref="#hardware"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. RETRO HANDHELD CONSOLE HERO + PLAYABLE 12x12 PIXEL SPRITE PAINTER */}
      <section className="mx-auto max-w-[1440px] px-4 pb-14 pt-24 sm:px-8 sm:pt-28">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Copy + Controls */}
          <div className="space-y-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#1e1b24] bg-[#6e2cf2] px-3.5 py-1 font-mono-telemetry text-[11px] font-bold text-white shadow-[3px_3px_0px_#1e1b24]">
              <Gamepad2 className="h-3.5 w-3.5" />
              <span>CARTRIDGE OS · MODEL PC-94</span>
            </div>

            <h1
              data-hero-stagger
              className="font-display-marine marine-leading text-[clamp(2.3rem,4.3vw,4rem)] font-black text-[#1e1b24]"
            >
              {copy.heroTitle}
            </h1>

            <p data-hero-stagger className="text-sm leading-relaxed text-[#46414f] sm:text-base">
              {copy.heroSub}
            </p>

            {/* Screen Optics Switcher */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 font-mono-telemetry text-[11px] font-bold text-[#6e2cf2]">
                <Monitor className="h-3.5 w-3.5" />
                <span>DISPLAY MATRIX OPTICS</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {copy.screenModes.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setScreenMode(m.id)}
                    className={cn(
                      "rounded-lg border-2 border-[#1e1b24] px-3.5 py-2 text-xs font-bold transition active:scale-[0.97]",
                      screenMode === m.id
                        ? "bg-[#1e1b24] text-[#9bbc0f] shadow-[3px_3px_0px_#6e2cf2]"
                        : "bg-white text-[#1e1b24] hover:bg-[#f6f3eb]",
                    )}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Cartridge Selector */}
            <div className="flex flex-wrap gap-2">
              {copy.cartridges.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => loadCartridge(c.id)}
                  className={cn(
                    "rounded-md border-2 border-[#1e1b24] px-3 py-1.5 text-xs font-bold transition active:scale-[0.97]",
                    activeCart === c.id
                      ? "bg-[#ff6b1a] text-white"
                      : "bg-[#dcd6c8] text-[#1e1b24] hover:bg-white",
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Tactile Industrial Handheld Console Bezel with Playable 12x12 LCD */}
          <div className="lg:col-span-7">
            <div className="rounded-[28px] border-[3px] border-[#1e1b24] bg-[#ded8ca] p-5 shadow-[10px_10px_0px_#1e1b24] sm:p-8">
              {/* Top Console Bezel Bar */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={cn("h-2.5 w-2.5 rounded-full border border-[#1e1b24]", audioPulse ? "bg-[#ff6b1a] shadow-[0_0_10px_#ff6b1a]" : "bg-[#22c55e]")} />
                  <span dir="ltr" className="font-mono-telemetry text-[11px] font-bold text-[#1e1b24]/75">
                    BATTERY OK · 4.19 MHz
                  </span>
                </div>
                <span dir="ltr" className="rounded bg-[#6e2cf2] px-2 py-0.5 font-mono-telemetry text-[10px] font-bold text-white">
                  DOT MATRIX 12×12
                </span>
              </div>

              {/* Inner Dark Screen Frame + Interactive Pixel Matrix */}
              <div className="grid grid-cols-1 gap-5 rounded-2xl border-[3px] border-[#1e1b24] bg-[#2c2a35] p-4 sm:grid-cols-12 sm:p-5">
                <div
                  className="relative overflow-hidden rounded-xl border-2 border-[#1e1b24] p-3 sm:col-span-7"
                  style={{ backgroundColor: screenPalette.bg }}
                >
                  {/* Scanline overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.45) 3px, rgba(0,0,0,0.45) 4px)",
                    }}
                  />
                  <div
                    dir="ltr"
                    className="relative z-10 grid aspect-square w-full gap-1"
                    style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
                  >
                    {pixels.map((val, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Pixel ${idx}`}
                        onClick={() => togglePixel(idx)}
                        className="rounded-[2px] transition-transform active:scale-90"
                        style={{
                          backgroundColor: val ? screenPalette.on : screenPalette.off,
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Right Side of Handheld: Sculpted D-Pad, Atomic Purple PCB & Tactile A/B Buttons */}
                <div className="flex flex-col justify-between gap-4 sm:col-span-5">
                  <div className="relative overflow-hidden rounded-xl border-2 border-[#1e1b24] bg-gradient-to-br from-[#6e2cf2]/90 via-[#4c1d95] to-[#1e1b24] p-4">
                    <svg viewBox="0 0 260 150" className="w-full">
                      {/* Exposed gold PCB traces */}
                      <path d="M18 30 H88 L108 50 H240 M18 65 H72 L95 88 H240 M18 115 H125 L145 95 H240" stroke="#facc15" strokeOpacity="0.45" strokeWidth="2" fill="none" />
                      <rect x="92" y="42" width="54" height="54" rx="6" fill="#18161f" stroke="#facc15" strokeWidth="1.5" />
                      <text x="119" y="73" textAnchor="middle" fill="#9bbc0f" fontSize="11" fontFamily="monospace" fontWeight="bold">Z80</text>
                      {/* Tactile D-Pad */}
                      <g transform="translate(24,42)">
                        <rect x="16" y="0" width="16" height="48" rx="3" fill="#eae5d9" stroke="#1e1b24" strokeWidth="2" />
                        <rect x="0" y="16" width="48" height="16" rx="3" fill="#eae5d9" stroke="#1e1b24" strokeWidth="2" />
                        <circle cx="24" cy="24" r="5" fill="#cbd5e1" />
                      </g>
                      {/* A / B Buttons */}
                      <circle cx="204" cy="54" r="14" fill="#ff6b1a" stroke="#1e1b24" strokeWidth="2.5" />
                      <circle cx="174" cy="84" r="14" fill="#ff6b1a" stroke="#1e1b24" strokeWidth="2.5" />
                      {/* Speaker grille slots */}
                      {[0, 1, 2, 3].map((i) => (
                        <line key={i} x1={186 + i * 11} y1="126" x2={200 + i * 11} y2="112" stroke="#eae5d9" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
                      ))}
                    </svg>
                  </div>

                  <p className="text-[11px] leading-relaxed text-[#d4cfe0]">
                    {copy.hint}
                  </p>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={playChiptuneMelody}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#1e1b24] bg-[#ff6b1a] px-3 py-3 text-xs font-bold text-white shadow-[0_4px_0px_#1e1b24] transition active:translate-y-0.5 active:shadow-none"
                    >
                      <Volume2 className="h-4 w-4" />
                      <span>{copy.playChiptune}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPixels(Array(GRID_SIZE * GRID_SIZE).fill(0))}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#1e1b24] bg-[#6e2cf2] px-3 py-3 text-xs font-bold text-white shadow-[0_4px_0px_#1e1b24] transition active:translate-y-0.5 active:shadow-none"
                    >
                      <Eraser className="h-4 w-4" />
                      <span>{copy.clearCanvas}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HARDWARE & CARTRIDGE GALLERY */}
      <section id="hardware" className="mx-auto max-w-[1440px] px-4 pb-20 pt-6 sm:px-8">
        <div className="mb-6 flex items-baseline justify-between border-b-2 border-[#1e1b24] pb-3">
          <h2 className="font-display-marine text-2xl font-black sm:text-3xl">
            {copy.hardwareHeading}
          </h2>
          <span dir="ltr" className="font-mono-telemetry text-xs font-bold text-[#6e2cf2]">
            PCB REV 4.2 · ATOMIC SERIES
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {copy.cards.map((card) => (
            <article
              key={card.tag}
              className="overflow-hidden rounded-2xl border-2 border-[#1e1b24] bg-[#f7f4ec] shadow-[5px_5px_0px_#1e1b24]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b-2 border-[#1e1b24] bg-[#211d2b]">
                {card.kind === "chassis" && (
                  <svg viewBox="0 0 360 270" className="h-full w-full">
                    <rect x="0" y="0" width="180" height="270" fill="#eae5d9" />
                    <rect x="180" y="0" width="180" height="270" fill="#5b21b6" />
                    <rect x="48" y="34" width="264" height="202" rx="22" fill="none" stroke="#1e1b24" strokeWidth="5" />
                    <rect x="78" y="60" width="204" height="92" rx="10" fill="#9bbc0f" stroke="#1e1b24" strokeWidth="4" />
                    <path d="M190 170 H300 M210 198 H290 M230 220 H280" stroke="#facc15" strokeWidth="2.5" strokeOpacity="0.7" />
                    <circle cx="115" cy="196" r="18" fill="#ff6b1a" stroke="#1e1b24" strokeWidth="3" />
                    <circle cx="252" cy="196" r="18" fill="#a855f7" stroke="#facc15" strokeWidth="2.5" />
                  </svg>
                )}
                {card.kind === "cartridge" && (
                  <svg viewBox="0 0 360 270" className="h-full w-full bg-[#e4dfd2]">
                    {[
                      { x: 34, color: "#ff6b1a", label: "ROM-01" },
                      { x: 132, color: "#6e2cf2", label: "ROM-02" },
                      { x: 230, color: "#0ea5e9", label: "ROM-03" },
                    ].map((c) => (
                      <g key={c.label}>
                        <rect x={c.x} y="38" width="88" height="194" rx="10" fill={c.color} fillOpacity="0.88" stroke="#1e1b24" strokeWidth="3.5" />
                        <rect x={c.x + 12} y="62" width="64" height="82" rx="4" fill="#faf7f0" stroke="#1e1b24" strokeWidth="2" />
                        <text x={c.x + 44} y="108" textAnchor="middle" fill="#1e1b24" fontSize="12" fontFamily="monospace" fontWeight="bold">{c.label}</text>
                        {[0, 1, 2, 3, 4].map((p) => (
                          <rect key={p} x={c.x + 16 + p * 12} y="206" width="7" height="18" fill="#facc15" />
                        ))}
                      </g>
                    ))}
                  </svg>
                )}
                {card.kind === "pcb" && (
                  <svg viewBox="0 0 360 270" className="h-full w-full bg-[#14131a]">
                    {[40, 80, 120, 160, 200, 240].map((y) => (
                      <line key={y} x1="20" y1={y} x2="340" y2={y} stroke="#facc15" strokeOpacity="0.22" strokeWidth="1.5" />
                    ))}
                    <path d="M24 220 L95 150 H170 L210 110 H336" stroke="#9bbc0f" strokeWidth="3" fill="none" />
                    <path d="M24 60 L110 120 H245 L285 170 H336" stroke="#ff6b1a" strokeWidth="3" fill="none" />
                    <rect x="128" y="88" width="104" height="94" rx="8" fill="#23212e" stroke="#facc15" strokeWidth="2.5" />
                    <text x="180" y="140" textAnchor="middle" fill="#facc15" fontSize="15" fontFamily="monospace" fontWeight="bold">DSP-8BIT</text>
                  </svg>
                )}
              </div>
              <div className="space-y-2 p-5">
                <div dir="ltr" className="font-mono-telemetry text-[11px] font-bold text-[#ff6b1a]">
                  {card.tag}
                </div>
                <h3 className="font-display-marine text-lg font-black text-[#1e1b24]">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4b4754]">{card.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t-2 border-[#1e1b24] bg-[#1e1b24] px-4 py-6 text-xs text-[#eae5d9] sm:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="font-bold text-[#9bbc0f]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
