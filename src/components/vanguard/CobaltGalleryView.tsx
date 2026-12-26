"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Headphones, Volume2, VolumeX } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { VANGUARD_EDITIONS } from "@/i18n/vanguardMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface MuseumWing {
  code: string;
  title: string;
  artist: string;
  freqHz: number;
  floor: string;
  detail: string;
  image: string;
}

interface CobaltCopy {
  brand: string;
  ctaNav: string;
  eyebrow: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  manifestoLead: string;
  manifestoBody: string;
  wingsHeading: string;
  wingsSub: string;
  audioPlay: string;
  audioStop: string;
  wings: MuseumWing[];
  ticketHeading: string;
  ticketSlots: string[];
  ticketBtn: string;
  ticketDone: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, CobaltCopy> = {
  fa: {
    brand: "بنیاد کوبالت",
    ctaNav: "بلیت ساعتی",
    eyebrow: "بی‌ینال ۲۰۲۶ · تالار مرکزی میلان",
    heroTitle: "آبیِ مطلق در فضایِ سپیدِ بی‌انتها.",
    heroSub:
      "نمایشگاه فصلی نور، شیشهٔ کوبالت و مجسمه‌سازی معاصر؛ جایی که رنگ نه روی دیوار، بلکه در حجم هوا تجربه می‌شود.",
    heroCta: "گشت در تالارها و راهنمای صوتی",
    manifestoLead: "رنگِ کلاین (#0038FF) به‌عنوانِ مادهٔ معماری",
    manifestoBody:
      "در بنیاد کوبالت، نورگیرهای سقفی با زاویهٔ دقیق ۴۵ درجه پرتوهای روز را از میان منشورهای شیشه‌ای ۲ تنی عبور می‌دهند و کف ترازو را به یک تابلوی زنده تبدیل می‌کنند.",
    wingsHeading: "راهنمای ۴ تالار نمایشگاهی + صدای محیطی زنده",
    wingsSub: "هر تالار را انتخاب کنید و با دکمهٔ راهنمای صوتی، فرکانس آکوستیک آن فضا را زنده بشنوید.",
    audioPlay: "پخش صدای محیطی تالار",
    audioStop: "توقف صدا",
    wings: [
      {
        code: "WING 01",
        title: "مونولیتِ شیشهٔ کوبالت",
        artist: "مارکو بلینی · ۲۰۲۶",
        freqHz: 220,
        floor: "آتریوم همکف · 14m",
        detail: "ستون شیشه‌ای شش‌متری با شکست نور زنده روی کف ترازوی سپید.",
        image: "/art/cobalt-gallery/cobalt-hero.webp",
      },
      {
        code: "WING 02",
        title: "نقش‌برجستهٔ اولترامارین",
        artist: "کلارا ووگل · ۲۰۲۵",
        freqHz: 261.6,
        floor: "تالار شرقی · طبقه ۱",
        detail: "بوم رنگدانهٔ خالص لاجوردی بدون رزین برای جذب حداکثری نور گالری.",
        image: "/art/cobalt-gallery/cobalt-room.webp",
      },
      {
        code: "WING 03",
        title: "شکافِ نور در بتن خمیده",
        artist: "استودیو نوآر · ۲۰۲۶",
        freqHz: 293.7,
        floor: "گذرگاه شمالی · طبقه ۲",
        detail: "چیدمان نوری عمودی که دیوارهای منحنی بتنی را به طیف الکتریک پیوند می‌دهد.",
        image: "/art/cobalt-gallery/cobalt-corridor.webp",
      },
      {
        code: "WING 04",
        title: "اتاق پژواک و سکوت",
        artist: "کیوریتور بنیاد · ۲۰۲۶",
        freqHz: 196,
        floor: "بام شیشه‌ای · طبقه ۳",
        detail: "فضای آکوستیک برای تجربهٔ هم‌زمان نور طبیعی آسمان و هارمونیک‌های آرام.",
        image: "/art/cobalt-gallery/cobalt-hero.webp",
      },
    ],
    ticketHeading: "رزرو نوبت بازدید امروز",
    ticketSlots: ["11:00", "14:00", "16:30", "19:00 · شب موزه"],
    ticketBtn: "صدور بلیت دیجیتال رایگان",
    ticketDone: "بلیت بازدید شما صادر شد — کد ورود: CB-2026-84",
    footerLeft: "بنیاد کوبالت · موزه و بی‌ینال هنر معاصر",
    footerRight: "پالت آبی کلاین (#0038FF) و سپید گالری",
  },
  en: {
    brand: "Fondazione Cobalt",
    ctaNav: "Timed Entry",
    eyebrow: "BIENNALE 2026 · CENTRAL ATRIUM",
    heroTitle: "Pure Ultramarine Suspended in White Space.",
    heroSub:
      "A seasonal exhibition of architectural light, cast cobalt glass, and minimalist spatial sculpture—where pigment becomes atmosphere.",
    heroCta: "Explore Exhibition Wings",
    manifestoLead: "Klein Blue (#0038FF) as Structural Material",
    manifestoBody:
      "Calibrated 45-degree roof louvers direct crisp northern daylight through two-ton cast-glass monoliths, painting living electric caustics across pale terrazzo.",
    wingsHeading: "4 Exhibition Wings & Live Acoustic Ambience",
    wingsSub: "Switch rooms to inspect curatorial notes and audition each gallery's harmonic Web Audio resonance.",
    audioPlay: "Play Room Ambience",
    audioStop: "Mute Ambience",
    wings: [
      {
        code: "WING 01",
        title: "Cast Cobalt Glass Monolith",
        artist: "Marco Bellini · 2026",
        freqHz: 220,
        floor: "Ground Atrium · 14m",
        detail: "Six-meter optical glass slab projecting crisp electric-blue caustics across pale terrazzo.",
        image: "/art/cobalt-gallery/cobalt-hero.webp",
      },
      {
        code: "WING 02",
        title: "Raw Ultramarine Relief",
        artist: "Clara Vogel · 2025",
        freqHz: 261.6,
        floor: "East Room · Level 1",
        detail: "Dry matte ultramarine pigment relief engineered to absorb stray gallery glare.",
        image: "/art/cobalt-gallery/cobalt-room.webp",
      },
      {
        code: "WING 03",
        title: "Vertical Light Slit in Concrete",
        artist: "Studio Nōr · 2026",
        freqHz: 293.7,
        floor: "North Corridor · Level 2",
        detail: "Floor-to-ceiling luminous cobalt incision bisecting a curved raw-white concrete hall.",
        image: "/art/cobalt-gallery/cobalt-corridor.webp",
      },
      {
        code: "WING 04",
        title: "Resonance & Skylight Chamber",
        artist: "Fondazione Curatorial · 2026",
        freqHz: 196,
        floor: "Sky Pavilion · Level 3",
        detail: "Tuned acoustic chamber uniting open sky light with slow harmonic resonance.",
        image: "/art/cobalt-gallery/cobalt-hero.webp",
      },
    ],
    ticketHeading: "Reserve Timed Entry Today",
    ticketSlots: ["11:00", "14:00", "16:30", "19:00 · Night Salon"],
    ticketBtn: "Issue Digital Museum Pass",
    ticketDone: "Timed pass issued — Admission Code: CB-2026-84",
    footerLeft: "Fondazione Cobalt · Contemporary Art Biennale",
    footerRight: "International Klein Blue (#0038FF) & Pure Gallery White",
  },
  ar: {
    brand: "مؤسسة كوبالت",
    ctaNav: "تذكرة دخول",
    eyebrow: "بينالي ٢٠٢٦ · القاعة المركزية",
    heroTitle: "أزرقٌ مطلق معلّق في فضاءٍ أبيض نقي.",
    heroSub:
      "معرض فصلي للضوء المعماري وزجاج الكوبالت والنحت المعاصر؛ حيث يتحول اللون إلى مادة فضائية حيّة.",
    heroCta: "استكشف القاعات والدليل الصوتي",
    manifestoLead: "أزرق كلاين (#0038FF) كمادة معمارية",
    manifestoBody:
      "توجّه الفتحات السقفية ضوء النهار عبر كتل زجاجية كوبالتية ضخمة لترسم انعكاسات زرقاء نابضة فوق أرضية الترازو البيضاء.",
    wingsHeading: "أربع قاعات عرض مع دليل صوتي حي",
    wingsSub: "اختر أي قاعة واستمع للتردد الصوتي المحيطي الخاص بها مباشرة في المتصفح.",
    audioPlay: "تشغيل الصوت المحيطي",
    audioStop: "إيقاف الصوت",
    wings: [
      {
        code: "WING 01",
        title: "مونوليث الزجاج الكوبالتي",
        artist: "ماركو بيليني · ٢٠٢٦",
        freqHz: 220,
        floor: "البهو الأرضي · 14m",
        detail: "كتلة زجاجية بارتفاع ستة أمتار تعكس تموجات زرقاء كهربائية فوق الأرضية.",
        image: "/art/cobalt-gallery/cobalt-hero.webp",
      },
      {
        code: "WING 02",
        title: "نحت بارز بأزرق اللازورد",
        artist: "كلارا فوغل · ٢٠٢٥",
        freqHz: 261.6,
        floor: "القاعة الشرقية · الطابق ١",
        detail: "لوحة صبغة خام مطفية تمتص الانعكاسات وتبرز العمق النقي للون.",
        image: "/art/cobalt-gallery/cobalt-room.webp",
      },
      {
        code: "WING 03",
        title: "شقّ الضوء في الخرسانة المنحنية",
        artist: "استوديو نور · ٢٠٢٦",
        freqHz: 293.7,
        floor: "الممر الشمالي · الطابق ٢",
        detail: "تركيب ضوئي عمودي يشطر الجدار الخرساني الأبيض بخط كوبالتي متوهج.",
        image: "/art/cobalt-gallery/cobalt-corridor.webp",
      },
      {
        code: "WING 04",
        title: "قاعة الرنين وضوء السماء",
        artist: "مؤسسة كوبالت · ٢٠٢٦",
        freqHz: 196,
        floor: "جناح السطح · الطابق ٣",
        detail: "غرفة صوتية مضبوطة تمزج الضوء الطبيعي برنين هارموني هادئ.",
        image: "/art/cobalt-gallery/cobalt-hero.webp",
      },
    ],
    ticketHeading: "احجز موعد زيارتك اليوم",
    ticketSlots: ["11:00", "14:00", "16:30", "19:00 · أمسية المتحف"],
    ticketBtn: "إصدار تذكرة دخول رقمية",
    ticketDone: "تم إصدار التذكرة — رمز الدخول: CB-2026-84",
    footerLeft: "مؤسسة كوبالت · بينالي ومتحف الفن المعاصر",
    footerRight: "لوحة أزرق كلاين (#0038FF) وأبيض المعرض النقي",
  },
};

export function CobaltGalleryView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = VANGUARD_EDITIONS["cobalt-gallery"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [wingIdx, setWingIdx] = useState(0);
  const [slotIdx, setSlotIdx] = useState(1);
  const [booked, setBooked] = useState(false);
  const [audioOn, setAudioOn] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const wing = copy.wings[wingIdx] ?? copy.wings[0];
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    if (audioOn && oscRef.current && audioCtxRef.current) {
      oscRef.current.frequency.setTargetAtTime(wing.freqHz, audioCtxRef.current.currentTime, 0.25);
    }
  }, [wing.freqHz, audioOn]);

  useEffect(() => {
    return () => {
      try {
        oscRef.current?.stop();
        void audioCtxRef.current?.close();
      } catch {
        // ignore
      }
    };
  }, []);

  const toggleAudio = () => {
    if (audioOn) {
      try {
        gainRef.current?.gain.setTargetAtTime(0.0001, audioCtxRef.current?.currentTime ?? 0, 0.12);
        window.setTimeout(() => {
          try {
            oscRef.current?.stop();
            oscRef.current = null;
          } catch {
            // ignore
          }
        }, 180);
      } catch {
        // ignore
      }
      setAudioOn(false);
      return;
    }

    try {
      const AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = audioCtxRef.current ?? new AudioCtor();
      audioCtxRef.current = ctx;
      if (ctx.state === "suspended") void ctx.resume();

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = wing.freqHz;
      filter.type = "lowpass";
      filter.frequency.value = 640;
      gain.gain.value = 0.0001;
      gain.gain.exponentialRampToValueAtTime(0.055, ctx.currentTime + 0.35);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      oscRef.current = osc;
      gainRef.current = gain;
      setAudioOn(true);
    } catch {
      setAudioOn(false);
    }
  };

  return (
    <div
      ref={rootRef}
      className="theme-cobalt-gallery min-h-screen bg-white font-sans-body text-[#0b0b0c]"
    >
      <TopNav
        brand={copy.brand}
        world="cobalt-gallery"
        ctaLabel={copy.ctaNav}
        ctaHref="#tickets"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. STARK GALLERY WHITE & KLEIN-BLUE MONUMENTAL POSTER HERO */}
      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-24 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 items-end gap-6 border-b border-[#0b0b0c] pb-8 lg:grid-cols-12">
          <div data-hero-stagger className="space-y-3 lg:col-span-8">
            <span className="inline-block bg-[#0038ff] px-3 py-1 font-mono-telemetry text-[11px] font-semibold tracking-widest text-white">
              {copy.eyebrow}
            </span>
            <h1 className="font-display-marine marine-leading text-[clamp(2.5rem,5.8vw,5.4rem)] font-extrabold tracking-[-0.035em] text-[#0b0b0c]">
              {copy.heroTitle}
            </h1>
          </div>
          <div data-hero-stagger className="space-y-4 lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#42454e]">{copy.heroSub}</p>
            <a
              href="#wings"
              className="inline-flex items-center gap-2 bg-[#0038ff] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#0b0b0c] active:scale-[0.97]"
            >
              <span>{copy.heroCta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 overflow-hidden border border-[#0b0b0c]/15 bg-[#f2f5ff]">
          <img
            src={resolveAssetUrl("/art/cobalt-gallery/cobalt-hero.webp")}
            alt={copy.brand}
            data-parallax="6"
            className="aspect-[16/9] max-h-[64vh] w-full object-cover"
          />
        </div>
      </section>

      {/* 2. ELECTRIC KLEIN-BLUE (#0038FF) FULL-BLEED CURATORIAL MANIFESTO */}
      <section className="bg-[#0038ff] px-5 py-16 text-white sm:px-10 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <h2 className="font-display-marine marine-leading text-3xl font-bold sm:text-5xl lg:col-span-6">
            {copy.manifestoLead}
          </h2>
          <p className="text-sm leading-relaxed text-white/90 sm:text-base lg:col-span-6">
            {copy.manifestoBody}
          </p>
        </div>
      </section>

      {/* 3. INTERACTIVE 4-WING GALLERY & LIVE WEB AUDIO AMBIENCE */}
      <section id="wings" className="mx-auto max-w-7xl px-5 py-20 sm:px-10 sm:py-28">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <h2 className="font-display-marine text-3xl font-bold text-[#0b0b0c] sm:text-5xl">
              {copy.wingsHeading}
            </h2>
            <p className="text-sm text-[#525663]">{copy.wingsSub}</p>
          </div>
          <button
            type="button"
            onClick={toggleAudio}
            className={cn(
              "inline-flex cursor-pointer items-center gap-2 border px-4 py-2.5 text-xs font-bold transition active:scale-[0.97]",
              audioOn
                ? "border-[#0038ff] bg-[#0038ff] text-white"
                : "border-[#0b0b0c] bg-white text-[#0b0b0c] hover:bg-[#0038ff] hover:border-[#0038ff] hover:text-white",
            )}
          >
            {audioOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            <span>{audioOn ? copy.audioStop : copy.audioPlay}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="divide-y divide-[#0b0b0c]/15 border-y border-[#0b0b0c] lg:col-span-5">
            {copy.wings.map((w, idx) => {
              const active = idx === wingIdx;
              return (
                <button
                  key={w.code}
                  type="button"
                  onClick={() => setWingIdx(idx)}
                  className={cn(
                    "block w-full cursor-pointer px-4 py-5 text-start transition-colors",
                    active ? "bg-[#0038ff] text-white" : "hover:bg-[#f2f5ff]",
                  )}
                >
                  <div className="flex items-center justify-between font-mono-telemetry text-[11px]">
                    <span dir="ltr">{w.code}</span>
                    <span>{w.floor}</span>
                  </div>
                  <h3 className="mt-2 font-display-marine text-xl font-bold">{w.title}</h3>
                  <p className={cn("mt-1 text-xs", active ? "text-white/85" : "text-[#5a5e6b]")}>
                    {w.artist}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="overflow-hidden border border-[#0b0b0c]/18 bg-[#f7f9ff] lg:col-span-7">
            <img
              src={resolveAssetUrl(wing.image)}
              alt={wing.title}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="flex flex-col justify-between gap-4 border-t border-[#0b0b0c]/15 p-6 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="font-display-marine text-xl font-bold text-[#0b0b0c]">{wing.title}</p>
                <p className="text-sm text-[#4a4e5a]">{wing.detail}</p>
              </div>
              <span dir="ltr" className="inline-flex shrink-0 items-center gap-1.5 border border-[#0038ff]/35 bg-[#0038ff]/8 px-3 py-1.5 font-mono-telemetry text-xs font-bold text-[#0038ff]">
                <Headphones className="h-3.5 w-3.5" />
                <span>{wing.freqHz} Hz</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TIMED ENTRY PASS */}
      <section id="tickets" className="border-t border-[#0b0b0c]/15 bg-[#f5f7ff] px-5 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display-marine text-3xl font-bold text-[#0b0b0c] sm:text-5xl">
            {copy.ticketHeading}
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {copy.ticketSlots.map((slot, idx) => (
              <button
                key={slot}
                type="button"
                onClick={() => {
                  setSlotIdx(idx);
                  setBooked(false);
                }}
                className={cn(
                  "cursor-pointer border px-5 py-2.5 font-mono-telemetry text-xs font-bold transition",
                  idx === slotIdx
                    ? "border-[#0038ff] bg-[#0038ff] text-white"
                    : "border-[#0b0b0c]/25 bg-white text-[#0b0b0c] hover:border-[#0038ff]",
                )}
              >
                {slot}
              </button>
            ))}
          </div>

          <div className="mt-8">
            {booked ? (
              <div className="inline-flex items-center gap-2.5 bg-[#0b0b0c] px-6 py-4 text-xs font-semibold text-white">
                <Check className="h-4 w-4 text-[#60a5fa]" />
                <span>{copy.ticketDone}</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setBooked(true)}
                className="cursor-pointer bg-[#0b0b0c] px-8 py-4 text-xs font-bold text-white transition hover:bg-[#0038ff] active:scale-[0.97]"
              >
                {copy.ticketBtn}
              </button>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#0b0b0c]/15 bg-white px-5 py-8 text-xs text-[#595d69] sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
