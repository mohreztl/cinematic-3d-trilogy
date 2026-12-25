"use client";

import { useState, type FormEvent } from "react";
import { Check, Layers, Sparkles, Zap } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { useLanguageStore } from "@/store/useLanguageStore";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/cn";

interface ScopeItem {
  id: string;
  label: string;
  price: number;
  days: number;
}

interface BrutalCopy {
  brand: string;
  marqueeItems: string[];
  headline: string;
  lead: string;
  ctaPrimary: string;
  estimatorTitle: string;
  estimatorSub: string;
  scopes: ScopeItem[];
  rushLabel: string;
  budgetLabel: string;
  timelineLabel: string;
  daysUnit: string;
  bookBtn: string;
  bookedMsg: string;
  emailPlaceholder: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, BrutalCopy> = {
  fa: {
    brand: "زیپ‌دراپ استودیو",
    marqueeItems: ["اسپرینت ۵ روزه", "هویت بصری", "سایت تعاملی", "دیزاین سیستم", "موشن لانچ"],
    headline: "برندت رو تو ۵ روز می‌سازیم، بدون جلسهٔ اضافه.",
    lead: "آژانس طراحی با روحیهٔ نئوبروتالیسم: سوییچ‌های زیر را بزن تا هزینه و زمان تحویل پروژه همان لحظه محاسبه شود.",
    ctaPrimary: "محاسبهٔ اسپرینت",
    estimatorTitle: "برآوردگر لمسی پروژه",
    estimatorSub: "ماژول‌های مورد نیازت را روشن یا خاموش کن:",
    scopes: [
      { id: "brand", label: "هویت بصری و لوگو", price: 1400, days: 3 },
      { id: "landing", label: "لندینگ پیج تعاملی", price: 1800, days: 4 },
      { id: "designsys", label: "دیزاین سیستم Figma", price: 1200, days: 3 },
      { id: "motion", label: "ویدیوی موشن لانچ", price: 950, days: 2 },
    ],
    rushLabel: "تحویل فوق‌سریع (۴۰٪ سریع‌تر)",
    budgetLabel: "برآورد نهایی",
    timelineLabel: "زمان تحویل",
    daysUnit: "روز کاری",
    bookBtn: "رزرو اسپرینت همین هفته",
    bookedMsg: "بریف شما با موفقیت ثبت شد! لینک کیک‌آف تا ۲ ساعت آینده ارسال می‌شود.",
    emailPlaceholder: "founder@startup.io",
    footerLeft: "زیپ‌دراپ استودیو · نئوبروتالیسم شاد",
    footerRight: "الهام از Neubrutalism SaaS در Dribbble",
  },
  en: {
    brand: "ZipDrop Studio",
    headline: "Ship your boldest brand sprint in 5 sharp days.",
    lead: "Zero bloat, zero endless decks. Flip the tactile switches below to build your sprint scope and see live pricing and turnaround instantly.",
    marqueeItems: ["5-DAY SPRINTS", "BRAND IDENTITY", "INTERACTIVE WEB", "FIGMA SYSTEMS", "LAUNCH MOTION"],
    ctaPrimary: "Build my sprint",
    estimatorTitle: "Tactile sprint scope builder",
    estimatorSub: "Toggle the deliverables your launch actually needs:",
    scopes: [
      { id: "brand", label: "Visual Identity & Logo", price: 1400, days: 3 },
      { id: "landing", label: "Interactive Landing Page", price: 1800, days: 4 },
      { id: "designsys", label: "Figma Design System", price: 1200, days: 3 },
      { id: "motion", label: "Launch Motion Reel", price: 950, days: 2 },
    ],
    rushLabel: "Turbo delivery (40% faster)",
    budgetLabel: "Sprint total",
    timelineLabel: "Turnaround",
    daysUnit: "business days",
    bookBtn: "Lock this sprint",
    bookedMsg: "Booked! Your kickoff board link lands in your inbox within 2 hours.",
    emailPlaceholder: "founder@startup.io",
    footerLeft: "ZipDrop Studio · Neo-Brutalist Agency",
    footerRight: "Inspired by Dribbble Neo-Brutalism UI",
  },
  ar: {
    brand: "استوديو زيب دروب",
    marqueeItems: ["تنفيذ ٥ أيام", "هوية بصرية", "صفحة تفاعلية", "نظام تصميم", "موشن إطلاق"],
    headline: "نطلق هويتك وموقعك في ٥ أيام بلا اجتماعات مملة.",
    lead: "وكالة تصميم بأسلوب نيوبروتاليسم جريء: اضغط على المفاتيح بالأسفل لحساب التكلفة ومدة التسليم فوراً.",
    ctaPrimary: "احسب مشروعك الآن",
    estimatorTitle: "حاسبة نطاق العمل التفاعلية",
    estimatorSub: "فعّل الخدمات التي يحتاجها إطلاق مشروعك:",
    scopes: [
      { id: "brand", label: "الهوية البصرية والشعار", price: 1400, days: 3 },
      { id: "landing", label: "صفحة هبوط تفاعلية", price: 1800, days: 4 },
      { id: "designsys", label: "نظام تصميم Figma", price: 1200, days: 3 },
      { id: "motion", label: "فيديو موشن للإطلاق", price: 950, days: 2 },
    ],
    rushLabel: "تسليم فائق السرعة (أسرع ٤٠٪)",
    budgetLabel: "إجمالي التكلفة",
    timelineLabel: "مدة التسليم",
    daysUnit: "أيام عمل",
    bookBtn: "احجز سبرينت هذا الأسبوع",
    bookedMsg: "تم الحجز! سنرسل رابط بدء المشروع خلال ساعتين.",
    emailPlaceholder: "founder@startup.io",
    footerLeft: "استوديو زيب دروب · نيوبروتاليسم جريء",
    footerRight: "مستوحى من تصاميم Neo-Brutalism في Dribbble",
  },
};

export function NeopopStudioView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const [activeIds, setActiveIds] = useState<string[]>(["brand", "landing"]);
  const [rush, setRush] = useState(false);
  const [email, setEmail] = useState("");
  const [booked, setBooked] = useState(false);

