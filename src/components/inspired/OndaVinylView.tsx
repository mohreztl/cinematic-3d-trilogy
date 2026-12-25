"use client";

import { useEffect, useRef, useState } from "react";
import { Disc3, Pause, Play, Volume2 } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { useLanguageStore } from "@/store/useLanguageStore";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/cn";

interface ReleaseItem {
  id: string;
  catalog: string;
  title: string;
  artist: Record<Locale, string>;
  genre: Record<Locale, string>;
  accent: string;
  freqs: number[];
  rpm: string;
}

const RELEASES: ReleaseItem[] = [
  {
    id: "tehran-midnight",
    catalog: "ONDA-014",
    title: "Midnight in Tajrish",
    artist: { fa: "سیاوش راد", en: "Siavash Rad", ar: "سياوش راد" },
    genre: { fa: "امبینت آنالوگ", en: "Analog Ambient", ar: "أمبينت تناظري" },
    accent: "#f59e0b",
    freqs: [146.83, 220.0, 261.63, 329.63], // D minor 7
    rpm: "33 RPM · 180g",
  },
  {
    id: "crimson-dub",
    catalog: "ONDA-017",
    title: "Velvet Horizon",
    artist: { fa: "تارا نوری", en: "Tara Nouri", ar: "تارا نوري" },
    genre: { fa: "الکترونیک داب", en: "Deep Dub", ar: "داب إلكتروني" },
    accent: "#f43f5e",
    freqs: [130.81, 196.0, 246.94, 293.66], // C maj 9
    rpm: "45 RPM · Gatefold",
  },
  {
    id: "amber-lounge",
    catalog: "ONDA-021",
    title: "Solstice Tapes",
    artist: { fa: "آرام سلحشور", en: "Aram Sal", ar: "آرام سال" },
    genre: { fa: "جز سینمایی", en: "Cinema Jazz", ar: "جاز سينمائي" },
    accent: "#38bdf8",
    freqs: [164.81, 246.94, 293.66, 369.99], // E min 9
    rpm: "33 RPM · Obi Strip",
  },
  {
    id: "rose-cassette",
    catalog: "ONDA-024",
    title: "Caspian Fog",
    artist: { fa: "نگار فرزین", en: "Negar Farzin", ar: "نغار فرزين" },
    genre: { fa: "نئوکلاسیک", en: "Neo-Classical", ar: "نيوكلاسيكي" },
    accent: "#34d399",
    freqs: [174.61, 220.0, 261.63, 329.63], // F maj 7
    rpm: "33 RPM · Clear Vinyl",
  },
];

interface OndaCopy {
  brand: string;
  headline: string;
  lead: string;
  playBtn: string;
  stopBtn: string;
  shelfTitle: string;
  nowSpinning: string;
  tourTitle: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, OndaCopy> = {
  fa: {
    brand: "اوندا رکوردز",
    headline: "نشر وینیل‌های آنالوگ با پخش زندهٔ سینتی‌سایزر",
    lead: "یکی از ۴ آلبوم را انتخاب کنید و دکمهٔ پخش را بزنید تا صفحهٔ گرام بچرخد و آکورد محیطی واقعی آن مستقیماً در مرورگر (Web Audio API) پخش شود.",
    playBtn: "پخش آکورد زنده",
    stopBtn: "توقف صفحه",
    shelfTitle: "آلبوم‌های کلکسیونی ۱۸۰ گرمی",
    nowSpinning: "در حال پخش روی پلاتر",
    tourTitle: "برنامهٔ شب‌های شنیداری زنده",
    footerLeft: "اوندا رکوردز · سنتز صوتی زنده Web Audio API",
    footerRight: "الهام از Awwwards Music & Sound",
  },
  en: {
    brand: "Onda Records",
    headline: "Small-batch analog vinyl with live browser synthesis",
    lead: "Pick any of the four LP pressings and hit play to spin the grooved record while auditioning real ambient chords synthesized live via the Web Audio API.",
    playBtn: "Play live chord",
    stopBtn: "Stop platter",
    shelfTitle: "180g collector pressings",
    nowSpinning: "Now spinning on platter",
    tourTitle: "Live listening room dates",
    footerLeft: "Onda Records · Live Web Audio API Synth",
    footerRight: "Inspired by Awwwards Music & Sound",
  },
  ar: {
    brand: "أوندا ريكوردز",
    headline: "إصدارات فينيل تناظرية مع توليد صوتي حيّ في المتصفح",
    lead: "اختر أيّاً من الألبومات الأربعة واضغط تشغيل لتدور الأسطوانة وتستمع لأوتار صوتية حقيقية عبر Web Audio API.",
    playBtn: "تشغيل الوتر الحي",
    stopBtn: "إيقاف الأسطوانة",
    shelfTitle: "إصدارات المقتنين ١٨٠ غرام",
    nowSpinning: "يعمل الآن على المنصة",
    tourTitle: "مواعيد أمسيات الاستماع الحي",
    footerLeft: "أوندا ريكوردز · صوت Web Audio API مباشر",
    footerRight: "مستوحى من مواقع الموسيقى في Awwwards",
  },
};

export function OndaVinylView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const [selectedId, setSelectedId] = useState(RELEASES[0].id);
  const [playing, setPlaying] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscsRef = useRef<OscillatorNode[]>([]);

