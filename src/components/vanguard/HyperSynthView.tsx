"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Radio, Sliders } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { VANGUARD_EDITIONS } from "@/i18n/vanguardMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

type WaveKind = "sine" | "triangle" | "sawtooth" | "square";

interface SynthCopy {
  brand: string;
  ctaNav: string;
  badge: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  rackHeading: string;
  rackSub: string;
  waveLabel: string;
  cutoffLabel: string;
  keysHint: string;
  knobsTitle: string;
  knobsBody: string;
  studioTitle: string;
  studioBody: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, SynthCopy> = {
  fa: {
    brand: "کودا ماژولار",
    ctaNav: "آزمایشگاه سینث زنده",
    badge: "SERIES MK-IV · ANALOG EURORACK · BERLIN",
    heroTitle: "ولتاژِ خالص، آلومینیومِ رترو و موجِ آنالوگ.",
    heroSub:
      "سینتی‌سایزر ماژولار آنالوگ با الهام از طراحی صنعتی دیتر رامز؛ کلیدهای لمسی با صدای واقعی Web Audio و اسیلوسکوپ زنده در مرورگر.",
    heroCta: "نوازش زندهٔ سینتی‌سایزر",
    rackHeading: "پانل زندهٔ سینتی‌سایزر + اسیلوسکوپ فسفری",
    rackSub: "شکل‌موج و فیلتر Cutoff را تغییر دهید و روی ۶ کلید نت پایین کلیک کنید تا صدای آنالوگ واقعی بشنوید.",
    waveLabel: "شکل موج اسیلاتور",
    cutoffLabel: "فیلتر پایین‌گذر (Cutoff)",
    keysHint: "برای شنیدن صدا روی کلیدهای نت کلیک کنید",
    knobsTitle: "پتانسیومترهای آلومینیومی و VU متر شیشه‌ای",
    knobsBody:
      "هر ولوم از شمش آلومینیوم تراش خورده و با مقاومت چرخشی دقیق کالیبره شده است تا کنترل فیلتر مثل یک ساز آکوستیک حس شود.",
    studioTitle: "طراحی‌شده برای استودیوهای آکوستیک برلین",
    studioBody:
      "خروجی بالانس استودیویی با نویز کف -108 dBu آماده برای اتصال مستقیم به مانیتورهای مرجع.",
    footerLeft: "کودا ماژولار · مهندسی صدای آنالوگ برلین",
    footerRight: "پالت رترو براون (#DCDAD3) + فیروزه‌ای اسیدی و زرد سیگنال",
  },
  en: {
    brand: "Kōda Modular",
    ctaNav: "Play Live Synth",
    badge: "SERIES MK-IV · ANALOG EURORACK · BERLIN",
    heroTitle: "Pure Voltage, Putty Aluminum & Living Sound.",
    heroSub:
      "Braun-inspired modular synthesizer architecture engineered with zero menus—audition real Web Audio analog patches on the live oscilloscope below.",
    heroCta: "Launch Playable Rack",
    rackHeading: "Playable Web Audio Synth & Phosphor Scope",
    rackSub: "Select an oscillator waveform, sweep the low-pass cutoff slider, and trigger real synthesized notes below.",
    waveLabel: "Oscillator Waveform",
    cutoffLabel: "Low-Pass Filter Cutoff",
    keysHint: "Click any pitch pad to audition real Web Audio tone",
    knobsTitle: "Machined Knobs & Warm Analog Needle VU",
    knobsBody:
      "Solid milled aluminum rotary pots with damped torque and illuminated glass VU metering engineered for tactile performance.",
    studioTitle: "Calibrated for Reference Acoustic Rooms",
    studioBody:
      "Transformer-balanced stereo outputs at -108 dBu noise floor ready to drive mastering monitors straight from the patch bay.",
    footerLeft: "Kōda Modular · Analog Sound Architecture",
    footerRight: "Retro Studio Putty (#DCDAD3), Acid Teal & Signal Yellow",
  },
  ar: {
    brand: "كودا موديولار",
    ctaNav: "اعزف الآن",
    badge: "SERIES MK-IV · ANALOG EURORACK · BERLIN",
    heroTitle: "جهدٌ نقي، ألمنيوم كلاسيكي وموجةٌ تماثلية حيّة.",
    heroSub:
      "سنثسايزر معياري مستوحى من التصميم الصناعي الألماني — جرّب العزف الفعلي عبر Web Audio وراقب الموجة الحية على راسم الذبذبات.",
    heroCta: "تشغيل لوحة العزف الحية",
    rackHeading: "سنثسايزر Web Audio حي وراسم ذبذبات فوسفوري",
    rackSub: "بدّل شكل الموجة ومؤشر الفلتر وانقر على مفاتيح النغمات لسماع صوت تماثلي حقيقي.",
    waveLabel: "شكل موجة المذبذب",
    cutoffLabel: "فلتر التردد المنخفض",
    keysHint: "انقر على أي نغمة لسماع الصوت المباشر",
    knobsTitle: "أقراص ألمنيوم مخروطة ومقياس VU زجاجي",
    knobsBody:
      "كل مفتاح مصمم بمقاومة لمسية دقيقة ومقياس إبرة مضيء لأداء استوديوي ممتع.",
    studioTitle: "مصمم لغرف الصوت المرجعية في برلين",
    studioBody:
      "مخارج ستيريو متوازنة بنقاء عالٍ وجاهزية مباشرة للتسجيل الاحترافي.",
    footerLeft: "كودا موديولار · هندسة الصوت التماثلي",
    footerRight: "لوحة Braun الصناعية (#DCDAD3) والفيروزي والأصفر",
  },
};

const PITCH_PADS = [
  { note: "C3", hz: 130.81, color: "#00d4b8" },
  { note: "E3", hz: 164.81, color: "#ffd000" },
  { note: "G3", hz: 196.0, color: "#ff3b30" },
  { note: "B3", hz: 246.94, color: "#00d4b8" },
  { note: "D4", hz: 293.66, color: "#ffd000" },
  { note: "A4", hz: 440.0, color: "#ff3b30" },
];

export function HyperSynthView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = VANGUARD_EDITIONS["hyper-synth"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [wave, setWave] = useState<WaveKind>("sawtooth");
  const [cutoff, setCutoff] = useState(1400);
  const [activeNote, setActiveNote] = useState("G3");
  const [pulseEnergy, setPulseEnergy] = useState(0.5);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  // Live glowing phosphor oscilloscope canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let t = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "#111417";
      ctx.fillRect(0, 0, w, h);

      // Calibration graticule
      ctx.strokeStyle = "rgba(0, 212, 184, 0.12)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 36) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Phosphor waveform trace
      ctx.beginPath();
      const amp = (h * 0.28) * (0.6 + pulseEnergy * 0.45);
      const cycles = 3 + (cutoff / 2800) * 4;
      for (let x = 0; x <= w; x += 4) {
        const phase = (x / w) * Math.PI * 2 * cycles + t * 2.2;
        let sample = Math.sin(phase);
        if (wave === "triangle") sample = (2 / Math.PI) * Math.asin(Math.sin(phase));
        else if (wave === "sawtooth") sample = 2 * ((phase / (2 * Math.PI)) % 1) - 1;
        else if (wave === "square") sample = Math.sin(phase) >= 0 ? 0.8 : -0.8;

        const y = h / 2 + sample * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "#00d4b8";
      ctx.lineWidth = 2.5;
      ctx.shadowColor = "#00d4b8";
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.shadowBlur = 0;

      if (!reduced) {
        t += 0.04;
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, [wave, cutoff, pulseEnergy]);

  const playPad = (note: string, hz: number) => {
    setActiveNote(note);
    setPulseEnergy(1);
    window.setTimeout(() => setPulseEnergy(0.55), 350);

    try {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = audioCtxRef.current ?? new AudioCtor();
      audioCtxRef.current = ctx;
      if (ctx.state === "suspended") void ctx.resume();

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = wave;
      osc.frequency.setValueAtTime(hz, now);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(cutoff, now);
      filter.Q.setValueAtTime(4.2, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.65);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.68);
    } catch {
      // silent fallback
    }
  };

  return (
    <div
      ref={rootRef}
      className="theme-hyper-synth min-h-screen bg-[#dcdad3] font-sans-body text-[#1c1d21]"
    >
      <TopNav
        brand={copy.brand}
        world="hyper-synth"
        ctaLabel={copy.ctaNav}
        ctaHref="#synth-rack"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. RETRO PUTTY HARDWARE FACEPLATE HERO */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 sm:pt-28">
        <div className="grid grid-cols-1 items-end gap-6 border-b-2 border-[#1c1d21] pb-7 lg:grid-cols-12">
          <div data-hero-stagger className="space-y-3 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span dir="ltr" className="bg-[#1c1d21] px-3 py-1 font-mono-telemetry text-[11px] font-bold text-[#ffd000]">
                {copy.badge}
              </span>
              <span className="h-3 w-3 rounded-full bg-[#00d4b8]" />
              <span className="h-3 w-3 rounded-full bg-[#ff3b30]" />
            </div>
            <h1 className="font-display-marine marine-leading text-[clamp(2.4rem,5.4vw,4.9rem)] font-extrabold tracking-[-0.03em] text-[#1c1d21]">
              {copy.heroTitle}
            </h1>
          </div>

          <div data-hero-stagger className="space-y-4 lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#3f4147]">{copy.heroSub}</p>
            <a
              href="#synth-rack"
              className="inline-flex items-center gap-2 bg-[#1c1d21] px-5 py-3 text-xs font-bold text-[#00d4b8] transition hover:bg-[#ff3b30] hover:text-white active:scale-[0.97]"
            >
              <span>{copy.heroCta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border-2 border-[#1c1d21] bg-[#1c1d21] shadow-[10px_10px_0_rgba(28,29,33,0.16)]">
          <img
            src={resolveAssetUrl("/art/hyper-synth/synth-hero.webp")}
            alt={copy.brand}
            data-parallax="5"
            className="aspect-[16/9] max-h-[60vh] w-full object-cover"
          />
        </div>
      </section>

      {/* 2. PLAYABLE WEB AUDIO EURORACK MODULE & LIVE PHOSPHOR OSCILLOSCOPE */}
      <section id="synth-rack" className="bg-[#1c1d21] px-5 py-20 text-[#f4f3ee] sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <span dir="ltr" className="inline-flex items-center gap-2 font-mono-telemetry text-xs text-[#00d4b8]">
                <Radio className="h-4 w-4" />
                <span>LIVE WEB AUDIO DSP · 48 KHZ</span>
              </span>
              <h2 className="font-display-marine text-3xl font-bold text-white sm:text-5xl">
                {copy.rackHeading}
              </h2>
              <p className="max-w-xl text-sm text-[#aeb2bc]">{copy.rackSub}</p>
            </div>
            <span dir="ltr" className="rounded-lg border border-[#00d4b8]/45 bg-[#00d4b8]/12 px-4 py-2 font-mono-telemetry text-xs font-bold text-[#00d4b8]">
              ACTIVE: {activeNote} · {wave.toUpperCase()}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 rounded-2xl border-2 border-white/15 bg-[#15171b] p-5 sm:p-8 lg:grid-cols-12">
            {/* Glowing Phosphor Oscilloscope Screen */}
            <div className="space-y-4 lg:col-span-7">
              <div className="overflow-hidden rounded-xl border-2 border-[#00d4b8]/40 bg-[#111417]">
                <canvas
                  ref={canvasRef}
                  width={640}
                  height={220}
                  className="block h-[200px] w-full sm:h-[220px]"
                  aria-label="Live Synthesizer Oscilloscope"
                />
              </div>

              {/* 6 Playable Pitch Pads */}
              <div>
                <p className="mb-2.5 text-xs text-[#9ea3ae]">{copy.keysHint}</p>
                <div dir="ltr" className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                  {PITCH_PADS.map((p) => (
                    <button
                      key={p.note}
                      type="button"
                      onClick={() => playPad(p.note, p.hz)}
                      className={cn(
                        "cursor-pointer rounded-xl border-2 py-4 font-mono-telemetry text-sm font-bold transition-transform active:scale-95",
                        activeNote === p.note
                          ? "border-white bg-[#00d4b8] text-[#111417]"
                          : "border-white/15 bg-[#1f2228] text-white hover:border-[#ffd000]",
                      )}
                    >
                      <span
                        className="mx-auto mb-1.5 block h-2 w-2 rounded-full"
                        style={{ backgroundColor: p.color }}
                      />
                      {p.note}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Hardware Controls Column */}
            <div className="flex flex-col justify-between space-y-6 rounded-xl border border-white/12 bg-[#1c1f25] p-5 lg:col-span-5">
              <div className="space-y-4">
                <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#ffd000]">
                  <Sliders className="h-3.5 w-3.5" />
                  <span>{copy.waveLabel}</span>
                </p>
                <div dir="ltr" className="grid grid-cols-2 gap-2">
                  {(["sine", "triangle", "sawtooth", "square"] as WaveKind[]).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setWave(w)}
                      className={cn(
                        "cursor-pointer rounded-lg border py-2.5 font-mono-telemetry text-xs font-bold uppercase transition",
                        wave === w
                          ? "border-[#ffd000] bg-[#ffd000] text-[#1c1d21]"
                          : "border-white/15 bg-[#14161a] text-white/75 hover:border-white/40",
                      )}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-white/10 pt-5">
                <div className="flex justify-between text-xs">
                  <span className="text-[#c5c9d1]">{copy.cutoffLabel}</span>
                  <span dir="ltr" className="font-mono-telemetry font-bold text-[#00d4b8]">
                    {cutoff} Hz
                  </span>
                </div>
                <input
                  type="range"
                  min={220}
                  max={4200}
                  step={20}
                  value={cutoff}
                  aria-label={copy.cutoffLabel}
                  onChange={(e) => setCutoff(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-[#00d4b8]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HARDWARE MACRO & ACOUSTIC STUDIO DIPTYCH */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <article className="overflow-hidden rounded-2xl border-2 border-[#1c1d21] bg-[#e9e7e0]">
            <img
              src={resolveAssetUrl("/art/hyper-synth/synth-knobs.webp")}
              alt={copy.knobsTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-display-marine text-2xl font-bold text-[#1c1d21]">
                {copy.knobsTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#43454c]">{copy.knobsBody}</p>
            </div>
          </article>

          <article className="overflow-hidden rounded-2xl border-2 border-[#1c1d21] bg-[#e9e7e0]">
            <img
              src={resolveAssetUrl("/art/hyper-synth/synth-studio.webp")}
              alt={copy.studioTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-display-marine text-2xl font-bold text-[#1c1d21]">
                {copy.studioTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#43454c]">{copy.studioBody}</p>
            </div>
          </article>
        </div>
      </section>

      <footer className="border-t-2 border-[#1c1d21]/20 px-5 py-8 text-xs text-[#4b4d55] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
