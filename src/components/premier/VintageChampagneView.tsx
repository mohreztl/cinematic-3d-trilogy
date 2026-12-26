"use client";

import { useEffect, useRef, useState } from "react";
import { Award, Sparkles } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { PREMIER_EDITIONS } from "@/i18n/premierMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface VintageEntry {
  year: string;
  cuvee: string;
  dosage: string;
  aging: string;
  perlageSpeed: number;
  notes: string;
  allocation: string;
  meters: { minerality: number; brioche: number; acidity: number };
}

interface ChampagneCopy {
  brand: string;
  ctaNav: string;
  crest: string;
  heroTitle: string;
  heroSub: string;
  selectorLabel: string;
  meterLabels: { minerality: string; brioche: string; acidity: string };
  dosageLabel: string;
  agingLabel: string;
  allocationLabel: string;
  vintages: VintageEntry[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, ChampagneCopy> = {
  fa: {
    brand: "دومِن اکلا ۱۹۹۸",
    ctaNav: "تخصیص سرداب",
    crest: "GRAND CRU · CÔTE DES BLANCS · CRAYÈRES",
    heroTitle: "سنگِ آهک، سکوتِ سرداب و حباب‌های طلایی.",
    heroSub:
      "مونوگراف فرانسوی بر بوم آهکی و مخمل عنابی؛ بین چهار سال محصول کلکسیونی جابه‌جا شوید تا سرعت و ظرافت حباب‌های زنده (Perlage)، توازن معدنی و شناسنامهٔ سرداب تغییر کند.",
    selectorLabel: "انتخاب سال محصول (Millésime)",
    meterLabels: { minerality: "شفافیت معدنی آهک", brioche: "عطر بریوش و بادام", acidity: "تازگی و توازن" },
    dosageLabel: "درجه شیرینی (Dosage)",
    agingLabel: "مدت ماندگاری در سرداب",
    allocationLabel: "تیراژ شماره‌گذاری‌شده",
    vintages: [
      { year: "1998", cuvee: "بلان دو بلان آرشیو", dosage: "2.0 g/L · Extra Brut", aging: "۱۸ سال روی رسوب", perlageSpeed: 0.55, notes: "نت‌های بادام برشته، گچ آهکی باران‌خورده و عسل سفید با حباب‌های فوق‌العاده ریز و مخملی.", allocation: "480 Bottles", meters: { minerality: 96, brioche: 94, acidity: 86 } },
      { year: "2004", cuvee: "رزرو کُت دو بلان", dosage: "3.5 g/L · Extra Brut", aging: "۱۴ سال در عمق ۳۰ متر", perlageSpeed: 0.8, notes: "رایحهٔ شکوفهٔ بهارنارنج، پوست لیموی ترش و ته‌مزهٔ طولانی معدنی.", allocation: "920 Bottles", meters: { minerality: 92, brioche: 85, acidity: 93 } },
      { year: "2012", cuvee: "گرند کرو خورشیدی", dosage: "4.0 g/L · Brut", aging: "۱۰ سال در سرداب گچی", perlageSpeed: 1.15, notes: "انرژی پرنشاط میوه‌های سفید، فندق تازه و پرلاژ طلایی سریع و درخشان.", allocation: "1,400 Bottles", meters: { minerality: 88, brioche: 82, acidity: 95 } },
      { year: "2018", cuvee: "اکلا برت نچر", dosage: "0.0 g/L · Brut Nature", aging: "۶ سال تخمیر سرد", perlageSpeed: 1.45, notes: "خالص‌ترین بیان خاک گچی شامپاین بدون افزودن شکر، شفاف و برنده.", allocation: "2,100 Bottles", meters: { minerality: 98, brioche: 74, acidity: 97 } },
    ],
    footerLeft: "دومِن اکلا ۱۹۹۸ · مونوگراف سرداب‌های آهکی گرند کرو",
    footerRight: "شبیه‌ساز فیزیک صعود حباب‌های طلایی (Perlage) با Canvas",
  },
  en: {
    brand: "Domaine Éclat 1998",
    ctaNav: "Cellar Allocation",
    crest: "GRAND CRU · CÔTE DES BLANCS · CRAYÈRES",
    heroTitle: "Chalk Cellars, Quiet Patience & Rising Gold.",
    heroSub:
      "A French Grand Cru monograph on limestone chalk and deep burgundy velvet—switch between four cellar vintages to modulate live Canvas perlage buoyancy, dosage, and mineral profile.",
    selectorLabel: "Select Millésime Vintage",
    meterLabels: { minerality: "Chalk Minerality", brioche: "Toasted Brioche", acidity: "Crystalline Tension" },
    dosageLabel: "Dosage",
    agingLabel: "Sur Lie Cellar Aging",
    allocationLabel: "Numbered Release",
    vintages: [
      { year: "1998", cuvee: "Library Blanc de Blancs", dosage: "2.0 g/L · Extra Brut", aging: "18 Years on Lees", perlageSpeed: 0.55, notes: "Roasted marcona almond, wet chalk quarry, and silky micro-perlage drifting in whisper-fine columns.", allocation: "480 Bottles", meters: { minerality: 96, brioche: 94, acidity: 86 } },
      { year: "2004", cuvee: "Côte des Blancs Réserve", dosage: "3.5 g/L · Extra Brut", aging: "14 Years at 30m Depth", perlageSpeed: 0.8, notes: "White orchard blossom, candied yuzu zest, and razor-sharp saline limestone finish.", allocation: "920 Bottles", meters: { minerality: 92, brioche: 85, acidity: 93 } },
      { year: "2012", cuvee: "Solar Grand Cru", dosage: "4.0 g/L · Brut", aging: "10 Years in Chalk Vault", perlageSpeed: 1.15, notes: "Vibrant white peach, toasted hazelnut, and brisk luminous golden effervescence.", allocation: "1,400 Bottles", meters: { minerality: 88, brioche: 82, acidity: 95 } },
      { year: "2018", cuvee: "Éclat Brut Nature", dosage: "0.0 g/L · Zero Dosage", aging: "6 Years Cold Cellar", perlageSpeed: 1.45, notes: "Pure crystalline chalk expression with zero dosage and electric citrus precision.", allocation: "2,100 Bottles", meters: { minerality: 98, brioche: 74, acidity: 97 } },
    ],
    footerLeft: "Domaine Éclat 1998 · Grand Cru Chalk Vault Monograph",
    footerRight: "Live HTML5 Canvas Perlage Effervescence & Millésime Selector",
  },
  ar: {
    brand: "دومين إيكلا ١٩٩٨",
    ctaNav: "تخصيص القبو",
    crest: "GRAND CRU · CÔTE DES BLANCS · CRAYÈRES",
    heroTitle: "أقبيةُ الطباشير، سكونُ التعتيق وذهبٌ صاعد.",
    heroSub:
      "لوحة فرنسية فاخرة بلون الحجر الجيري والعنابي المخملي؛ بدّل بين أربعة إصدارات نادرة لمشاهدة تغيّر سرعة الفقاعات الذهبية الحيّة ومؤشرات الطعم المعدني.",
    selectorLabel: "اختر سنة الإصدار (Millésime)",
    meterLabels: { minerality: "النقاء المعدني", brioche: "عطر البريوش المحمّص", acidity: "التوازن والانتعاش" },
    dosageLabel: "درجة الجفاف",
    agingLabel: "مدة التعتيق",
    allocationLabel: "الإصدار المرقّم",
    vintages: [
      { year: "1998", cuvee: "أرشيف بلان دو بلان", dosage: "2.0 g/L · Extra Brut", aging: "١٨ عاماً في القبو", perlageSpeed: 0.55, notes: "لوز محمّص وطباشير رطبة مع فقاعات بالغة الدقة تصعد بهدوء مخملي.", allocation: "480 Bottles", meters: { minerality: 96, brioche: 94, acidity: 86 } },
      { year: "2004", cuvee: "ريزيرف كوت دو بلان", dosage: "3.5 g/L · Extra Brut", aging: "١٤ عاماً بعمق ٣٠م", perlageSpeed: 0.8, notes: "أزهار بيضاء وقشر حمضيات مع ختام معدني طويل.", allocation: "920 Bottles", meters: { minerality: 92, brioche: 85, acidity: 93 } },
      { year: "2012", cuvee: "غراند كرو الشمسي", dosage: "4.0 g/L · Brut", aging: "١٠ أعوام في الأقبية", perlageSpeed: 1.15, notes: "خوخ أبيض وبندق طازج وفقاعات ذهبية نشطة ومشرقة.", allocation: "1,400 Bottles", meters: { minerality: 88, brioche: 82, acidity: 95 } },
      { year: "2018", cuvee: "إيكلا بروت ناتشور", dosage: "0.0 g/L · Zero Dosage", aging: "٦ أعوام تخمير بارد", perlageSpeed: 1.45, notes: "أصفى تعبير عن التربة الجيرية بدون أي سكر مضاف.", allocation: "2,100 Bottles", meters: { minerality: 98, brioche: 74, acidity: 97 } },
    ],
    footerLeft: "دومين إيكلا ١٩٩٨ · مونوغراف أقبية الطباشير الفرنسية",
    footerRight: "محاكاة حيّة لفيزياء الفقاعات الذهبية على HTML5 Canvas",
  },
};

export function VintageChampagneView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = PREMIER_EDITIONS["vintage-champagne"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const speedRef = useRef(0.55);

  useFlagshipScroll(rootRef);
  const [idx, setIdx] = useState(0);

  const v = copy.vintages[idx] ?? copy.vintages[0];

  useEffect(() => {
    speedRef.current = v.perlageSpeed;
  }, [v.perlageSpeed]);

  // Live Fine Golden Perlage Effervescence Canvas inside Burgundy Velvet Frame
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const bubbles = Array.from({ length: 85 }, (_, i) => ({
      x: 40 + ((i * 53) % 440),
      y: (i * 41) % 520,
      r: 1.2 + (i % 4) * 0.9,
      vy: 0.45 + (i % 5) * 0.25,
      wobble: i * 0.6,
    }));

    let raf = 0;
    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#310814");
      bg.addColorStop(0.5, "#4a0e1e");
      bg.addColorStop(1, "#25060f");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle golden flute glow in center
      const glow = ctx.createRadialGradient(w / 2, h * 0.55, 18, w / 2, h * 0.55, 220);
      glow.addColorStop(0, "rgba(216, 185, 121, 0.24)");
      glow.addColorStop(1, "rgba(216, 185, 121, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Rising golden perlage micro-bubbles
      const mult = speedRef.current;
      for (const b of bubbles) {
        b.y -= b.vy * mult;
        b.wobble += 0.03;
        const bx = b.x + Math.sin(b.wobble) * 2.2;
        if (b.y < -12) {
          b.y = h + 12;
        }
        ctx.beginPath();
        ctx.arc(bx, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(243, 224, 173, 0.72)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 250, 232, 0.55)";
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
      raf = window.requestAnimationFrame(draw);
    };
    draw();
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={rootRef}
      className="theme-vintage-champagne min-h-screen bg-[#f3efe7] font-sans-body text-[#2d121a]"
    >
      <TopNav
        brand={copy.brand}
        world="vintage-champagne"
        ctaLabel={copy.ctaNav}
        ctaHref="#millesime"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. FRENCH CHALK & BURGUNDY VELVET HERO WITH LIVE RISING PERLAGE */}
      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-24 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Monumental Burgundy Velvet Effervescence Chamber */}
          <div className="relative overflow-hidden rounded-[28px] border border-[#4a0e1e]/25 bg-[#4a0e1e] shadow-[0_32px_90px_rgba(74,14,30,0.22)] lg:col-span-6">
            <canvas ref={canvasRef} width={520} height={540} className="h-[460px] w-full object-cover sm:h-full" />
            {/* Embossed French Crest Medallion Overlay */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between p-8 text-center text-[#f3efe7]">
              <div dir="ltr" className="font-mono-telemetry text-[10px] tracking-[0.3em] text-[#d8b979]">
                {copy.crest}
              </div>

              <div className="rounded-full border border-[#d8b979]/55 bg-[#2a0711]/72 px-10 py-10 backdrop-blur-sm">
                <div dir="ltr" className="font-mono-telemetry text-[11px] tracking-[0.25em] text-[#d8b979]">
                  MILLÉSIME
                </div>
                <div dir="ltr" className="mt-1 font-serif-editorial text-7xl font-bold text-[#f8eed8]">
                  {v.year}
                </div>
                <div className="mt-2 text-xs font-semibold text-[#e6d5b8]">{v.cuvee}</div>
              </div>

              <div dir="ltr" className="font-mono-telemetry text-[11px] text-[#d8b979]">
                {v.dosage} · {v.allocation}
              </div>
            </div>
          </div>

          {/* Right Limestone Editorial Monograph + Live Vintage Dial */}
          <div id="millesime" className="flex flex-col justify-between space-y-6 rounded-[28px] border border-[#4a0e1e]/15 bg-[#faf7f0] p-7 sm:p-10 lg:col-span-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#4a0e1e]">
                <Award className="h-4 w-4 text-[#b38c43]" />
                <span>{copy.selectorLabel}</span>
              </div>

              <h1
                data-hero-stagger
                className="font-serif-editorial display-leading text-[clamp(2.35rem,4vw,3.8rem)] font-bold text-[#4a0e1e]"
              >
                {copy.heroTitle}
              </h1>

              <p data-hero-stagger className="text-sm leading-relaxed text-[#5c4249] sm:text-base">
                {copy.heroSub}
              </p>
            </div>

            {/* 4 Millésime Vintage Year Buttons */}
            <div className="grid grid-cols-4 gap-2">
              {copy.vintages.map((item, i) => (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={cn(
                    "border py-3 font-serif-editorial text-xl font-bold transition active:scale-[0.97]",
                    idx === i
                      ? "border-[#4a0e1e] bg-[#4a0e1e] text-[#d8b979]"
                      : "border-[#4a0e1e]/20 bg-[#f3efe7] text-[#4a0e1e] hover:border-[#4a0e1e]",
                  )}
                >
                  <span dir="ltr">{item.year}</span>
                </button>
              ))}
            </div>

            {/* Active Vintage Tasting Note & Profile Meters */}
            <div className="space-y-4 border-t border-[#4a0e1e]/15 pt-5">
              <p className="text-sm leading-relaxed text-[#3b2128]">{v.notes}</p>

              <div className="space-y-3">
                {(
                  [
                    [copy.meterLabels.minerality, v.meters.minerality],
                    [copy.meterLabels.brioche, v.meters.brioche],
                    [copy.meterLabels.acidity, v.meters.acidity],
                  ] as const
                ).map(([label, val]) => (
                  <div key={label} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>{label}</span>
                      <span dir="ltr" className="font-mono-telemetry text-[#4a0e1e]">{val}/100</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#4a0e1e]/12">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#4a0e1e] to-[#c79d4b] transition-all duration-500"
                        style={{ width: `${val}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3 border-t border-[#4a0e1e]/15 pt-4">
                <div>
                  <div className="text-[11px] text-[#785e65]">{copy.dosageLabel}</div>
                  <div className="mt-0.5 font-mono-telemetry text-xs font-bold text-[#4a0e1e]">
                    <span dir="ltr" className="inline-block">{v.dosage}</span>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#785e65]">{copy.agingLabel}</div>
                  <div className="mt-0.5 text-xs font-bold text-[#4a0e1e]">{v.aging}</div>
                </div>
                <div>
                  <div className="text-[11px] text-[#785e65]">{copy.allocationLabel}</div>
                  <div className="mt-0.5 font-mono-telemetry text-xs font-bold text-[#a37d35]">
                    <span dir="ltr" className="inline-block">{v.allocation}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#4a0e1e]/15 bg-[#4a0e1e] px-5 py-6 text-xs text-[#f3efe7] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 font-semibold text-[#d8b979]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{copy.footerLeft}</span>
          </span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
