"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Music } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { VANGUARD_EDITIONS } from "@/i18n/vanguardMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface HallTier {
  id: string;
  name: string;
  rt60: string;
  priceEur: number;
  sightline: string;
  note: string;
}

interface IndigoCopy {
  brand: string;
  ctaNav: string;
  seasonTag: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  hallHeading: string;
  hallSub: string;
  stageLabel: string;
  rtLabel: string;
  sightLabel: string;
  bookBtn: string;
  bookDone: string;
  tiers: HallTier[];
  celloTitle: string;
  celloBody: string;
  hornTitle: string;
  hornBody: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, IndigoCopy> = {
  fa: {
    brand: "سمفونیا نوکتورن",
    ctaNav: "رزرو صندلی تالار",
    seasonTag: "SEASON 2026/27 · GRAND ACOUSTIC HALL",
    heroTitle: "معماریِ طنین در شبِ نیلیِ فیلارمونیک.",
    heroSub:
      "فصل جدید ارکستر سمفونیک با ۹۶ نوازنده زیر سقف موج‌دار آکوستیک و زمان طنین کالیبره‌شدهٔ ۲.۰۵ ثانیه.",
    heroCta: "انتخاب صندلی روی نقشهٔ آکوستیک",
    hallHeading: "نقشهٔ آکوستیک تالار و انتخاب جایگاه",
    hallSub: "روی هر یک از ۴ بخش تالار کلیک کنید تا زمان طنین RT60، دید صحنه و قیمت بلیت نمایش داده شود.",
    stageLabel: "صحنهٔ ارکستر (STAGE)",
    rtLabel: "زمان طنین RT60",
    sightLabel: "زاویه دید",
    bookBtn: "رزرو ۲ صندلی در این بخش",
    bookDone: "دو صندلی انتخابی شما در تالار فیلارمونیک رزرو شد.",
    tiers: [
      {
        id: "orchestra",
        name: "همکف ارکستر (Parterre)",
        rt60: "1.95 s",
        priceEur: 145,
        sightline: "مستقیم · ردیف ۶ تا ۱۲",
        note: "بیشترین شفافیت سازهای زهی و تماس نزدیک با رهبر ارکستر.",
      },
      {
        id: "loge",
        name: "لژ مرکزی آکوستیک",
        rt60: "2.08 s",
        priceEur: 210,
        sightline: "تعادل طلایی تالار",
        note: "بهترین نقطهٔ مهندسی صوتی تالار برای شنیدن هم‌زمان بادی‌های برنجی و ویلنسل.",
      },
      {
        id: "choral",
        name: "تراس پشت صحنه (Choir)",
        rt60: "1.88 s",
        priceEur: 115,
        sightline: "روبه‌روی رهبر ارکستر",
        note: "دید منحصربه‌فرد به چهره و حرکات رهبر ارکستر در لحظهٔ اجرا.",
      },
      {
        id: "balcony",
        name: "بالکن آسمان نیلی",
        rt60: "2.22 s",
        priceEur: 85,
        sightline: "پانورامای کامل سقف",
        note: "غوطه‌وری کامل در هارمونی تالار با طنین گرم و گستردهٔ سمفونیک.",
      },
    ],
    celloTitle: "ویلنسل سولو — سیم‌های مسین در سکوت نیلی",
    celloBody:
      "اجرای کنسرتوهای شوستاکوویچ و باخ توسط سولیست‌های برگزیدهٔ اروپا بدون کوچک‌ترین تقویت الکترونیکی.",
    hornTitle: "بادی‌های برنجی و معماری چوب خمیده",
    hornBody:
      "سه هزار پنل چوب افرا با انحنای پارامتریک، امواج صوتی را بی‌نقص در سراسر تالار پخش می‌کنند.",
    footerLeft: "سمفونیا نوکتورن · تالار بزرگ فیلارمونیک",
    footerRight: "پالت نیلی پروس (#0D132B)، نقره‌ای مرواریدی و مس گرم (#E07A5F)",
  },
  en: {
    brand: "Sinfonia Nocturne",
    ctaNav: "Acoustic Seats",
    seasonTag: "SEASON 2026/27 · GRAND ACOUSTIC HALL",
    heroTitle: "Architecture of Resonance in Midnight Indigo.",
    heroSub:
      "A 96-piece philharmonic season performed beneath undulating acoustic timber vaults tuned to a golden 2.08-second reverberation.",
    heroCta: "Inspect Acoustic Seat Map",
    hallHeading: "Interactive Hall Acoustic & Seating Map",
    hallSub: "Select any terraced seating tier on the hall diagram to inspect calibrated RT60 acoustics and reserve seats.",
    stageLabel: "ORCHESTRA STAGE",
    rtLabel: "RT60 Reverb",
    sightLabel: "Sightline",
    bookBtn: "Reserve 2 Seats in Tier",
    bookDone: "Two seats held for Opening Gala — tickets ready in your concierge.",
    tiers: [
      {
        id: "orchestra",
        name: "Orchestra Parterre",
        rt60: "1.95 s",
        priceEur: 145,
        sightline: "Direct · Rows 6–12",
        note: "Intimate string articulation and immediate physical presence with the first violins.",
      },
      {
        id: "loge",
        name: "Grand Acoustic Loge",
        rt60: "2.08 s",
        priceEur: 210,
        sightline: "Golden Sweet Spot",
        note: "Acoustic engineers' reference tier balancing brass warmth and low cello resonance.",
      },
      {
        id: "choral",
        name: "Conductor's Terrace",
        rt60: "1.88 s",
        priceEur: 115,
        sightline: "Facing the Podium",
        note: "Rare perspective facing the conductor's gestures and full percussion array.",
      },
      {
        id: "balcony",
        name: "Indigo Sky Balcony",
        rt60: "2.22 s",
        priceEur: 85,
        sightline: "Full Vault Panorama",
        note: "Enveloping symphonic blend suspended directly beneath the sculptural acoustic waves.",
      },
    ],
    celloTitle: "Solo Cello — Copper Strings in Prussian Shadow",
    celloBody:
      "Unamplified chamber and concerto cycles capturing every bow hair whisper across 1,900 seats.",
    hornTitle: "Warm Brass Reflected by 3,000 Parametric Panels",
    hornBody:
      "Hand-milled maple baffles scatter high harmonics cleanly so brass crescendos glow without glare.",
    footerLeft: "Sinfonia Nocturne · Grand Philharmonic Concert Hall",
    footerRight: "Midnight Prussian Indigo (#0D132B), Pearl Silver & Copper (#E07A5F)",
  },
  ar: {
    brand: "سيمفونيا نوكتورن",
    ctaNav: "مقاعد القاعة",
    seasonTag: "SEASON 2026/27 · GRAND ACOUSTIC HALL",
    heroTitle: "عمارةُ الصدى في ليلِ الأوركسترا النيلي.",
    heroSub:
      "موسم أوركسترا من ٩٦ عازفاً تحت أمواج السقف الخشبي الصوتي بزمن صدى مضبوط عند ٢.٠٨ ثانية.",
    heroCta: "استكشف خريطة المقاعد الصوتية",
    hallHeading: "خريطة القاعة الصوتية وحجز المقاعد",
    hallSub: "اختر أي قطاع على مخطط القاعة لمشاهدة زمن الصدى RT60 وزاوية الرؤية وسعر التذكرة.",
    stageLabel: "مسرح الأوركسترا",
    rtLabel: "زمن الصدى RT60",
    sightLabel: "زاوية الرؤية",
    bookBtn: "احجز مقعدين في هذا القطاع",
    bookDone: "تم حجز مقعدين لك في ليلة الافتتاح بنجاح.",
    tiers: [
      {
        id: "orchestra",
        name: "أرضية الأوركسترا",
        rt60: "1.95 s",
        priceEur: 145,
        sightline: "مباشر · الصفوف ٦–١٢",
        note: "أعلى وضوح للآلات الوترية وقرب مباشر من المسرح.",
      },
      {
        id: "loge",
        name: "المقصورة الصوتية المركزية",
        rt60: "2.08 s",
        priceEur: 210,
        sightline: "النقطة الذهبية",
        note: "أفضل توازن صوتي في القاعة بين النحاسيات والتشيلو العميق.",
      },
      {
        id: "choral",
        name: "شرفة ما خلف المسرح",
        rt60: "1.88 s",
        priceEur: 115,
        sightline: "مقابلة لقائد الأوركسترا",
        note: "رؤية استثنائية لحركات المايسترو وتفاصيل العزف الجماعي.",
      },
      {
        id: "balcony",
        name: "شرفة السماء النيلية",
        rt60: "2.22 s",
        priceEur: 85,
        sightline: "بانوراما كاملة للسقف",
        note: "انغماس سيمفوني واسع تحت الموجات الخشبية المعمارية.",
      },
    ],
    celloTitle: "تشيلو منفرد — أوتار نحاسية في ظلال النيلي",
    celloBody:
      "عروض موسيقية نقية بلا مكبّرات صوت إلكترونية توصل همس القوس لكل مقعد.",
    hornTitle: "الآلات النحاسية و٣٬٠٠٠ لوح خشبي بارامتري",
    hornBody:
      "أخشاب قيقب منحنية توزّع الموجات الصوتية بدفء وتوازن فائق في أرجاء القاعة.",
    footerLeft: "سيمفونيا نوكتورن · قاعة الأوركسترا الفيلهارمونية",
    footerRight: "النيلي البروسي (#0D132B) والفضي اللؤلؤي والنحاسي (#E07A5F)",
  },
};

export function IndigoOrchestraView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = VANGUARD_EDITIONS["indigo-orchestra"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [tierIdx, setTierIdx] = useState(1);
  const [booked, setBooked] = useState(false);

  const tier = copy.tiers[tierIdx] ?? copy.tiers[1];
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-indigo-orchestra min-h-screen bg-[#0d132b] font-sans-body text-[#e5e9f5]"
    >
      <TopNav
        brand={copy.brand}
        world="indigo-orchestra"
        ctaLabel={copy.ctaNav}
        ctaHref="#acoustic-hall"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. PRUSSIAN INDIGO & COPPER CONCERT HALL HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#0a0f24]">
        <img
          src={resolveAssetUrl("/art/indigo-orchestra/indigo-hero.webp")}
          alt={copy.brand}
          data-parallax="7"
          className="absolute inset-0 h-[112%] w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,19,43,0.68) 0%, rgba(13,19,43,0.18) 45%, rgba(13,19,43,0.96) 100%)",
          }}
        />

