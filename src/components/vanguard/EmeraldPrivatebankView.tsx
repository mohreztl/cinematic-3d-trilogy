"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Landmark, ShieldCheck } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { VANGUARD_EDITIONS } from "@/i18n/vanguardMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface MandateStrategy {
  id: string;
  name: string;
  cagr: number;
  bonds: number;
  equity: number;
  artReal: number;
  note: string;
}

interface EmeraldCopy {
  brand: string;
  ctaNav: string;
  heritageBadge: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  pillars: Array<{ v: string; k: string }>;
  simHeading: string;
  simSub: string;
  principalLabel: string;
  projectedLabel: string;
  allocLabels: { bonds: string; equity: string; artReal: string };
  strategies: MandateStrategy[];
  vaultTitle: string;
  vaultBody: string;
  deskTitle: string;
  deskBody: string;
  meetingBtn: string;
  meetingDone: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, EmeraldCopy> = {
  fa: {
    brand: "آئورلیا هریتیج",
    ctaNav: "دفتر خصوصی ژنو",
    heritageBadge: "GENEVA · LONDON · ESTABLISHED 1894",
    heroTitle: "صیانتِ نسلی از سرمایه، با وقارِ یک قرن.",
    heroSub:
      "بانکداری خصوصی مستقل بدون تضاد منافع؛ مدیریت ثروت خانوادگی، وقف فرهنگی و کلکسیون هنر معاصر با ترازنامهٔ ۱۰۰٪ شفاف.",
    heroCta: "شبیه‌ساز ترکیب دارایی ۱۰ ساله",
    pillars: [
      { v: "CHF 48B", k: "دارایی تحت صیانت خانوادگی" },
      { v: "26.4%", k: "نسبت کفایت سرمایه (Tier 1)" },
      { v: "132 YRS", k: "سابقهٔ مالکیت مستقل شرکا" },
      { v: "04", k: "دفتر خصوصی در اروپا و خاورمیانه" },
    ],
    simHeading: "شبیه‌ساز زندهٔ رشد وقف و دارایی‌های نسلی",
    simSub: "میزان سرمایه و استراتژی مدیریت را انتخاب کنید تا منحنی مرکب ۱۰ ساله و وزن هر طبقه دارایی محاسبه شود.",
    principalLabel: "سرمایهٔ اولیه (میلیون فرانک)",
    projectedLabel: "ارزش برآوردی پس از ۱۰ سال",
    allocLabels: { bonds: "اوراق حاکمیتی سوئیس", equity: "سهام خصوصی و صنعتی", artReal: "املاک و هنر موزه‌ای" },
    strategies: [
      {
        id: "preserve",
        name: "صیانت محافظه‌کارانه",
        cagr: 0.052,
        bonds: 55,
        equity: 25,
        artReal: 20,
        note: "اولویت حفظ قدرت خرید واقعی در برابر تورم با حداقل نوسان در چرخه‌های بازار.",
      },
      {
        id: "balanced",
        name: "تعادل وقف نهادی",
        cagr: 0.078,
        bonds: 35,
        equity: 40,
        artReal: 25,
        note: "ترکیب کلاسیک دانشگاهی با نقدشوندگی کنترل‌شده و جریان سود سالانهٔ پایدار.",
      },
      {
        id: "growth",
        name: "رشد میان‌نسلی",
        cagr: 0.104,
        bonds: 15,
        equity: 55,
        artReal: 30,
        note: "تمرکز بلندمدت بر مالکیت شرکت‌های صنعتی اروپایی و دارایی‌های ماندگار.",
      },
    ],
    vaultTitle: "حمایت از هنر موزه‌ای و خزانهٔ حفاظت آثار",
    vaultBody:
      "مشاورهٔ خرید، بیمهٔ تخصصی و امانت‌سپاری آثار کلکسیونی خانواده‌ها در معتبرترین موزه‌های اروپا.",
    deskTitle: "یک شریک ارشد، پاسخگوی مستقیم خانوادهٔ شما",
    deskBody:
      "بدون فروش محصولات ساختاریافتهٔ پرریسک — تمام منافع شرکای بانک در کنار سرمایهٔ موکلین هم‌سرمایه‌گذاری می‌شود.",
    meetingBtn: "هماهنگی جلسهٔ محرمانه در ژنو یا لندن",
    meetingDone: "درخواست جلسهٔ خصوصی با شریک ارشد ثبت شد.",
    footerLeft: "آئورلیا هریتیج · بانکداری خصوصی مستقل ژنو و لندن",
    footerRight: "پالت سبز زمردی بریتانیایی (#0C2920) و کرم ولوم (#F7F4EC)",
  },
  en: {
    brand: "Aurelia Heritage",
    ctaNav: "Geneva Desk",
    heritageBadge: "GENEVA · LONDON · ESTABLISHED 1894",
    heroTitle: "Generational Stewardship Built to Outlast Cycles.",
    heroSub:
      "Independent partner-owned private banking combining conservative Swiss balance-sheet discipline, multi-generational endowments, and museum art patronage.",
    heroCta: "Open 10-Year Allocation Model",
    pillars: [
      { v: "CHF 48B", k: "Family assets under stewardship" },
      { v: "26.4%", k: "CET1 Tier-1 capital ratio" },
      { v: "132 YRS", k: "Unbroken partner ownership" },
      { v: "04", k: "Private houses across Europe & Gulf" },
    ],
    simHeading: "Multi-Asset 10-Year Endowment Simulator",
    simSub: "Adjust initial mandate capital and stewardship profile to model 10-year compounding and asset weights.",
    principalLabel: "Initial Mandate (CHF Millions)",
    projectedLabel: "Projected 10-Year Value",
    allocLabels: { bonds: "Swiss Sovereign Debt", equity: "Private Industrial Equity", artReal: "Real Assets & Fine Art" },
    strategies: [
      {
        id: "preserve",
        name: "Capital Preservation",
        cagr: 0.052,
        bonds: 55,
        equity: 25,
        artReal: 20,
        note: "Designed for real purchasing-power protection and minimal drawdown across macro cycles.",
      },
      {
        id: "balanced",
        name: "Endowment Balance",
        cagr: 0.078,
        bonds: 35,
        equity: 40,
        artReal: 25,
        note: "Classic institutional weight balancing sovereign liquidity with durable industrial growth.",
      },
      {
        id: "growth",
        name: "Generational Compounding",
        cagr: 0.104,
        bonds: 15,
        equity: 55,
        artReal: 30,
        note: "Long-horizon private ownership across European mid-cap leaders and museum-grade real assets.",
      },
    ],
    vaultTitle: "Fine-Art Patronage & Conservation Advisory",
    vaultBody:
      "Provenance diligence, climate-controlled storage, and institutional museum loans curated for private collections.",
    deskTitle: "Direct Senior-Partner Alignment Since 1894",
    deskBody:
      "Zero proprietary structured products—managing partners co-invest their own personal capital alongside client mandates.",
    meetingBtn: "Request Confidential Partner Briefing",
    meetingDone: "Your confidential briefing request has been routed to our Geneva partners.",
    footerLeft: "Aurelia Heritage · Independent Swiss-British Private Bank",
    footerRight: "British Racing Emerald (#0C2920) & Cream Vellum (#F7F4EC)",
  },
  ar: {
    brand: "أوريليا هيريتج",
    ctaNav: "مكتب جنيف الخاص",
    heritageBadge: "GENEVA · LONDON · ESTABLISHED 1894",
    heroTitle: "صيانةٌ للثروات عبر الأجيال بوقارِ قرنٍ كامل.",
    heroSub:
      "مصرفية سويسرية خاصة مستقلة مملوكة للشركاء؛ إدارة محافظ العائلات والأوقاف ورعاية المجموعات الفنية المتحفية.",
    heroCta: "افتح محاكي الأصول لـ١٠ سنوات",
    pillars: [
      { v: "CHF 48B", k: "أصول عائلية تحت الإشراف" },
      { v: "26.4%", k: "نسبة كفاية رأس المال CET1" },
      { v: "132 YRS", k: "ملكية مستقلة للشركاء" },
      { v: "04", k: "مكاتب خاصة في أوروبا والخليج" },
    ],
    simHeading: "محاكي توزيع الأصول والنمو خلال ١٠ سنوات",
    simSub: "اضبط رأس المال واستراتيجية المحفظة لمشاهدة منحنى النمو التراكمي وأوزان الأصول.",
    principalLabel: "رأس المال المبدئي (مليون فرنك)",
    projectedLabel: "القيمة التقديرية بعد ١٠ سنوات",
    allocLabels: { bonds: "سندات سيادية سويسرية", equity: "ملكية خاصة وصناعية", artReal: "عقارات وفنون متحفية" },
    strategies: [
      {
        id: "preserve",
        name: "حفظ رأس المال",
        cagr: 0.052,
        bonds: 55,
        equity: 25,
        artReal: 20,
        note: "أولوية الحفاظ على القوة الشرائية مع أقل تذبذب ممكن عبر الدورات الاقتصادية.",
      },
      {
        id: "balanced",
        name: "توازن الوقف المؤسسي",
        cagr: 0.078,
        bonds: 35,
        equity: 40,
        artReal: 25,
        note: "توازن كلاسيكي يجمع السيولة السيادية مع النمو الصناعي المستقر.",
      },
      {
        id: "growth",
        name: "نمو عبر الأجيال",
        cagr: 0.104,
        bonds: 15,
        equity: 55,
        artReal: 30,
        note: "تركيز طويل الأمد على الملكية الخاصة والأصول النادرة ذات القيمة الدائمة.",
      },
    ],
    vaultTitle: "رعاية الفنون المتحفية وحفظ المجموعات",
    vaultBody:
      "استشارات الاقتناء والتأمين المتخصص وإعارة الأعمال الفنية لأعرق المتاحف الأوروبية.",
    deskTitle: "شريك أول مباشر يضع مصلحة عائلتك أولاً",
    deskBody:
      "يستثمر الشركاء رؤوس أموالهم الخاصة جنباً إلى جنب مع محافظ العملاء لضمان تطابق المصالح.",
    meetingBtn: "طلب اجتماع سري في جنيف أو لندن",
    meetingDone: "تم توجيه طلب الاجتماع السري مباشرة إلى الشركاء في جنيف.",
    footerLeft: "أوريليا هيريتج · مصرفية خاصة مستقلة",
    footerRight: "الأخضر الزمردي الملكي (#0C2920) والورق العاجي (#F7F4EC)",
  },
};

export function EmeraldPrivatebankView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = VANGUARD_EDITIONS["emerald-privatebank"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [principalM, setPrincipalM] = useState(25);
  const [stratIdx, setStratIdx] = useState(1);
  const [booked, setBooked] = useState(false);

  const strat = copy.strategies[stratIdx] ?? copy.strategies[1];
  const points = Array.from({ length: 11 }, (_, yr) => principalM * Math.pow(1 + strat.cagr, yr));
  const finalVal = points[10];
  const maxY = Math.max(finalVal * 1.12, 40);

  const svgCoords = points.map((val, i) => {
    const x = 30 + (i / 10) * 500;
    const y = 190 - (val / maxY) * 155;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const polylinePoints = svgCoords.join(" ");
  const areaPoints = `30,190 ${polylinePoints} 530,190`;

  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-emerald-privatebank min-h-screen bg-[#0c2920] font-sans-body text-[#f7f4ec]"
    >
      <TopNav
        brand={copy.brand}
        world="emerald-privatebank"
        ctaLabel={copy.ctaNav}
        ctaHref="#endowment-model"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. BRITISH RACING EMERALD & VERDE ALPI MARBLE HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#091f18]">
        <img
          src={resolveAssetUrl("/art/emerald-privatebank/emerald-hero.webp")}
          alt={copy.brand}
          data-parallax="7"
          className="absolute inset-0 h-[112%] w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(12,41,32,0.72) 0%, rgba(12,41,32,0.34) 48%, rgba(12,41,32,0.96) 100%)",
          }}
        />

        <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-between px-5 pb-12 pt-28 sm:px-8 sm:pb-16">
          <div data-hero-stagger className="max-w-3xl space-y-5">
            <span dir="ltr" className="inline-flex items-center gap-2 rounded-full border border-[#b9975b]/45 bg-[#0c2920]/70 px-4 py-1.5 font-mono-telemetry text-[11px] tracking-widest text-[#e2c68f] backdrop-blur-md">
              <Landmark className="h-3.5 w-3.5" />
              <span>{copy.heritageBadge}</span>
            </span>
            <h1 className="font-serif-editorial display-leading text-[clamp(2.5rem,5.8vw,5.2rem)] font-semibold text-[#fbf8f1]">
              {copy.heroTitle}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#d9e5df] sm:text-base">
              {copy.heroSub}
            </p>
            <div>
              <a
                href="#endowment-model"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#b9975b] px-7 py-3.5 text-xs font-bold text-[#0c2920] transition hover:bg-[#f7f4ec] active:scale-[0.97]"
              >
                <span>{copy.heroCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div data-hero-stagger className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {copy.pillars.map((p) => (
              <div key={p.v} className="rounded-2xl border border-[#b9975b]/25 bg-[#0c2920]/70 p-4 backdrop-blur-xl sm:p-5">
                <p dir="ltr" className="font-serif-editorial text-2xl font-semibold text-[#e2c68f] sm:text-3xl">
                  {p.v}
                </p>
                <p className="mt-1.5 text-xs text-[#cde0d6]">{p.k}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CREAM VELLUM (#F7F4EC) — INTERACTIVE 10-YEAR ENDOWMENT SIMULATOR */}
      <section id="endowment-model" className="bg-[#f7f4ec] px-5 py-20 text-[#0c2920] sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="space-y-2">
              <h2 className="font-serif-editorial display-leading text-3xl font-semibold sm:text-5xl">
                {copy.simHeading}
              </h2>
              <p className="max-w-xl text-sm text-[#435c52]">{copy.simSub}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {copy.strategies.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStratIdx(idx)}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition",
                    idx === stratIdx
                      ? "border-[#0c2920] bg-[#0c2920] text-[#f7f4ec]"
                      : "border-[#0c2920]/25 bg-white text-[#0c2920] hover:border-[#0c2920]",
                  )}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 rounded-[30px] border border-[#0c2920]/16 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
            {/* Controls & Asset Allocation Bars */}
            <div className="space-y-6 lg:col-span-5">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span>{copy.principalLabel}</span>
                  <span dir="ltr" className="font-mono-telemetry text-base text-[#0c2920]">
                    CHF {principalM}M
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={principalM}
                  aria-label={copy.principalLabel}
                  onChange={(e) => setPrincipalM(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-[#0c2920]"
                />
              </div>

              <div className="rounded-2xl bg-[#0c2920] p-5 text-[#f7f4ec]">
                <p className="text-xs text-[#b8cec4]">{copy.projectedLabel}</p>
                <div className="mt-1.5 flex items-baseline justify-between">
                  <span dir="ltr" className="font-serif-editorial text-4xl font-semibold text-[#e2c68f]">
                    CHF {finalVal.toFixed(1)}M
                  </span>
                  <span dir="ltr" className="font-mono-telemetry text-xs text-[#86efac]">
                    +{(strat.cagr * 100).toFixed(1)}% / yr
                  </span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#435c52]">{strat.note}</p>

              <div className="space-y-3 border-t border-[#0c2920]/12 pt-4">
                {[
                  { label: copy.allocLabels.bonds, pct: strat.bonds, hex: "#0c2920" },
                  { label: copy.allocLabels.equity, pct: strat.equity, hex: "#2f6b55" },
                  { label: copy.allocLabels.artReal, pct: strat.artReal, hex: "#b9975b" },
                ].map((row) => (
                  <div key={row.label} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span>{row.label}</span>
                      <span dir="ltr" className="font-mono-telemetry font-bold">
                        {row.pct}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#eae6dc]">
                      <div
                        style={{ width: `${row.pct}%`, backgroundColor: row.hex }}
                        className="h-full rounded-full transition-all duration-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live 10-Year SVG Compounding Curve */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#0c2920]/12 bg-[#faf8f2] p-5 sm:p-7 lg:col-span-7">
              <div className="flex items-center justify-between font-mono-telemetry text-xs text-[#546d62]">
                <span dir="ltr">HORIZON: 2026 — 2036</span>
                <span className="inline-flex items-center gap-1.5 text-[#0c2920]">
                  <ShieldCheck className="h-4 w-4 text-[#b9975b]" />
                  <span>FINMA REGULATED</span>
                </span>
              </div>

              <svg viewBox="0 0 560 220" className="my-4 h-auto w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="emGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0c2920" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#0c2920" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                {[50, 95, 140, 190].map((y) => (
                  <line key={y} x1="30" y1={y} x2="530" y2={y} stroke="#0c2920" strokeOpacity="0.1" />
                ))}
                <polygon points={areaPoints} fill="url(#emGrad)" />
                <polyline
                  points={polylinePoints}
                  fill="none"
                  stroke="#0c2920"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {points.map((v, i) => {
                  if (i !== 0 && i !== 5 && i !== 10) return null;
                  const x = 30 + (i / 10) * 500;
                  const y = 190 - (v / maxY) * 155;
                  return (
                    <g key={i}>
                      <circle cx={x} cy={y} r="5" fill="#b9975b" stroke="#0c2920" strokeWidth="2" />
                      <text
                        x={x}
                        y={212}
                        textAnchor="middle"
                        fill="#0c2920"
                        fontSize="10"
                        direction="ltr"
                        unicodeBidi="bidi-override"
                      >
                        {2026 + i}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="pt-2">
                {booked ? (
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#0c2920] px-5 py-3 text-xs font-medium text-[#f7f4ec]">
                    <Check className="h-4 w-4 text-[#e2c68f]" />
                    <span>{copy.meetingDone}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setBooked(true)}
                    className="cursor-pointer rounded-full bg-[#0c2920] px-6 py-3.5 text-xs font-bold text-[#f7f4ec] transition hover:bg-[#b9975b] hover:text-[#0c2920] active:scale-[0.97]"
                  >
                    {copy.meetingBtn}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ART PATRONAGE VAULT & PRIVATE LEDGER DIPTYCH */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <article className="overflow-hidden rounded-[26px] border border-[#b9975b]/24 bg-[#103328]">
            <img
              src={resolveAssetUrl("/art/emerald-privatebank/emerald-vault.webp")}
              alt={copy.vaultTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-serif-editorial text-2xl font-semibold text-[#f7f4ec]">
                {copy.vaultTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#c6dad0]">{copy.vaultBody}</p>
            </div>
          </article>

          <article className="overflow-hidden rounded-[26px] border border-[#b9975b]/24 bg-[#103328]">
            <img
              src={resolveAssetUrl("/art/emerald-privatebank/emerald-desk.webp")}
              alt={copy.deskTitle}
              data-reveal-img
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <h3 className="font-serif-editorial text-2xl font-semibold text-[#f7f4ec]">
                {copy.deskTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#c6dad0]">{copy.deskBody}</p>
            </div>
          </article>
        </div>
      </section>

      <footer className="border-t border-white/12 px-5 py-8 text-xs text-[#9cb8ac] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
