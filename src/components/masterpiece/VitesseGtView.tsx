"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Gauge, Shield, Wind } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { MASTERPIECE_EDITIONS } from "@/i18n/masterpieceMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface DriveMode {
  id: "strada" | "sport" | "corsa";
  label: string;
  hp: string;
  zeroTo100: string;
  downforce: string;
  wingAngle: string;
  rideHeight: string;
  barPct: number;
  note: string;
}

interface VitesseCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  telemetryHeading: string;
  telemetrySub: string;
  labels: { hp: string; sprint: string; downforce: string; wing: string; ride: string };
  modes: DriveMode[];
  cockpitTitle: string;
  cockpitBody: string;
  aeroTitle: string;
  aeroBody: string;
  allocTitle: string;
  allocSub: string;
  allocBtn: string;
  allocConfirmed: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, VitesseCopy> = {
  fa: {
    brand: "ویتس اتومبیلی",
    ctaNav: "تخصیص شماره شاسی",
    heroTitle: "کربنِ خالص. ۱٬۸۵۰ اسبِ بی‌صدا.",
    heroSub:
      "چهار موتور مستقل با برداردهی گشتاور در هر چرخ، شاسی مونوکوک فیبرکربن و آیرودینامیک فعال — ساخته‌شده در تیراژ محدود ۴۹ دستگاه.",
    heroCta: "آزمایش تله‌متری کاکپیت",
    telemetryHeading: "انتخابگر زندهٔ حالت رانندگی",
    telemetrySub: "با تغییر حالت بین Strada، Sport و Corsa زاویهٔ بال عقب، ارتفاع شاسی و فشار داون‌فورس آنی تغییر می‌کند.",
    labels: {
      hp: "قدرت خروجی",
      sprint: "۰ تا ۱۰۰ کیلومتر",
      downforce: "نیروی رو به پایین",
      wing: "زاویهٔ بال فعال",
      ride: "ارتفاع شاسی",
    },
    modes: [
      {
        id: "strada",
        label: "STRADA",
        hp: "1,150 HP",
        zeroTo100: "2.35 s",
        downforce: "420 kg",
        wingAngle: "8°",
        rideHeight: "118 mm",
        barPct: 58,
        note: "تعلیق هوشمند شهری با نرمی تورینگ و بازیابی حداکثری انرژی در پیمایش طولانی.",
      },
      {
        id: "sport",
        label: "SPORT",
        hp: "1,520 HP",
        zeroTo100: "2.02 s",
        downforce: "740 kg",
        wingAngle: "19°",
        rideHeight: "98 mm",
        barPct: 80,
        note: "پاسخ آنی پدال، توزیع تهاجمی گشتاور در پیچ‌ها و کاهش ۲۰ میلی‌متری ارتفاع.",
      },
      {
        id: "corsa",
        label: "CORSA",
        hp: "1,850 HP",
        zeroTo100: "1.82 s",
        downforce: "1,180 kg",
        wingAngle: "34°",
        rideHeight: "76 mm",
        barPct: 100,
        note: "حداکثر توان چهار موتور، بال ترمز هوایی فعال و تونل ونتوری تمام‌باز برای پیست.",
      },
    ],
    cockpitTitle: "کاکپیت کربن فورج و دکمه‌های تیتانیوم ماشین‌کاری‌شده",
    cockpitBody:
      "صفر نمایشگر شلوغ — فقط چرخ‌دنده‌های آنودایز تیتانیوم، آلکانترای ذغالی و حس مکانیکی دقیق برای تمرکز مطلق روی خط مسابقه.",
    aeroTitle: "کانال‌های ونتوری و تیغهٔ نور یاقوتی",
    aeroBody:
      "هر میلی‌متر از بخش عقب برای مکش هوا به زیر شاسی و چسبندگی فوق‌العاده در سرعت ۳۸۰ کیلومتر بر ساعت مجسمه‌سازی شده است.",
    allocTitle: "تخصیص شمارهٔ شاسی تولید ۲۰۲۶",
    allocSub: "تنها ۱۱ جایگاه تولید برای کلکسیونرهای سال ۲۰۲۶ باقی مانده است.",
    allocBtn: "رزرو شمارهٔ شاسی #39/49",
    allocConfirmed: "جایگاه تولید #39/49 به‌صورت موقت برای مشاوره اختصاصی رزرو شد.",
    footerLeft: "ویتس اتومبیلی · مهندسی ابرخودروی الکتریکی مودنا",
    footerRight: "طراحی گرافیکی با الهام از Awwwards Automotive Launch",
  },
  en: {
    brand: "Vitesse Automobili",
    ctaNav: "Chassis Allocation",
    heroTitle: "Raw Carbon. 1,850 Silent Horsepower.",
    heroSub:
      "Quad-motor torque vectoring, autoclave forged carbon monocoque, and active venturi aerodynamics—hand-assembled in a strict series of 49.",
    heroCta: "Inspect Telemetry Modes",
    telemetryHeading: "Live Drive-Mode Telemetry",
    telemetrySub: "Switch between Strada, Sport, and Corsa to recalibrate active rear wing pitch, ride height, and downforce load.",
    labels: {
      hp: "Peak Output",
      sprint: "0–100 km/h",
      downforce: "Peak Downforce",
      wing: "Active Wing Pitch",
      ride: "Ride Height",
    },
    modes: [
      {
        id: "strada",
        label: "STRADA",
        hp: "1,150 HP",
        zeroTo100: "2.35 s",
        downforce: "420 kg",
        wingAngle: "8°",
        rideHeight: "118 mm",
        barPct: 58,
        note: "Supple grand-touring damping, calm torque ramp, and maximum regenerative range.",
      },
      {
        id: "sport",
        label: "SPORT",
        hp: "1,520 HP",
        zeroTo100: "2.02 s",
        downforce: "740 kg",
        wingAngle: "19°",
        rideHeight: "98 mm",
        barPct: 80,
        note: "Razor throttle calibration, active rear-axle yaw bias, and 20 mm chassis drop.",
      },
      {
        id: "corsa",
        label: "CORSA",
        hp: "1,850 HP",
        zeroTo100: "1.82 s",
        downforce: "1,180 kg",
        wingAngle: "34°",
        rideHeight: "76 mm",
        barPct: 100,
        note: "Full quad-motor output, airbrake wing actuation, and full-suction ground-effect floor.",
      },
    ],
    cockpitTitle: "Forged Carbon & Knurled Titanium Tactility",
    cockpitBody:
      "Zero distracting touchscreens—machined anodized titanium rotary dials, matte charcoal Alcantara, and pure analog focus.",
    aeroTitle: "Sculpted Venturi Channels & Ruby Light Blade",
    aeroBody:
      "Every rear millimeter is wind-tunnel shaped to seal underbody airflow and plant 1,180 kg of aerodynamic load at 380 km/h.",
    allocTitle: "2026 Private Build Allocation",
    allocSub: "Eleven collector chassis slots remain open for the inaugural Modena production run.",
    allocBtn: "Reserve Chassis #39/49",
    allocConfirmed: "Chassis #39/49 provisionally held for private atelier specification.",
    footerLeft: "Vitesse Automobili · Electric Hypercar Engineering",
    footerRight: "Art-directed after Awwwards Automotive Launch flagships",
  },
  ar: {
    brand: "فيتيس أوتوموبيلي",
    ctaNav: "حجز رقم الهيكل",
    heroTitle: "كربون خالص. 1,850 حصاناً صامتاً.",
    heroSub:
      "أربعة محركات مستقلة بتوجيه فوري للعزم، هيكل أحادي من ألياف الكربون وأيروديناميكية نشطة — بإصدار محدود من ٤٩ سيارة فقط.",
    heroCta: "اختبر أوضاع القيادة",
    telemetryHeading: "لوحة أوضاع القيادة التفاعلية",
    telemetrySub: "بدّل بين Strada وSport وCorsa لمراقبة زاوية الجناح الخلفي والارتفاع والقوة السفلية لحظياً.",
    labels: {
      hp: "القدرة القصوى",
      sprint: "٠–١٠٠ كم/س",
      downforce: "القوة السفلية",
      wing: "زاوية الجناح",
      ride: "ارتفاع الهيكل",
    },
    modes: [
      {
        id: "strada",
        label: "STRADA",
        hp: "1,150 HP",
        zeroTo100: "2.35 s",
        downforce: "420 kg",
        wingAngle: "8°",
        rideHeight: "118 mm",
        barPct: 58,
        note: "تعليق مرن للرحلات الطويلة واستجابة سلسة مع أعلى كفاءة لاسترداد الطاقة.",
      },
      {
        id: "sport",
        label: "SPORT",
        hp: "1,520 HP",
        zeroTo100: "2.02 s",
        downforce: "740 kg",
        wingAngle: "19°",
        rideHeight: "98 mm",
        barPct: 80,
        note: "استجابة فورية وتوجيه ديناميكي للعزم في المنعطفات مع خفض الهيكل ٢٠ مم.",
      },
      {
        id: "corsa",
        label: "CORSA",
        hp: "1,850 HP",
        zeroTo100: "1.82 s",
        downforce: "1,180 kg",
        wingAngle: "34°",
        rideHeight: "76 mm",
        barPct: 100,
        note: "الطاقة القصوى للمحركات الأربعة مع فرامل هوائية نشطة وثبات حلبات كامل.",
      },
    ],
    cockpitTitle: "مقصورة كربون مطروق ومفاتيح تيتانيوم دقيقة",
    cockpitBody:
      "بلا شاشات مشتّتة — أقراص تيتانيوم مخروطة بدقة وألكانتارا داكنة لتركيز مطلق على المسار.",
    aeroTitle: "قنوات فنتوري وشفرة إضاءة ياقوتية",
    aeroBody:
      "نُحتت المؤخرة في نفق الرياح لتثبيت السيارة بـ 1,180 كغ من القوة السفلية عند السرعة القصوى.",
    allocTitle: "تخصيص الإنتاج الخاص لعام ٢٠٢٦",
    allocSub: "تبقّى ١١ مقعداً فقط لهواة الاقتناء في الدفعة الأولى.",
    allocBtn: "حجز الهيكل رقم #39/49",
    allocConfirmed: "تم حجز رقم الهيكل #39/49 مبدئياً لجلسة التخصيص الخاصة.",
    footerLeft: "فيتيس أوتوموبيلي · هندسة الهايبركار الكهربائية",
    footerRight: "مستوحى من مواقع إطلاق السيارات الحائزة على Awwwards",
  },
};

