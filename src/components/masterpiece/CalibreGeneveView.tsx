"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Search } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { MASTERPIECE_EDITIONS } from "@/i18n/masterpieceMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface ComplicationItem {
  code: string;
  title: string;
  spec: string;
  detail: string;
}

interface CalibreCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  loupeBadge: string;
  loupeHint: string;
  loupeZoomTag: string;
  specs: Array<{ v: string; k: string }>;
  compHeading: string;
  complications: ComplicationItem[];
  caseTitle: string;
  caseBody: string;
  atelierTitle: string;
  atelierBody: string;
  reserveBtn: string;
  reserveDone: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, CalibreCopy> = {
  fa: {
    brand: "کالیبر ژنو",
    ctaNav: "درخواست نسخهٔ شماره‌دار",
    heroTitle: "توربیونِ اسکلتون، تراش‌خورده زیر ذره‌بینِ دست.",
    heroSub:
      "۳۱۲ قطعهٔ مکانیکی دست‌پرداز از طلای رزگلد ۱۸ عیار و پیچ‌های فولاد آبی‌شده؛ تولید سالانه تنها ۱۸ عدد در آتلیهٔ ژنو.",
    loupeBadge: "ذره‌بین اپتیکال ۲.۴× فعال",
    loupeHint: "نشانگر ماوس را روی موتور توربیون حرکت دهید تا چرخ‌دنده‌ها و پل‌های رزگلد را با بزرگ‌نمایی ۲.۴ برابر ببینید",
    loupeZoomTag: "2.4× OPTICAL LOUPE",
    specs: [
      { v: "312", k: "تعداد قطعات دست‌پرداز" },
      { v: "72 h", k: "ذخیرهٔ انرژی دو بشکه" },
      { v: "21,600", k: "ارتعاش در ساعت (3 Hz)" },
      { v: "3.9 mm", k: "ضخامت فوق‌باریک کالیبر" },
    ],
    compHeading: "کالبدشکافی چهار شاهکار مکانیکی",
    complications: [
      {
        code: "01",
        title: "قفسهٔ توربیون پرندهٔ تیتانیوم",
        spec: "0.29 g · 60s rotation",
        detail: "بدون پل بالایی و با وزن کمتر از سه‌دهم گرم برای حذف خطای جاذبه در تمامی زاویه‌ها.",
      },
      {
        code: "02",
        title: "پخ‌تراشی داخلیِ دست‌ساز (Anglage)",
        spec: "45° Mirror Bevel",
        detail: "هر ۶۸ گوشهٔ داخلی پل‌های رزگلد با چوب ژانتیان و خمیر الماس بیش از ۱۴۰ ساعت صیقل می‌خورد.",
      },
      {
        code: "03",
        title: "دو بشکهٔ هم‌گام با ذخیرهٔ ۷۲ ساعته",
        spec: "Twin Coaxial Barrels",
        detail: "تحویل گشتاور خطی و یکنواخت از ساعت اول تا آخرین دقیقهٔ ذخیرهٔ انرژی.",
      },
      {
        code: "04",
        title: "پیچ‌های فولادِ حرارت‌دیده تا ۲۹۰ درجه",
        spec: "Flame-Blued Steel",
        detail: "رنگ آبی عمیق هر پیچ بدون رنگ‌کاری و صرفاً با حرارت کنترل‌شده روی شعلهٔ برنجی به دست می‌آید.",
      },
    ],
    caseTitle: "قاب تیتانیوم برس‌خورده و صفحهٔ گیوشهٔ آنتراسیت",
    caseBody:
      "قطر ۳۹.۵ میلی‌متری با لبهٔ رزگلد صیقلی و بند چرم دست‌دوز، متعادل برای نشستن بی‌وزن روی مچ.",
    atelierTitle: "میز استادکار در ژنو — هر ساعت به نام یک سازنده",
    atelierBody:
      "یک ساعت‌ساز واحد از اولین پیچ تا تنظیم نهایی کرونومتر، مسئولیت کامل کالیبر شما را بر عهده دارد.",
    reserveBtn: "درخواست پروندهٔ نسخهٔ #07/18",
    reserveDone: "درخواست پروندهٔ کلکسیونی نسخه #07/18 در بوتیک ژنو ثبت شد.",
    footerLeft: "کالیبر ژنو · ساعت‌سازی مستقل سوئیس",
    footerRight: "طراحی گرافیکی با الهام از Audemars Piguet و F.P. Journe",
  },
  en: {
    brand: "Calibre Genève",
    ctaNav: "Numbered Edition",
    heroTitle: "Openworked Tourbillon, Hand-Beveled Under Glass.",
    heroSub:
      "Three hundred twelve hand-finished components in 18k rose gold and flame-blued steel—limited strictly to 18 timepieces per year.",
    loupeBadge: "Live 2.4× Optical Loupe",
    loupeHint: "Glide your cursor across the macro calibre below to inspect beveled rose-gold bridges and jewel bearings at 2.4× magnification",
    loupeZoomTag: "2.4× OPTICAL LOUPE",
    specs: [
      { v: "312", k: "Hand-finished components" },
      { v: "72 h", k: "Twin-barrel power reserve" },
      { v: "21,600", k: "Vibrations per hour (3 Hz)" },
      { v: "3.9 mm", k: "Ultra-thin movement height" },
    ],
    compHeading: "Four Pillars of Mechanical Craft",
    complications: [
      {
        code: "01",
        title: "Titanium Flying Tourbillon Cage",
        spec: "0.29 g · 60s rotation",
        detail: "Cantilevered without an upper bridge and weighing under three-tenths of a gram to neutralize gravity.",
      },
      {
        code: "02",
        title: "Hand-Burnished Interior Anglage",
        spec: "45° Mirror Bevel",
        detail: "Sixty-eight inward angles across the rose-gold mainplate polished for 140 hours using gentian wood.",
      },
      {
        code: "03",
        title: "Synchronized Twin Barrels",
        spec: "72h Constant Torque",
        detail: "Dual mainsprings deliver flat isochronism from full wind through the seventy-second hour.",
      },
      {
        code: "04",
        title: "290°C Flame-Blued Steel Screws",
        spec: "Thermal Cornflower Blue",
        detail: "Every micro-screw is tempered individually on brass shavings until exact violet-blue oxidation appears.",
      },
    ],
    caseTitle: "Brushed Titanium & Smoked Anthracite Guilloché",
    caseBody:
      "A poised 39.5 mm case framed by a satin rose-gold bezel and hand-stitched matte charcoal strap on volcanic basalt.",
    atelierTitle: "One Watchmaker, From First Bridge to Final Regulation",
    atelierBody:
      "Each numbered calibre is assembled, regulated, and signed by a single master horologist in our Geneva atelier.",
    reserveBtn: "Inquire for Piece #07/18",
    reserveDone: "Your dossier request for Numbered Piece #07/18 has been logged in Geneva.",
    footerLeft: "Calibre Genève · Independent Swiss Haute Horlogerie",
    footerRight: "Art-directed after Audemars Piguet & F.P. Journe",
  },
  ar: {
    brand: "كاليبر جنيف",
    ctaNav: "إصدار مرقّم",
    heroTitle: "توربيون مفرّغ مصقولٌ باليد تحت العدسة.",
    heroSub:
      "٣١٢ قطعة ميكانيكية مصقولة يدوياً من الذهب الوردي عيار ١٨ قيراطاً وبراغي فولاذ مزرّقة بالنار — ١٨ قطعة فقط سنوياً.",
    loupeBadge: "عدسة فحص بصرية 2.4× حيّة",
    loupeHint: "حرّك المؤشر فوق الحركة الميكانيكية بالأسفل لتكبير التروس وجسور الذهب الوردي بنسبة 2.4×",
    loupeZoomTag: "2.4× OPTICAL LOUPE",
    specs: [
      { v: "312", k: "قطعة ميكانيكية مصقولة يدوياً" },
      { v: "72 h", k: "احتياطي طاقة مزدوج" },
      { v: "21,600", k: "ذبذبة في الساعة (3 Hz)" },
      { v: "3.9 mm", k: "سماكة الحركة فائقة النحافة" },
    ],
    compHeading: "أربع ركائز في صناعة الساعات الرفيعة",
    complications: [
      {
        code: "01",
        title: "قفص التوربيون الطائر من التيتانيوم",
        spec: "0.29 g · 60s rotation",
        detail: "يزن أقل من 0.3 غرام دون جسر علوي لتقليل تأثير الجاذبية على دقة التوقيت.",
      },
      {
        code: "02",
        title: "شطف داخلي يدوي بزاوية ٤٥ درجة",
        spec: "45° Mirror Bevel",
        detail: "صقل ٦٨ زاوية داخلية في جسور الذهب الوردي لأكثر من ١٤٠ ساعة بأخشاب دقيقة.",
      },
      {
        code: "03",
        title: "برميلان متزامنان لطاقة ٧٢ ساعة",
        spec: "Twin Coaxial Barrels",
        detail: "توزيع عزم ثابت ومتجانس من الساعة الأولى حتى آخر دقيقة في الاحتياطي.",
      },
      {
        code: "04",
        title: "براغي فولاذ مزرّقة على ٢٩٠ درجة",
        spec: "Flame-Blued Steel",
        detail: "تُحمّى كل قطعة فوق برادة النحاس حتى تكتسب لونها الأزرق العميق الطبيعي.",
      },
    ],
    caseTitle: "علبة تيتانيوم مصقولة وميناء غيوشيه رمادي",
    caseBody:
      "قطر ٣٩.٥ مم بإطار ذهب وردي وسوار جلدي مخيط يدوياً لثبات متوازن على المعصم.",
    atelierTitle: "ساعاتي واحد لكل ساعة من البداية حتى الضبط",
    atelierBody:
      "يشرف خبير واحد في ورشة جنيف على تجميع وضبط وتوقيع كل كاليبر مرقّم.",
    reserveBtn: "استعلام عن القطعة #07/18",
    reserveDone: "تم تسجيل طلب ملف الاقتناء للقطعة #07/18 في بوتيك جنيف.",
    footerLeft: "كاليبر جنيف · صناعة الساعات السويسرية المستقلة",
    footerRight: "مستوحى من Audemars Piguet وF.P. Journe",
  },
};