  const release = RELEASES.find((r) => r.id === selectedId) ?? RELEASES[0];

  const stopAudio = () => {
    for (const osc of oscsRef.current) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore stopped oscillator
      }
    }
    oscsRef.current = [];
    if (gainRef.current && audioCtxRef.current) {
      gainRef.current.disconnect();
    }
    if (audioCtxRef.current) {
      void audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    gainRef.current = null;
  };

  const startAudio = (freqs: number[]) => {
    stopAudio();
    const AudioCtor = window.AudioContext;
    if (!AudioCtor) return;
    const ctx = new AudioCtor();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.4);
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 920;
    filter.connect(master);
    master.connect(ctx.destination);

    const oscs = freqs.map((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      osc.frequency.value = f;
      osc.connect(filter);
      osc.start();
      return osc;
    });

    audioCtxRef.current = ctx;
    gainRef.current = master;
    oscsRef.current = oscs;
  };

  useEffect(() => {
    return () => stopAudio();
  }, []);

  const togglePlay = () => {
    if (playing) {
      stopAudio();
      setPlaying(false);
    } else {
      startAudio(release.freqs);
      setPlaying(true);
    }
  };

  const selectRelease = (item: ReleaseItem) => {
    setSelectedId(item.id);
    if (playing) {
      startAudio(item.freqs);
    }
  };

  return (
    <div className="theme-onda-vinyl min-h-screen bg-[#120609] font-sans-body text-[#f5ede0]">
      <TopNav
        brand={copy.brand}
        world="onda-vinyl"
        ctaLabel={playing ? copy.stopBtn : copy.playBtn}
        ctaHref="#deck"
        accentClass="border-[#f59e0b]/45 text-[#f5ede0] hover:bg-[#f59e0b]/18"
      />

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        <section id="deck" className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <h1 className="font-serif-editorial display-leading text-4xl font-semibold text-[#fbf5ec] sm:text-6xl">
              {copy.headline}
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-[#d4c3b0]">
              {copy.lead}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={togglePlay}
                aria-pressed={playing}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-[#140a04] transition hover:opacity-90"
                style={{ backgroundColor: release.accent }}
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>{playing ? copy.stopBtn : copy.playBtn}</span>
              </button>

              <span className="inline-flex items-center gap-2 text-xs text-[#d4c3b0]">
                <Volume2 className="h-4 w-4" style={{ color: release.accent }} />
                <span>{copy.nowSpinning}: {release.title}</span>
              </span>
            </div>
          </div>

          {/* Spinning Grooved Vinyl Turntable Visual */}
          <div className="flex justify-center lg:col-span-6">
            <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-white/15 bg-[#090405] shadow-[0_32px_80px_rgba(0,0,0,0.65)] sm:h-96 sm:w-96">
              <div
                className={cn(
                  "relative flex h-[92%] w-[92%] items-center justify-center rounded-full",
                  playing && "animate-vinyl-spin",
                )}
                style={{
                  background:
                    "repeating-radial-gradient(circle at center, #0e090a 0px, #0e090a 3px, #1c1315 4px, #0e090a 6px)",
                }}
              >
                <div
                  className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-[#0a0506] text-center sm:h-36 sm:w-36"
                  style={{ backgroundColor: release.accent, color: "#140709" }}
                >
                  <span dir="ltr" className="font-mono-telemetry text-[10px] font-bold">
                    {release.catalog}
                  </span>
                  <span className="mt-1 px-2 text-xs font-bold leading-tight">
                    {release.title}
                  </span>
                  <span className="mt-2 h-3.5 w-3.5 rounded-full bg-[#0a0506]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Column Vinyl Sleeve Shelf */}
        <section className="mt-20 space-y-6">
          <h2 className="font-serif-editorial text-2xl font-semibold sm:text-3xl">
            {copy.shelfTitle}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RELEASES.map((item) => {
              const active = item.id === release.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectRelease(item)}
                  aria-pressed={active}
                  className={cn(
                    "cursor-pointer rounded-2xl border p-5 text-start transition",
                    active
                      ? "bg-[#220d13]"
                      : "border-white/12 bg-[#18090d]/80 hover:border-white/30",
                  )}
                  style={{ borderColor: active ? item.accent : undefined }}
                >
                  <div className="flex items-center justify-between">
                    <span dir="ltr" className="font-mono-telemetry text-xs" style={{ color: item.accent }}>
                      {item.catalog}
                    </span>
                    <Disc3 className={cn("h-4 w-4", active && playing && "animate-vinyl-spin")} style={{ color: item.accent }} />
                  </div>
                  <h3 className="mt-4 font-serif-editorial text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#d4c3b0]">{item.artist[locale]}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-[#bfa993]">
                    <span>{item.genre[locale]}</span>
                    <span dir="ltr" className="font-mono-telemetry">{item.rpm}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-2 border-t border-white/12 pt-6 text-xs text-[#bfa993] sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </footer>
      </main>
    </div>
  );
}