export function VitesseGtView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = MASTERPIECE_EDITIONS["vitesse-gt"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [modeIdx, setModeIdx] = useState(2);
  const [allocated, setAllocated] = useState(false);

  const activeMode = copy.modes[modeIdx] ?? copy.modes[2];
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-vitesse-gt min-h-screen bg-[#07080a] font-sans-body text-[#f8fafc]"
    >
      <TopNav
        brand={copy.brand}
        world="vitesse-gt"
        ctaLabel={copy.ctaNav}
        ctaHref="#allocation"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. BRUTALIST STUDIO HYPERCAR PREMIERE HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#050608]">
        <img
          src={resolveAssetUrl("/art/vitesse-gt/vitesse-hero.webp")}
          alt={copy.brand}
          data-parallax="8"
          className="absolute inset-0 h-[112%] w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(7,8,10,0.68) 0%, rgba(7,8,10,0.12) 48%, rgba(7,8,10,0.95) 100%)",
          }}
        />

        <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-between px-5 pb-12 pt-28 sm:px-8 sm:pb-16">
          <div data-hero-stagger className="max-w-3xl space-y-4">
            <h1 className="font-poster-condensed text-[clamp(2.8rem,7vw,6.8rem)] font-bold leading-[0.98] tracking-[-0.03em] text-white">
              {copy.heroTitle}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
              {copy.heroSub}
            </p>
          </div>

          <div
            data-hero-stagger
            className="flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-end"
          >
            <div className="flex flex-wrap gap-8">
              <div>
                <p dir="ltr" className="font-poster-condensed text-3xl font-bold text-[#e11d48] sm:text-5xl">
                  1.82 s
                </p>
                <p className="text-xs text-[#94a3b8]">{copy.labels.sprint}</p>
              </div>
              <div>
                <p dir="ltr" className="font-poster-condensed text-3xl font-bold text-white sm:text-5xl">
                  1,850 HP
                </p>
                <p className="text-xs text-[#94a3b8]">{copy.labels.hp}</p>
              </div>
              <div>
                <p dir="ltr" className="font-poster-condensed text-3xl font-bold text-white sm:text-5xl">
                  380 km/h
                </p>
                <p className="text-xs text-[#94a3b8]">V-MAX</p>
              </div>
            </div>

            <a
              href="#telemetry"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#e11d48] px-6 py-3.5 text-xs font-semibold text-white transition hover:bg-white hover:text-black active:scale-[0.97]"
            >
              <span>{copy.heroCta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE STRADA / SPORT / CORSA TELEMETRY COCKPIT */}
      <section id="telemetry" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <h2 className="font-poster-condensed text-3xl font-bold text-white sm:text-5xl">
              {copy.telemetryHeading}
            </h2>
            <p className="max-w-xl text-sm text-[#94a3b8]">{copy.telemetrySub}</p>
          </div>

          <div className="inline-flex rounded-full border border-white/15 bg-white/[0.04] p-1.5">
            {copy.modes.map((m, idx) => {
              const active = idx === modeIdx;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setModeIdx(idx)}
                  dir="ltr"
                  className={cn(
                    "cursor-pointer rounded-full px-5 py-2 font-mono-telemetry text-xs font-bold tracking-widest transition-all active:scale-95",
                    active
                      ? "bg-[#e11d48] text-white shadow-[0_0_24px_rgba(225,29,72,0.5)]"
                      : "text-[#94a3b8] hover:text-white",
                  )}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Telemetry Readout Matrix */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-8">
            {[
              { k: copy.labels.hp, v: activeMode.hp, accent: true },
              { k: copy.labels.sprint, v: activeMode.zeroTo100, accent: false },
              { k: copy.labels.downforce, v: activeMode.downforce, accent: true },
              { k: copy.labels.wing, v: activeMode.wingAngle, accent: false },
              { k: copy.labels.ride, v: activeMode.rideHeight, accent: false },
              { k: "MODE", v: activeMode.label, accent: true },
            ].map((cell) => (
              <div
                key={cell.k}
                className="rounded-2xl border border-white/12 bg-[#0e1015] p-5 transition-colors"
              >
                <p className="text-xs text-[#8c96a6]">{cell.k}</p>
                <p
                  dir="ltr"
                  className={cn(
                    "mt-3 font-poster-condensed text-3xl font-bold sm:text-4xl",
                    cell.accent ? "text-[#e11d48]" : "text-white",
                  )}
                >
                  {cell.v}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#e11d48]/35 bg-gradient-to-b from-[#170c11] to-[#0b0c10] p-6 lg:col-span-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono-telemetry text-xs text-[#fb7185]">
                  <Gauge className="h-4 w-4" />
                  <span dir="ltr">{activeMode.label} CALIBRATION</span>
                </span>
                <span dir="ltr" className="font-mono-telemetry text-xs text-white">
                  {activeMode.barPct}%
                </span>
              </div>

              {/* Animated Aero / Power Intensity Bar */}
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  style={{ width: `${activeMode.barPct}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-[#fb7185] to-[#e11d48] transition-all duration-500"
                />
              </div>

              <p className="text-sm leading-relaxed text-[#e2e8f0]">{activeMode.note}</p>
            </div>

            <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-4 font-mono-telemetry text-[11px] text-[#94a3b8]">
              <span className="inline-flex items-center gap-1.5">
                <Wind className="h-3.5 w-3.5 text-[#e11d48]" />
                <span dir="ltr">ACTIVE AERO</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5 text-[#e11d48]" />
                <span dir="ltr">CARBON TUB</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FORGED CARBON COCKPIT & REAR VENTURI GALLERY */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-[28px] border border-white/12 bg-[#0d0f14] lg:col-span-7">
            <img
              src={resolveAssetUrl("/art/vitesse-gt/vitesse-cockpit.webp")}
              alt={copy.cockpitTitle}
              data-reveal-img
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-poster-condensed text-2xl font-bold text-white sm:text-3xl">
                {copy.cockpitTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#a8b2c1]">{copy.cockpitBody}</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-white/12 bg-[#0d0f14] lg:col-span-5">
            <img
              src={resolveAssetUrl("/art/vitesse-gt/vitesse-aero.webp")}
              alt={copy.aeroTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-poster-condensed text-2xl font-bold text-white sm:text-3xl">
                {copy.aeroTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#a8b2c1]">{copy.aeroBody}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ALLOCATION DESK */}
      <section
        id="allocation"
        className="border-t border-white/12 bg-[#0c0d11] px-5 py-20 text-center sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="font-poster-condensed text-3xl font-bold text-white sm:text-5xl">
            {copy.allocTitle}
          </h2>
          <p className="mt-3 text-sm text-[#94a3b8] sm:text-base">{copy.allocSub}</p>

          {allocated ? (
            <div className="mx-auto mt-8 inline-flex items-center gap-3 rounded-full border border-[#e11d48]/50 bg-[#e11d48]/15 px-6 py-3.5 text-xs font-semibold text-white">
              <Check className="h-4 w-4 text-[#fb7185]" />
              <span>{copy.allocConfirmed}</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAllocated(true)}
              className="mt-8 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#e11d48] px-8 py-4 text-xs font-bold text-white transition hover:bg-white hover:text-black active:scale-[0.97]"
            >
              <span>{copy.allocBtn}</span>
              <ArrowIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#07080a] px-5 py-8 text-xs text-[#7e8796] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
