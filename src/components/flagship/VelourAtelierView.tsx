"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Plus, X } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { FLAGSHIP_EDITIONS } from "@/i18n/flagshipMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import {
  FilmGrainOverlay,
  useFlagshipScroll,
} from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface RiteItem {
  num: string;
  title: string;
  brief: string;
  detail: string;
  plate: string;
}

interface VelourCopy {
  brand: string;
  ctaNav: string;
  topMetaCenter: string;
  topRegister: string;
  statementDark: string;
  statementMuted: string;
  passBadge: string;
  passTitle: string;
  passNote: string;
  passBtn: string;
  passModalTitle: string;
  passModalBody: string;
  passEmailPlaceholder: string;
  passConfirmBtn: string;
  passSuccess: string;
  ticker: string[];
  devotionDark: string;
  devotionMuted: string;
  philoCol1Title: string;
  philoCol1Body: string;
  philoCol2Title: string;
  philoCol2Body: string;
  exhibitionTag: string;
  exhibitionTitle: string;
  exhibitionDates: string;
  exhibitionCity: string;
  exhibitionCta: string;
  ritesHeadingDark: string;
  ritesHeadingMuted: string;
  rites: RiteItem[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, VelourCopy> = {
  fa: {
    brand: "مِزون وِلور®",
    ctaNav: "رزرو دعوت‌نامه",
    topMetaCenter: "کلکتیو مد آوانگارد و آرشیو چاپی — صرفاً با دعوت‌نامه",
    topRegister: "REGISTER NO. 00417",
    statementDark: "قراردادهای کهنه دربارهٔ آن‌چه مد باید باشد را",
    statementMuted: "برای همیشه به چالش بکش.",
    passBadge: "Velour®",
    passTitle: "رزرو کارت ورود",
    passNote: "شماره‌گذاری‌شده · نمایشگاه زمستان ۲۶/۲۷",
    passBtn: "درخواست کارت",
    passModalTitle: "ثبت درخواست دعوت‌نامهٔ خصوصی",
    passModalBody: "نام یا ایمیل خود را برای دریافت شمارهٔ ثبت آرشیو و زمان بازدید خصوصی وارد کنید.",
    passEmailPlaceholder: "name@studio.com",
    passConfirmBtn: "صدور شمارهٔ ثبت",
    passSuccess: "شمارهٔ ثبت #00418 برای شما رزرو شد.",
    ticker: [
      "فصل ۲۶/۲۷",
      "MAISONVELOUR.COM",
      "@MAISONVELOUR",
      "نمایشگاه خصوصی تهران · پاریس · دبی",
    ],
    devotionDark: "وفاداری به فرم، تنها ترندی است که از هر فصل",
    devotionMuted: "و هر کلکسیون جان سالم به در می‌برد.",
    philoCol1Title: "اصل ۰۱ — پرهیز از شلوغی",
    philoCol1Body:
      "ما کالای فصلی تولید نمی‌کنیم؛ هر قطعه مثل یک مجسمهٔ پوشیدنی در تیراژ محدود ۵۰ نسخه با شناسنامهٔ چاپی ثبت می‌شود.",
    philoCol2Title: "اصل ۰۲ — نور و بافت واقعی",
    philoCol2Body:
      "مخمل زمردی، ابریشم خام و فلز برس‌خورده؛ بدون روتوش اغراق‌آمیز و با گرین فیلم قطع متوسط هاسلبلاد.",
    exhibitionTag: "(نمایشگاه زمستان)",
    exhibitionTitle: "فضای هنر معاصر وِلور",
    exhibitionDates: "17 DEC 26 — 24 JAN 27",
    exhibitionCity: "گالری مرکزی · تالار شماره ۴",
    exhibitionCta: "درخواست ورود به نمایشگاه",
    ritesHeadingDark: "سه آیین برای پیوستن",
    ritesHeadingMuted: "به حلقهٔ درونی ما.",
    rites: [
      {
        num: "(01)",
        title: "اعلام حضور",
        brief: "ثبت نام در دفتر کل آرشیو فصل ۲۶/۲۷",
        detail: "هر عضو با یک کد چهاررقمی منحصربه‌فرد در دفتر چاپی مزون وِلور ثبت می‌شود و به پیش‌نمایش خصوصی دسترسی می‌یابد.",
        plate: "/art/velour-atelier/initiate-rite.webp",
      },
      {
        num: "(02)",
        title: "حضور در تالار",
        brief: "بازدید خصوصی از ۴۸ قطعهٔ کوتور در نور طبیعی",
        detail: "نمایشگاه بدون عکاسی عمومی برگزار می‌شود تا بافت پارچه‌ها، کلاه‌خودهای جواهرنشان و دوخت دست از نزدیک لمس شود.",
        plate: "/art/velour-atelier/look-pink.webp",
      },
      {
        num: "(03)",
        title: "شماره‌گذاری شدن",
        brief: "دریافت کارت فلزی و شناسنامهٔ کلکسیون",
        detail: "اعضای تأییدشده نسخهٔ شماره‌دار مجلهٔ چاپی و حق اولویت برای سفارش‌های اختصاصی آتلیه را دریافت می‌کنند.",
        plate: "/art/velour-atelier/hero-portrait.webp",
      },
    ],
    footerLeft: "مِزون وِلور® · نشریهٔ زنده و خانهٔ مد آوانگارد",
    footerRight: "طراحی گرافیکی با الهام از Culture of Society® در Dribbble",
  },
  en: {
    brand: "Maison Velour®",
    ctaNav: "Reserve Pass",
    topMetaCenter: "AVANT-GARDE COUTURE COLLECTIVE — BY INVITATION ONLY",
    topRegister: "REGISTER NO. 00417",
    statementDark: "Challenge conventional perceptions of",
    statementMuted: "what fashion should be.",
    passBadge: "Velour®",
    passTitle: "RESERVE A PASS",
    passNote: "Numbered Edition · Season 26/27 Archive",
    passBtn: "Request Entry",
    passModalTitle: "Private Archive Pass Request",
    passModalBody: "Enter your studio address to reserve a numbered print pass for the winter salon.",
    passEmailPlaceholder: "name@studio.com",
    passConfirmBtn: "Issue Register Number",
    passSuccess: "Register No. 00418 has been reserved for your visit.",
    ticker: [
      "SEASON 26/27",
      "MAISONVELOUR.COM",
      "@MAISONVELOUR",
      "TEHRAN · PARIS · DUBAI SALON",
    ],
    devotionDark: "Devotion is the only trend that outlasts®",
    devotionMuted: "every drop, every season.",
    philoCol1Title: "Rule No. 01 — Archival Permanence",
    philoCol1Body:
      "We reject disposable cycles. Each sculptural silhouette is cut in strictly numbered editions of fifty with hand-stamped linen certificates.",
    philoCol2Title: "Rule No. 02 — Tactile Medium Format",
    philoCol2Body:
      "Emerald silk velvet, raw plaster daylight, and brushed silver hardware captured on medium-format film with unhurried precision.",
    exhibitionTag: "(THE INNER CIRCLE)",
    exhibitionTitle: "The Contemporary Art Space",
    exhibitionDates: "17 DEC 26 — 24 JAN 27",
    exhibitionCity: "Pavilion IV · Private Salon",
    exhibitionCta: "Request Entry",
    ritesHeadingDark: "Three rites to become®",
    ritesHeadingMuted: "one of us.",
    rites: [
      {
        num: "(01)",
        title: "Declare",
        brief: "Register your dossier inside the Season 26/27 ledger",
        detail: "Every initiate is assigned a permanent five-digit archive number granting private previews ahead of public lookbook release.",
        plate: "/art/velour-atelier/initiate-rite.webp",
      },
      {
        num: "(02)",
        title: "Attend",
        brief: "Walk the daylight salon across forty-eight couture plates",
        detail: "Held without flash photography so visitors experience embroidered velvet weight, hand-beaded headpieces, and architectural tailoring.",
        plate: "/art/velour-atelier/look-pink.webp",
      },
      {
        num: "(03)",
        title: "Be Numbered",
        brief: "Receive the brushed-brass archive key and print codex",
        detail: "Numbered initiates receive our annual risograph print zine and priority atelier fittings across Tehran, Paris, and Dubai.",
        plate: "/art/velour-atelier/hero-portrait.webp",
      },
    ],
    footerLeft: "Maison Velour® · Swiss Print-Zine Couture Collective",
    footerRight: "Art-directed after Dribbble's Culture of Society®",
  },
  ar: {
    brand: "دار فيلور®",
    ctaNav: "احجز بطاقة",
    topMetaCenter: "تجمّع الأزياء الطليعية والأرشيف المطبوع — بدعوة خاصة فقط",
    topRegister: "REGISTER NO. 00417",
    statementDark: "تحدَّ التصوّرات التقليدية حول ما",
    statementMuted: "ينبغي أن تكون عليه الأزياء.",
    passBadge: "Velour®",
    passTitle: "احجز بطاقة الدخول",
    passNote: "إصدار مرقّم · معرض موسم ٢٦/٢٧",
    passBtn: "طلب دعوة",
    passModalTitle: "طلب بطاقة الدخول الخاصة",
    passModalBody: "أدخل بريدك الإلكتروني لحجز رقم تسجيل أرشيفي وموعد زيارة الصالون الخاص.",
    passEmailPlaceholder: "name@studio.com",
    passConfirmBtn: "إصدار رقم التسجيل",
    passSuccess: "تم حجز رقم التسجيل #00418 لزيارتك.",
    ticker: [
      "موسم ٢٦/٢٧",
      "MAISONVELOUR.COM",
      "@MAISONVELOUR",
      "صالون طهران · باريس · دبي",
    ],
    devotionDark: "الإخلاص للشكل هو الصيحة الوحيدة التي تبقى®",
    devotionMuted: "بعد كل إصدار وكل موسم.",
    philoCol1Title: "القاعدة ٠١ — ديمومة الأرشيف",
    philoCol1Body:
      "لا ننتج أزياء عابرة؛ كل قطعة نحتية تُفصَّل بإصدار محدود من خمسين نسخة مرقّمة بشهادة مطبوعة.",
    philoCol2Title: "القاعدة ٠٢ — ملمس الفيلم الحقيقي",
    philoCol2Body:
      "مخمل زمردي وحرير مصقول وفضة مصقولة تُصوَّر بضوء نهاري طبيعي وحبيبات فيلم متوسطة القطع.",
    exhibitionTag: "(الدائرة الداخلية)",
    exhibitionTitle: "فضاء الفن المعاصر",
    exhibitionDates: "17 DEC 26 — 24 JAN 27",
    exhibitionCity: "الجناح الرابع · صالون خاص",
    exhibitionCta: "اطلب الدخول الآن",
    ritesHeadingDark: "ثلاثة طقوس لتصبح®",
    ritesHeadingMuted: "واحداً منّا.",
    rites: [
      {
        num: "(01)",
        title: "أعلن الحضور",
        brief: "تسجيل ملفك في سجل أرشيف موسم ٢٦/٢٧",
        detail: "يحصل كل منتسب على رقم أرشيفي دائم يتيح المعاينة الخاصة قبل الإطلاق العام.",
        plate: "/art/velour-atelier/initiate-rite.webp",
      },
      {
        num: "(02)",
        title: "احضر الصالون",
        brief: "جولة خاصة بين ٤٨ قطعة كوتور في ضوء النهار",
        detail: "يُقام المعرض بهدوء تام لتأمل التطريز اليدوي وثقل المخمل والقصّات المعمارية عن قرب.",
        plate: "/art/velour-atelier/look-pink.webp",
      },
      {
        num: "(03)",
        title: "احصل على رقمك",
        brief: "استلام البطاقة المعدنية والمجلة المطبوعة",
        detail: "يتلقى الأعضاء المرقّمون المجلة السنوية المطبوعة وأولوية التفصيل الخاص في الأتيليه.",
        plate: "/art/velour-atelier/hero-portrait.webp",
      },
    ],
    footerLeft: "دار فيلور® · أزياء طليعية وشبكة سويسرية مطبوعة",
    footerRight: "مستوحى من عمل Culture of Society® على Dribbble",
  },
};

export function VelourAtelierView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = FLAGSHIP_EDITIONS["velour-atelier"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [activeRite, setActiveRite] = useState(0);
  const [passOpen, setPassOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [reserved, setReserved] = useState(false);

  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-velour-atelier min-h-screen bg-[#faf8ee] font-sans-body text-[#1a1a18]"
    >
      <FilmGrainOverlay opacity={0.032} />

      <TopNav
        brand={copy.brand}
        world="velour-atelier"
        ctaLabel={copy.ctaNav}
        ctaHref="#rites"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. ARCHITECTURAL 3-COLUMN PRINT-ZINE TOP RAIL + FULL-WIDTH STUDIO PORTRAIT */}
      <section className="pt-20 sm:pt-24">
        <div className="mx-auto max-w-[1440px] border-x border-[#1a1a18]/18">
          {/* Hairline-divided 3-column print masthead */}
          <div className="grid grid-cols-1 divide-y divide-[#1a1a18]/18 border-y border-[#1a1a18]/18 sm:grid-cols-12 sm:divide-x sm:divide-y-0">
            <div className="flex items-center justify-between px-5 py-4 sm:col-span-3">
              <span className="font-display-marine text-base font-bold tracking-tight">
                {copy.brand}
              </span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#d29efb] font-mono-telemetry text-[11px] font-bold text-[#1a1a18]">
                ®
              </span>
            </div>
            <div className="flex items-center justify-center px-5 py-4 text-center font-mono-telemetry text-[11px] tracking-wider text-[#4c4b44] sm:col-span-6">
              {copy.topMetaCenter}
            </div>
            <div className="flex items-center justify-between px-5 py-4 font-mono-telemetry text-[11px] tracking-wider text-[#1a1a18] sm:col-span-3 sm:justify-end">
              <span dir="ltr">{copy.topRegister}</span>
            </div>
          </div>

          {/* Full-Bleed Medium-Format Couture Portrait */}
          <div className="relative overflow-hidden border-b border-[#1a1a18]/18 bg-[#e9e4d5]">
            <img
              src={resolveAssetUrl("/art/velour-atelier/hero-portrait.webp")}
              alt={copy.brand}
              data-parallax="6"
              className="aspect-[16/9] max-h-[48vh] w-full object-cover object-[50%_26%] sm:max-h-[50vh]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#faf8ee] via-[#faf8ee]/20 to-transparent" />
          </div>

          {/* 4-Column Visible Hairline Grid Statement + Centered Tick-Ruler + Floating Pass Card */}
          <div className="relative grid grid-cols-1 divide-y divide-[#1a1a18]/14 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Oversized Dual-Tone Statement */}
            <div className="relative px-6 py-8 sm:px-10 sm:py-10 lg:col-span-8">
              <h1
                data-hero-stagger
                className="font-display-marine marine-leading text-[clamp(2rem,4.6vw,4.2rem)] font-bold tracking-[-0.03em]"
              >
                <span className="text-[#1a1a18]">{copy.statementDark} </span>
                <span className="text-[#b8b5a7]">{copy.statementMuted}</span>
              </h1>

              {/* Architectural horizontal ruler ticks */}
              <div
                aria-hidden="true"
                className="mt-8 flex items-end justify-between border-b border-[#1a1a18]/22 pb-2"
              >
                {Array.from({ length: 29 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={cn(
                      "w-[1px] bg-[#1a1a18]/35",
                      idx % 7 === 0 ? "h-5 bg-[#858057]" : idx % 2 === 0 ? "h-3" : "h-1.5",
                    )}
                  />
                ))}
              </div>
            </div>

            {/* Floating Editorial Pass Card (Culture of Society® signature) */}
            <div className="relative flex items-center justify-center bg-[#f4f1e4] p-6 sm:p-8 lg:col-span-4">
              <div
                data-hero-stagger
                className="w-full max-w-xs border border-[#1a1a18] bg-[#faf8ee] p-5 shadow-[8px_8px_0_rgba(26,26,24,0.1)] lg:-mt-20"
              >
                <div className="flex items-center justify-between border-b border-[#1a1a18]/18 pb-3">
                  <span className="font-display-marine text-lg font-bold">
                    {copy.passBadge}
                  </span>
                  <span className="rounded-full bg-[#d29efb] px-2.5 py-0.5 font-mono-telemetry text-[10px] font-bold text-[#1a1a18]">
                    PASS 26/27
                  </span>
                </div>

                {/* Tactile textured marble-print swatch band */}
                <div
                  aria-hidden="true"
                  className="my-4 h-24 w-full border border-[#1a1a18]/18"
                  style={{
                    background:
                      "radial-gradient(circle at 24% 35%, #eccfd6 0%, transparent 48%), radial-gradient(circle at 78% 65%, #8ec0db 0%, transparent 50%), linear-gradient(125deg, #232320 0%, #858057 48%, #d29efb 100%)",
                  }}
                />

                <p className="font-display-marine text-base font-bold text-[#1a1a18]">
                  {copy.passTitle}
                </p>
                <p className="mt-1 text-xs text-[#5e5c52]">{copy.passNote}</p>

                <button
                  type="button"
                  onClick={() => {
                    setReserved(false);
                    setPassOpen(true);
                  }}
                  className="mt-4 inline-flex w-full cursor-pointer items-center justify-between border border-[#1a1a18] bg-[#858057] px-4 py-2.5 text-xs font-semibold text-[#faf8ee] transition hover:bg-[#1a1a18] active:scale-[0.98]"
                >
                  <span>{copy.passBtn}</span>
                  <ArrowIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FULL-BLEED OLIVE KINETIC TICKER BAR */}
      <div className="overflow-hidden border-y border-[#1a1a18] bg-[#858057] py-3.5 text-[#faf8ee]">
        <div className="animate-marquee items-center gap-12">
          {[...copy.ticker, ...copy.ticker, ...copy.ticker].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-12 whitespace-nowrap font-mono-telemetry text-xs font-medium tracking-[0.2em]"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#eccfd6]">
                +
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. ASYMMETRIC BLUSH PORTRAIT + OVERLAPPING STACKED STATEMENT + PHILOSOPHY GRID */}
      <section className="mx-auto max-w-[1440px] border-x border-[#1a1a18]/18">
        <div className="grid grid-cols-1 divide-y divide-[#1a1a18]/18 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Portrait Cell */}
          <div className="p-6 sm:p-10 lg:col-span-5">
            <div className="overflow-hidden border border-[#1a1a18]/18 bg-[#f1ede0]">
              <img
                src={resolveAssetUrl("/art/velour-atelier/look-pink.webp")}
                alt={copy.brand}
                data-reveal-img
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>

          {/* Overlapping Stacked Editorial Quote + 2-Column Rules */}
          <div className="flex flex-col justify-between p-6 sm:p-12 lg:col-span-7">
            <div className="relative">
              <div className="mb-6 flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#eccfd6] font-mono-telemetry text-sm font-bold text-[#1a1a18]">
                  26
                </span>
                <Plus className="h-9 w-9 stroke-[1.25] text-[#858057]" />
              </div>

              <h2 className="font-display-marine marine-leading text-[clamp(2rem,4.6vw,4.3rem)] font-bold tracking-[-0.03em]">
                <span className="text-[#1a1a18]">{copy.devotionDark} </span>
                <span className="text-[#e2bcc6]">{copy.devotionMuted}</span>
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#1a1a18]/18 pt-8 sm:grid-cols-2">
              <div className="space-y-2.5">
                <h3 className="font-mono-telemetry text-xs font-semibold tracking-wider text-[#858057]">
                  {copy.philoCol1Title}
                </h3>
                <p className="text-sm leading-relaxed text-[#45443e]">
                  {copy.philoCol1Body}
                </p>
              </div>
              <div className="space-y-2.5">
                <h3 className="font-mono-telemetry text-xs font-semibold tracking-wider text-[#858057]">
                  {copy.philoCol2Title}
                </h3>
                <p className="text-sm leading-relaxed text-[#45443e]">
                  {copy.philoCol2Body}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 100% CONTRAST FLIP — DEEP CHARCOAL EXHIBITION SPLIT (#1E1E1B) */}
      <section className="border-y border-[#1a1a18] bg-[#1e1e1b] text-[#faf8ee]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="overflow-hidden lg:col-span-6">
            <img
              src={resolveAssetUrl("/art/velour-atelier/exhibition-dark.webp")}
              alt={copy.exhibitionTitle}
              data-reveal-img
              className="aspect-[4/5] h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-8 sm:p-14 lg:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <span className="font-mono-telemetry text-xs tracking-widest text-[#b8b5a7]">
                {copy.exhibitionTag}
              </span>
              {/* Powder Sky-Blue 4-Petal Geometric Clover Emblem */}
              <svg
                viewBox="0 0 64 64"
                className="h-12 w-12 shrink-0 text-[#8ec0db]"
                aria-hidden="true"
              >
                <circle cx="32" cy="18" r="14" fill="currentColor" />
                <circle cx="32" cy="46" r="14" fill="currentColor" />
                <circle cx="18" cy="32" r="14" fill="currentColor" />
                <circle cx="46" cy="32" r="14" fill="currentColor" />
                <circle cx="32" cy="32" r="7" fill="#1e1e1b" />
              </svg>
            </div>

            <div className="my-12 space-y-6">
              <h2 className="font-display-marine marine-leading text-[clamp(2.5rem,5.5vw,5rem)] font-bold tracking-[-0.03em] text-[#faf8ee]">
                {copy.exhibitionTitle}
              </h2>
              <div className="flex flex-wrap items-center gap-4 border-y border-white/15 py-4 font-mono-telemetry text-xs tracking-widest text-[#eccfd6]">
                <span dir="ltr">{copy.exhibitionDates}</span>
                <span className="opacity-40">/</span>
                <span>{copy.exhibitionCity}</span>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => {
                  setReserved(false);
                  setPassOpen(true);
                }}
                className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#858057] px-7 py-3.5 text-sm font-semibold text-[#faf8ee] transition hover:bg-[#faf8ee] hover:text-[#1e1e1b] active:scale-[0.97]"
              >
                <span>{copy.exhibitionCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CODEX / ONBOARDING RITES — Numbered Horizontal Accordion + Inset Portrait */}
      <section id="rites" className="mx-auto max-w-[1440px] border-x border-[#1a1a18]/18">
        <div className="border-b border-[#1a1a18]/18 px-6 py-14 sm:px-10 sm:py-20">
          <h2 className="font-display-marine marine-leading max-w-4xl text-[clamp(2.2rem,5vw,4.5rem)] font-bold tracking-[-0.03em]">
            <span className="text-[#1a1a18]">{copy.ritesHeadingDark} </span>
            <span className="text-[#b8b5a7]">{copy.ritesHeadingMuted}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="divide-y divide-[#1a1a18]/18 lg:col-span-8">
            {copy.rites.map((rite, idx) => {
              const active = idx === activeRite;
              return (
                <button
                  key={rite.num}
                  type="button"
                  onClick={() => setActiveRite(idx)}
                  className={cn(
                    "block w-full cursor-pointer px-6 py-7 text-start transition-colors duration-200 sm:px-10 sm:py-9",
                    active
                      ? "bg-[#1e1e1b] text-[#faf8ee]"
                      : "bg-[#faf8ee] text-[#1a1a18] hover:bg-[#f2efe1]",
                  )}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        dir="ltr"
                        className={cn(
                          "font-mono-telemetry text-sm font-semibold",
                          active ? "text-[#d29efb]" : "text-[#858057]",
                        )}
                      >
                        {rite.num}
                      </span>
                      <span className="font-display-marine text-2xl font-bold sm:text-4xl">
                        {rite.title}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "text-xs sm:text-sm",
                        active ? "text-[#faf8ee]/75" : "text-[#5f5d53]",
                      )}
                    >
                      {rite.brief}
                    </span>
                  </div>
                  {active && (
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#faf8ee]/82">
                      {rite.detail}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-center border-t border-[#1a1a18]/18 bg-[#f3f0e2] p-6 sm:p-10 lg:col-span-4 lg:border-s lg:border-t-0">
            <div className="w-full max-w-sm overflow-hidden border border-[#1a1a18]/22 bg-[#e8e4d4]">
              <img
                src={resolveAssetUrl(copy.rites[activeRite].plate)}
                alt={copy.rites[activeRite].title}
                className="aspect-[3/4] w-full object-cover transition-opacity duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#1a1a18]/18 bg-[#faf8ee] px-6 py-8 text-xs text-[#5d5b51] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>

      {/* Private Pass Modal */}
      {passOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md border-2 border-[#1a1a18] bg-[#faf8ee] p-6 text-[#1a1a18] shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display-marine text-2xl font-bold">
                {copy.passModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setPassOpen(false)}
                aria-label="Close"
                className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[#1a1a18]/25 hover:bg-[#1a1a18] hover:text-[#faf8ee]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#4f4d44]">
              {copy.passModalBody}
            </p>

            {reserved ? (
              <div className="mt-6 flex items-center gap-3 border border-[#858057] bg-[#858057]/12 p-4 text-sm font-medium text-[#1a1a18]">
                <Check className="h-5 w-5 shrink-0 text-[#858057]" />
                <span>{copy.passSuccess}</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setReserved(true);
                }}
                className="mt-6 space-y-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={copy.passEmailPlaceholder}
                  dir="ltr"
                  className="w-full border border-[#1a1a18]/35 bg-white px-4 py-3 text-sm text-[#1a1a18] placeholder:text-[#8c897e]"
                />
                <button
                  type="submit"
                  className="w-full cursor-pointer bg-[#1a1a18] px-4 py-3 text-xs font-semibold text-[#faf8ee] transition hover:bg-[#858057]"
                >
                  {copy.passConfirmBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
