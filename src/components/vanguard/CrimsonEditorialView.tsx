"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, BookOpen, Check } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { VANGUARD_EDITIONS } from "@/i18n/vanguardMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import {
  FilmGrainOverlay,
  useFlagshipScroll,
} from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface MagazineIssue {
  num: string;
  season: string;
  title: string;
  leadEssay: string;
  pages: string;
  cover: string;
  excerpt: string;
}

interface CrimsonCopy {
  brand: string;
  masthead: string;
  ctaNav: string;
  metaLeft: string;
  metaCenter: string;
  metaRight: string;
  heroTitle: string;
  heroSub: string;
  archiveHeading: string;
  archiveSub: string;
  issues: MagazineIssue[];
  subHeading: string;
  tiers: Array<{ id: string; name: string; price: string; detail: string }>;
  subBtn: string;
  subDone: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, CrimsonCopy> = {
  fa: {
    brand: "ورو پرس",
    masthead: "ورو پرس",
    ctaNav: "اشتراک چاپی",
    metaLeft: "شماره ۴۲ · پاییز و زمستان ۲۰۲۶",
    metaCenter: "نشریهٔ مستقل معماری، مد و فرهنگ بصری",
    metaRight: "چاپ افست · ۲۸۰ صفحه",
    heroTitle: "کاغذِ زنده، جوهرِ شنگرفی و عکاسیِ بدون عجله.",
    heroSub:
      "فصلنامهٔ دوزبانهٔ چاپی که روی کاغذ کتان ۱۱۰ گرمی منتشر می‌شود؛ با پرونده‌های مفصل دربارهٔ معماری، سینمای مستقل و استودیوهای طراحی.",
    archiveHeading: "ورق‌زن زندهٔ آرشیو شماره‌ها",
    archiveSub: "بین ۳ شمارهٔ برگزیده جابه‌جا شوید تا جلد اختصاصی و چکیدۀ پروندهٔ اصلی هر شماره نمایش داده شود.",
    issues: [
      {
        num: "ISSUE 42",
        season: "پاییز ۲۰۲۶",
        title: "فرمِ سرخ — مجسمه‌سازی در مد و معماری",
        leadEssay: "گفت‌وگوی ۲۴ صفحه‌ای دربارهٔ بازگشت رنگ خالص شنگرفی در طراحی معاصر",
        pages: "280 pp",
        cover: "/art/crimson-editorial/crimson-hero.webp",
        excerpt: "چگونه پالت سرخ شنگرفی و سیاه جوهر پس از یک دهه مینیمالیسم خنثی، دوباره فضای گالری‌ها و صحنهٔ مد را تسخیر کرد.",
      },
      {
        num: "ISSUE 41",
        season: "تابستان ۲۰۲۶",
        title: "توکیو زیر باران — عکس‌های ۳۵ میلی‌متری شب",
        leadEssay: "پروندهٔ تصویری خیابان‌های بتنی و سکوت نئون در شرق آسیا",
        pages: "264 pp",
        cover: "/art/crimson-editorial/crimson-tokyo.webp",
        excerpt: "عکاسی سیاه‌وسپید با فیلم آنالوگ از گذرگاه‌های بارانی و معماری شبانهٔ متابولیست توکیو.",
      },
      {
        num: "ISSUE 40",
        season: "بهار ۲۰۲۶",
        title: "سایه روی گچِ سپید — مطالعهٔ نور",
        leadEssay: "یادداشت‌هایی از کارگاه‌های مجسمه‌سازی ایتالیا و ژاپن",
        pages: "248 pp",
        cover: "/art/crimson-editorial/crimson-sculpture.webp",
        excerpt: "وقتی هیچ رنگی در کار نیست و تنها زاویهٔ خورشید روی گچ خام، کل ترکیب‌بندی را می‌سازد.",
      },
    ],
    subHeading: "انتخاب نسخهٔ چاپی سالانه",
    tiers: [
      { id: "single", name: "تک‌شمارهٔ چاپی #42", price: "€28", detail: "چاپ افست روی کاغذ کتان بدون پوشش + ارسال بین‌المللی" },
      { id: "annual", name: "اشتراک سالانه (۴ شماره)", price: "€96", detail: "تمام ۴ فصلنامه + دسترسی کامل به آرشیو دیجیتال" },
      { id: "collector", name: "جعبهٔ کلکسیونی پارچه‌ای", price: "€185", detail: "۴ شماره با جلد کتان شنگرفی و پرینت امضاشدهٔ عکاسی" },
    ],
    subBtn: "ثبت اشتراک نسخهٔ انتخابی",
    subDone: "سفارش نسخهٔ چاپی شما در انتشارات وِرو پِرِس ثبت شد.",
    footerLeft: "وِرو پِرِس · فصلنامهٔ مستقل فرهنگ بصری",
    footerRight: "پالت سرخ شنگرفی (#E1261C) و کاغذ کرم مطبوعاتی",
  },
  en: {
    brand: "Verve Press",
    masthead: "VERVE PRESS",
    ctaNav: "Print Edition",
    metaLeft: "ISSUE NO. 42 · AUTUMN / WINTER 2026",
    metaCenter: "INDEPENDENT JOURNAL OF ARCHITECTURE, FASHION & VISUAL CULTURE",
    metaRight: "OFFSET PRINT · 280 PAGES",
    heroTitle: "Uncoated Paper, Vermilion Ink & Slow Photography.",
    heroSub:
      "A quarterly print monograph bound on 110gsm archival stock—dedicated to long-form architectural essays, monochrome photojournalism, and studio portraiture.",
    archiveHeading: "Interactive Back-Issue Cover Archive",
    archiveSub: "Switch between three collector issues to preview cover photography and lead editorial essays.",
    issues: [
      {
        num: "ISSUE 42",
        season: "Autumn 2026",
        title: "Scarlet Structure — Sculpture in Couture",
        leadEssay: "A 24-page monograph on the bold return of pure vermilion across contemporary design",
        pages: "280 pp",
        cover: "/art/crimson-editorial/crimson-hero.webp",
        excerpt: "After a decade of safe neutral palettes, vermilion wool, stark cream plaster, and architectural silhouettes reclaim visual authority.",
      },
      {
        num: "ISSUE 41",
        season: "Summer 2026",
        title: "Tokyo in Rain — 35mm Monochrome Nocturnes",
        leadEssay: "Forty silver-gelatin plates exploring rain-slicked brutalist overpasses at midnight",
        pages: "264 pp",
        cover: "/art/crimson-editorial/crimson-tokyo.webp",
        excerpt: "Shot strictly on push-processed monochrome film across Shinjuku walkways and concrete skybridges.",
      },
      {
        num: "ISSUE 40",
        season: "Spring 2026",
        title: "Shadow on Raw Plaster — Light Reliefs",
        leadEssay: "Field notes from sculptural workshops in Milan, Zurich, and Kyoto",
        pages: "248 pp",
        cover: "/art/crimson-editorial/crimson-sculpture.webp",
        excerpt: "When pigment disappears entirely and solar geometry carves sharp diagonal architecture across chalk walls.",
      },
    ],
    subHeading: "Print Editions & Collector Slipcase",
    tiers: [
      { id: "single", name: "Single Issue No. 42", price: "€28", detail: "280-page offset edition on uncoated cream stock" },
      { id: "annual", name: "Annual Subscription (4 Issues)", price: "€96", detail: "Four quarterly volumes plus complete digital essay archive" },
      { id: "collector", name: "Vermilion Linen Slipcase", price: "€185", detail: "Numbered clothbound box with signed archival photo print" },
    ],
    subBtn: "Subscribe to Selected Edition",
    subDone: "Print reservation logged — your first issue dispatches from our press room.",
    footerLeft: "Verve Press · Independent Visual Culture Journal",
    footerRight: "Editorial Vermilion (#E1261C) & Warm Newsprint (#F3EFE6)",
  },
  ar: {
    brand: "فيرف برس",
    masthead: "فيرف برس",
    ctaNav: "الاشتراك المطبوع",
    metaLeft: "العدد ٤٢ · خريف وشتاء ٢٠٢٦",
    metaCenter: "مجلة مستقلة للعمارة والأزياء والثقافة البصرية",
    metaRight: "طباعة أوفست · ٢٨٠ صفحة",
    heroTitle: "ورقٌ حيّ، حبرٌ قرمزي وتصويرٌ متأنٍ.",
    heroSub:
      "فصلية مطبوعة فاخرة على ورق كتان ١١٠ غرام؛ مخصّصة لملفات العمارة والأزياء والتصوير الفوتوغرافي المستقل.",
    archiveHeading: "متصفّح أرشيف الأعداد المصوّرة",
    archiveSub: "بدّل بين ثلاثة أعداد لاستعراض الغلاف وملخص المقال الافتتاحي.",
    issues: [
      {
        num: "ISSUE 42",
        season: "خريف ٢٠٢٦",
        title: "الشكل القرمزي — النحت في الأزياء",
        leadEssay: "ملف من ٢٤ صفحة حول عودة الأحمر القرمزي الجريء للتصميم المعاصر",
        pages: "280 pp",
        cover: "/art/crimson-editorial/crimson-hero.webp",
        excerpt: "كيف استعاد الأحمر القرمزي والأسود الحبري الصدارة في صالات العرض والأزياء المعمارية.",
      },
      {
        num: "ISSUE 41",
        season: "صيف ٢٠٢٦",
        title: "طوكيو تحت المطر — لقطات ٣٥ مم ليلية",
        leadEssay: "أربعون لوحة أحادية اللون للشوارع الخرسانية تحت المطر",
        pages: "264 pp",
        cover: "/art/crimson-editorial/crimson-tokyo.webp",
        excerpt: "تصوير فيلم تماثلي يوثق الصمت والانعكاسات المطرية فوق الجسور الحضرية.",
      },
      {
        num: "ISSUE 40",
        season: "ربيع ٢٠٢٦",
        title: "الظل فوق الجص الأبيض — دراسة الضوء",
        leadEssay: "ملاحظات من ورش النحت المعماري في ميلان وكيوتو",
        pages: "248 pp",
        cover: "/art/crimson-editorial/crimson-sculpture.webp",
        excerpt: "عندما ينسحب اللون ليصبح زاوية الشمس على الجص الخام هي البطل الوحيد.",
      },
    ],
    subHeading: "اختر باقة النسخة المطبوعة",
    tiers: [
      { id: "single", name: "العدد المفرد رقم ٤٢", price: "€28", detail: "طباعة أوفست فاخرة ٢٨٠ صفحة على ورق طبيعي" },
      { id: "annual", name: "اشتراك سنوي (٤ أعداد)", price: "€96", detail: "جميع الأعداد الفصلية مع الأرشيف الرقمي الكامل" },
      { id: "collector", name: "علبة القماش القرمزية للتحصيل", price: "€185", detail: "علبة مرقّمة مع صورة فوتوغرافية مطبوعة وموقّعة" },
    ],
    subBtn: "تأكيد الاشتراك المطبوع",
    subDone: "تم تسجيل اشتراكك — تُشحن النسخة المطبوعة مباشرة من مطبعتنا.",
    footerLeft: "فيرف برس · مجلة الثقافة البصرية المستقلة",
    footerRight: "لوحة الأحمر القرمزي (#E1261C) وورق الطباعة الدافئ",
  },
};

export function CrimsonEditorialView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = VANGUARD_EDITIONS["crimson-editorial"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [issueIdx, setIssueIdx] = useState(0);
  const [tierIdx, setTierIdx] = useState(1);
  const [subscribed, setSubscribed] = useState(false);

  const issue = copy.issues[issueIdx] ?? copy.issues[0];
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-crimson-editorial min-h-screen bg-[#f3efe6] font-sans-body text-[#111111]"
    >
      <FilmGrainOverlay opacity={0.036} />

      <TopNav
        brand={copy.brand}
        world="crimson-editorial"
        ctaLabel={copy.ctaNav}
        ctaHref="#subscribe"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. MONUMENTAL VERMILION PRINT MAGAZINE MASTHEAD & ISSUE 42 COVER */}
      <section className="mx-auto max-w-[1440px] px-4 pb-16 pt-20 sm:px-8 sm:pt-24">
        <div className="border-y-2 border-[#111111] py-3">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono-telemetry text-[11px] font-semibold tracking-wider text-[#111111]/75">
            <span>{copy.metaLeft}</span>
            <span className="hidden md:inline">{copy.metaCenter}</span>
            <span>{copy.metaRight}</span>
          </div>
          <h1
            data-hero-stagger
            className={cn(
              "mt-3 text-center font-serif-editorial font-bold text-[#e1261c]",
              dir === "rtl"
                ? "pb-3 text-[clamp(3.2rem,9.2vw,8.2rem)] leading-[1.16] tracking-normal"
                : "pb-1 text-[clamp(3.2rem,11vw,10.5rem)] leading-[0.92] tracking-[-0.04em]",
            )}
          >
            {copy.masthead}
          </h1>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 border-b border-[#111111]/25 pb-12 lg:grid-cols-12">
          <div className="overflow-hidden border border-[#111111] bg-[#e9e3d7] lg:col-span-8">
            <img
              src={resolveAssetUrl("/art/crimson-editorial/crimson-hero.webp")}
              alt={copy.brand}
              data-parallax="5"
              className="aspect-[16/10] max-h-[60vh] w-full object-cover"
            />
          </div>

          <div data-hero-stagger className="flex flex-col justify-between space-y-6 lg:col-span-4">
            <div className="space-y-4">
              <span dir="ltr" className="inline-block bg-[#e1261c] px-2.5 py-1 font-mono-telemetry text-[11px] font-bold text-white">
                COVER STORY · NO. 42
              </span>
              <h2 className="font-serif-editorial display-leading text-3xl font-bold text-[#111111] sm:text-4xl">
                {copy.heroTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#3d3a34]">{copy.heroSub}</p>
            </div>

            <a
              href="#issue-archive"
              className="inline-flex w-full items-center justify-between border-2 border-[#111111] bg-[#111111] px-5 py-3.5 text-xs font-bold text-[#f3efe6] transition hover:border-[#e1261c] hover:bg-[#e1261c]"
            >
              <span>{copy.archiveHeading}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE 3-ISSUE ARCHIVE FLIPPER */}
      <section id="issue-archive" className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <h2 className="font-serif-editorial text-3xl font-bold text-[#111111] sm:text-5xl">
              {copy.archiveHeading}
            </h2>
            <p className="text-sm text-[#4e4a43]">{copy.archiveSub}</p>
          </div>
          <div className="flex gap-2">
            {copy.issues.map((it, idx) => (
              <button
                key={it.num}
                type="button"
                onClick={() => setIssueIdx(idx)}
                dir="ltr"
                className={cn(
                  "cursor-pointer border px-4 py-2 font-mono-telemetry text-xs font-bold transition",
                  idx === issueIdx
                    ? "border-[#e1261c] bg-[#e1261c] text-white"
                    : "border-[#111111]/30 bg-transparent text-[#111111] hover:border-[#111111]",
                )}
              >
                {it.num}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 border-2 border-[#111111] bg-[#faf7f0] p-5 sm:p-10 lg:grid-cols-12">
          <div className="overflow-hidden border border-[#111111] lg:col-span-6">
            <img
              src={resolveAssetUrl(issue.cover)}
              alt={issue.title}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[#111111]/20 pb-3 font-mono-telemetry text-xs">
              <span dir="ltr" className="font-bold text-[#e1261c]">
                {issue.num} · {issue.pages}
              </span>
              <span>{issue.season}</span>
            </div>
            <h3 className="font-serif-editorial display-leading text-3xl font-bold text-[#111111] sm:text-4xl">
              {issue.title}
            </h3>
            <p className="text-sm font-semibold text-[#e1261c]">{issue.leadEssay}</p>
            <p className="text-sm leading-relaxed text-[#3e3b35] sm:text-base">{issue.excerpt}</p>
            <div className="inline-flex items-center gap-2 border-t border-[#111111]/15 pt-4 font-mono-telemetry text-xs text-[#59554d]">
              <BookOpen className="h-4 w-4 text-[#e1261c]" />
              <span dir="ltr">ISBN 978-3-982610-42-8 · SMYTH-SEWN</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRINT SUBSCRIPTION TIERS */}
      <section id="subscribe" className="bg-[#111111] px-4 py-20 text-[#f3efe6] sm:px-8 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-serif-editorial text-3xl font-bold sm:text-5xl">
            {copy.subHeading}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {copy.tiers.map((t, idx) => {
              const active = idx === tierIdx;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTierIdx(idx);
                    setSubscribed(false);
                  }}
                  className={cn(
                    "cursor-pointer border p-6 text-start transition-all",
                    active
                      ? "border-[#e1261c] bg-[#e1261c] text-white"
                      : "border-white/20 bg-[#191919] text-[#f3efe6] hover:border-white/55",
                  )}
                >
                  <p dir="ltr" className="font-mono-telemetry text-2xl font-bold">
                    {t.price}
                  </p>
                  <h3 className="mt-3 font-serif-editorial text-xl font-bold">{t.name}</h3>
                  <p className={cn("mt-2 text-xs leading-relaxed", active ? "text-white/90" : "text-white/65")}>
                    {t.detail}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            {subscribed ? (
              <div className="inline-flex items-center gap-2.5 border border-[#e1261c] bg-[#e1261c]/18 px-6 py-3.5 text-xs font-semibold text-white">
                <Check className="h-4 w-4 text-[#ff6b63]" />
                <span>{copy.subDone}</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSubscribed(true)}
                className="cursor-pointer bg-[#f3efe6] px-8 py-4 text-xs font-bold text-[#111111] transition hover:bg-[#e1261c] hover:text-white active:scale-[0.97]"
              >
                {copy.subBtn}
              </button>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#111111]/20 bg-[#f3efe6] px-5 py-8 text-xs text-[#545049] sm:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
