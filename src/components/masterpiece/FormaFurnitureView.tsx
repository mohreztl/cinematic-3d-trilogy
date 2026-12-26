"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { MASTERPIECE_EDITIONS } from "@/i18n/masterpieceMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface MaterialFinish {
  id: string;
  name: string;
  origin: string;
  swatchHex: string;
  priceEur: number;
  leadWeeks: string;
  note: string;
}

interface FormaCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  heroMeta: string;
  configHeading: string;
  configSub: string;
  labels: { origin: string; lead: string; price: string; dimensions: string };
  dimensionsVal: string;
  finishes: MaterialFinish[];
  chairTitle: string;
  chairBody: string;
  chairSpec: string;
  materialsTitle: string;
  materialsBody: string;
  requestBtn: string;
  requestDone: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, FormaCopy> = {
  fa: {
    brand: "استودیو فُرما",
    ctaNav: "کاتالوگ گالری",
    heroTitle: "حجمِ آرام، سنگِ رومی و سکوتِ گالری.",
    heroSub:
      "مبلمان معماری کلکسیونی ساخته‌شده در کارگاه‌های خانوادگی میلان؛ هر قطعه از تراورتن یکپارچه، بلوط دودی و پارچهٔ بوکلهٔ طبیعی تراش می‌خورد.",
    heroMeta: "میلان · سالن ۰۴ · تولید شماره‌دار",
    configHeading: "پیکربندی متریال و برگهٔ مشخصات",
    configSub: "متریال مورد نظر خود را برای کاناپه و میز مرکزی انتخاب کنید تا قیمت، خاستگاه و زمان ساخت کارگاه به‌روز شود.",
    labels: { origin: "خاستگاه متریال", lead: "زمان ساخت", price: "ارزش نسخهٔ شماره‌دار", dimensions: "ابعاد" },
    dimensionsVal: "320 × 118 × 72 cm",
    finishes: [
      {
        id: "travertine",
        name: "تراورتن صیقلی تیوولی",
        origin: "معدن تیوولی، ایتالیا",
        swatchHex: "#d8cfc2",
        priceEur: 14800,
        leadWeeks: "8 Weeks",
        note: "رگه‌های طبیعی پرنشده با پرداخت مات دست‌سای برای نمایش اصالت سنگ.",
      },
      {
        id: "boucle",
        name: "بوکلهٔ پشم عاجی دست‌بافت",
        origin: "بیلا، پیمونت ایتالیا",
        swatchHex: "#ede9e0",
        priceEur: 16200,
        leadWeeks: "10 Weeks",
        note: "الیاف پشم طبیعی بدون رنگ‌شیمیایی با بافت حجیم و تنفس‌پذیر.",
      },
      {
        id: "smoked-oak",
        name: "بلوط دودی اروپایی",
        origin: "برشا، لومباردی",
        swatchHex: "#4b3b2f",
        priceEur: 15400,
        leadWeeks: "9 Weeks",
        note: "چوب بلوط فرآوری‌شده در بخار طبیعی با روغن موم عسل مات.",
      },
      {
        id: "bronze",
        name: "برنز کهنه‌کاری‌شده و چرم کنیاک",
        origin: "فلورانس و میلان",
        swatchHex: "#8c6244",
        priceEur: 18900,
        leadWeeks: "12 Weeks",
        note: "اسکلت لوله‌ای برنز ریخته‌گری‌شده همراه با چرم زینی گیاه‌دباغی.",
      },
    ],
    chairTitle: "صندلی معماریِ نُووِ — بلوط دودی و برنز",
    chairBody:
      "فریم لوله‌ای برنز کهنه‌کاری‌شده که چرم زینی کنیاک را همچون یک پل معلق در آغوش می‌گیرد؛ امضای کلکسیون ۲۰۲۶ فُرما.",
    chairSpec: "EDITION OF 30 · 78 × 84 × 74 CM",
    materialsTitle: "کتابخانهٔ متریال خام — بدون روکش مصنوعی",
    materialsBody:
      "هر قطعه با گذر سال‌ها پتینهٔ زیباتری می‌گیرد؛ از تغییر رنگ ملایم چرم و برنز تا عمق گرم سنگ تراورتن.",
    requestBtn: "درخواست برگهٔ CAD و پیش‌فاکتور گالری",
    requestDone: "فایل CAD سه‌بعدی و پیش‌فاکتور این متریال آماده ارسال شد.",
    footerLeft: "استودیو فُرما · گالری مبلمان کلکسیونی میلان",
    footerRight: "طراحی گرافیکی با الهام از Minotti و Axel Vervoordt",
  },
  en: {
    brand: "Studio Forma",
    ctaNav: "Trade Dossier",
    heroTitle: "Quiet Mass, Roman Stone & Gallery Light.",
    heroSub:
      "Collectible architectural furniture crafted in family Milanese workshops—carved from solid Tivoli travertine, smoked oak, and natural ivory bouclé.",
    heroMeta: "MILAN · SALONE PAVILION 04 · NUMBERED EDITIONS",
    configHeading: "Material & Finish Specification Desk",
    configSub: "Select an architectural finish to update quarry provenance, workshop lead time, and numbered edition pricing.",
    labels: { origin: "Provenance", lead: "Workshop Lead", price: "Edition Quote", dimensions: "Dimensions" },
    dimensionsVal: "320 × 118 × 72 cm",
    finishes: [
      {
        id: "travertine",
        name: "Honed Tivoli Travertine",
        origin: "Tivoli Quarry, Italy",
        swatchHex: "#d8cfc2",
        priceEur: 14800,
        leadWeeks: "8 Weeks",
        note: "Open-pore monolithic limestone hand-honed to a chalky mineral matte finish.",
      },
      {
        id: "boucle",
        name: "Unbleached Ivory Wool Bouclé",
        origin: "Biella, Piedmont",
        swatchHex: "#ede9e0",
        priceEur: 16200,
        leadWeeks: "10 Weeks",
        note: "Lofty virgin wool woven without synthetic bleach for tactile warmth.",
      },
      {
        id: "smoked-oak",
        name: "Fumed European Oak",
        origin: "Brescia, Lombardy",
        swatchHex: "#4b3b2f",
        priceEur: 15400,
        leadWeeks: "9 Weeks",
        note: "Kiln-fumed solid timber sealed strictly in raw beeswax and cold linseed oil.",
      },
      {
        id: "bronze",
        name: "Aged Cast Bronze & Saddle Leather",
        origin: "Florence & Milan",
        swatchHex: "#8c6244",
        priceEur: 18900,
        leadWeeks: "12 Weeks",
        note: "Sand-cast bronze tubular frame suspending vegetable-tanned cognac leather.",
      },
    ],
    chairTitle: "Nove Armchair — Smoked Oak & Cast Bronze",
    chairBody:
      "A cantilevered aged-bronze tubular frame cradling hand-stitched cognac saddle leather—the signature collectible of our 2026 Salone presentation.",
    chairSpec: "EDITION OF 30 · 78 × 84 × 74 CM",
    materialsTitle: "Living Materials — Engineered to Patina",
    materialsBody:
      "Zero synthetic lacquers. Every stone vein, bronze bevel, and hide grain deepens gracefully over decades of architectural living.",
    requestBtn: "Request CAD Spec & Gallery Quote",
    requestDone: "CAD files and trade specification sheet queued for your selected finish.",
    footerLeft: "Studio Forma · Collectible Milanese Furniture Gallery",
    footerRight: "Art-directed after Minotti & Axel Vervoordt showrooms",
  },
  ar: {
    brand: "استوديو فورما",
    ctaNav: "ملف المعرض",
    heroTitle: "كتلةٌ هادئة، حجرٌ روماني وضوءُ معرض.",
    heroSub:
      "أثاث معماري للتحصيل يُصنع يدوياً في ورش ميلان من حجر الترافرتين الكامل والبلوط المدخّن وصوف البوكليه الطبيعي.",
    heroMeta: "ميلان · صالون ٠٤ · إصدارات مرقّمة",
    configHeading: "مكتب تخصيص الخامات والمواصفات",
    configSub: "اختر الخامة لتحديث مصدرها ومدة التصنيع وقيمة الإصدار المرقّم فوراً.",
    labels: { origin: "مصدر الخامة", lead: "مدة التصنيع", price: "قيمة الإصدار", dimensions: "الأبعاد" },
    dimensionsVal: "320 × 118 × 72 cm",
    finishes: [
      {
        id: "travertine",
        name: "ترافرتين تيفولي المصقول",
        origin: "محجر تيفولي، إيطاليا",
        swatchHex: "#d8cfc2",
        priceEur: 14800,
        leadWeeks: "8 Weeks",
        note: "حجر طبيعي مفتوح المسام مصقول يدوياً بملمس معدني مطفي.",
      },
      {
        id: "boucle",
        name: "صوف البوكليه العاجي الطبيعي",
        origin: "بييلا، إيطاليا",
        swatchHex: "#ede9e0",
        priceEur: 16200,
        leadWeeks: "10 Weeks",
        note: "ألياف صوف بكر غير مبيّض كيميائياً لملمس غني دافئ.",
      },
      {
        id: "smoked-oak",
        name: "خشب البلوط الأوروبي المدخّن",
        origin: "بريشيا، لومباردي",
        swatchHex: "#4b3b2f",
        priceEur: 15400,
        leadWeeks: "9 Weeks",
        note: "بلوط معالج بالبخار ومطلي بشمع النحل الطبيعي فقط.",
      },
      {
        id: "bronze",
        name: "برونز مصبوب معتّق وجلد كونياك",
        origin: "فلورنسا وميلان",
        swatchHex: "#8c6244",
        priceEur: 18900,
        leadWeeks: "12 Weeks",
        note: "هيكل برونز مصبوب بالرمل مع جلد سرجي مدبوغ نباتياً.",
      },
    ],
    chairTitle: "كرسي نوفي المعماري — بلوط مدخّن وبرونز",
    chairBody:
      "إطار أنبوبي من البرونز المعتّق يحتضن جلد الكونياك المخيط يدوياً؛ القطعة الأيقونية لعرض ميلان ٢٠٢٦.",
    chairSpec: "EDITION OF 30 · 78 × 84 × 74 CM",
    materialsTitle: "خامات حيّة تزداد جمالاً مع الزمن",
    materialsBody:
      "بلا طلاء صناعي؛ يكتسب الحجر والجلد والبرونز عتقةً دافئة وفريدة عبر العقود.",
    requestBtn: "اطلب ملف CAD وعرض السعر",
    requestDone: "تم تجهيز ملفات CAD وبطاقة المواصفات للخامة المختارة.",
    footerLeft: "استوديو فورما · معرض الأثاث المعماري بميلان",
    footerRight: "مستوحى من Minotti وAxel Vervoordt",
  },
};

