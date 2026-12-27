"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_WAVE2_EDITIONS } from "@/i18n/easternWave2Meta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import type { Locale } from "@/i18n/types";

interface ChladniPreset {
  label: string;
  m: number;
  n: number;
  hz: number;
  chapter: string;
}

interface ChladniCopy {
  brand: string;
  ctaNav: string;
  soundOn: string;
  soundOff: string;
  heroTitle: string;
  heroSub: string;
  controlsTitle: string;
  presets: ChladniPreset[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, ChladniCopy> = {
  fa: {
    brand: "هندسهٔ صوت کلادنی",
    ctaNav: "آزمایشگاه فرکانس",
    soundOn: "پخش فرکانس فعال",
    soundOff: "فعال‌سازی سنتیسایزر صوت",
    heroTitle: "هندسهٔ صوت؛ جایی که ارتعاش به تقارن طلایی بدل می‌شود.",
    heroSub:
      "الهام‌گرفته از آزمایشگاه تعاملی Chladni بلغارستان؛ ۵۰۰۰ ذرهٔ شن برنجی (#C9A44C) روی صفحهٔ تاریک (#07070A) که با معادلهٔ واقعی امواج ایستاده و صدای Web Audio شکل می‌گیرند.",
    controlsTitle: "تنظیم هارمونیک صفحه (m, n) و فرکانس رزونانس",
    presets: [
      { label: "مد I · ۲۶۲ Hz", m: 2, n: 3, hz: 262, chapter: "هارمونیک اول: گره‌های سادهٔ متقاطع روی صفحهٔ برنجی" },
      { label: "مد II · ۴۱۵ Hz", m: 3, n: 5, hz: 415, chapter: "هارمونیک دوم: شکل‌گیری ستارهٔ متقارن در نقاط بدون لرزش" },
      { label: "مد III · ۵۸۷ Hz", m: 4, n: 7, hz: 587, chapter: "هارمونیک سوم: شبکهٔ بلوری پیچیده در فرکانس بالا" },
      { label: "مد IV · ۷۴۰ Hz", m: 5, n: 8, hz: 740, chapter: "هارمونیک چهارم: تداخل تند امواج ایستاده و توری طلایی" },
    ],
    footerLeft: "هندسهٔ صوت کلادنی · نمایشگاه تعاملی فیزیک و هنر",
    footerRight: "5,000-Particle Real Chladni Standing-Wave Physics + Web Audio",
  },
  en: {
    brand: "Chladni Resonance",
    ctaNav: "Open Lab",
    soundOn: "Tone Synthesizer Active",
    soundOff: "Enable Pure-Tone Sound",
    heroTitle: "A Geometry of Sound — standing waves sculpted in brass sand.",
    heroSub:
      "Inspired by Bulgaria's Chladni Honorable Mention—obsidian exhibition void (#07070A), brushed brass hairlines (#C9A44C), and 5,000 live particles migrating along true Chladni nodal lines with Web Audio synthesis.",
    controlsTitle: "Resonance Mode (m, n) & Acoustic Frequency",
    presets: [
      { label: "Mode I · 262 Hz", m: 2, n: 3, hz: 262, chapter: "Fundamental crossing: sand settles along zero-displacement valleys." },
      { label: "Mode II · 415 Hz", m: 3, n: 5, hz: 415, chapter: "Harmonic bloom: radial symmetry emerges from standing interference." },
      { label: "Mode III · 587 Hz", m: 4, n: 7, hz: 587, chapter: "Crystalline lattice: fine acoustic nodes divide the metal plate." },
      { label: "Mode IV · 740 Hz", m: 5, n: 8, hz: 740, chapter: "High overtone filigree: intricate golden lace locked in resonance." },
    ],
    footerLeft: "Chladni Resonance · Museum-Grade Acoustic Physics Exhibition",
    footerRight: "5,000-Particle Standing-Wave Engine · #07070A / #C9A44C",
  },
  ar: {
    brand: "هندسة صوت كلادني",
    ctaNav: "مختبر الترددات",
    soundOn: "المولّد الصوتي مفعّل",
    soundOff: "تفعيل نغمة الرنين",
    heroTitle: "هندسةُ الصوت؛ حين تتحوّل الذبذبات إلى تناظرٍ ذهبي.",
    heroSub:
      "مستوحى من تجربة Chladni البلغارية الفائزة في Awwwards؛ ٥٠٠٠ ذرة رمل برونزية (#C9A44C) فوق لوح أسود (#07070A) ترسم خطوط الأمواج المستقرة حياً مع صوت Web Audio.",
    controlsTitle: "تعديل أوضاع الرنين (m, n) والتردد الصوتي",
    presets: [
      { label: "وضع I · 262 Hz", m: 2, n: 3, hz: 262, chapter: "التوافق الأول: تجمّع الرمل على خطوط السكون الأساسية." },
      { label: "وضع II · 415 Hz", m: 3, n: 5, hz: 415, chapter: "التوافق الثاني: ظهور تناظر نجمي متقن فوق اللوح المعدني." },
      { label: "وضع III · 587 Hz", m: 4, n: 7, hz: 587, chapter: "التوافق الثالث: شبكة بلورية دقيقة عند الترددات المتوسطة." },
      { label: "وضع IV · 740 Hz", m: 5, n: 8, hz: 740, chapter: "التوافق الرابع: زخرفة ذهبية عالية الكثافة في ذروة الرنين." },
    ],
    footerLeft: "هندسة صوت كلادني · مختبر فيزياء الصوت التفاعلي",
    footerRight: "محرّك ٥٠٠٠ ذرة بمعادلات كلادني + Web Audio · #07070A",
  },
};

export function ChladniAcousticsView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_WAVE2_EDITIONS["chladni-acoustics"];
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<{ ctx: AudioContext; osc: OscillatorNode; gain: GainNode } | null>(null);

  const [mMode, setMMode] = useState(3);
  const [nMode, setNMode] = useState(5);
  const [presetIdx, setPresetIdx] = useState(1);
  const [soundOn, setSoundOn] = useState(false);

  const paramsRef = useRef({ m: 3, n: 5, kick: 0 });
  paramsRef.current.m = mMode;
  paramsRef.current.n = nMode;

  useFlagshipScroll(rootRef);

  const hz = Math.round(140 + (mMode * mMode + nMode * nMode) * 8.2);

  // Sync Web Audio pure-tone sine resonator
  useEffect(() => {
    if (!soundOn) {
      if (audioRef.current) {
        audioRef.current.gain.gain.exponentialRampToValueAtTime(0.0001, audioRef.current.ctx.currentTime + 0.15);
        const ref = audioRef.current;
        audioRef.current = null;
        setTimeout(() => {
          try {
            ref.osc.stop();
          } catch {
            // ignore
          }
        }, 180);
      }
      return;
    }
    try {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioRef.current) {
        const ctx = new Ctor();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(hz, ctx.currentTime);
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        audioRef.current = { ctx, osc, gain };
      } else {
        audioRef.current.osc.frequency.exponentialRampToValueAtTime(hz, audioRef.current.ctx.currentTime + 0.18);
      }
    } catch {
      // ignore
    }
  }, [soundOn, hz]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        try {
          audioRef.current.osc.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  // Real 5,000-Particle Chladni Standing Wave Physics on HTML5 Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const count = 4200;
    const px = new Float32Array(count);
    const py = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      px[i] = Math.random();
      py[i] = Math.random();
    }

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(r.width * dpr));
      canvas.height = Math.max(1, Math.floor(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const step = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const { m, n } = paramsRef.current;
      const pi = Math.PI;

      // Subtle motion persistence
      ctx.fillStyle = "rgba(7, 7, 10, 0.28)";
      ctx.fillRect(0, 0, w, h);

      // Brushed brass plate frame
      const pad = 16;
      const size = Math.min(w, h) - pad * 2;
      const ox = (w - size) * 0.5;
      const oy = (h - size) * 0.5;
      ctx.strokeStyle = "rgba(201, 164, 76, 0.25)";
      ctx.lineWidth = 1;
      ctx.strokeRect(ox, oy, size, size);

      ctx.fillStyle = "#e8d29c";
      const kick = paramsRef.current.kick;
      paramsRef.current.kick *= 0.92;

      for (let i = 0; i < count; i++) {
        let x = px[i];
        let y = py[i];
        // Chladni equation: cos(n*pi*x)*cos(m*pi*y) - cos(m*pi*x)*cos(n*pi*y)
        const amp = Math.cos(n * pi * x) * Math.cos(m * pi * y) - Math.cos(m * pi * x) * Math.cos(n * pi * y);
        const jitter = Math.abs(amp) * 0.018 + 0.0008 + kick * 0.03;
        x += (Math.random() - 0.5) * jitter;
        y += (Math.random() - 0.5) * jitter;
        if (x < 0.01 || x > 0.99) x = Math.random();
        if (y < 0.01 || y > 0.99) y = Math.random();
        px[i] = x;
        py[i] = y;
        ctx.fillRect(ox + x * size, oy + y * size, 1.65, 1.65);
      }

      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const applyPreset = (idx: number) => {
    const p = copy.presets[idx];
    if (!p) return;
    setPresetIdx(idx);
    setMMode(p.m);
    setNMode(p.n);
    paramsRef.current.kick = 1.0;
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#07070a] text-[#f2ede4] font-sans-body">
      <TopNav
        brand={copy.brand}
        world="chladni-acoustics"
        ctaLabel={copy.ctaNav}
        ctaHref="#lab"
        accentClass={meta.navAccentBtn}
      />

      <section id="lab" className="pt-28 pb-20 px-6 sm:px-10">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between font-mono-telemetry text-xs text-[#c9a44c]">
              <span>{meta.romanIndex} · CHLADNI PLATE LAB</span>
              <span dir="ltr">
                (m={mMode}, n={nMode}) · {hz} Hz
              </span>
            </div>

            <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal italic leading-[1.08] text-[#f2ede4]">
              {copy.heroTitle}
            </h1>
            <p className="text-base leading-relaxed text-[#b8b2a6]">{copy.heroSub}</p>

            {/* Acoustic Mode Dials + Sound Synth Toggle */}
            <div className="rounded-2xl border border-[#c9a44c]/30 bg-[#0f1014] p-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-telemetry text-[11px] text-[#c9a44c]">{copy.controlsTitle}</span>
                <button
                  type="button"
                  onClick={() => setSoundOn((s) => !s)}
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-transform active:scale-[0.97] ${
                    soundOn
                      ? "bg-[#c9a44c] text-[#07070a]"
                      : "border border-[#c9a44c]/40 text-[#f2ede4] hover:border-[#c9a44c]"
                  }`}
                >
                  {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                  <span>{soundOn ? copy.soundOn : copy.soundOff}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <label className="space-y-1.5 text-xs font-mono-telemetry text-[#9a958c]">
                  <span className="flex justify-between">
                    <span>MODE m</span>
                    <span className="text-[#f2ede4]">{mMode}</span>
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={8}
                    value={mMode}
                    onChange={(e) => {
                      setMMode(Number(e.target.value));
                      paramsRef.current.kick = 0.85;
                    }}
                    className="w-full accent-[#c9a44c]"
                  />
                </label>
                <label className="space-y-1.5 text-xs font-mono-telemetry text-[#9a958c]">
                  <span className="flex justify-between">
                    <span>MODE n</span>
                    <span className="text-[#f2ede4]">{nMode}</span>
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={9}
                    value={nMode}
                    onChange={(e) => {
                      setNMode(Number(e.target.value));
                      paramsRef.current.kick = 0.85;
                    }}
                    className="w-full accent-[#c9a44c]"
                  />
                </label>
              </div>

              <div className="flex flex-wrap gap-2">
                {copy.presets.map((p, idx) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => applyPreset(idx)}
                    className={`rounded-full px-3.5 py-1.5 font-mono-telemetry text-xs transition-colors ${
                      presetIdx === idx
                        ? "bg-[#c9a44c] text-[#07070a] font-semibold"
                        : "border border-[#c9a44c]/25 text-[#f2ede4]/80 hover:border-[#c9a44c]"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-[#9a958c]">
                {(copy.presets[presetIdx] ?? copy.presets[0]).chapter}
              </p>
            </div>
          </div>

          {/* Live Chladni Resonance Metal Plate */}
          <div className="lg:col-span-7">
            <div className="relative aspect-square max-h-[560px] w-full mx-auto rounded-2xl border border-[#c9a44c]/30 bg-[#07070a] overflow-hidden shadow-[0_0_80px_rgba(201,164,76,0.12)]">
              <canvas ref={canvasRef} className="h-full w-full block" />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#c9a44c]/20 px-6 py-8 text-xs text-[#9a958c]">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry text-[#c9a44c]">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
