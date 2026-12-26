"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, MoveHorizontal, Sun, Moon, X } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { MASTERPIECE_EDITIONS } from "@/i18n/masterpieceMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import {
  FilmGrainOverlay,
  useFlagshipScroll,
} from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface FloorLevel {
  code: string;
  name: string;
  area: string;
  ceiling: string;
  rooms: string;
  description: string;
}

interface DarbandCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  heroSpecs: Array<{ v: string; k: string }>;
  sliderTitle: string;
  sliderSub: string;
  dayLabel: string;
  duskLabel: string;
  dragHint: string;
  interiorTitle: string;
  interiorBody: string;
  levelsHeading: string;
  levels: FloorLevel[];
  dossierTitle: string;
  dossierBody: string;
  dossierBtn: string;
  modalTitle: string;
  modalSub: string;
  modalSubmit: string;
  modalDone: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, DarbandCopy> = {
  fa: {
    brand: "رزیدنس دربند",
    ctaNav: "بازدید خصوصی",
    heroTitle: "سنگ، آب و افقِ کوهستان در سکوتی معلق.",
    heroSub:
      "چهار عمارت تک‌واحدی از تراورتن صیقلی و شیشهٔ بی‌قاب بر فراز درهٔ دربند؛ طراحی‌شده برای زیستن با نور خورشید و انعکاس شب.",
    heroCta: "تجربهٔ اسلایدر نور روز و شب",
    heroSpecs: [
      { v: "1,480 m²", k: "زیربنای خالص هر عمارت" },
      { v: "26 m", k: "طول استخر بی‌نهایت معلق" },
      { v: "5.4 m", k: "ارتفاع سقف تالار مرکزی" },
      { v: "04", k: "تعداد کل عمارت‌های مجموعه" },
    ],
    sliderTitle: "دو چهرهٔ یک معماری — بامداد تا گرگ‌ومیش",
    sliderSub: "دستگیرهٔ مرکزی را به چپ و راست بکشید تا گذار نور طبیعی صبح به نورپردازی ۲۷۰۰ کلوین شب را ببینید.",
    dayLabel: "نور بامداد · 08:30",
    duskLabel: "ساعت آبی · 20:15",
    dragHint: "بکشید یا لمس کنید",
    interiorTitle: "تالار دوطبقهٔ تراورتن و بلوط برس‌خورده",
    interiorBody:
      "شومینهٔ یکپارچهٔ سنگ آهک، دیوارهای شیشه‌ای تمام‌قد با بازشوی مکانیکی مخفی و چیدمان اختصاصی مبلمان ایتالیایی؛ مرز میان فضای داخلی و دامنهٔ کوهستان محو می‌شود.",
    levelsHeading: "معماری سه‌سطحی عمارت شماره ۰۱",
    levels: [
      {
        code: "LVL +01",
        name: "تراس آسمان و سوئیت مستر",
        area: "420 m²",
        ceiling: "3.8 m",
        rooms: "سوئیت اصلی، کتابخانهٔ شیشه‌ای، گاردن‌تراس",
        description: "چشم‌انداز ۲۷۰ درجه به دره و شهر با اتاق رخت‌کن گردویی و حمام سنگ مرمر یکپارچه.",
      },
      {
        code: "LVL 00",
        name: "تالار معلق و استخر آینه",
        area: "640 m²",
        ceiling: "5.4 m",
        rooms: "سالن دوطبقه، آشپزخانهٔ نمایشی، استخر ۲۶ متری",
        description: "قلب تپندهٔ عمارت با کنسول بتنی ۹ متری بدون ستون که مستقیم بر فراز استخر بی‌نهایت امتداد می‌یابد.",
      },
      {
        code: "LVL -01",
        name: "گالری خودرو و اسپای سنگی",
        area: "420 m²",
        ceiling: "4.2 m",
        rooms: "گالری ۶ خودرو، سونا، استخر سرد و سینمای آکوستیک",
        description: "ساخته‌شده در دل صخره با نورگیر سقفی طبیعی، رطوبت کنترل‌شده و عایق صوتی استاندارد استودیو.",
      },
    ],
    dossierTitle: "مذاکرهٔ خصوصی و دریافت کاتالوگ چاپی",
    dossierBody: "بازدید از عمارت‌ها صرفاً با هماهنگی قبلی مشاور اختصاصی مجموعه انجام می‌شود.",
    dossierBtn: "درخواست وقت بازدید",
    modalTitle: "هماهنگی بازدید خصوصی عمارت",
    modalSub: "ایمیل یا شماره تماس خود را ثبت کنید تا کاتالوگ معماری و زمان بازدید اختصاصی ارسال شود.",
    modalSubmit: "ثبت درخواست خصوصی",
    modalDone: "درخواست شما ثبت شد — مشاور ارشد مجموعه ظرف ۲ ساعت تماس می‌گیرد.",
    footerLeft: "رزیدنس دربند · کلکسیون معماری مسکونی فوق‌لوکس",
    footerRight: "طراحی گرافیکی با الهام از Awwwards Architecture & Olson Kundig",
  },
  en: {
    brand: "Darband Residences",
    ctaNav: "Private Viewing",
    heroTitle: "Monolithic stone, mirror water & mountain horizon.",
    heroSub:
      "Four private cantilevered residences crafted in honed travertine and frameless glass—choreographed around morning light and twilight reflection.",
    heroCta: "Explore Day / Dusk Study",
    heroSpecs: [
      { v: "1,480 m²", k: "Net architectural footprint" },
      { v: "26 m", k: "Cantilevered infinity pool" },
      { v: "5.4 m", k: "Double-height salon volume" },
      { v: "04", k: "Total residences in enclave" },
    ],
    sliderTitle: "One Architecture, Two Atmospheres",
    sliderSub: "Drag the optical divider to sweep from crisp 08:30 travertine daylight into warm 2700K blue-hour reflections.",
    dayLabel: "DAYLIGHT · 08:30",
    duskLabel: "TWILIGHT · 20:15",
    dragHint: "Drag divider",
    interiorTitle: "Double-height honed travertine & smoked oak.",
    interiorBody:
      "A single monolithic limestone hearth, motorized pocket glass facades, and custom Italian bouclé seating dissolve every boundary between salon and mountain ridge.",
    levelsHeading: "Three-Elevation Architectural Breakdown",
    levels: [
      {
        code: "LVL +01",
        name: "Sky Pavilion & Master Wing",
        area: "420 m²",
        ceiling: "3.8 m",
        rooms: "Primary suite, glass study, private cedar terrace",
        description: "270-degree mountain panorama anchored by a walnut dressing gallery and carved single-block marble bath.",
      },
      {
        code: "LVL 00",
        name: "Cantilevered Salon & Mirror Pool",
        area: "640 m²",
        ceiling: "5.4 m",
        rooms: "Double-height living hall, sculptural kitchen, 26m basin",
        description: "A nine-meter column-free travertine cantilever floating directly over heated dark-slate mirror water.",
      },
      {
        code: "LVL -01",
        name: "Collector Vault & Stone Spa",
        area: "420 m²",
        ceiling: "4.2 m",
        rooms: "6-car gallery, thermal hammam, plunge & acoustic cinema",
        description: "Excavated directly into bedrock with natural lightwells, museum climate control, and studio acoustics.",
      },
    ],
    dossierTitle: "Private Acquisition & Printed Monograph",
    dossierBody: "On-site architectural viewings are hosted strictly by private concierge appointment.",
    dossierBtn: "Request Private Viewing",
    modalTitle: "Private Residence Viewing",
    modalSub: "Share your contact details to receive the printed floor monograph and schedule an appointment.",
    modalSubmit: "Confirm Concierge Request",
    modalDone: "Inquiry received — our senior property advisor will contact you shortly.",
    footerLeft: "Darband Residences · Ultra-Luxury Architectural Enclave",
    footerRight: "Art-directed after Awwwards Architecture & Olson Kundig",
  },
  ar: {
    brand: "دربند ريزيدنس",
    ctaNav: "زيارة خاصة",
    heroTitle: "الحجر والماء وأفق الجبل في سكونٍ معلّق.",
    heroSub:
      "أربع فلل معمارية خاصة من حجر الترافرتين المصقول والزجاج اللامتناهي؛ صُممت لتتناغم مع ضوء الفجر وانعكاسات الغسق.",
    heroCta: "اختبر شريط النهار والغسق",
    heroSpecs: [
      { v: "1,480 m²", k: "المساحة المعمارية الصافية" },
      { v: "26 m", k: "مسبح انعكاسي لانهائي" },
      { v: "5.4 m", k: "ارتفاع الصالون المزدوج" },
      { v: "04", k: "إجمالي الفلل في المجمع" },
    ],
    sliderTitle: "عمارةٌ واحدة في إضاءتين — النهار والغسق",
    sliderSub: "اسحب الفاصل البصري للمقارنة الحية بين شمس الصباح وإضاءة الغسق الدافئة فوق المسبح.",
    dayLabel: "النهار · 08:30",
    duskLabel: "الغسق · 20:15",
    dragHint: "اسحب للمقارنة",
    interiorTitle: "صالون مزدوج الارتفاع من الترافرتين والبلوط",
    interiorBody:
      "مدفأة منحوتة من كتلة حجرية واحدة وواجهات زجاجية تنزلق بالكامل لتذيب الحد الفاصل بين الداخل وإطلالة الجبل.",
    levelsHeading: "المستويات المعمارية الثلاثة للفيلا ٠١",
    levels: [
      {
        code: "LVL +01",
        name: "جناح السماء والغرفة الرئيسية",
        area: "420 m²",
        ceiling: "3.8 m",
        rooms: "الجناح الرئيسي، مكتبة زجاجية، شرفة خاصة",
        description: "إطلالة بانورامية ٢٧٠ درجة مع جناح ملابس من خشب الجوز وحمام رخامي منحوت.",
      },
      {
        code: "LVL 00",
        name: "الصالون المعلّق ومسبح المرآة",
        area: "640 m²",
        ceiling: "5.4 m",
        rooms: "قاعة معيشة مزدوجة، مطبخ نحتي، مسبح ٢٦ متراً",
        description: "بروز معماري بطول ٩ أمتار بلا أعمدة يطفو مباشرة فوق صفحة الماء الساكن.",
      },
      {
        code: "LVL -01",
        name: "معرض السيارات والسبا الحجري",
        area: "420 m²",
        ceiling: "4.2 m",
        rooms: "معرض ٦ سيارات، حمام حراري، سينما معزولة",
        description: "منحوت في الصخر الطبيعي مع فتحات إضاءة سماوية وتحكم متحفي بالمناخ.",
      },
    ],
    dossierTitle: "المعاينة الخاصة والكتالوج المطبوع",
    dossierBody: "تُقام جولات المعاينة المعمارية بحجز خاص ومسبق فقط.",
    dossierBtn: "احجز زيارة خاصة",
    modalTitle: "طلب معاينة معمارية خاصة",
    modalSub: "أدخل بريدك الإلكتروني لاستلام المخططات التفصيلية وتحديد موعد الزيارة.",
    modalSubmit: "تأكيد الطلب الخاص",
    modalDone: "تم استلام طلبك — سيتواصل معك مستشار العقارات الخاصة قريباً.",
    footerLeft: "دربند ريزيدنس · عمارة سكنية فائقة الفخامة",
    footerRight: "مستوحى من Awwwards Architecture وOlson Kundig",
  },
};

