"use client";

import { useCallback, useRef, useState } from "react";
import { RotateCw, Shapes, Volume2 } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EXPERIMENTAL_EDITIONS } from "@/i18n/experimentalMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface BauhausCopy {
  brand: string;
  ctaNav: string;
  yearTag: string;
  heroTitle: string;
  heroSub: string;
  composerTitle: string;
  rotationLabel: string;
  scaleLabel: string;
  harmonyLabel: string;
  soundHint: string;
  forms: Array<{ id: "circle" | "triangle" | "square"; title: string; colorName: string; wave: OscillatorType; freq: number; hex: string }>;
  manifesto: Array<{ code: string; title: string; body: string; bg: string; fg: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, BauhausCopy> = {
  fa: {
    brand: "وایمار فرم ۲۶",
    ctaNav: "مولد باوهاوس",
    yearTag: "WEIMAR · DESSAU · 1919–2026",
    heroTitle: "دایره، مثلث، مربع. هیچ تزئینِ اضافه‌ای مجاز نیست.",
    heroSub:
      "کل صفحه بر پایهٔ شبکهٔ ۳ پیکسلی و رنگ‌های اصلی باوهاوس (سرخ، زرد، آبی) ساخته شده است؛ روی اشکال کلیک کنید تا نت آکوستیک هر فرم پخش شود و پوستر هندسی خود را زنده بسازید.",
    composerTitle: "موتور زندهٔ ترکیب‌بندی پوستر باوهاوس",
    rotationLabel: "چرخش محور هندسی",
    scaleLabel: "تناسب مقیاس اشکال",
    harmonyLabel: "توزیع رنگ اصلی",
    soundHint: "روی هر فرم کلیک کنید تا فرکانس صوتی آن طبق نظریهٔ کاندینسکی پخش شود:",
    forms: [
      { id: "circle", title: "دایره · آرامش", colorName: "آبی خالص", wave: "sine", freq: 261.63, hex: "#1647a6" },
      { id: "triangle", title: "مثلث · حرکت", colorName: "زرد کادمیوم", wave: "triangle", freq: 392.0, hex: "#f2b705" },
      { id: "square", title: "مربع · ساختار", colorName: "سرخ شنگرفی", wave: "square", freq: 329.63, hex: "#d92b2b" },
    ],
    manifesto: [
      { code: "01", title: "فرم تابع کارکرد است", body: "هر خط ۳ پیکسلی یک مرز واقعی معماری است نه تزئین سطحی.", bg: "#d92b2b", fg: "#ffffff" },
      { code: "02", title: "سه رنگ خالص اولیه", body: "سرخ، زرد و آبی در کنار سفید عاجی و سیاه مرکبی حداکثر وضوح بصری را می‌سازند.", bg: "#f2b705", fg: "#121212" },
      { code: "03", title: "هندسهٔ زنده و تعاملی", body: "تایپوگرافی و اشکال پایه مستقیماً با ورودی کاربر بازآرایی می‌شوند.", bg: "#1647a6", fg: "#ffffff" },
    ],
    footerLeft: "وایمار فرم ۲۶ · مدرسهٔ هندسه و تایپوگرافی کانستراکتیویست",
    footerRight: "شبکه اتاقکی ۳ پیکسلی + مولد پوستر SVG و صدای کاندینسکی",
  },
  en: {
    brand: "Weimar Form 26",
    ctaNav: "Poster Engine",
    yearTag: "WEIMAR · DESSAU · 1919–2026",
    heroTitle: "Circle, Triangle, Square. Zero Ornament Permitted.",
    heroSub:
      "An asymmetric 3px black-ruled Constructivist chamber layout built strictly from primary red, yellow, and blue—click any form to sound Kandinsky's tone and compose live SVG posters.",
    composerTitle: "Live Parametric Bauhaus Poster Engine",
    rotationLabel: "Geometric Axis Rotation",
    scaleLabel: "Form Ratio Scale",
    harmonyLabel: "Primary Weight",
    soundHint: "Click any primary form to trigger its Kandinsky Web Audio harmonic:",
    forms: [
      { id: "circle", title: "Circle · Serenity", colorName: "Primary Blue", wave: "sine", freq: 261.63, hex: "#1647a6" },
      { id: "triangle", title: "Triangle · Velocity", colorName: "Cadmium Yellow", wave: "triangle", freq: 392.0, hex: "#f2b705" },
      { id: "square", title: "Square · Gravity", colorName: "Signal Red", wave: "square", freq: 329.63, hex: "#d92b2b" },
    ],
    manifesto: [
      { code: "01", title: "Form Follows Function", body: "Every 3px hairline divides architectural hierarchy without shadows or blur.", bg: "#d92b2b", fg: "#ffffff" },
      { code: "02", title: "Strict Primary Triad", body: "Pure red, yellow, and cobalt against ivory and black ink deliver instant contrast.", bg: "#f2b705", fg: "#121212" },
      { code: "03", title: "Parametric Visual Craft", body: "Live geometry and sound synthesis replace decorative stock imagery.", bg: "#1647a6", fg: "#ffffff" },
    ],
    footerLeft: "Weimar Form 26 · Constructivist Geometry & Typography Studio",
    footerRight: "3px Chamber Grid + Live SVG Poster & Web Audio Harmonics",
  },
  ar: {
    brand: "فايمار فورم ٢٦",
    ctaNav: "مولّد الملصق",
    yearTag: "WEIMAR · DESSAU · 1919–2026",
    heroTitle: "دائرة، مثلث، مربع. لا مكان لأي زخرفة زائدة.",
    heroSub:
      "تخطيط غرف بنائية غير متماثلة بحدود سوداء سمكها ٣ بكسل والألوان الأساسية فقط؛ انقر على الأشكال لسماع نغمتها الهندسية وصمّم ملصق باوهاوس حياً.",
    composerTitle: "محرّك تكوين ملصقات باوهاوس الحي",
    rotationLabel: "زاوية دوران المحور الهندسي",
    scaleLabel: "نسبة مقياس الأشكال",
    harmonyLabel: "توازن الألوان",
    soundHint: "انقر على أي شكل أساسي لسماع تردده الصوتي وفق نظرية كاندينسكي:",
    forms: [
      { id: "circle", title: "الدائرة · السكون", colorName: "أزرق أساسي", wave: "sine", freq: 261.63, hex: "#1647a6" },
      { id: "triangle", title: "المثلث · الحركة", colorName: "أصفر كادميوم", wave: "triangle", freq: 392.0, hex: "#f2b705" },
      { id: "square", title: "المربع · الثبات", colorName: "أحمر نقي", wave: "square", freq: 329.63, hex: "#d92b2b" },
    ],
    manifesto: [
      { code: "01", title: "الشكل يتبع الوظيفة", body: "كل خط أسود بسمك ٣ بكسل يصنع بنية معمارية حقيقية بلا ظلال زائفة.", bg: "#d92b2b", fg: "#ffffff" },
      { code: "02", title: "الثالوث اللوني الخالص", body: "الأحمر والأصفر والأزرق مع العاجي والأسود تصنع أوضح تباين بصري.", bg: "#f2b705", fg: "#121212" },
      { code: "03", title: "هندسة تفاعلية حيّة", body: "توليد فوري للملصقات الهندسية ونغمات Web Audio بدلاً من القوالب التقليدية.", bg: "#1647a6", fg: "#ffffff" },
    ],
    footerLeft: "فايمار فورم ٢٦ · استوديو الهندسة البنائية والتايبوغرافي",
    footerRight: "شبكة غرف ٣ بكسل + مولّد SVG ونغمات كاندينسكي",
  },
};

export function BauhausStudioView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EXPERIMENTAL_EDITIONS["bauhaus-studio"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [angle, setAngle] = useState(18);
  const [ratio, setRatio] = useState(100);
  const [pulseForm, setPulseForm] = useState<string | null>(null);

  const triggerTone = useCallback((id: string, wave: OscillatorType, freq: number) => {
    setPulseForm(id);
    window.setTimeout(() => setPulseForm(null), 260);
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.34);
    } catch {
      // ignore audio block
    }
  }, []);

  const scaleFactor = ratio / 100;

  return (
    <div
      ref={rootRef}
      className="theme-bauhaus-studio min-h-screen bg-[#f5f2eb] font-sans-body text-[#121212]"
    >
      <TopNav
        brand={copy.brand}
        world="bauhaus-studio"
        ctaLabel={copy.ctaNav}
        ctaHref="#bauhaus-engine"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. MONDRIAN / KANDINSKY 3PX BLACK-RULED ASYMMETRIC CHAMBER HERO */}
      <section className="mx-auto max-w-[1440px] px-4 pb-8 pt-24 sm:px-8 sm:pt-28">
        <div className="grid grid-cols-1 border-[3px] border-[#121212] bg-[#f5f2eb] lg:grid-cols-12">
          {/* Chamber A: Primary Red Block + Year Stamp */}
          <div className="flex flex-col justify-between border-b-[3px] border-[#121212] bg-[#d92b2b] p-6 text-white lg:col-span-3 lg:border-b-0 lg:border-e-[3px]">
            <div dir="ltr" className="font-mono-telemetry text-xs font-bold tracking-widest">
              {copy.yearTag}
            </div>
            <div className="my-8 flex items-center justify-center">
              <div className="h-28 w-28 rounded-full border-[3px] border-[#121212] bg-[#f2b705]" />
            </div>
            <div dir="ltr" className="font-mono-telemetry text-[11px] font-bold">
              BAUHAUS ARCHIV · NO. 26
            </div>
          </div>

          {/* Chamber B: Monumental Headline on Raw Ivory */}
          <div className="flex flex-col justify-between border-b-[3px] border-[#121212] p-7 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-e-[3px]">
            <h1
              data-hero-stagger
              className="font-display-marine marine-leading text-[clamp(2.35rem,4.2vw,3.9rem)] font-black text-[#121212]"
            >
              {copy.heroTitle}
            </h1>
            <p data-hero-stagger className="mt-6 text-sm leading-relaxed text-[#2c2b29] sm:text-base">
              {copy.heroSub}
            </p>
            <div className="mt-8 grid grid-cols-3 border-[3px] border-[#121212]">
              {copy.forms.map((f, idx) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => triggerTone(f.id, f.wave, f.freq)}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1.5 py-4 text-xs font-black transition active:scale-95",
                    idx < 2 && "border-e-[3px] border-[#121212]",
                    f.id === "triangle" ? "text-[#121212]" : "text-white",
                  )}
                  style={{ backgroundColor: f.hex }}
                >
                  <Volume2 className="h-4 w-4" />
                  <span>{f.colorName}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Chamber C: Live Parametric SVG Poster Stage right in the Hero! */}
          <div id="bauhaus-engine" className="flex flex-col justify-between bg-[#121212] p-5 lg:col-span-4">
            <div className="relative aspect-square w-full overflow-hidden border-[3px] border-[#f5f2eb] bg-[#f5f2eb]">
              <svg viewBox="0 0 400 400" className="h-full w-full">
                {/* Structural black lines */}
                <line x1="140" y1="0" x2="140" y2="400" stroke="#121212" strokeWidth="6" />
                <line x1="0" y1="260" x2="400" y2="260" stroke="#121212" strokeWidth="6" />
                {/* Blue Circle */}
                <g
                  transform={`translate(250, 145) scale(${scaleFactor * (pulseForm === "circle" ? 1.12 : 1)})`}
                  className="cursor-pointer transition-transform duration-200"
                  onClick={() => triggerTone("circle", "sine", 261.63)}
                >
                  <circle cx="0" cy="0" r="88" fill="#1647a6" stroke="#121212" strokeWidth="5" />
                </g>
                {/* Yellow Rotating Triangle */}
                <g
                  transform={`translate(175, 225) rotate(${angle}) scale(${scaleFactor * (pulseForm === "triangle" ? 1.12 : 1)})`}
                  className="cursor-pointer transition-transform duration-200"
                  onClick={() => triggerTone("triangle", "triangle", 392)}
                >
                  <polygon points="0,-96 92,68 -92,68" fill="#f2b705" stroke="#121212" strokeWidth="5" />
                </g>
                {/* Red Square */}
                <g
                  transform={`translate(76, 326) rotate(${-angle * 0.5}) scale(${scaleFactor * (pulseForm === "square" ? 1.12 : 1)})`}
                  className="cursor-pointer transition-transform duration-200"
                  onClick={() => triggerTone("square", "square", 329.63)}
                >
                  <rect x="-54" y="-54" width="108" height="108" fill="#d92b2b" stroke="#121212" strokeWidth="5" />
                </g>
                {/* Black Counterpoint Circle */}
                <circle cx="328" cy="332" r="32" fill="#121212" />
              </svg>
            </div>

            {/* Instant Parametric Controls */}
            <div className="mt-4 space-y-3 text-white">
              <div className="flex items-center justify-between font-mono-telemetry text-[11px]">
                <span className="inline-flex items-center gap-1.5">
                  <RotateCw className="h-3.5 w-3.5 text-[#f2b705]" />
                  <span>{copy.rotationLabel}</span>
                </span>
                <span dir="ltr" className="text-[#f2b705]">{angle}°</span>
              </div>
              <input
                type="range"
                min={-90}
                max={90}
                value={angle}
                onChange={(e) => setAngle(Number(e.target.value))}
                className="w-full accent-[#f2b705]"
              />
              <div className="flex items-center justify-between font-mono-telemetry text-[11px]">
                <span className="inline-flex items-center gap-1.5">
                  <Shapes className="h-3.5 w-3.5 text-[#d92b2b]" />
                  <span>{copy.scaleLabel}</span>
                </span>
                <span dir="ltr" className="text-[#f2b705]">{ratio}%</span>
              </div>
              <input
                type="range"
                min={65}
                max={125}
                value={ratio}
                onChange={(e) => setRatio(Number(e.target.value))}
                className="w-full accent-[#d92b2b]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE PRIMARY MANIFESTO CHAMBERS */}
      <section className="mx-auto max-w-[1440px] px-4 pb-20 pt-2 sm:px-8">
        <div className="grid grid-cols-1 border-[3px] border-[#121212] md:grid-cols-3">
          {copy.manifesto.map((m, idx) => (
            <article
              key={m.code}
              className={cn(
                "flex flex-col justify-between p-8",
                idx < 2 && "border-b-[3px] border-[#121212] md:border-b-0 md:border-e-[3px]",
              )}
              style={{ backgroundColor: m.bg, color: m.fg }}
            >
              <div dir="ltr" className="font-mono-telemetry text-5xl font-black opacity-85">
                {m.code}
              </div>
              <div className="mt-10 space-y-2">
                <h2 className="font-display-marine text-2xl font-black">{m.title}</h2>
                <p className="text-sm leading-relaxed opacity-90">{m.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t-[3px] border-[#121212] bg-[#121212] px-4 py-6 text-xs font-bold text-[#f5f2eb] sm:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="text-[#f2b705]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