export function CalibreGeneveView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = MASTERPIECE_EDITIONS["calibre-geneve"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [loupe, setLoupe] = useState({ active: false, x: 50, y: 50 });
  const [compIdx, setCompIdx] = useState(0);
  const [reserved, setReserved] = useState(false);

  const macroSrc = resolveAssetUrl("/art/calibre-geneve/calibre-macro.webp");
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-calibre-geneve min-h-screen bg-[#0a0a0c] font-sans-body text-[#f5efe8]"
    >
      <TopNav
        brand={copy.brand}
        world="calibre-geneve"
        ctaLabel={copy.ctaNav}
        ctaHref="#boutique"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. MACRO HOROLOGY HERO + INTERACTIVE 2.4x CURSOR OPTICAL LOUPE */}
      <section className="relative mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 sm:pt-24">
        <div className="grid grid-cols-1 items-end gap-6 pb-6 lg:grid-cols-12">
          <div data-hero-stagger className="space-y-3 lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d49b6a]/40 bg-[#d49b6a]/10 px-3.5 py-1 text-xs font-medium text-[#e7bd97]">
              <Search className="h-3.5 w-3.5" />
              <span>{copy.loupeBadge}</span>
            </span>
            <h1 className="font-serif-editorial display-leading text-[clamp(2rem,4vw,3.6rem)] font-semibold text-[#fbf7f2]">
              {copy.heroTitle}
            </h1>
          </div>
          <p data-hero-stagger className="text-sm leading-relaxed text-[#bdb4a8] lg:col-span-4">
            {copy.heroSub}
          </p>
        </div>

        {/* Interactive 2.4x Optical Loupe Inspection Stage */}
        <div
          onPointerEnter={() => setLoupe((l) => ({ ...l, active: true }))}
          onPointerLeave={() => setLoupe((l) => ({ ...l, active: false }))}
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            setLoupe({
              active: true,
              x: Math.max(4, Math.min(96, x)),
              y: Math.max(4, Math.min(96, y)),
            });
          }}
          className="relative aspect-[16/9] max-h-[60vh] w-full cursor-crosshair overflow-hidden rounded-[28px] border border-[#d49b6a]/30 bg-black shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
        >
          <img
            src={macroSrc}
            alt={copy.brand}
            className="h-full w-full object-cover"
          />

          {/* Floating instruction pill */}
          <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
            <span className="rounded-full border border-white/15 bg-black/68 px-4 py-1.5 text-xs text-[#e6ddd2] backdrop-blur-md">
              {copy.loupeHint}
            </span>
            <span
              dir="ltr"
              className="hidden rounded-full border border-[#d49b6a]/40 bg-black/70 px-3 py-1 font-mono-telemetry text-[11px] text-[#d49b6a] backdrop-blur-md sm:inline-block"
            >
              {copy.loupeZoomTag}
            </span>
          </div>

          {/* Cursor-Tracking 2.4x Optical Magnifier Glass Lens */}
          <div
            aria-hidden="true"
            style={{
              left: `${loupe.x}%`,
              top: `${loupe.y}%`,
              opacity: loupe.active ? 1 : 0,
              backgroundImage: `url(${macroSrc})`,
              backgroundSize: "240% 240%",
              backgroundPosition: `${loupe.x}% ${loupe.y}%`,
              transition: "opacity 180ms ease-out",
            }}
            className="pointer-events-none absolute z-30 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#e5b587] shadow-[0_0_0_6px_rgba(10,10,12,0.55),0_28px_60px_rgba(0,0,0,0.85),inset_0_0_24px_rgba(255,235,210,0.22)]"
          >
            <span className="absolute inset-x-0 bottom-3 text-center font-mono-telemetry text-[9px] tracking-widest text-[#f5d5b4] drop-shadow">
              2.4× CAL. 09
            </span>
          </div>
        </div>

        {/* 4 Precision Spec Counters */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {copy.specs.map((s) => (
            <div key={s.v} className="rounded-2xl border border-white/10 bg-[#121216] p-5">
              <p dir="ltr" className="font-serif-editorial text-3xl font-semibold text-[#d49b6a]">
                {s.v}
              </p>
              <p className="mt-1.5 text-xs text-[#b5ada2]">{s.k}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. FOUR MECHANICAL COMPLICATIONS EXPLORER */}
      <section className="border-y border-white/10 bg-[#101014] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fbf7f2] sm:text-5xl">
            {copy.compHeading}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.complications.map((c, idx) => {
              const active = idx === compIdx;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCompIdx(idx)}
                  className={cn(
                    "flex cursor-pointer flex-col justify-between rounded-2xl border p-6 text-start transition-all",
                    active
                      ? "border-[#d49b6a] bg-[#191614] shadow-[0_20px_48px_rgba(0,0,0,0.5)]"
                      : "border-white/10 bg-[#0b0b0e] hover:border-white/25",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span dir="ltr" className="font-mono-telemetry text-xs text-[#d49b6a]">
                        {c.code}
                      </span>
                      <span dir="ltr" className="font-mono-telemetry text-[10px] text-[#9b9389]">
                        {c.spec}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif-editorial text-xl font-semibold text-[#fbf7f2]">
                      {c.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-[#c6bdb2]">{c.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CASE & GENEVA ATELIER DIPTYCH */}
      <section id="boutique" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <article className="overflow-hidden rounded-[28px] border border-white/10 bg-[#111115]">
            <img
              src={resolveAssetUrl("/art/calibre-geneve/calibre-case.webp")}
              alt={copy.caseTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-serif-editorial text-2xl font-semibold text-[#fbf7f2]">
                {copy.caseTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#bdb4a8]">{copy.caseBody}</p>
            </div>
          </article>

          <article className="flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-[#111115]">
            <img
              src={resolveAssetUrl("/art/calibre-geneve/calibre-atelier.webp")}
              alt={copy.atelierTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="font-serif-editorial text-2xl font-semibold text-[#fbf7f2]">
                  {copy.atelierTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#bdb4a8]">{copy.atelierBody}</p>
              </div>
              <div className="mt-6">
                {reserved ? (
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#d49b6a]/50 bg-[#d49b6a]/14 px-5 py-3 text-xs font-medium text-[#f5efe8]">
                    <Check className="h-4 w-4 text-[#d49b6a]" />
                    <span>{copy.reserveDone}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setReserved(true)}
                    className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#d49b6a] px-6 py-3.5 text-xs font-semibold text-[#0a0a0c] transition hover:bg-[#fbf7f2] active:scale-[0.97]"
                  >
                    <span>{copy.reserveBtn}</span>
                    <ArrowIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </article>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-xs text-[#8e867c] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
