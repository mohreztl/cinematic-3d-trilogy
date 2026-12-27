"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_WAVE2_EDITIONS } from "@/i18n/easternWave2Meta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { resolveAssetUrl } from "@/lib/assets";
import type { Locale } from "@/i18n/types";

interface BlockTheme {
  id: string;
  label: string;
  bg: string;
  fg: string;
  bandBg: string;
  bandFg: string;
  accent: string;
}

interface DopeCopy {
  brand: string;
  ctaNav: string;
  soundOn: string;
  soundOff: string;
  heroTop: string;
  heroBottom: string;
  heroSub: string;
  themes: BlockTheme[];
  services: Array<{ slash: string; desc: string; bg: string; fg: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, DopeCopy> = {
  fa: {
    brand: "دوپ کالکتیو",
    ctaNav: "تکان دادن برند",
    soundOn: "صدا روشن",
    soundOff: "صدا خاموش",
    heroTop: "بی‌تعارف",
    heroBottom: "طراحی / می‌کنیم ↘",
    heroSub:
      "الهام‌گرفته از DOPE DEZ DEALEURS اوکراین؛ بروتالیسم بلوک‌رنگی بدون گرادیان نرم — آبی کُرن‌فلاور (#5F88C4)، سبز جنگلی (#063218) و بنفش مات (#9C7B88) با ترنزیشن موزاییکی زنده.",
    themes: [
      { id: "forest", label: "جنگلی / آبی", bg: "#063218", fg: "#f5f5f5", bandBg: "#5f88c4", bandFg: "#063218", accent: "#9c7b88" },
      { id: "blue", label: "آبی / ذغالی", bg: "#5f88c4", fg: "#111111", bandBg: "#111111", bandFg: "#f5f5f5", accent: "#063218" },
      { id: "mauve", label: "بنفش مات / جنگلی", bg: "#9c7b88", fg: "#111111", bandBg: "#063218", bandFg: "#f5f5f5", accent: "#5f88c4" },
    ],
    services: [
      { slash: "DEVELOP/MENT ↘", desc: "ساخت سایت‌های Next.js با هویت پوستری، ترنزیشن موزاییک و سرعت انفجاری.", bg: "#5f88c4", fg: "#063218" },
      { slash: "BRAND/ING ↘", desc: "زبان گرافیکی جسورانه برای برندهایی که از قالب‌های تکراری خسته‌اند.", bg: "#9c7b88", fg: "#111111" },
      { slash: "MO/TION ↘", desc: "تدوین ویدیو، ریتم کات سریع و افکت‌های صوتی واکنش‌پذیر به حرکت کاربر.", bg: "#111111", fg: "#f5f5f5" },
    ],
    footerLeft: "دوپ کالکتیو · استودیوی پوستر و بروتالیسم دیجیتال",
    footerRight: "Color-Block Brutalism + Mosaic Wipe · #5F88C4 / #063218 / #9C7B88",
  },
  en: {
    brand: "Dope Collective",
    ctaNav: "Start Loud",
    soundOn: "Sound On",
    soundOff: "Sound Off",
    heroTop: "ZERO TIMID",
    heroBottom: "DEVELOP/MENT ↘",
    heroSub:
      "Inspired by Ukraine's D—D2 agency—high-saturation full-bleed color blocks (#5F88C4, #063218, #9C7B88), fractured poster typography, live mosaic-wipe theme inversions, and crisp audio clicks.",
    themes: [
      { id: "forest", label: "Forest / Blue", bg: "#063218", fg: "#f5f5f5", bandBg: "#5f88c4", bandFg: "#063218", accent: "#9c7b88" },
      { id: "blue", label: "Blue / Ink", bg: "#5f88c4", fg: "#111111", bandBg: "#111111", bandFg: "#f5f5f5", accent: "#063218" },
      { id: "mauve", label: "Mauve / Forest", bg: "#9c7b88", fg: "#111111", bandBg: "#063218", bandFg: "#f5f5f5", accent: "#5f88c4" },
    ],
    services: [
      { slash: "DEVELOP/MENT ↘", desc: "Unapologetic Next.js flagships engineered with mosaic transitions and punchy interaction.", bg: "#5f88c4", fg: "#063218" },
      { slash: "BRAND/ING ↘", desc: "Loud, poster-grade identity systems built for founders who refuse polite beige templates.", bg: "#9c7b88", fg: "#111111" },
      { slash: "MO/TION ↘", desc: "Hard-cut showreels, tactile sound cues, and razor-fast kinetic layout shifts.", bg: "#111111", fg: "#f5f5f5" },
    ],
    footerLeft: "Dope Collective · Neo-Brutalist Color-Block Studio",
    footerRight: "Mosaic Wipe Transitions · #5F88C4 / #063218 / #9C7B88",
  },
  ar: {
    brand: "دوب كولكتيف",
    ctaNav: "ابدأ بجرأة",
    soundOn: "الصوت مفعّل",
    soundOff: "الصوت صامت",
    heroTop: "بلا تردّد",
    heroBottom: "DEVELOP/MENT ↘",
    heroSub:
      "مستوحى من وكالة D—D2 الأوكرانية؛ كتل لونية مشبعة (#5F88C4 و #063218 و #9C7B88)، تيبوغرافيا ملصقات جريئة، انتقال فسيفسائي حيّ ومؤثرات صوتية.",
    themes: [
      { id: "forest", label: "أخضر / أزرق", bg: "#063218", fg: "#f5f5f5", bandBg: "#5f88c4", bandFg: "#063218", accent: "#9c7b88" },
      { id: "blue", label: "أزرق / فحمي", bg: "#5f88c4", fg: "#111111", bandBg: "#111111", bandFg: "#f5f5f5", accent: "#063218" },
      { id: "mauve", label: "موف / أخضر", bg: "#9c7b88", fg: "#111111", bandBg: "#063218", bandFg: "#f5f5f5", accent: "#5f88c4" },
    ],
    services: [
      { slash: "DEVELOP/MENT ↘", desc: "مواقع Next.js جريئة بانتقالات فسيفسائية وحضور بصري صاخب.", bg: "#5f88c4", fg: "#063218" },
      { slash: "BRAND/ING ↘", desc: "أنظمة هوية بصرية بطابع الملصقات بعيداً عن القوالب النمطية.", bg: "#9c7b88", fg: "#111111" },
      { slash: "MO/TION ↘", desc: "مونتاج سريع واستجابة صوتية وحركية فورية للتفاعل.", bg: "#111111", fg: "#f5f5f5" },
    ],
    footerLeft: "دوب كولكتيف · استوديو بروتالية الكتل اللونية",
    footerRight: "انتقال فسيفسائي Canvas · #5F88C4 / #063218 / #9C7B88",
  },
};

export function DopeBrutalistView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_WAVE2_EDITIONS["dope-brutalist"];
  const rootRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<AudioContext | null>(null);

  const [themeIdx, setThemeIdx] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [wiping, setWiping] = useState(false);

  const activeTheme = copy.themes[themeIdx] ?? copy.themes[0];
  useFlagshipScroll(rootRef);

  const playPop = useCallback(
    (hz: number) => {
      if (!soundOn || typeof window === "undefined") return;
      try {
        const Ctor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!audioRef.current) audioRef.current = new Ctor();
        const ctx = audioRef.current;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(hz, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(hz * 0.35, ctx.currentTime + 0.08);
        g.gain.setValueAtTime(0.055, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.095);
      } catch {
        // ignore
      }
    },
    [soundOn],
  );

  // Trigger pixelated mosaic block wipe transition
  const switchTheme = (nextIdx: number) => {
    if (nextIdx === themeIdx) return;
    playPop(340 + nextIdx * 90);
    setWiping(true);
    setTimeout(() => setThemeIdx(nextIdx), 180);
    setTimeout(() => setWiping(false), 460);
  };

  useEffect(() => {
    if (!wiping) return;
    const canvas = wipeRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#5f88c4", "#063218", "#9c7b88", "#111111"];
    const tile = 64;
    const cols = Math.ceil(canvas.width / tile);
    const rows = Math.ceil(canvas.height / tile);
    const start = performance.now();

    let raf = 0;
    const animate = (now: number) => {
      const p = Math.min(1, (now - start) / 440);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const density = p < 0.5 ? p * 2 : (1 - p) * 2;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const hash = Math.abs(Math.sin(r * 12.9898 + c * 78.233)) % 1;
          if (hash < density) {
            ctx.fillStyle = colors[(r + c) % colors.length];
            ctx.fillRect(c * tile, r * tile, tile + 1, tile + 1);
          }
        }
      }
      if (p < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [wiping]);

  return (
    <div
      ref={rootRef}
      className="min-h-screen font-sans-body transition-colors duration-300"
      style={{ backgroundColor: activeTheme.bg, color: activeTheme.fg }}
    >
      <TopNav
        brand={copy.brand}
        world="dope-brutalist"
        ctaLabel={copy.ctaNav}
        ctaHref="#bands"
        accentClass={meta.navAccentBtn}
      />

      {wiping && (
        <canvas ref={wipeRef} className="pointer-events-none fixed inset-0 z-50 h-full w-full" />
      )}

      {/* Full-Bleed Saturated Brutalist Hero */}
      <section className="pt-28 pb-16 px-6 sm:px-10 border-b-2 border-current/25">
        <div className="mx-auto max-w-[1400px] space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {copy.themes.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => switchTheme(i)}
                  className="border-2 border-current px-4 py-2 font-mono-telemetry text-xs font-bold uppercase transition-transform active:scale-[0.96]"
                  style={
                    i === themeIdx
                      ? { backgroundColor: activeTheme.fg, color: activeTheme.bg }
                      : { backgroundColor: "transparent", color: activeTheme.fg }
                  }
                >
                  {t.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className="inline-flex items-center gap-2 border-2 border-current px-4 py-2 font-mono-telemetry text-xs font-bold uppercase"
            >
              {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{soundOn ? copy.soundOn : copy.soundOff}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-5" data-hero-stagger>
              <h1 className="font-display-marine text-5xl sm:text-7xl lg:text-[6rem] font-black uppercase leading-[0.9] tracking-tight">
                <span className="block">{copy.heroTop}</span>
                <span className="block">{copy.heroBottom}</span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed opacity-90">{copy.heroSub}</p>
            </div>

            <div className="lg:col-span-5">
              <div className="border-2 border-current overflow-hidden bg-[#111]">
                <img
                  src={resolveAssetUrl("/images/eastern/dope_poster.jpg")}
                  alt={copy.brand}
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Loud Color-Blocked Full-Bleed Service Bands */}
      <section id="bands">
        {copy.services.map((srv, idx) => (
          <div
            key={srv.slash}
            onMouseEnter={() => playPop(260 + idx * 110)}
            className="px-6 sm:px-10 py-14 border-b-2 border-[#111]"
            style={{ backgroundColor: srv.bg, color: srv.fg }}
          >
            <div className="mx-auto max-w-[1400px] flex flex-col md:flex-row md:items-center justify-between gap-6">
              <h2 className="font-display-marine text-4xl sm:text-6xl font-black tracking-tight uppercase">
                {srv.slash}
              </h2>
              <p className="max-w-md text-base font-medium leading-relaxed">{srv.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <footer className="bg-[#111111] text-[#f5f5f5] px-6 py-8 text-xs">
        <div className="mx-auto max-w-[1400px] flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry text-[#5f88c4]">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