        <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-end px-5 pb-14 pt-32 text-center sm:px-8 sm:pb-20">
          <span dir="ltr" data-hero-stagger className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#818cf8]/40 bg-[#0d132b]/70 px-4 py-1.5 font-mono-telemetry text-[11px] tracking-widest text-[#c7d2fe] backdrop-blur-md">
            <Music className="h-3.5 w-3.5 text-[#e07a5f]" />
            <span>{copy.seasonTag}</span>
          </span>
          <h1
            data-hero-stagger
            className="font-serif-editorial display-leading max-w-4xl text-[clamp(2.6rem,6.2vw,5.6rem)] font-semibold text-white"
          >
            {copy.heroTitle}
          </h1>
          <p data-hero-stagger className="mt-4 max-w-2xl text-sm leading-relaxed text-[#cfd6ec] sm:text-base">
            {copy.heroSub}
          </p>
          <div data-hero-stagger className="mt-8">
            <a
              href="#acoustic-hall"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#e07a5f] px-7 py-3.5 text-xs font-bold text-[#0d132b] transition hover:bg-white active:scale-[0.97]"
            >
              <span>{copy.heroCta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE SVG ACOUSTIC HALL SEATING DIAGRAM */}
      <section id="acoustic-hall" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-10 max-w-2xl space-y-2">
          <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-white sm:text-5xl">
            {copy.hallHeading}
          </h2>
          <p className="text-sm text-[#aeb7d4]">{copy.hallSub}</p>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Interactive Curved Vineyard-Style Concert Hall SVG */}
          <div className="rounded-[28px] border border-[#818cf8]/25 bg-[#111938] p-5 sm:p-8 lg:col-span-7">
            <svg viewBox="0 0 540 320" className="h-auto w-full">
              {/* Choir behind stage (index 2) */}
              <path
                d="M 165 62 Q 270 22 375 62 L 352 94 Q 270 66 188 94 Z"
                onClick={() => {
                  setTierIdx(2);
                  setBooked(false);
                }}
                className="cursor-pointer transition-all"
                fill={tierIdx === 2 ? "#e07a5f" : "rgba(129,140,248,0.18)"}
                stroke={tierIdx === 2 ? "#ffffff" : "rgba(129,140,248,0.45)"}
                strokeWidth="1.5"
              />
              {/* Circular Orchestra Stage */}
              <ellipse
                cx="270"
                cy="128"
                rx="84"
                ry="34"
                fill="rgba(224,122,95,0.22)"
                stroke="#e07a5f"
                strokeWidth="2"
              />
              <text
                x="270"
                y="132"
                textAnchor="middle"
                fill="#f6d5cb"
                fontSize="11"
                fontWeight="600"
              >
                {copy.stageLabel}
              </text>

              {/* Parterre Orchestra (index 0) */}
              <path
                d="M 155 162 Q 270 202 385 162 L 415 212 Q 270 264 125 212 Z"
                onClick={() => {
                  setTierIdx(0);
                  setBooked(false);
                }}
                className="cursor-pointer transition-all"
                fill={tierIdx === 0 ? "#e07a5f" : "rgba(129,140,248,0.22)"}
                stroke={tierIdx === 0 ? "#ffffff" : "rgba(129,140,248,0.5)"}
                strokeWidth="1.5"
              />

              {/* Grand Acoustic Loge (index 1) */}
              <path
                d="M 105 224 Q 270 282 435 224 L 460 262 Q 270 322 80 262 Z"
                onClick={() => {
                  setTierIdx(1);
                  setBooked(false);
                }}
                className="cursor-pointer transition-all"
                fill={tierIdx === 1 ? "#e07a5f" : "rgba(129,140,248,0.26)"}
                stroke={tierIdx === 1 ? "#ffffff" : "rgba(129,140,248,0.55)"}
                strokeWidth="1.5"
              />

              {/* Indigo Sky Balcony Side Wings (index 3) */}
              <path
                d="M 54 118 Q 74 176 96 218 L 136 196 Q 116 158 104 114 Z"
                onClick={() => {
                  setTierIdx(3);
                  setBooked(false);
                }}
                className="cursor-pointer transition-all"
                fill={tierIdx === 3 ? "#e07a5f" : "rgba(129,140,248,0.16)"}
                stroke={tierIdx === 3 ? "#ffffff" : "rgba(129,140,248,0.45)"}
                strokeWidth="1.5"
              />
              <path
                d="M 486 118 Q 466 176 444 218 L 404 196 Q 424 158 436 114 Z"
                onClick={() => {
                  setTierIdx(3);
                  setBooked(false);
                }}
                className="cursor-pointer transition-all"
                fill={tierIdx === 3 ? "#e07a5f" : "rgba(129,140,248,0.16)"}
                stroke={tierIdx === 3 ? "#ffffff" : "rgba(129,140,248,0.45)"}
                strokeWidth="1.5"
              />
            </svg>

            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {copy.tiers.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTierIdx(idx);
                    setBooked(false);
                  }}
                  className={cn(
                    "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                    idx === tierIdx
                      ? "border-[#e07a5f] bg-[#e07a5f] text-[#0d132b] font-bold"
                      : "border-white/16 text-[#cbd3ec] hover:border-white/45",
                  )}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>

          {/* Active Acoustic Tier Card */}
          <div className="flex flex-col justify-between rounded-[28px] border border-[#e07a5f]/30 bg-[#131c3d] p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-5">
              <div className="flex items-baseline justify-between gap-4 border-b border-white/12 pb-4">
                <h3 className="font-serif-editorial text-2xl font-semibold text-white sm:text-3xl">
                  {tier.name}
                </h3>
                <span dir="ltr" className="font-mono-telemetry text-xl font-bold text-[#e07a5f]">
                  €{tier.priceEur}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-black/20 p-3.5">
                  <p className="text-[11px] text-[#9ea9cc]">{copy.rtLabel}</p>
                  <p dir="ltr" className="mt-1 font-mono-telemetry text-lg font-bold text-[#818cf8]">
                    {tier.rt60}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/20 p-3.5">
                  <p className="text-[11px] text-[#9ea9cc]">{copy.sightLabel}</p>
                  <p className="mt-1 text-xs font-semibold text-white">{tier.sightline}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#d3daf0]">{tier.note}</p>
            </div>

            <div className="mt-8">
              {booked ? (
                <div className="flex items-center gap-2.5 rounded-2xl border border-[#e07a5f]/45 bg-[#e07a5f]/15 p-4 text-xs font-medium text-white">
                  <Check className="h-4 w-4 shrink-0 text-[#e07a5f]" />
                  <span>{copy.bookDone}</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setBooked(true)}
                  className="w-full cursor-pointer rounded-2xl bg-[#e07a5f] py-4 text-xs font-bold text-[#0d132b] transition hover:bg-white active:scale-[0.98]"
                >
                  {copy.bookBtn} (<span dir="ltr">€{tier.priceEur * 2}</span>)
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CELLO & FRENCH HORN MACRO DIPTYCH */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <article className="overflow-hidden rounded-[28px] border border-white/12 bg-[#111938]">
            <img
              src={resolveAssetUrl("/art/indigo-orchestra/indigo-cello.webp")}
              alt={copy.celloTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-serif-editorial text-2xl font-semibold text-white">
                {copy.celloTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#bac3e0]">{copy.celloBody}</p>
            </div>
          </article>

          <article className="overflow-hidden rounded-[28px] border border-white/12 bg-[#111938]">
            <img
              src={resolveAssetUrl("/art/indigo-orchestra/indigo-horn.webp")}
              alt={copy.hornTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-serif-editorial text-2xl font-semibold text-white">
                {copy.hornTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#bac3e0]">{copy.hornBody}</p>
            </div>
          </article>
        </div>
      </section>

      <footer className="border-t border-white/12 px-5 py-8 text-xs text-[#8f99bc] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