export function DarbandEstatesView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = MASTERPIECE_EDITIONS["darband-estates"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [splitPct, setSplitPct] = useState(52);
  const [activeLvl, setActiveLvl] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;
  const level = copy.levels[activeLvl] ?? copy.levels[0];

  return (
    <div
      ref={rootRef}
      className="theme-darband-estates min-h-screen bg-[#11100e] font-sans-body text-[#f6f1e8]"
    >
      <FilmGrainOverlay opacity={0.036} />

      <TopNav
        brand={copy.brand}
        world="darband-estates"
        ctaLabel={copy.ctaNav}
        ctaHref="#concierge"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. MONUMENTAL TWILIGHT ARCHITECTURAL HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#0e0d0b]">
        <img
          src={resolveAssetUrl("/art/darband-estates/darband-dusk.webp")}
          alt={copy.brand}
          data-parallax="7"
          className="absolute inset-0 h-[112%] w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(17,16,14,0.52) 0%, rgba(17,16,14,0.12) 44%, rgba(17,16,14,0.92) 100%)",
          }}
        />

        <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-12 pt-32 sm:px-8 sm:pb-16">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div data-hero-stagger className="space-y-5 lg:col-span-7">
              <h1 className="font-serif-editorial display-leading text-[clamp(2.5rem,5.8vw,5.2rem)] font-semibold text-[#fbf7f0] drop-shadow-[0_12px_36px_rgba(0,0,0,0.5)]">
                {copy.heroTitle}
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-[#dfd6c7] sm:text-base">
                {copy.heroSub}
              </p>
              <div>
                <a
                  href="#day-dusk-study"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#c8a472] px-6 py-3.5 text-xs font-semibold text-[#11100e] transition hover:bg-[#fbf7f0] active:scale-[0.97]"
                >
                  <span>{copy.heroCta}</span>
                  <ArrowIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div
              data-hero-stagger
              className="grid grid-cols-2 gap-3 border-t border-white/16 pt-6 lg:col-span-5 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0"
            >
              {copy.heroSpecs.map((sp) => (
                <div key={sp.v} className="rounded-2xl border border-white/12 bg-[#11100e]/60 p-4 backdrop-blur-md">
                  <p dir="ltr" className="font-serif-editorial text-2xl font-semibold text-[#c8a472] sm:text-3xl">
                    {sp.v}
                  </p>
                  <p className="mt-1 text-xs text-[#cfc6b8]">{sp.k}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE INTERACTIVE CLIP-PATH DAY-TO-DUSK COMPARISON SLIDER */}
      <section id="day-dusk-study" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fbf7f0] sm:text-5xl">
              {copy.sliderTitle}
            </h2>
            <p className="max-w-2xl text-sm text-[#bfb6a8]">{copy.sliderSub}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSplitPct(88)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/18 px-3.5 py-1.5 text-xs text-[#f6f1e8] transition hover:border-[#c8a472] hover:text-[#c8a472]"
            >
              <Sun className="h-3.5 w-3.5" />
              <span>{copy.dayLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => setSplitPct(12)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/18 px-3.5 py-1.5 text-xs text-[#f6f1e8] transition hover:border-[#c8a472] hover:text-[#c8a472]"
            >
              <Moon className="h-3.5 w-3.5" />
              <span>{copy.duskLabel}</span>
            </button>
          </div>
        </div>

        {/* GPU-accelerated clip-path optical comparison frame */}
        <div
          dir="ltr"
          className="relative aspect-[16/9] w-full select-none overflow-hidden rounded-[28px] border border-white/16 bg-black shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
        >
          {/* Base Layer: Dusk Twilight */}
          <img
            src={resolveAssetUrl("/art/darband-estates/darband-dusk.webp")}
            alt={copy.duskLabel}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Top Clipped Layer: Crisp Daylight */}
          <img
            src={resolveAssetUrl("/art/darband-estates/darband-day.webp")}
            alt={copy.dayLabel}
            style={{
              clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Labels */}
          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/55 px-3.5 py-1.5 font-mono-telemetry text-[11px] text-[#fbf7f0] backdrop-blur-md">
            {copy.dayLabel}
          </span>
          <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-black/55 px-3.5 py-1.5 font-mono-telemetry text-[11px] text-[#c8a472] backdrop-blur-md">
            {copy.duskLabel}
          </span>

          {/* Vertical Divider Line + Grab Handle */}
          <div
            aria-hidden="true"
            style={{ left: `${splitPct}%` }}
            className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-[#fbf7f0] shadow-[0_0_20px_rgba(0,0,0,0.8)]"
          >
            <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#fbf7f0] bg-[#11100e]/85 text-[#c8a472] shadow-2xl backdrop-blur-md">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>

          {/* Native accessible full-surface range input for butter-smooth touch & desktop drag */}
          <input
            type="range"
            min={4}
            max={96}
            value={splitPct}
            aria-label={copy.dragHint}
            onChange={(e) => setSplitPct(Number(e.target.value))}
            className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </section>

      {/* 3. WARM STONE EDITORIAL CONTRAST BAND — DOUBLE-HEIGHT SALON & ELEVATIONS */}
      <section className="bg-[#f4efe7] px-5 py-20 text-[#191613] sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="overflow-hidden rounded-[28px] bg-[#dfd6c7] lg:col-span-7">
              <img
                src={resolveAssetUrl("/art/darband-estates/darband-interior.webp")}
                alt={copy.interiorTitle}
                data-reveal-img
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="space-y-6 lg:col-span-5">
              <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#191613] sm:text-5xl">
                {copy.interiorTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#4f4941] sm:text-base">
                {copy.interiorBody}
              </p>

              {/* Interactive 3-Level Floor Selector */}
              <div className="border-t border-[#191613]/15 pt-6">
                <p className="text-xs font-semibold text-[#8c6b43]">{copy.levelsHeading}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {copy.levels.map((lv, idx) => (
                    <button
                      key={lv.code}
                      type="button"
                      onClick={() => setActiveLvl(idx)}
                      className={cn(
                        "cursor-pointer rounded-full px-4 py-2 font-mono-telemetry text-xs transition active:scale-[0.97]",
                        idx === activeLvl
                          ? "bg-[#191613] text-[#f4efe7]"
                          : "border border-[#191613]/20 text-[#4f4941] hover:border-[#191613]",
                      )}
                    >
                      <span dir="ltr">{lv.code}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-[#191613]/14 bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif-editorial text-xl font-semibold text-[#191613]">
                      {level.name}
                    </h3>
                    <span dir="ltr" className="font-mono-telemetry text-xs font-semibold text-[#8c6b43]">
                      {level.area} · H {level.ceiling}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-medium text-[#6f675d]">{level.rooms}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#3f3a34]">{level.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRIVATE CONCIERGE CTA */}
      <section id="concierge" className="mx-auto max-w-5xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fbf7f0] sm:text-5xl">
          {copy.dossierTitle}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-[#c7beb0] sm:text-base">
          {copy.dossierBody}
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setModalOpen(true);
          }}
          className="mt-8 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#c8a472] px-8 py-4 text-xs font-semibold text-[#11100e] transition hover:bg-[#fbf7f0] active:scale-[0.97]"
        >
          <span>{copy.dossierBtn}</span>
          <ArrowIcon className="h-4 w-4" />
        </button>
      </section>

      <footer className="border-t border-white/12 px-5 py-8 text-xs text-[#9c9487] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-[#c8a472]/35 bg-[#171512] p-7 text-[#f6f1e8] shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-serif-editorial text-2xl font-semibold">{copy.modalTitle}</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 hover:bg-white hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2.5 text-sm text-[#cfc6b8]">{copy.modalSub}</p>
            {sent ? (
              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#c8a472]/45 bg-[#c8a472]/14 p-4 text-sm text-[#f6f1e8]">
                <Check className="h-5 w-5 shrink-0 text-[#c8a472]" />
                <span>{copy.modalDone}</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="mt-6 space-y-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="client@privateoffice.com"
                  dir="ltr"
                  className="w-full rounded-xl border border-white/18 bg-black/45 px-4 py-3 text-sm text-white"
                />
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-xl bg-[#c8a472] py-3 text-xs font-semibold text-[#11100e] transition hover:bg-[#fbf7f0]"
                >
                  {copy.modalSubmit}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