  const toggleScope = (id: string) => {
    setBooked(false);
    setActiveIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id],
    );
  };

  const selected = copy.scopes.filter((s) => activeIds.includes(s.id));
  const rawPrice = selected.reduce((sum, s) => sum + s.price, 0);
  const totalPrice = rush ? Math.round(rawPrice * 1.25) : rawPrice;
  const rawDays = selected.reduce((sum, s) => sum + s.days, 0);
  const totalDays = rush ? Math.max(2, Math.round(rawDays * 0.6)) : rawDays;

  const handleBook = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setBooked(true);
  };

  return (
    <div className="theme-neopop-studio min-h-screen overflow-x-clip bg-[#fffdf5] font-sans-body text-[#0e0e0e]">
      <TopNav
        brand={copy.brand}
        world="neopop-studio"
        ctaLabel={copy.ctaPrimary}
        ctaHref="#estimator"
        accentClass="border-2 border-[#0e0e0e] bg-white text-[#0e0e0e] hover:bg-[#10e59a]"
      />

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        {/* Bold Neo-Brutalist Hero Block */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border-[2.5px] border-[#0e0e0e] bg-[#ffe500] p-8 shadow-[8px_8px_0_#0e0e0e] sm:p-12 lg:col-span-8">
            <h1 className="font-display-marine text-4xl font-black leading-[1.12] sm:text-6xl">
              {copy.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#0e0e0e]/85">
              {copy.lead}
            </p>
            <a
              href="#estimator"
              className="mt-7 inline-flex items-center gap-2 rounded-xl border-[2.5px] border-[#0e0e0e] bg-[#0e0e0e] px-7 py-3.5 text-sm font-bold text-[#ffe500] shadow-[4px_4px_0_#7c3aed] transition hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              <Zap className="h-4 w-4" />
              <span>{copy.ctaPrimary}</span>
            </a>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="rounded-2xl border-[2.5px] border-[#0e0e0e] bg-[#10e59a] p-6 shadow-[6px_6px_0_#0e0e0e]">
              <Sparkles className="h-7 w-7 text-[#0e0e0e]" />
              <p dir="ltr" className="mt-4 font-mono-telemetry text-4xl font-black">
                142+
              </p>
              <p className="mt-1 text-xs font-bold">
                {locale === "fa"
                  ? "لانچ موفق استارتاپی در ۲ سال گذشته"
                  : locale === "ar"
                    ? "إطلاق ناجح لشركات ناشئة في عامين"
                    : "Startup launches shipped in 24 months"}
              </p>
            </div>
            <div className="rounded-2xl border-[2.5px] border-[#0e0e0e] bg-[#7c3aed] p-6 text-white shadow-[6px_6px_0_#0e0e0e]">
              <Layers className="h-7 w-7" />
              <p dir="ltr" className="mt-4 font-mono-telemetry text-4xl font-black">
                4.9 / 5
              </p>
              <p className="mt-1 text-xs font-bold">
                {locale === "fa"
                  ? "رضایت تیم‌های محصول"
                  : locale === "ar"
                    ? "رضا فرق المنتجات"
                    : "Founder satisfaction score"}
              </p>
            </div>
          </div>
        </section>

        {/* Kinetic Ticker Marquee */}
        <div
          aria-hidden="true"
          dir="ltr"
          className="mt-10 overflow-hidden rounded-xl border-[2.5px] border-[#0e0e0e] bg-[#0e0e0e] py-3.5 text-[#ffe500]"
        >
          <div className="animate-marquee gap-10 font-display-marine text-sm font-black tracking-wide">
            {[...copy.marqueeItems, ...copy.marqueeItems, ...copy.marqueeItems, ...copy.marqueeItems].map(
              (item, idx) => (
                <span key={`${item}-${idx}`} className="inline-flex items-center gap-3 px-4">
                  <span>★</span>
                  <span>{item}</span>
                </span>
              ),
            )}
          </div>
        </div>

        {/* Interactive Tactile Switch Estimator */}
        <section
          id="estimator"
          className="mt-12 grid scroll-mt-28 grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="rounded-2xl border-[2.5px] border-[#0e0e0e] bg-white p-6 shadow-[8px_8px_0_#0e0e0e] sm:p-8 lg:col-span-7">
            <h2 className="font-display-marine text-2xl font-black sm:text-3xl">
              {copy.estimatorTitle}
            </h2>
            <p className="mt-2 text-sm font-medium text-[#3b3b3b]">
              {copy.estimatorSub}
            </p>

            <div className="mt-6 space-y-3">
              {copy.scopes.map((item) => {
                const on = activeIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleScope(item.id)}
                    aria-pressed={on}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between rounded-xl border-[2.5px] border-[#0e0e0e] px-4 py-4 text-start transition",
                      on
                        ? "bg-[#10e59a] shadow-[4px_4px_0_#0e0e0e]"
                        : "bg-[#fffdf5] hover:bg-[#ffe500]/35",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "inline-flex h-6 w-6 items-center justify-center rounded-md border-2 border-[#0e0e0e]",
                          on ? "bg-[#0e0e0e] text-[#10e59a]" : "bg-white",
                        )}
                      >
                        {on && <Check className="h-4 w-4" />}
                      </span>
                      <span className="text-sm font-bold">{item.label}</span>
                    </div>
                    <span dir="ltr" className="font-mono-telemetry text-sm font-black">
                      ${item.price}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setRush((v) => !v)}
                aria-pressed={rush}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between rounded-xl border-[2.5px] border-[#0e0e0e] px-4 py-4 text-start transition",
                  rush
                    ? "bg-[#ffe500] shadow-[4px_4px_0_#0e0e0e]"
                    : "bg-[#fffdf5] border-dashed",
                )}
              >
                <span className="text-sm font-black">{copy.rushLabel}</span>
                <span dir="ltr" className="font-mono-telemetry text-xs font-black">
                  +25%
                </span>
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border-[2.5px] border-[#0e0e0e] bg-[#0e0e0e] p-7 text-white shadow-[8px_8px_0_#7c3aed] lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold text-[#ffe500]">{copy.budgetLabel}</p>
                <p dir="ltr" className="mt-1 font-mono-telemetry text-5xl font-black">
                  ${totalPrice}
                </p>
              </div>
              <div className="border-t-2 border-white/20 pt-5">
                <p className="text-xs font-bold text-[#10e59a]">{copy.timelineLabel}</p>
                <p className="mt-1 text-2xl font-black">
                  <span dir="ltr" className="font-mono-telemetry">
                    {totalDays}
                  </span>{" "}
                  {copy.daysUnit}
                </p>
              </div>
            </div>

            {booked ? (
              <div
                role="status"
                className="mt-8 rounded-xl border-2 border-[#10e59a] bg-[#10e59a] p-4 text-xs font-bold text-[#0e0e0e]"
              >
                {copy.bookedMsg}
              </div>
            ) : (
              <form onSubmit={handleBook} className="mt-8 space-y-3">
                <input
                  type="email"
                  required
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={copy.emailPlaceholder}
                  className="w-full rounded-xl border-2 border-white bg-[#1a1a1a] px-4 py-3 text-sm font-medium text-white placeholder:text-white/45 focus:border-[#ffe500] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-xl border-2 border-[#0e0e0e] bg-[#ffe500] py-3.5 text-sm font-black text-[#0e0e0e] transition hover:bg-[#10e59a]"
                >
                  {copy.bookBtn}
                </button>
              </form>
            )}
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-2 border-t-[2.5px] border-[#0e0e0e] pt-6 text-xs font-bold sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </footer>
      </main>
    </div>
  );
}
