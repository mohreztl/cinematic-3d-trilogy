"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Plus, Sun } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { VANGUARD_EDITIONS } from "@/i18n/vanguardMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface HarvestItem {
  id: string;
  name: string;
  detail: string;
  priceEur: number;
  tag: string;
}

interface TerraCopy {
  brand: string;
  ctaNav: string;
  eyebrow: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  crateHeading: string;
  crateSub: string;
  totalLabel: string;
  orderBtn: string;
  orderDone: string;
  items: HarvestItem[];
  harvestTitle: string;
  harvestBody: string;
  coastTitle: string;
  coastBody: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, TerraCopy> = {
  fa: {
    brand: "کاسا سوله",
    ctaNav: "جعبهٔ برداشت",
    eyebrow: "سواحل آفتابی مدیترانه · برداشت اکتبر",
    heroTitle: "خاکِ تراکوتا، زیتونِ طلایی و آبیِ اژه.",
    heroSub:
      "روغن زیتون فرابکر سردفشرده از باغ‌های ۳۰۰ ساله و ظروف سفالی لعاب‌دار دست‌ساز؛ ساخته‌شده زیر آفتاب گرم مدیترانه.",
    heroCta: "چیدمان جعبهٔ برداشت اختصاصی",
    crateHeading: "سازندهٔ زندهٔ جعبهٔ هدیهٔ برداشت",
    crateSub: "محصولات دلخواه خود را به جعبهٔ چوبی زیتون اضافه یا کم کنید تا جمع کل آنی محاسبه شود.",
    totalLabel: "جمع جعبهٔ سفارشی شما",
    orderBtn: "ثبت سفارش جعبهٔ کاسا سوله",
    orderDone: "جعبهٔ برداشت شما با بسته‌بندی کتان و مهر موم ثبت شد.",
    items: [
      { id: "oil-early", name: "روغن زیتون برداشت زودهنگام", detail: "500 ml · اسیدیته ۰.۱۴٪ · طعم علف تازه و فلفل", priceEur: 48, tag: "تازه فشرده" },
      { id: "oil-orange", name: "عصارهٔ پرتقال خونی و رزماری", detail: "250 ml · پرس هم‌زمان زیتون و پوست مرکبات سیسیل", priceEur: 36, tag: "فصلی" },
      { id: "amphora", name: "تُنگ سرامیکی لعاب آبی کوبالت", detail: "ساخت دست چرخ سفالگری · ضدنور برای نگهداری روغن", priceEur: 92, tag: "دست‌ساز" },
      { id: "salt", name: "نمک دریایی ورقه‌ای و انجیر خشک", detail: "برداشت دستی از تالاب‌های نمک ساحلی", priceEur: 24, tag: "آتلیه" },
    ],
    harvestTitle: "سفرهٔ آفتابی — از باغ تا میز در ۴ ساعت",
    harvestBody:
      "زیتون‌های سبز پیش از رسیدن کامل دست‌چین و ظرف چهار ساعت در دمای ۲۲ درجه پرس سرد می‌شوند تا پلی‌فنول زنده حفظ شود.",
    coastTitle: "سرامیک‌های پخته‌شده در کورهٔ هیزمی کنار دریا",
    coastBody:
      "هر ظرف با خاک رس سرخ مدیترانه شکل می‌گیرد و با لعاب آبی اژه و سفید آهکی نقاشی دستی می‌شود.",
    footerLeft: "کاسا سوله · آتلیهٔ روغن زیتون و سرامیک مدیترانه",
    footerRight: "پالت تراکوتا (#C85A32)، آهک گرم و آبی کبالتی (#1B4D89)",
  },
  en: {
    brand: "Casa Solé",
    ctaNav: "Harvest Crate",
    eyebrow: "MEDITERRANEAN COAST · OCTOBER HARVEST",
    heroTitle: "Sun-Baked Terracotta, Liquid Gold & Aegean Blue.",
    heroSub:
      "Cold-pressed extra-virgin olive oil from 300-year coastal groves paired with hand-thrown cobalt and raw clay ceramics.",
    heroCta: "Build Your Harvest Crate",
    crateHeading: "Interactive Olive & Ceramic Crate Builder",
    crateSub: "Toggle small-batch pantry oils and hand-painted vessels to compose a custom linen-wrapped gift crate.",
    totalLabel: "Your Custom Crate Total",
    orderBtn: "Reserve Harvest Crate",
    orderDone: "Your linen-wrapped Casa Solé crate has been reserved for dispatch.",
    items: [
      { id: "oil-early", name: "Early Harvest First Press", detail: "500 ml · 0.14% acidity · green tomato leaf & pepper finish", priceEur: 48, tag: "First Press" },
      { id: "oil-orange", name: "Blood Orange & Wild Rosemary", detail: "250 ml · stone-crushed whole olives & Sicilian citrus", priceEur: 36, tag: "Seasonal" },
      { id: "amphora", name: "Cobalt-Glazed Ceramic Carafe", detail: "Wheel-thrown stoneware protecting living polyphenols from UV", priceEur: 92, tag: "Hand-Thrown" },
      { id: "salt", name: "Flaky Sea Salt & Sun Figs", detail: "Hand-raked coastal salt crystals paired with orchard figs", priceEur: 24, tag: "Pantry" },
    ],
    harvestTitle: "From Branch to Cold Mill Within Four Hours",
    harvestBody:
      "Green olives are hand-harvested at dawn and cold-extracted at 22°C before afternoon heat ever touches the fruit.",
    coastTitle: "Wood-Fired Clay Painted in Aegean Cobalt",
    coastBody:
      "Every vessel is thrown from iron-rich terracotta clay and brushed by hand with luminous Mediterranean mineral glazes.",
    footerLeft: "Casa Solé · Mediterranean Olive Oil & Ceramic Atelier",
    footerRight: "Sun-Baked Terracotta (#C85A32), Limewash & Aegean Cobalt",
  },
  ar: {
    brand: "كاسا سوليه",
    ctaNav: "صندوق الحصاد",
    eyebrow: "ساحل المتوسط · حصاد أكتوبر",
    heroTitle: "تيراكوتا مشمسة، زيتٌ ذهبي وأزرقُ إيجة.",
    heroSub:
      "زيت زيتون بكر ممتاز معصور على البارد من بساتين معمرة وأوانٍ خزفية مرسومة يدوياً تحت شمس المتوسط.",
    heroCta: "كوّن صندوق الحصاد الخاص بك",
    crateHeading: "منشئ صندوق هدايا الزيت والخزف",
    crateSub: "أضف أو أزل المنتجات الحرفية لتشكيل صندوقك الخشبي المغلّف بالكتان.",
    totalLabel: "إجمالي صندوقك المخصص",
    orderBtn: "اطلب صندوق كاسا سوليه",
    orderDone: "تم تسجيل طلب صندوقك المغلّف بالكتان بنجاح.",
    items: [
      { id: "oil-early", name: "زيت زيتون القطفة المبكرة", detail: "500 ml · حموضة 0.14% · نكهة عشبية فلفلية نضرة", priceEur: 48, tag: "عصرة أولى" },
      { id: "oil-orange", name: "زيت البرتقال الأحمر وإكليل الجبل", detail: "250 ml · معصور مع قشر الحمضيات الطازجة", priceEur: 36, tag: "موسمي" },
      { id: "amphora", name: "إبريق خزفي مطلي بأزرق الكوبالت", detail: "مشغول يدوياً لحماية الزيت من الضوء", priceEur: 92, tag: "يدوي الصنع" },
      { id: "salt", name: "ملح بحري قشري وتين مجفف بالشمس", detail: "مجموع يدوياً من الملاحات الساحلية", priceEur: 24, tag: "مونة الدار" },
    ],
    harvestTitle: "من الشجرة إلى المعصرة خلال أربع ساعات",
    harvestBody:
      "تُقطف الثمار الخضراء فجراً وتُعصر باردة على ٢٢ درجة للحفاظ على مضادات الأكسدة الحية.",
    coastTitle: "فخّار مشوي على الحطب بلمسة الكوبالت المتوسطي",
    coastBody:
      "كل قطعة تُشكّل من طين التيراكوتا الغني وتُزخرف بفرشاة يدوية بألوان البحر الأبيض.",
    footerLeft: "كاسا سوليه · أتيليه زيت الزيتون والخزف المتوسطي",
    footerRight: "تيراكوتا مشمسة (#C85A32) وجير دافئ وأزرق إيجة",
  },
};

export function TerracottaMedView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = VANGUARD_EDITIONS["terracotta-med"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [selected, setSelected] = useState<string[]>(["oil-early", "amphora"]);
  const [ordered, setOrdered] = useState(false);

  const toggleItem = (id: string) => {
    setOrdered(false);
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const totalEur = copy.items
    .filter((it) => selected.includes(it.id))
    .reduce((sum, it) => sum + it.priceEur, 0);

  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-terracotta-med min-h-screen bg-[#faf5ec] font-sans-body text-[#2b1a14]"
    >
      <TopNav
        brand={copy.brand}
        world="terracotta-med"
        ctaLabel={copy.ctaNav}
        ctaHref="#harvest-crate"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. SUN-DRENCHED ARCHED MEDITERRANEAN HERO */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 sm:pt-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div data-hero-stagger className="space-y-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#c85a32]/12 px-4 py-1.5 text-xs font-semibold text-[#c85a32]">
              <Sun className="h-3.5 w-3.5" />
              <span>{copy.eyebrow}</span>
            </span>
            <h1 className="font-serif-editorial display-leading text-[clamp(2.5rem,5.5vw,4.9rem)] font-bold text-[#2b1a14]">
              {copy.heroTitle}
            </h1>
            <p className="max-w-lg text-sm leading-relaxed text-[#5c4338] sm:text-base">
              {copy.heroSub}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#harvest-crate"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#c85a32] px-7 py-3.5 text-xs font-bold text-[#faf5ec] transition hover:bg-[#1b4d89] active:scale-[0.97]"
              >
                <span>{copy.heroCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1b4d89] font-mono-telemetry text-[10px] font-bold text-white">
                26
              </span>
            </div>
          </div>

          {/* Signature Arched Architectural Portal Frame */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-t-[200px] border-2 border-[#c85a32]/30 bg-[#eedfcc] p-2.5 shadow-[0_28px_72px_rgba(200,90,50,0.18)]">
              <img
                src={resolveAssetUrl("/art/terracotta-med/terra-hero.webp")}
                alt={copy.brand}
                data-parallax="5"
                className="aspect-[16/11] w-full rounded-t-[192px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SUN-BAKED TERRACOTTA BAND — INTERACTIVE HARVEST CRATE BUILDER */}
      <section id="harvest-crate" className="bg-[#c85a32] px-5 py-20 text-[#faf5ec] sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl space-y-2.5">
            <h2 className="font-serif-editorial display-leading text-3xl font-bold sm:text-5xl">
              {copy.crateHeading}
            </h2>
            <p className="text-sm text-[#fce9df]">{copy.crateSub}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {copy.items.map((it) => {
              const picked = selected.includes(it.id);
              return (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => toggleItem(it.id)}
                  className={cn(
                    "flex cursor-pointer items-start justify-between gap-4 rounded-3xl border-2 p-6 text-start transition-all active:scale-[0.98]",
                    picked
                      ? "border-[#faf5ec] bg-[#faf5ec] text-[#2b1a14] shadow-xl"
                      : "border-white/25 bg-[#b44d28] text-[#faf5ec] hover:border-white/60",
                  )}
                >
                  <div className="space-y-1.5">
                    <span
                      className={cn(
                        "inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                        picked
                          ? "bg-[#1b4d89] text-white"
                          : "bg-white/15 text-[#faf5ec]",
                      )}
                    >
                      {it.tag}
                    </span>
                    <h3 className="font-serif-editorial text-xl font-bold">{it.name}</h3>
                    <p className={cn("text-xs leading-relaxed", picked ? "text-[#5c4338]" : "text-[#fbe6db]")}>
                      {it.detail}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <span dir="ltr" className="font-mono-telemetry text-base font-bold">
                      €{it.priceEur}
                    </span>
                    <span
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full",
                        picked ? "bg-[#c85a32] text-white" : "border border-white/40 text-white",
                      )}
                    >
                      {picked ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Cobalt Summary Bar */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl bg-[#1b4d89] p-6 text-white shadow-xl sm:flex-row sm:px-8">
            <div>
              <p className="text-xs text-[#cde0f7]">{copy.totalLabel}</p>
              <p dir="ltr" className="mt-1 font-serif-editorial text-3xl font-bold">
                €{totalEur} · {selected.length} items
              </p>
            </div>
            {ordered ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3 text-xs font-semibold">
                <Check className="h-4 w-4 text-[#facc15]" />
                <span>{copy.orderDone}</span>
              </div>
            ) : (
              <button
                type="button"
                disabled={selected.length === 0}
                onClick={() => setOrdered(true)}
                className="cursor-pointer rounded-full bg-[#faf5ec] px-7 py-3.5 text-xs font-bold text-[#1b4d89] transition hover:bg-[#ffd599] disabled:opacity-45"
              >
                {copy.orderBtn}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 3. HARVEST TABLE & AEGEAN STEPS DIPTYCH */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <article className="overflow-hidden rounded-[28px] border border-[#c85a32]/20 bg-white">
            <img
              src={resolveAssetUrl("/art/terracotta-med/terra-harvest.webp")}
              alt={copy.harvestTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-serif-editorial text-2xl font-bold text-[#2b1a14]">
                {copy.harvestTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5c4338]">{copy.harvestBody}</p>
            </div>
          </article>

          <article className="overflow-hidden rounded-[28px] border border-[#1b4d89]/20 bg-white">
            <img
              src={resolveAssetUrl("/art/terracotta-med/terra-coast.webp")}
              alt={copy.coastTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-serif-editorial text-2xl font-bold text-[#1b4d89]">
                {copy.coastTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5c4338]">{copy.coastBody}</p>
            </div>
          </article>
        </div>
      </section>

      <footer className="border-t border-[#c85a32]/20 px-5 py-8 text-xs text-[#6e5245] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
