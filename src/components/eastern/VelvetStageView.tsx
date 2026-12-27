"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Disc3, Lock, Play, Unlock } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_EDITIONS } from "@/i18n/easternMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { resolveAssetUrl } from "@/lib/assets";
import type { Locale } from "@/i18n/types";

interface Track {
  num: string;
  title: string;
  duration: string;
  freqs: number[];
}

interface StageCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  sideA: string;
  sideB: string;
  tracksA: Track[];
  tracksB: Track[];
  tourHeading: string;
  tours: Array<{ date: string; city: string; venue: string; status: string }>;
  vaultHeading: string;
  vaultHold: string;
  vaultUnlockedTitle: string;
  vaultUnlockedBody: string;
  vaultRelock: string;
  merchHeading: string;
  merch: Array<{ name: string; price: string; edition: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, StageCopy> = {
  fa: {
    brand: "استیج نوکتورْن",
    ctaNav: "تاریخ‌های تور",
    heroTitle: "صدایِ داستانِ ما؛ صحنهٔ سیاه‌وسفید با ضربانِ سرخ.",
    heroSub:
      "الهام‌گرفته از وب‌سایت موسیقی Alexandra Căpitănescu رومانی؛ سیاه استیج (#0B090A)، سرخ تند (#D92B2B)، کشوی وینیل Side A / Side B و گاوصندوق مخفی «نگه دارید تا باز شود».",
    sideA: "SIDE A · آلبوم زنده",
    sideB: "SIDE B · دموهای پشت‌صحنه",
    tracksA: [
      { num: "01", title: "ولتاژ نیمه‌شب", duration: "03:42", freqs: [220, 261.6, 329.6] },
      { num: "02", title: "پژواک در مهِ استیج", duration: "04:15", freqs: [196, 233.1, 293.7] },
      { num: "03", title: "فریاد مخملی", duration: "03:58", freqs: [174.6, 220, 261.6] },
    ],
    tracksB: [
      { num: "04", title: "کاست اتاق گریم (دمو)", duration: "02:49", freqs: [164.8, 196, 246.9] },
      { num: "05", title: "گیتار آکوستیک ۲ بامداد", duration: "03:21", freqs: [146.8, 174.6, 220] },
      { num: "06", title: "نامه‌ای برای ردیف اول", duration: "04:04", freqs: [246.9, 293.7, 370] },
    ],
    tourHeading: "تور اروپایی ۲۰۲۶ — ۲۰۲۷",
    tours: [
      { date: "26 NOV 2026", city: "بخارست", venue: "Arenele Romane", status: "تکمیل ظرفیت" },
      { date: "08 DEC 2026", city: "پراگ", venue: "Roxy Hall", status: "بلیت محدود" },
      { date: "19 DEC 2026", city: "ورشو", venue: "Stodoła Stage", status: "بلیت موجود" },
      { date: "14 JAN 2027", city: "وین", venue: "Gasometer Arena", status: "پیش‌فروش" },
    ],
    vaultHeading: "یک راز برای هواداران واقعی (پشت‌صحنهٔ محرمانه)",
    vaultHold: "۱.۵ ثانیه نگه دارید تا گاوصندوق باز شود",
    vaultUnlockedTitle: "پروندهٔ محرمانهٔ پشت‌صحنه باز شد — backstage_35mm.jpg",
    vaultUnlockedBody: "ثبت‌شده با فیلم ۳۵ میلی‌متری ۱۲ دقیقه پیش از شروع اجرای بخارست؛ دسترسی زودهنگام به نسخهٔ آکوستیک وینیل فعال شد.",
    vaultRelock: "قفل دوبارهٔ گاوصندوق",
    merchHeading: "ریل مرچندایز نسخهٔ محدود",
    merch: [
      { name: "هودی سنگین مشکی «نوکتورْن»", price: "€78", edition: "۳۰۰ عدد شماره‌دار" },
      { name: "وینیل ۱۸۰ گرم سرخ شفاف", price: "€42", edition: "چاپ اول Side A/B" },
      { name: "پوستر سیلک‌اسکرین ۳۵mm", price: "€28", edition: "امضاشده" },
    ],
    footerLeft: "استیج نوکتورْن · زین موسیقی آلترناتیو و آرشیو تور",
    footerRight: "Hold-to-Unlock Clip-Path + Side A/B Vinyl + Web Audio",
  },
  en: {
    brand: "Nocturne Stage",
    ctaNav: "Tour Dates",
    heroTitle: "The Sound Of Our Story — monochrome stage, crimson pulse.",
    heroSub:
      "Inspired by Romania's Alexandra Căpitănescu Honorable Mention—deep stage-black (#0B090A), warm off-white zine ink (#F2EFEA), stage crimson (#D92B2B), Side A/B vinyl deck, and a Hold-to-Unlock secret fan vault.",
    sideA: "SIDE A · LIVE RECORD",
    sideB: "SIDE B · BACKSTAGE TAPES",
    tracksA: [
      { num: "01", title: "Midnight Voltage", duration: "03:42", freqs: [220, 261.6, 329.6] },
      { num: "02", title: "Echo Through Haze", duration: "04:15", freqs: [196, 233.1, 293.7] },
      { num: "03", title: "Velvet Feedback", duration: "03:58", freqs: [174.6, 220, 261.6] },
    ],
    tracksB: [
      { num: "04", title: "Dressing Room Cassette", duration: "02:49", freqs: [164.8, 196, 246.9] },
      { num: "05", title: "2 AM Unplugged Demo", duration: "03:21", freqs: [146.8, 174.6, 220] },
      { num: "06", title: "Letter To The Front Row", duration: "04:04", freqs: [246.9, 293.7, 370] },
    ],
    tourHeading: "Live Tour Ledger 2026 — 2027",
    tours: [
      { date: "26 NOV 2026", city: "Bucharest", venue: "Arenele Romane", status: "Sold Out" },
      { date: "08 DEC 2026", city: "Prague", venue: "Roxy Hall", status: "Low Tickets" },
      { date: "19 DEC 2026", city: "Warsaw", venue: "Stodoła Stage", status: "On Sale" },
      { date: "14 JAN 2027", city: "Vienna", venue: "Gasometer Arena", status: "Presale" },
    ],
    vaultHeading: "I Have A Secret For You — Fan Only Backstage Vault",
    vaultHold: "Hold for 1.5s to unlock backstage vault",
    vaultUnlockedTitle: "Vault Unlocked — backstage_35mm.jpg",
    vaultUnlockedBody: "Shot on 35mm monochrome film twelve minutes before doors opened in Bucharest. Private acoustic vinyl presale unlocked.",
    vaultRelock: "Lock Vault",
    merchHeading: "Tour Merch Rail — Limited Pressings",
    merch: [
      { name: "Heavyweight Noir Stage Hoodie", price: "€78", edition: "Numbered 300" },
      { name: "180g Crimson Translucent Vinyl", price: "€42", edition: "First Press Side A/B" },
      { name: "35mm Screenprint Tour Poster", price: "€28", edition: "Hand-Signed" },
    ],
    footerLeft: "Nocturne Stage · Alt-Rock Editorial Zine & Artist Portal",
    footerRight: "Hold-to-Unlock Clip-Path Vault · Side A/B Vinyl · #0B090A / #D92B2B",
  },
  ar: {
    brand: "مسرح نوكتورن",
    ctaNav: "مواعيد الجولة",
    heroTitle: "صوتُ حكايتنا؛ مسرح أحادي اللون بنبضٍ قرمزي.",
    heroSub:
      "مستوحى من البوابة الموسيقية الرومانية الفائزة في Awwwards؛ أسود المسرح (#0B090A)، قرمزي جريء (#D92B2B)، مشغّل Side A/B وخزنة كواليس تُفتح بالضغط المطوّل.",
    sideA: "SIDE A · الألبوم المباشر",
    sideB: "SIDE B · أشرطة الكواليس",
    tracksA: [
      { num: "01", title: "جهد منتصف الليل", duration: "03:42", freqs: [220, 261.6, 329.6] },
      { num: "02", title: "صدى في ضباب المسرح", duration: "04:15", freqs: [196, 233.1, 293.7] },
      { num: "03", title: "صرخة مخملية", duration: "03:58", freqs: [174.6, 220, 261.6] },
    ],
    tracksB: [
      { num: "04", title: "كاسيت غرفة الكواليس", duration: "02:49", freqs: [164.8, 196, 246.9] },
      { num: "05", title: "تسجيل أكوستيك ٢ فجراً", duration: "03:21", freqs: [146.8, 174.6, 220] },
      { num: "06", title: "رسالة للصفّ الأول", duration: "04:04", freqs: [246.9, 293.7, 370] },
    ],
    tourHeading: "جدول الجولة الأوروبية ٢٠٢٦ — ٢٠٢٧",
    tours: [
      { date: "26 NOV 2026", city: "بوخارست", venue: "Arenele Romane", status: "نفدت التذاكر" },
      { date: "08 DEC 2026", city: "براغ", venue: "Roxy Hall", status: "تذاكر محدودة" },
      { date: "19 DEC 2026", city: "وارسو", venue: "Stodoła Stage", status: "متاح الآن" },
      { date: "14 JAN 2027", city: "فيينا", venue: "Gasometer Arena", status: "حجز مسبق" },
    ],
    vaultHeading: "لديّ سرّ لك — خزنة الكواليس الحصرية",
    vaultHold: "اضغط مطوّلاً لـ ١.٥ ثانية لفتح الخزنة",
    vaultUnlockedTitle: "تم فتح الخزنة السرية — backstage_35mm.jpg",
    vaultUnlockedBody: "لقطة فيلم ٣٥ مم قبل صعود المسرح بـ ١٢ دقيقة في بوخارست مع وصول مبكر لإصدار الفينيل.",
    vaultRelock: "إعادة قفل الخزنة",
    merchHeading: "إصدارات الجولة المحدودة",
    merch: [
      { name: "هودي أسود ثقيل «نوكتورن»", price: "€78", edition: "٣٠٠ نسخة مرقّمة" },
      { name: "أسطوانة فينيل قرمزية ١٨٠ جم", price: "€42", edition: "طبعة Side A/B" },
      { name: "ملصق مطبوع يدوياً ٣٥مم", price: "€28", edition: "موقّع" },
    ],
    footerLeft: "مسرح نوكتورن · بوابة فنان موسيقي ومجلة جولات",
    footerRight: "خزنة ضغط مطوّل حقيقية + Side A/B + Web Audio",
  },
};

export function VelvetStageView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_EDITIONS["velvet-stage"];
  const rootRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<AudioContext | null>(null);

  const [side, setSide] = useState<"A" | "B">("A");
  const [playingTrack, setPlayingTrack] = useState<string | null>(null);
  const [holding, setHolding] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const holdTimerRef = useRef<number | null>(null);

  useFlagshipScroll(rootRef);

  const playChord = useCallback((track: Track) => {
    setPlayingTrack(track.num);
    if (typeof window === "undefined") return;
    try {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioRef.current) audioRef.current = new Ctor();
      const ctx = audioRef.current;
      track.freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? "sawtooth" : "triangle";
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        gain.gain.setValueAtTime(0.045, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 1.3);
      });
    } catch {
      // Ignore audio block
    }
  }, []);

  // Emil Kowalski asymmetric Hold-to-Unlock: deliberate 1.5s fill, snappy 200ms snapback
  useEffect(() => {
    if (!holding || unlocked) {
      if (holdTimerRef.current) cancelAnimationFrame(holdTimerRef.current);
      if (!unlocked) setHoldProgress(0);
      return;
    }
    const start = performance.now();
    const duration = 1500;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setHoldProgress(p);
      if (p >= 1) {
        setUnlocked(true);
        setHolding(false);
      } else {
        holdTimerRef.current = requestAnimationFrame(step);
      }
    };
    holdTimerRef.current = requestAnimationFrame(step);
    return () => {
      if (holdTimerRef.current) cancelAnimationFrame(holdTimerRef.current);
    };
  }, [holding, unlocked]);

  const tracks = side === "A" ? copy.tracksA : copy.tracksB;

  return (
    <div ref={rootRef} className="min-h-screen bg-[#0b090a] text-[#f2efea] font-sans-body">
      <TopNav
        brand={copy.brand}
        world="velvet-stage"
        ctaLabel={copy.ctaNav}
        ctaHref="#tour"
        accentClass={meta.navAccentBtn}
      />

      {/* Full-Bleed Monochrome Concert Stage Hero */}
      <section className="relative min-h-[86svh] flex items-end pt-28 pb-16 px-6 sm:px-10 overflow-hidden border-b border-white/10">
        <img
          src={resolveAssetUrl("/images/eastern/stage_concert.jpg")}
          alt={copy.brand}
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,9,10,0.45) 0%, rgba(11,9,10,0.3) 45%, rgba(11,9,10,0.97) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl space-y-6">
          <div className="flex flex-wrap items-center gap-3 font-mono-telemetry text-[11px] tracking-[0.22em] text-[#f2efea]/80">
            <span className="h-2 w-2 rounded-full bg-[#d92b2b]" />
            <span>SPOTIFY</span>
            <span>·</span>
            <span>APPLE MUSIC</span>
            <span>·</span>
            <span>26NOV2026</span>
          </div>

          <h1
            className="font-serif-editorial max-w-4xl text-4xl sm:text-6xl lg:text-7xl font-normal tracking-[0.04em] leading-[1.08] text-[#f2efea]"
          >
            {copy.heroTitle}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-[#f2efea]/88">
            {copy.heroSub}
          </p>
        </div>
      </section>

      {/* Side A / Side B Vinyl Tracklist + Hold-to-Unlock Secret Vault */}
      <section className="mx-auto max-w-6xl px-6 sm:px-10 py-20 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Vinyl Deck */}
        <div className="lg:col-span-6 rounded-3xl border border-white/12 bg-[#161315] p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 font-mono-telemetry text-xs text-[#d92b2b]">
              <Disc3 className={`h-4 w-4 ${playingTrack ? "animate-spin" : ""}`} />
              <span>VINYL PRESSING 33⅓ RPM</span>
            </div>
            <div className="inline-flex rounded-full border border-white/15 bg-black/50 p-1 text-xs">
              <button
                type="button"
                onClick={() => setSide("A")}
                className={`rounded-full px-3.5 py-1 transition-colors ${
                  side === "A" ? "bg-[#d92b2b] text-white font-semibold" : "text-[#f2efea]/70"
                }`}
              >
                {copy.sideA}
              </button>
              <button
                type="button"
                onClick={() => setSide("B")}
                className={`rounded-full px-3.5 py-1 transition-colors ${
                  side === "B" ? "bg-[#d92b2b] text-white font-semibold" : "text-[#f2efea]/70"
                }`}
              >
                {copy.sideB}
              </button>
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {tracks.map((tr) => (
              <button
                key={tr.num}
                type="button"
                onClick={() => playChord(tr)}
                className="w-full py-4 px-3 flex items-center justify-between gap-4 text-start rounded-xl transition-colors hover:bg-white/5"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono-telemetry text-xs text-[#d92b2b]">{tr.num}</span>
                  <span className="font-serif-editorial text-xl text-[#f2efea]">{tr.title}</span>
                </div>
                <div className="flex items-center gap-3 font-mono-telemetry text-xs text-[#f2efea]/65">
                  <span>{tr.duration}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d92b2b]/50 text-[#d92b2b]">
                    <Play className="h-3.5 w-3.5 fill-current" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Hold-to-Unlock Secret Backstage Vault */}
        <div className="lg:col-span-6 rounded-3xl border border-[#d92b2b]/30 bg-[#161315] p-7 flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif-editorial text-2xl text-[#f2efea]">{copy.vaultHeading}</h2>
            {unlocked ? (
              <Unlock className="h-5 w-5 text-[#d92b2b]" />
            ) : (
              <Lock className="h-5 w-5 text-[#f2efea]/55" />
            )}
          </div>

          {!unlocked ? (
            <div className="space-y-5 my-auto">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/50 p-8 text-center">
                <img
                  src={resolveAssetUrl("/images/eastern/stage_backstage.jpg")}
                  alt="Locked Backstage"
                  className="mx-auto h-44 w-full object-cover rounded-xl blur-md opacity-40"
                />
                <p className="mt-4 font-mono-telemetry text-xs text-[#f2efea]/70">
                  FILE: backstage_35mm.jpg · ENCRYPTED
                </p>
              </div>

              <button
                type="button"
                onPointerDown={() => setHolding(true)}
                onPointerUp={() => setHolding(false)}
                onPointerLeave={() => setHolding(false)}
                onPointerCancel={() => setHolding(false)}
                className="relative w-full overflow-hidden rounded-full border border-[#d92b2b] bg-black py-4 text-sm font-semibold text-[#f2efea] select-none transition-transform duration-150 active:scale-[0.98]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#d92b2b]"
                  style={{
                    clipPath: `inset(0 ${Math.round((1 - holdProgress) * 100)}% 0 0)`,
                    transition: holding ? "none" : "clip-path 200ms cubic-bezier(0.23,1,0.32,1)",
                  }}
                />
                <span className="relative z-10">{copy.vaultHold}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-[#d92b2b]/45 bg-[#f2efea] p-3 text-[#0b090a] -rotate-1">
                <img
                  src={resolveAssetUrl("/images/eastern/stage_backstage.jpg")}
                  alt={copy.vaultUnlockedTitle}
                  className="w-full h-52 object-cover"
                />
                <div className="pt-2.5 flex items-center justify-between font-mono-telemetry text-[11px]">
                  <span>backstage_35mm.jpg</span>
                  <span className="text-[#d92b2b] font-bold">VERIFIED FAN</span>
                </div>
              </div>
              <h3 className="font-serif-editorial text-xl text-[#f2efea]">{copy.vaultUnlockedTitle}</h3>
              <p className="text-sm leading-relaxed text-[#f2efea]/78">{copy.vaultUnlockedBody}</p>
              <button
                type="button"
                onClick={() => {
                  setUnlocked(false);
                  setHoldProgress(0);
                }}
                className="rounded-full border border-white/20 px-4 py-2 text-xs text-[#f2efea]/80 hover:border-[#d92b2b]"
              >
                {copy.vaultRelock}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Tour Dates + Merch Rail */}
      <section id="tour" className="mx-auto max-w-6xl px-6 sm:px-10 pb-20 space-y-14">
        <div className="space-y-5">
          <h2 className="font-serif-editorial text-3xl sm:text-4xl">{copy.tourHeading}</h2>
          <div className="divide-y divide-white/12 border-y border-white/12">
            {copy.tours.map((t) => (
              <div key={t.date} className="py-4 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono-telemetry text-xs text-[#d92b2b]">{t.date}</span>
                <span className="font-serif-editorial text-xl">{t.city}</span>
                <span className="text-sm text-[#f2efea]/70">{t.venue}</span>
                <span className="rounded-full border border-white/20 px-3.5 py-1 text-xs">{t.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <h2 className="font-mono-telemetry text-xs tracking-widest text-[#d92b2b]">{copy.merchHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {copy.merch.map((m) => (
              <div key={m.name} className="rounded-2xl border border-white/12 bg-[#161315] p-6 space-y-2">
                <div className="font-mono-telemetry text-xs text-[#d92b2b]">{m.edition}</div>
                <h3 className="text-lg font-semibold text-[#f2efea]">{m.name}</h3>
                <div className="font-serif-editorial text-2xl text-[#f2efea]">{m.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-xs text-[#f2efea]/60">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry text-[#d92b2b]">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
