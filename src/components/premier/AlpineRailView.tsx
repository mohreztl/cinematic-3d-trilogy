"use client";

import { useEffect, useRef, useState } from "react";
import { Compass, Gauge, TrainFront } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { PREMIER_EDITIONS } from "@/i18n/premierMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface StationStop {
  id: string;
  city: string;
  altitude: string;
  time: string;
  sceneTint: string;
  detail: string;
}

interface RailCopy {
  brand: string;
  ctaNav: string;
  emblem: string;
  heroTitle: string;
  heroSub: string;
  speedLabel: string;
  scenicBtn: string;
  expressBtn: string;
  stopsLabel: string;
  cabinsHeading: string;
  stops: StationStop[];
  cabins: Array<{ code: string; name: string; price: string; detail: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, RailCopy> = {
  fa: {
    brand: "ترنس‌آلپاین اکسپرس",
    ctaNav: "رزرو کوپه خواب",
    emblem: "EST. 1928 · ST. MORITZ — ZERMATT — VENICE",
    heroTitle: "قله‌های برفی از پشت پنجرهٔ برنجی واگن خواب.",
    heroSub:
      "قطار لوکس بل‌اپوک آلپ با چوب گردوی صیقل‌خورده و چراغ‌های برنجی؛ ایستگاه مسیر و سرعت قطار را تغییر دهید تا منظرهٔ کوهستانی زندهٔ پشت پنجرهٔ قوسی هماهنگ با حرکت شما بلغزد.",
    speedLabel: "سرعت حرکت منظرهٔ پنجره",
    scenicBtn: "کروز تماشایی (۴۵ km/h)",
    expressBtn: "اکسپرس آلپ (۱۱۰ km/h)",
    stopsLabel: "جدول ایستگاه‌ها و ارتفاع گذرگاه",
    cabinsHeading: "سه کلاس واگن اختصاصی قطار",
    stops: [
      { id: "st-moritz", city: "سنت موریتز", altitude: "1,775 m", time: "08:40", sceneTint: "#90b8d6", detail: "حرکت صبحگاهی از درهٔ یخ‌زدهٔ انگادین و پل سنگی لاندواسر." },
      { id: "oberalp", city: "گذرگاه اوبرآلپ", altitude: "2,044 m", time: "12:15", sceneTint: "#749ec2", detail: "مرتفع‌ترین نقطهٔ مسیر بر فراز خط برف آلپ سوئیس." },
      { id: "como", city: "دریاچهٔ کومو", altitude: "212 m", time: "16:30", sceneTint: "#d99b66", detail: "سرازیر شدن به دامنه‌های آفتابی شمال ایتالیا هنگام عصر." },
      { id: "venice", city: "ونیز سانتا لوچیا", altitude: "4 m", time: "20:10", sceneTint: "#233554", detail: "ورود شبانه بر روی پل تالاب ونیز با شام پنج‌مرحله‌ای." },
    ],
    cabins: [
      { code: "CAR 01", name: "گرند سوئیت ریاست‌جمهوری", price: "€4,900", detail: "تخت کینگ ثابت، حمام سنگ مرمر اختصاصی و پیشخدمت ۲۴ ساعته." },
      { code: "CAR 03", name: "کوپهٔ کلاسیک پولمن", price: "€2,450", detail: "کاناپهٔ مخمل زمردی که شب به تخت دوطبقهٔ چوب ماهون تبدیل می‌شود." },
      { code: "CAR 05", name: "واگن پانوراما و بار برنجی", price: "Included", detail: "پنجره‌های سقفی قوسی و پیانوی زنده در گذر از قله‌های برفی." },
    ],
    footerLeft: "ترنس‌آلپاین اکسپرس · سفر ریلی لوکس کوهستان آلپ",
    footerRight: "پنجرهٔ پانورامای پارالاکس زنده با HTML5 Canvas",
  },
  en: {
    brand: "Trans-Alpine Express",
    ctaNav: "Reserve Cabin",
    emblem: "EST. 1928 · ST. MORITZ — ZERMATT — VENICE",
    heroTitle: "Snow-Capped Viaducts Beyond Your Brass Window.",
    heroSub:
      "Belle Époque mountain sleeper rail trimmed in walnut marquetry and warm brass—select your alpine pass and train speed to watch the panoramic Canvas snow peaks glide smoothly past.",
    speedLabel: "Live Window Scenery Speed",
    scenicBtn: "Scenic Cruise (45 km/h)",
    expressBtn: "Alpine Express (110 km/h)",
    stopsLabel: "Timetable & Elevation Passes",
    cabinsHeading: "Three Bespoke Carriage Classes",
    stops: [
      { id: "st-moritz", city: "St. Moritz", altitude: "1,775 m", time: "08:40", sceneTint: "#90b8d6", detail: "Morning departure across the frozen Engadin valley and Landwasser stone viaduct." },
      { id: "oberalp", city: "Oberalp Pass", altitude: "2,044 m", time: "12:15", sceneTint: "#749ec2", detail: "Highest alpine crest at 2,044 meters framed by crisp glacier ridges." },
      { id: "como", city: "Lake Como", altitude: "212 m", time: "16:30", sceneTint: "#d99b66", detail: "Golden-hour descent along cypress terraces toward northern Italy." },
      { id: "venice", city: "Venice S. Lucia", altitude: "4 m", time: "20:10", sceneTint: "#233554", detail: "Twilight lagoon crossing accompanied by a five-course dining car supper." },
    ],
    cabins: [
      { code: "CAR 01", name: "Grand Imperial Suite", price: "€4,900", detail: "Full double bed, private marble shower room, and 24-hour dedicated steward." },
      { code: "CAR 03", name: "Pullman Heritage Cabin", price: "€2,450", detail: "Emerald velvet daytime salon converting into mahogany sleeper berths at dusk." },
      { code: "CAR 05", name: "Bar & Panorama Car", price: "Included", detail: "Curved panoramic roof windows with a live grand pianist across the high passes." },
    ],
    footerLeft: "Trans-Alpine Express · Belle Époque Mountain Sleeper Rail",
    footerRight: "Live Parallax Alpine Canvas Window & Interactive Timetable",
  },
  ar: {
    brand: "ترانس ألبين إكسبريس",
    ctaNav: "حجز المقصورة",
    emblem: "EST. 1928 · ST. MORITZ — ZERMATT — VENICE",
    heroTitle: "قممٌ ثلجية تعبر خلف نافذة المقصورة النحاسية.",
    heroSub:
      "قطار ألب فاخر بخشب الجوز والنحاس الدافئ؛ اختر المحطة وسرعة القطار لتشاهد القمم الثلجية والجسور الحجرية تنساب حياً خلف النافذة المقوّسة.",
    speedLabel: "سرعة حركة المشهد الجبلي",
    scenicBtn: "رحلة هادئة (٤٥ كم/س)",
    expressBtn: "إكسبريس (١١٠ كم/س)",
    stopsLabel: "جدول المحطات وارتفاع الممرات",
    cabinsHeading: "فئات العربات الخاصة",
    stops: [
      { id: "st-moritz", city: "سانت موريتز", altitude: "1,775 m", time: "08:40", sceneTint: "#90b8d6", detail: "انطلاق صباحي عبر وادي إنغادين الجليدي وجسر لاندفاسر الحجري." },
      { id: "oberalp", city: "ممر أوبرآلب", altitude: "2,044 m", time: "12:15", sceneTint: "#749ec2", detail: "أعلى نقطة في المسار الجبلي فوق قمم الألب السويسرية." },
      { id: "como", city: "بحيرة كومو", altitude: "212 m", time: "16:30", sceneTint: "#d99b66", detail: "هبوط ذهبي نحو الشرفات الإيطالية المشمسة وقت الغروب." },
      { id: "venice", city: "البندقية", altitude: "4 m", time: "20:10", sceneTint: "#233554", detail: "وصول مسائي فوق بحيرة البندقية مع عشاء فاخر من خمسة أطباق." },
    ],
    cabins: [
      { code: "CAR 01", name: "الجناح الإمبراطوري", price: "€4,900", detail: "سرير مزدوج كامل وحمام رخامي خاص ومضيف على مدار الساعة." },
      { code: "CAR 03", name: "مقصورة بولمان التراثية", price: "€2,450", detail: "صالون مخملي زمردي يتحوّل مساءً إلى أسرّة خشب ماهوغاني." },
      { code: "CAR 05", name: "عربة البانوراما والبيانو", price: "Included", detail: "نوافذ سقفية بانورامية وعزف بيانو حي وسط الثلوج." },
    ],
    footerLeft: "ترانس ألبين إكسبريس · رحلات القطارات الجبلية الفاخرة",
    footerRight: "نافذة جبلية بانورامية حية عبر HTML5 Canvas",
  },
};

export function AlpineRailView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = PREMIER_EDITIONS["alpine-rail"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const windowCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const speedRef = useRef(1.0);
  const tintRef = useRef("#90b8d6");

  useFlagshipScroll(rootRef);

  const [stopIdx, setStopIdx] = useState(0);
  const [express, setExpress] = useState(false);

  const stop = copy.stops[stopIdx] ?? copy.stops[0];

  useEffect(() => {
    speedRef.current = express ? 2.4 : 0.9;
  }, [express]);

  useEffect(() => {
    tintRef.current = stop.sceneTint;
  }, [stop.sceneTint]);

  // Live Gliding Parallax Snow-Peaks & Stone Viaduct Train Window Canvas
  useEffect(() => {
    const canvas = windowCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let offset = 0;
    let raf = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      offset += speedRef.current;

      // Sky gradient tinted by current station time-of-day
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
      sky.addColorStop(0, tintRef.current);
      sky.addColorStop(1, "#e9eff5");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Far snowy Alps mountain range (slow parallax)
      ctx.fillStyle = "#c8d7e4";
      ctx.beginPath();
      ctx.moveTo(0, h);
      const farShift = (offset * 0.35) % 240;
      for (let x = -240; x <= w + 240; x += 120) {
        const px = x - farShift;
        ctx.lineTo(px, 165);
        ctx.lineTo(px + 60, 74);
        ctx.lineTo(px + 120, 170);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Mid glacier peaks + pine ridge
      ctx.fillStyle = "#48636d";
      ctx.beginPath();
      ctx.moveTo(0, h);
      const midShift = (offset * 0.85) % 200;
      for (let x = -200; x <= w + 200; x += 100) {
        const px = x - midShift;
        ctx.lineTo(px, 235);
        ctx.lineTo(px + 50, 145);
        ctx.lineTo(px + 100, 240);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Foreground arched stone viaduct pillars gliding briskly
      const nearShift = (offset * 1.9) % 140;
      ctx.fillStyle = "#1d2c28";
      ctx.fillRect(0, 272, w, 90);
      ctx.fillStyle = "#d4a359";
      ctx.fillRect(0, 266, w, 6);
      for (let x = -140; x <= w + 140; x += 140) {
        const px = x - nearShift;
        ctx.fillStyle = "#0e2421";
        ctx.beginPath();
        ctx.arc(px + 70, 326, 40, Math.PI, 0);
        ctx.lineTo(px + 110, 362);
        ctx.lineTo(px + 30, 362);
        ctx.closePath();
        ctx.fill();
      }

      raf = window.requestAnimationFrame(draw);
    };
    draw();
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={rootRef}
      className="theme-alpine-rail min-h-screen bg-[#0e2421] font-sans-body text-[#f6efe2]"
    >
      <TopNav
        brand={copy.brand}
        world="alpine-rail"
        ctaLabel={copy.ctaNav}
        ctaHref="#cabins"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. BELLE ÉPOQUE ARCHED TRAIN WINDOW & BRASS TIMETABLE HERO */}
      <section className="mx-auto max-w-[1440px] px-5 pb-14 pt-24 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Arched Brass Panoramic Carriage Window */}
          <div className="lg:col-span-7">
            <div className="rounded-t-[180px] rounded-b-3xl border-[10px] border-[#d4a359]/80 bg-[#081715] p-3 shadow-[0_32px_90px_rgba(0,0,0,0.55)]">
              <div className="relative overflow-hidden rounded-t-[168px] rounded-b-2xl border border-[#d4a359]/45">
                <canvas ref={windowCanvasRef} width={720} height={360} className="h-[340px] w-full object-cover sm:h-[420px]" />

                {/* Brass Window Sill Readout */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#d4a359]/55 bg-[#0b1c1a]/95 px-5 py-3 font-mono-telemetry text-xs">
                  <span className="inline-flex items-center gap-2 text-[#d4a359]">
                    <TrainFront className="h-4 w-4" />
                    <span>{stop.city}</span>
                  </span>
                  <span dir="ltr" className="text-[#f6efe2]">
                    ELEV {stop.altitude} · {express ? "110 KM/H" : "45 KM/H"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Typography + Speed & Route Timetable */}
          <div className="space-y-6 lg:col-span-5">
            <div dir="ltr" className="inline-flex items-center gap-2 font-mono-telemetry text-[11px] font-bold tracking-widest text-[#d4a359]">
              <Compass className="h-3.5 w-3.5" />
              <span>{copy.emblem}</span>
            </div>

            <h1
              data-hero-stagger
              className="font-serif-editorial display-leading text-[clamp(2.35rem,4.1vw,3.9rem)] font-bold text-[#f6efe2]"
            >
              {copy.heroTitle}
            </h1>

            <p data-hero-stagger className="text-sm leading-relaxed text-[#c6d4d0] sm:text-base">
              {copy.heroSub}
            </p>

            {/* Speed Controller */}
            <div className="space-y-2.5 rounded-2xl border border-[#d4a359]/30 bg-[#091a18] p-5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#d4a359]">
                <Gauge className="h-4 w-4" />
                <span>{copy.speedLabel}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setExpress(false)}
                  className={cn(
                    "rounded-xl border px-3 py-2.5 text-xs font-bold transition active:scale-95",
                    !express
                      ? "border-[#d4a359] bg-[#d4a359] text-[#0e2421]"
                      : "border-[#d4a359]/25 bg-transparent text-[#f6efe2]",
                  )}
                >
                  {copy.scenicBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setExpress(true)}
                  className={cn(
                    "rounded-xl border px-3 py-2.5 text-xs font-bold transition active:scale-95",
                    express
                      ? "border-[#9b2335] bg-[#9b2335] text-white"
                      : "border-[#d4a359]/25 bg-transparent text-[#f6efe2]",
                  )}
                >
                  {copy.expressBtn}
                </button>
              </div>
            </div>

            {/* 4 Alpine Timetable Stations */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#d4a359]">{copy.stopsLabel}</div>
              <div className="grid grid-cols-2 gap-2">
                {copy.stops.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStopIdx(idx)}
                    className={cn(
                      "rounded-xl border p-3 text-start transition active:scale-[0.98]",
                      idx === stopIdx
                        ? "border-[#d4a359] bg-[#163631] text-white"
                        : "border-white/10 bg-[#091a18] text-[#bfd0cc] hover:border-[#d4a359]/45",
                    )}
                  >
                    <div className="flex items-center justify-between font-mono-telemetry text-[10px] text-[#d4a359]">
                      <span dir="ltr">{s.time}</span>
                      <span dir="ltr">{s.altitude}</span>
                    </div>
                    <div className="mt-1 font-serif-editorial text-base font-bold">{s.city}</div>
                  </button>
                ))}
              </div>
              <p className="pt-1 text-xs leading-relaxed text-[#c6d4d0]">{stop.detail}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CARRIAGE CLASSES */}
      <section id="cabins" className="mx-auto max-w-[1440px] px-5 pb-20 pt-2 sm:px-10">
        <h2 className="font-serif-editorial text-2xl font-bold text-[#d4a359] sm:text-3xl">
          {copy.cabinsHeading}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {copy.cabins.map((c) => (
            <article key={c.code} className="rounded-2xl border border-[#d4a359]/28 bg-[#0a1b19] p-7">
              <div className="flex items-baseline justify-between font-mono-telemetry text-xs">
                <span dir="ltr" className="text-[#d4a359]">{c.code}</span>
                <span dir="ltr" className="font-bold text-[#f6efe2]">{c.price}</span>
              </div>
              <h3 className="mt-3 font-serif-editorial text-xl font-bold text-[#f6efe2]">{c.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#b9cbc6]">{c.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#d4a359]/25 bg-[#071412] px-5 py-6 text-xs text-[#a5bab5] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="font-semibold text-[#d4a359]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
