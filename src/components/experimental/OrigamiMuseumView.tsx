"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, FoldHorizontal } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EXPERIMENTAL_EDITIONS } from "@/i18n/experimentalMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface FoldPanel {
  num: string;
  title: string;
  metric: string;
  detail: string;
  diagram: "canopy" | "dome" | "stair";
}

interface OrigamiCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  heroAction: string;
  sealLabel: string;
  foldHeading: string;
  foldSub: string;
  angleLabel: string;
  presets: Array<{ label: string; angle: number }>;
  panels: FoldPanel[];
  specHeading: string;
  specs: Array<{ k: string; v: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, OrigamiCopy> = {
  fa: {
    brand: "پاویون کامی",
    ctaNav: "بازدید موزه",
    heroTitle: "یک برگ کاغذِ تاخورده که سقفِ تالار را بر دوش می‌کشد.",
    heroSub:
      "موزهٔ معماری اوریگامی کامی؛ سازه‌های تاشو با هندسهٔ میورا-اوری که بدون ستون میانی، نور شمال را به سایه‌روشن‌های دقیق تبدیل می‌کنند.",
    heroAction: "تجربهٔ تاشدن سه‌بعدی سازه",
    sealLabel: "کاغذ پنبه ۳۰۰ گرمی · هندسه میورا",
    foldHeading: "بروشور معماری تاشو (زاویهٔ تاشدن زنده ۳D)",
    foldSub:
      "زاویهٔ تاشدن را از صفر درجه (برگهٔ مسطح) تا ۶۲ درجه (سازهٔ خودنگهدار) تغییر دهید و سایهٔ خط تاشدن سه‌بعدی را مشاهده کنید.",
    angleLabel: "زاویهٔ تاشدن خط عطف",
    presets: [
      { label: "مسطح (۰°)", angle: 0 },
      { label: "نیمه‌تاشو (۲۸°)", angle: 28 },
      { label: "آکاردئون کامل (۵۲°)", angle: 52 },
    ],
    panels: [
      {
        num: "I",
        title: "سایبان اصلی تالار",
        metric: "دهانه ۲۸ متر بدون ستون",
        detail: "چین‌های مورب بار سقف را به دیوارهای جانبی منتقل می‌کنند.",
        diagram: "canopy",
      },
      {
        num: "II",
        title: "گنبد هذلولی کاغذی",
        metric: "۴۱۲ خط تاشدن دقیق",
        detail: "الیاف پنبهٔ سفیدنشده نور روز را مثل فانوس پخش می‌کنند.",
        diagram: "dome",
      },
      {
        num: "III",
        title: "پلکان مارپیچ تاخورده",
        metric: "ارتفاع ۱۴.۵ متر",
        detail: "سایهٔ هندسی نورگیر شمالی در طول روز زاویهٔ دیوار را عوض می‌کند.",
        diagram: "stair",
      },
    ],
    specHeading: "مشخصات هندسه و مصالح پاویون",
    specs: [
      { k: "سیستم سازه‌ای", v: "چین‌خوردگی میورا-اوری (Miura-Ori)" },
      { k: "جنس پوسته", v: "کاغذ پنبهٔ فشرده و گچ آهکی مات" },
      { k: "ضخامت پوسته", v: "۱۸ میلی‌متر (نسبت دهانه به ضخامت ۱:۱۵۵۰)" },
      { k: "موقعیت نمایشگاه", v: "تالار شرقی کیوتو · ورودی رایگان با رزرو" },
    ],
    footerLeft: "پاویون کامی · موزهٔ معماری تاخورده و هندسهٔ کاغذ",
    footerRight: "پنل‌های تاشو با پرسپکتیو سه‌بعدی CSS واقعی",
  },
  en: {
    brand: "KAMI Pavilion",
    ctaNav: "Visit Pavilion",
    heroTitle: "A Single Folded Sheet Holding Up the Vault.",
    heroSub:
      "KAMI Origami Architecture Museum translates Japanese Miura-Ori paper creases into column-free pleated vaults carved purely by northern daylight.",
    heroAction: "Unfold 3D Paper Pavilion",
    sealLabel: "300GSM UNBLEACHED COTTON · MIURA-ORI",
    foldHeading: "Live 3D CSS Pleated Architecture Inspector",
    foldSub:
      "Scrub the crease angle from a 0° flat sheet to a 58° self-supporting accordion structure and watch real-time ridge shadows respond.",
    angleLabel: "Crease Fold Angle",
    presets: [
      { label: "Flat Plan (0°)", angle: 0 },
      { label: "Gallery Pleat (28°)", angle: 28 },
      { label: "Full Accordion (52°)", angle: 52 },
    ],
    panels: [
      {
        num: "I",
        title: "Main Pleated Canopy",
        metric: "28m Column-Free Span",
        detail: "Diagonal mountain-valley creases carry roof loads purely through folded geometry.",
        diagram: "canopy",
      },
      {
        num: "II",
        title: "Hyperbolic Cotton Dome",
        metric: "412 Hand-Scored Creases",
        detail: "Fibrous unbleached cotton paper diffuses midday glare into calm shadow planes.",
        diagram: "dome",
      },
      {
        num: "III",
        title: "Faceted North Atrium",
        metric: "14.5m Vertical Light Well",
        detail: "Sculpted plaster planes track solar elevation across sharp origami ridges.",
        diagram: "stair",
      },
    ],
    specHeading: "Structural Crease Ledger",
    specs: [
      { k: "Fold Topology", v: "Miura-Ori Rigid Origami Tessellation" },
      { k: "Primary Material", v: "Pressed Unbleached Cotton & Matte Lime Plaster" },
      { k: "Shell Thickness", v: "18 mm (1:1550 span-to-depth ratio)" },
      { k: "Exhibition Wing", v: "Kyoto East Gallery · Timed Admission" },
    ],
    footerLeft: "KAMI Pavilion · Folded Paper Architecture Museum",
    footerRight: "Real-time CSS 3D perspective pleat geometry",
  },
  ar: {
    brand: "جناح كامي",
    ctaNav: "زيارة الجناح",
    heroTitle: "ورقةٌ مطويةٌ واحدة تحمل سقف القاعة بلا أعمدة.",
    heroSub:
      "متحف كامي لعمارة الأوريغامي يحوّل طيّات الورق الياباني إلى قباب معمارية متماسكة ينحتها ضوء الشمال الهادئ.",
    heroAction: "اختبر الطي ثلاثي الأبعاد",
    sealLabel: "ورق قطن غير مبيّض ٣٠٠ غرام · هندسة ميورا",
    foldHeading: "مستكشف الطي المعماري ثلاثي الأبعاد الحي",
    foldSub:
      "غيّر زاوية الطي من صفر درجة (ورقة مسطّحة) إلى ٥٨ درجة (هيكل مطوي ذاتي الدعم) وشاهد تفاعل الظلال فورياً.",
    angleLabel: "زاوية طي الخط المعماري",
    presets: [
      { label: "مسطّح (٠°)", angle: 0 },
      { label: "طي معرض (٢٨°)", angle: 28 },
      { label: "أكورديون كامل (٥٢°)", angle: 52 },
    ],
    panels: [
      {
        num: "I",
        title: "المظلة المطوية الرئيسية",
        metric: "امتداد ٢٨ متراً بلا أعمدة",
        detail: "تنقل خطوط الطي المائلة أحمال السقف عبر الهندسة الخالصة فقط.",
        diagram: "canopy",
      },
      {
        num: "II",
        title: "القبة القطنية الهندسية",
        metric: "٤١٢ خط طي دقيق",
        detail: "توزّع ألياف القطن ضوء النهار بهدوء فوق المستويات المائلة.",
        diagram: "dome",
      },
      {
        num: "III",
        title: "الدرج الحلزوني المطوي",
        metric: "ارتفاع ١٤.٥ متراً",
        detail: "يتبدّل الظل المعماري على الجدران الجصية طوال ساعات النهار.",
        diagram: "stair",
      },
    ],
    specHeading: "بيانات الهندسة والخامات",
    specs: [
      { k: "النظام الهندسي", v: "طيّات ميورا-أوري الصلبة (Miura-Ori)" },
      { k: "الخامة الأساسية", v: "ورق قطن مضغوط وجص جيري مطفي" },
      { k: "سماكة القشرة", v: "١٨ ملم (نسبة الامتداد ١:١٥٥٠)" },
      { k: "الموقع", v: "الجناح الشرقي كيوتو · دخول بالحجز" },
    ],
    footerLeft: "جناح كامي · متحف العمارة الورقية المطوية",
    footerRight: "محرّك طي ثلاثي الأبعاد عبر CSS Perspective",
  },
};

export function OrigamiMuseumView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = EXPERIMENTAL_EDITIONS["origami-museum"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [foldAngle, setFoldAngle] = useState(26);
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  const shadowAlpha = (foldAngle / 60) * 0.22;

  return (
    <div
      ref={rootRef}
      className="theme-origami-museum relative min-h-screen overflow-x-clip bg-[#fbf9f4] font-sans-body text-[#232325]"
    >
      {/* Subtle geometric paper crease blueprint lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full opacity-[0.38]"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
      >
        <line x1="0" y1="240" x2="1440" y2="620" stroke="#cbd4c8" strokeWidth="1" strokeDasharray="6 6" />
        <line x1="360" y1="0" x2="1080" y2="900" stroke="#d9d5cb" strokeWidth="1" />
        <line x1="1180" y1="0" x2="480" y2="900" stroke="#e4dfd4" strokeWidth="1" />
      </svg>

      <TopNav
        brand={copy.brand}
        world="origami-museum"
        ctaLabel={copy.ctaNav}
        ctaHref="#origami-fold"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. DAYLIGHT PAPER-FOLD ARCHITECTURAL HERO */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-5 pb-14 pt-24 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          {/* Monumental Folded Hero Frame with Single Persimmon Red Structural Pin */}
          <div className="relative lg:col-span-7">
            <div className="relative overflow-hidden border border-[#232325]/15 bg-white shadow-[0_28px_70px_rgba(35,35,37,0.08)]">
              <img
                src={resolveAssetUrl("/art/origami-museum/origami-hero.webp")}
                alt={copy.brand}
                className="aspect-[16/10] max-h-[540px] w-full object-cover"
              />
              {/* Subtle vertical crease highlight line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 w-[1px] bg-white/55 shadow-[0_0_24px_rgba(0,0,0,0.2)]"
              />
            </div>
            {/* Persimmon architectural pin */}
            <div className="absolute -bottom-3 start-6 inline-flex items-center gap-2 bg-[#e84a27] px-3.5 py-1.5 font-mono-telemetry text-[11px] font-semibold text-white shadow-md">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              <span>{copy.sealLabel}</span>
            </div>
          </div>

          {/* Serene Minimalist Typography */}
          <div className="space-y-6 pb-2 lg:col-span-5">
            <div className="h-[2px] w-14 bg-[#e84a27]" />
            <h1
              data-hero-stagger
              className="font-serif-editorial display-leading text-[clamp(2.35rem,4.3vw,4rem)] font-bold text-[#232325]"
            >
              {copy.heroTitle}
            </h1>
            <p data-hero-stagger className="text-sm leading-relaxed text-[#57544f] sm:text-base">
              {copy.heroSub}
            </p>
            <div data-hero-stagger className="pt-2">
              <a
                href="#origami-fold"
                className="inline-flex items-center gap-3 border border-[#232325] bg-[#232325] px-6 py-3.5 text-xs font-semibold text-[#fbf9f4] transition hover:border-[#e84a27] hover:bg-[#e84a27] active:scale-[0.97]"
              >
                <span>{copy.heroAction}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. REAL 3D CSS PERSPECTIVE TRI-FOLD ACCORDION PAVILION */}
      <section id="origami-fold" className="relative z-10 mx-auto max-w-[1440px] px-5 py-14 sm:px-10">
        <div className="border-y border-[#232325]/15 py-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#e84a27]">
                <FoldHorizontal className="h-4 w-4" />
                <span>3D PERSPECTIVE CREASE ENGINE</span>
              </div>
              <h2 className="font-serif-editorial display-leading text-3xl font-bold sm:text-4xl">
                {copy.foldHeading}
              </h2>
              <p className="text-sm leading-relaxed text-[#5a5751]">{copy.foldSub}</p>
            </div>

            {/* Fold Controls */}
            <div className="w-full max-w-md space-y-3 border border-[#232325]/15 bg-white p-5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>{copy.angleLabel}</span>
                <span dir="ltr" className="font-mono-telemetry text-[#e84a27]">
                  {foldAngle}°
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={58}
                step={1}
                value={foldAngle}
                onChange={(e) => setFoldAngle(Number(e.target.value))}
                className="w-full accent-[#e84a27]"
              />
              <div className="flex flex-wrap gap-2 pt-1">
                {copy.presets.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setFoldAngle(p.angle)}
                    className={cn(
                      "border px-3 py-1 text-[11px] font-semibold transition active:scale-[0.97]",
                      foldAngle === p.angle
                        ? "border-[#e84a27] bg-[#e84a27] text-white"
                        : "border-[#232325]/20 bg-[#fbf9f4] text-[#232325] hover:border-[#232325]",
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3D Accordion Tri-Fold Stage */}
          <div
            className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-0"
            style={{ perspective: "1400px" }}
          >
            {copy.panels.map((panel, idx) => {
              const dirSign = idx === 1 ? -1 : 1;
              const rotY = foldAngle * dirSign;
              const isValleyShadow = idx === 1;
              return (
                <div
                  key={panel.num}
                  className="relative overflow-hidden border border-[#232325]/18 bg-white transition-transform duration-300 ease-out"
                  style={{
                    transform: `rotateY(${rotY}deg) scaleX(${1 - foldAngle * 0.0022})`,
                    transformOrigin: idx === 0 ? "right center" : idx === 2 ? "left center" : "center center",
                    boxShadow: isValleyShadow
                      ? `inset 0 0 ${Math.round(foldAngle * 1.1)}px rgba(35,35,37,${shadowAlpha})`
                      : `0 ${Math.round(14 + foldAngle * 0.4)}px ${Math.round(28 + foldAngle * 0.7)}px rgba(35,35,37,0.09)`,
                  }}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#232325]/12 bg-[#f5f1e8]">
                    {panel.diagram === "canopy" && (
                      <svg viewBox="0 0 400 300" className="h-full w-full">
                        <polygon points="0,240 130,85 210,165 95,300" fill="#ebe5d8" stroke="#232325" strokeWidth="1" />
                        <polygon points="130,85 265,50 325,180 210,165" fill="#fdfbf7" stroke="#232325" strokeWidth="1" />
                        <polygon points="265,50 400,120 400,275 325,180" fill="#e1dacb" stroke="#232325" strokeWidth="1" />
                        <polygon points="95,300 210,165 325,180 285,300" fill="#f7f4ec" stroke="#232325" strokeWidth="1" />
                        <line x1="130" y1="85" x2="210" y2="165" stroke="#e84a27" strokeWidth="2" strokeDasharray="6 4" />
                        <line x1="210" y1="165" x2="325" y2="180" stroke="#e84a27" strokeWidth="2" strokeDasharray="6 4" />
                        <circle cx="210" cy="165" r="5" fill="#e84a27" />
                      </svg>
                    )}
                    {panel.diagram === "dome" && (
                      <svg viewBox="0 0 400 300" className="h-full w-full">
                        {[0, 1, 2, 3, 4].map((i) => {
                          const pad = i * 24;
                          return (
                            <polygon
                              key={i}
                              points={`200,${24 + pad} ${365 - pad * 1.25},150 200,${276 - pad} ${35 + pad * 1.25},150`}
                              fill={i % 2 === 0 ? "#fbf9f4" : "#ece6d9"}
                              stroke="#232325"
                              strokeWidth="1"
                            />
                          );
                        })}
                        <line x1="200" y1="24" x2="200" y2="276" stroke="#e84a27" strokeWidth="1.5" strokeDasharray="5 5" />
                        <line x1="35" y1="150" x2="365" y2="150" stroke="#232325" strokeWidth="1" strokeDasharray="3 4" />
                      </svg>
                    )}
                    {panel.diagram === "stair" && (
                      <svg viewBox="0 0 400 300" className="h-full w-full">
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                          <g key={i}>
                            <polygon
                              points={`${40 + i * 52},${260 - i * 36} ${128 + i * 48},${225 - i * 36} ${175 + i * 44},${255 - i * 36} ${88 + i * 48},${290 - i * 36}`}
                              fill={i % 2 === 0 ? "#fcfaf5" : "#e5dfd2"}
                              stroke="#232325"
                              strokeWidth="1"
                            />
                          </g>
                        ))}
                        <line x1="40" y1="260" x2="345" y2="45" stroke="#e84a27" strokeWidth="2" />
                      </svg>
                    )}
                    <span
                      dir="ltr"
                      className="absolute start-3 top-3 border border-[#232325]/20 bg-[#fbf9f4]/95 px-2.5 py-1 font-mono-telemetry text-[11px] font-bold text-[#232325]"
                    >
                      FOLD {panel.num} · {rotY > 0 ? `+${rotY}°` : `${rotY}°`}
                    </span>
                  </div>
                  <div className="space-y-2 p-6">
                    <div className="text-xs font-semibold text-[#e84a27]">{panel.metric}</div>
                    <h3 className="font-serif-editorial text-xl font-bold text-[#232325]">
                      {panel.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#57544f]">{panel.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ARCHITECTURAL SPECIFICATION LEDGER */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-5 pb-20 pt-4 sm:px-10">
        <h2 className="font-serif-editorial text-2xl font-bold text-[#232325] sm:text-3xl">
          {copy.specHeading}
        </h2>
        <div className="mt-6 grid grid-cols-1 divide-y divide-[#232325]/15 border-y border-[#232325]/15 md:grid-cols-2 md:divide-y-0">
          {copy.specs.map((item, idx) => (
            <div
              key={item.k}
              className={cn(
                "flex flex-col justify-between gap-2 py-5 md:px-6",
                idx % 2 === 1 && "md:border-s md:border-[#232325]/15",
                idx >= 2 && "md:border-t md:border-[#232325]/15",
              )}
            >
              <span className="text-xs font-semibold text-[#757169]">{item.k}</span>
              <span className="font-serif-editorial text-lg font-bold text-[#232325]">{item.v}</span>
            </div>
          ))}
        </div>
      </section>

      <footer className="relative z-10 border-t border-[#232325]/15 bg-[#f3efe5] px-5 py-6 text-xs text-[#4b4843] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="font-semibold text-[#232325]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