export function FormaFurnitureView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = MASTERPIECE_EDITIONS["forma-furniture"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [finishIdx, setFinishIdx] = useState(0);
  const [requested, setRequested] = useState(false);

  const finish = copy.finishes[finishIdx] ?? copy.finishes[0];
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-forma-furniture min-h-screen bg-[#f6f3ee] font-sans-body text-[#1f1b18]"
    >
      <TopNav
        brand={copy.brand}
        world="forma-furniture"
        ctaLabel={copy.ctaNav}
        ctaHref="#spec-desk"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. MILANESE WARM-PLASTER GALLERY HERO */}
      <section className="mx-auto max-w-[1440px] px-5 pb-14 pt-24 sm:px-10 sm:pt-24">
        <div className="grid grid-cols-1 items-end gap-5 pb-6 lg:grid-cols-12">
          <div data-hero-stagger className="space-y-2.5 lg:col-span-8">
            <p className="font-mono-telemetry text-[11px] tracking-widest text-[#8c6244]">
              {copy.heroMeta}
            </p>
            <h1 className="font-serif-editorial display-leading text-[clamp(2.2rem,4.6vw,4.2rem)] font-semibold text-[#1f1b18]">
              {copy.heroTitle}
            </h1>
          </div>
          <p data-hero-stagger className="text-sm leading-relaxed text-[#5c534a] lg:col-span-4">
            {copy.heroSub}
          </p>
        </div>

        <div className="overflow-hidden border border-[#1f1b18]/12 bg-[#e8e2d8]">
          <img
            src={resolveAssetUrl("/art/forma-furniture/forma-hero.webp")}
            alt={copy.brand}
            data-parallax="6"
            className="aspect-[16/9] max-h-[62vh] w-full object-cover object-bottom"
          />
        </div>
      </section>

      {/* 2. INTERACTIVE MATERIAL SWATCH & SPECIFICATION DESK */}
      <section id="spec-desk" className="border-y border-[#1f1b18]/14 bg-[#efeae1] px-5 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#1f1b18] sm:text-5xl">
                {copy.configHeading}
              </h2>
              <p className="text-sm leading-relaxed text-[#574f47]">{copy.configSub}</p>

              {/* 4 Tactile Material Swatches */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {copy.finishes.map((f, idx) => {
                  const active = idx === finishIdx;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        setFinishIdx(idx);
                        setRequested(false);
                      }}
                      className={cn(
                        "cursor-pointer border p-3 text-start transition-all active:scale-[0.97]",
                        active
                          ? "border-[#1f1b18] bg-white shadow-md"
                          : "border-[#1f1b18]/15 bg-[#f6f3ee] hover:border-[#1f1b18]/50",
                      )}
                    >
                      <span
                        className="block h-12 w-full border border-[#1f1b18]/15"
                        style={{ backgroundColor: f.swatchHex }}
                      />
                      <span className="mt-2.5 block text-xs font-semibold text-[#1f1b18]">
                        {f.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Specification Ledger */}
              <div className="border border-[#1f1b18]/16 bg-[#f6f3ee] p-6">
                <p className="text-sm leading-relaxed text-[#3f3831]">{finish.note}</p>
                <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-[#1f1b18]/12 pt-4 text-xs sm:grid-cols-4">
                  <div>
                    <dt className="text-[#786e64]">{copy.labels.origin}</dt>
                    <dd className="mt-1 font-semibold text-[#1f1b18]">{finish.origin}</dd>
                  </div>
                  <div>
                    <dt className="text-[#786e64]">{copy.labels.lead}</dt>
                    <dd dir="ltr" className="mt-1 font-mono-telemetry font-semibold text-[#1f1b18]">
                      {finish.leadWeeks}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#786e64]">{copy.labels.dimensions}</dt>
                    <dd dir="ltr" className="mt-1 font-mono-telemetry font-semibold text-[#1f1b18]">
                      {copy.dimensionsVal}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#786e64]">{copy.labels.price}</dt>
                    <dd dir="ltr" className="mt-1 font-mono-telemetry font-bold text-[#8c6244]">
                      €{finish.priceEur.toLocaleString("en-US")}
                    </dd>
                  </div>
                </dl>
              </div>

              {requested ? (
                <div className="inline-flex items-center gap-2.5 border border-[#1f1b18] bg-[#1f1b18] px-6 py-3.5 text-xs font-medium text-[#f6f3ee]">
                  <Check className="h-4 w-4 text-[#d8c3a5]" />
                  <span>{copy.requestDone}</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setRequested(true)}
                  className="inline-flex cursor-pointer items-center gap-2.5 bg-[#1f1b18] px-7 py-3.5 text-xs font-semibold text-[#f6f3ee] transition hover:bg-[#8c6244] active:scale-[0.97]"
                >
                  <span>{copy.requestBtn}</span>
                  <ArrowIcon className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-[#1f1b18]/14 bg-white p-3">
                <img
                  src={resolveAssetUrl("/art/forma-furniture/forma-materials.webp")}
                  alt={copy.materialsTitle}
                  data-reveal-img
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs text-[#696057]">{copy.materialsBody}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COLLECTIBLE SIGNATURE ARMCHAIR MONOGRAPH */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-10 sm:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="overflow-hidden border border-[#1f1b18]/12 bg-[#ebe6de] lg:col-span-6">
            <img
              src={resolveAssetUrl("/art/forma-furniture/forma-chair.webp")}
              alt={copy.chairTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="space-y-5 lg:col-span-6">
            <span dir="ltr" className="font-mono-telemetry text-xs tracking-widest text-[#8c6244]">
              {copy.chairSpec}
            </span>
            <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#1f1b18] sm:text-5xl">
              {copy.chairTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#574f47] sm:text-base">
              {copy.chairBody}
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#1f1b18]/14 px-5 py-8 text-xs text-[#6d645b] sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
