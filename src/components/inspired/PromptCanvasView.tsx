"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowLeft, CheckCircle2, Sparkles, Workflow } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { useLanguageStore } from "@/store/useLanguageStore";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/cn";

type ScenarioKey = "support" | "legal" | "growth" | "devops";

interface ScenarioData {
  label: Record<Locale, string>;
  hoursSaved: string;
  accuracy: string;
  steps: Record<Locale, [string, string, string, string]>;
  tools: string[];
}

const SCENARIOS: Record<ScenarioKey, ScenarioData> = {
  support: {
    label: { fa: "پشتیبانی فروشگاهی", en: "E-Commerce Support", ar: "دعم المتاجر" },
    hoursSaved: "148 h / mo",
    accuracy: "94.6%",
    steps: {
      fa: ["دریافت پیام مشتری", "بررسی وضعیت سفارش", "محاسبه مرجوعی خودکار", "ارسال پاسخ تأییدشده"],
      en: ["Ingest customer ticket", "Lookup live order status", "Verify refund eligibility", "Draft verified reply"],
      ar: ["استلام رسالة العميل", "فحص حالة الطلب", "التحقق من الاسترجاع", "إرسال الرد المعتمد"],
    },
    tools: ["Shopify", "Zendesk", "Stripe", "Slack"],
  },
  legal: {
    label: { fa: "ممیزی قرارداد حقوقی", en: "Legal Contract Audit", ar: "تدقيق العقود" },
    hoursSaved: "92 h / mo",
    accuracy: "98.1%",
    steps: {
      fa: ["خواندن فایل PDF قرارداد", "استخراج بندهای پرریسک", "مقایسه با پلی‌بوک شرکت", "گزارش خلاصه برای وکیل"],
      en: ["Parse uploaded PDF", "Flag risky indemnity clauses", "Compare company playbook", "Produce counsel brief"],
      ar: ["قراءة ملف PDF", "رصد البنود عالية المخاطر", "المقارنة بالسياسة المعتمدة", "ملخص للمستشار القانوني"],
    },
    tools: ["Notion", "Google Drive", "DocuSign", "HubSpot"],
  },
  growth: {
    label: { fa: "موتور محتوای رشد", en: "Growth Content Engine", ar: "محرك محتوى النمو" },
    hoursSaved: "116 h / mo",
    accuracy: "91.8%",
    steps: {
      fa: ["تحلیل ترندهای جست‌وجو", "تولید مقاله سه‌زبانه", "ساخت اسلاید شبکه‌های اجتماعی", "زمان‌بندی انتشار خودکار"],
      en: ["Cluster search intent", "Draft trilingual articles", "Render social carousel cards", "Schedule omni-channel publish"],
      ar: ["تحليل نوايا البحث", "صياغة مقالات ثلاثية اللغات", "توليد بطاقات التواصل", "جدولة النشر التلقائي"],
    },
    tools: ["Ahrefs", "Webflow", "Figma", "Linear"],
  },
  devops: {
    label: { fa: "پایش و بازیابی DevOps", en: "Realtime DevOps Guard", ar: "حماية DevOps الفورية" },
    hoursSaved: "174 h / mo",
    accuracy: "99.2%",
    steps: {
      fa: ["دریافت هشدار خطای 5xx", "تطبیق با آخرین دیپلوی", "پیشنهاد Rollback ایمن", "اطلاع‌رسانی به تیم آنکال"],
      en: ["Capture 5xx spike alert", "Correlate latest commit diff", "Stage safe rollback PR", "Notify on-call channel"],
      ar: ["رصد ارتفاع أخطاء 5xx", "ربط الخطأ بآخر تعديل", "تجهيز طلب تراجع آمن", "إشعار فريق المناوبة"],
    },
    tools: ["GitHub", "Sentry", "Docker", "PagerDuty"],
  },
};

interface PromptCopy {
  brand: string;
  headline: string;
  lead: string;
  placeholder: string;
  runBtn: string;
  graphTitle: string;
  savedLabel: string;
  accuracyLabel: string;
  customBadge: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, PromptCopy> = {
  fa: {
    brand: "سینث‌فلو AI",
    headline: "بنویسید چه کاری خودکار شود؛ صفحه همین لحظه ساخته می‌شود",
    lead: "به جای مطالعهٔ بروشور ثابت، یکی از سناریوها را انتخاب کنید یا دستور خودتان را تایپ نمایید تا گراف اتوماسیون و ROI آنی بازسازی شود.",
    placeholder: "مثلاً: فاکتورهای ایمیل را بخوان و در نرم‌افزار حسابداری ثبت کن...",
    runBtn: "ساخت گراف زنده",
    graphTitle: "جریان کار تولیدشدهٔ زنده",
    savedLabel: "صرفه‌جویی زمان ماهانه",
    accuracyLabel: "دقت تأییدشده",
    customBadge: "بازچینی‌شده با دستور اختصاصی شما",
    footerLeft: "سینث‌فلو AI · لندینگ هوشمند AI-Native",
    footerRight: "الهام از Conversational Landing Pages 2026",
  },
  en: {
    brand: "SynthFlow AI",
    headline: "Describe the workflow; watch the page assemble itself",
    lead: "No static brochure. Pick a preset or enter your own goal below to dynamically regenerate live workflow nodes, ROI metrics, and connected tools.",
    placeholder: "e.g. Read incoming invoice PDFs and reconcile inside ERP...",
    runBtn: "Generate live flow",
    graphTitle: "Generated automation pipeline",
    savedLabel: "Monthly hours saved",
    accuracyLabel: "Verified accuracy",
    customBadge: "Adapted live to your prompt",
    footerLeft: "SynthFlow AI · AI-Native Conversational Landing",
    footerRight: "Inspired by 2026 AI-Native Hero Concepts",
  },
  ar: {
    brand: "سينث فلو AI",
    headline: "اكتب المهمة المطلوبة وستُبنى الصفحة أمامك فوراً",
    lead: "بدلاً من الصفحات الثابتة، اختر سيناريو أو اكتب هدفك ليُعاد توليد مخطط الأتمتة وحساب العائد والتكاملات مباشرة.",
    placeholder: "مثال: اقرأ فواتير البريد وسجّلها تلقائياً في النظام المحاسبي...",
    runBtn: "توليد التدفق الحي",
    graphTitle: "مخطط الأتمتة المولّد مباشرة",
    savedLabel: "الساعات الموفّرة شهرياً",
    accuracyLabel: "الدقة المعتمدة",
    customBadge: "مُعاد تشكيله وفق أمرك",
    footerLeft: "سينث فلو AI · صفحة محادثة ذكية",
    footerRight: "مستوحى من تصاميم AI-Native لعام 2026",
  },
};

export function PromptCanvasView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const [scenario, setScenario] = useState<ScenarioKey>("support");
  const [promptInput, setPromptInput] = useState("");
  const [customPrompt, setCustomPrompt] = useState<string | null>(null);

  const active = SCENARIOS[scenario];
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const handleGenerate = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = promptInput.trim();
    if (!cleaned) return;
    setCustomPrompt(cleaned);
    // Route intelligently to closest workflow blueprint
    if (/legal|contract|حقوق|قرارداد|عقد/i.test(cleaned)) setScenario("legal");
    else if (/seo|content|محتوا|سئو|نمو/i.test(cleaned)) setScenario("growth");
    else if (/deploy|server|devops|سرور|خطا/i.test(cleaned)) setScenario("devops");
    else setScenario("support");
  };

  return (
    <div className="theme-prompt-canvas min-h-screen bg-[#09090b] font-sans-body text-[#f4f4f5]">
      <TopNav
        brand={copy.brand}
        world="prompt-canvas"
        ctaLabel={copy.runBtn}
        ctaHref="#prompt"
        accentClass="border-[#2dd4bf]/45 text-[#ccfbf1] hover:bg-[#2dd4bf]/18"
      />

      <main className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        {/* Centered AI-Native Prompt-First Hero */}
        <section id="prompt" className="text-center">
          <h1 className="mx-auto max-w-4xl font-display-marine marine-leading text-4xl font-bold text-white sm:text-6xl">
            {copy.headline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#a1a1aa]">
            {copy.lead}
          </p>

          <form
            onSubmit={handleGenerate}
            className="mx-auto mt-8 flex max-w-3xl flex-col gap-3 rounded-3xl border border-[#2dd4bf]/35 bg-[#121216] p-3 shadow-[0_24px_64px_rgba(0,0,0,0.5)] sm:flex-row sm:items-center sm:rounded-full sm:ps-6"
          >
            <Sparkles className="hidden h-5 w-5 shrink-0 text-[#2dd4bf] sm:block" />
            <input
              type="text"
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder={copy.placeholder}
              className="flex-1 bg-transparent py-2 text-sm text-white placeholder:text-[#71717a] focus:outline-none"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-full bg-[#2dd4bf] px-6 py-3 text-sm font-semibold text-[#051412] transition hover:bg-[#5eead4]"
            >
              {copy.runBtn}
            </button>
          </form>

          {/* Preset Scenario Chips */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => {
              const isSelected = scenario === key && !customPrompt;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setScenario(key);
                    setCustomPrompt(null);
                  }}
                  aria-pressed={isSelected}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition",
                    isSelected
                      ? "border-[#2dd4bf] bg-[#2dd4bf]/20 text-[#99f6e4]"
                      : "border-white/12 bg-white/[0.03] text-[#d4d4d8] hover:border-white/30",
                  )}
                >
                  {SCENARIOS[key].label[locale]}
                </button>
              );
            })}
          </div>
        </section>

        {/* Dynamically Assembled Live Workflow Canvas */}
        <section className="mt-16 rounded-3xl border border-white/12 bg-[#121216] p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
              <Workflow className="h-4 w-4 text-[#2dd4bf]" />
              <span>{copy.graphTitle}: {active.label[locale]}</span>
            </div>
            {customPrompt && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#a78bfa]/20 px-3 py-1 text-xs text-[#ddd6fe]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {copy.customBadge}
              </span>
            )}
          </div>

          {/* 4-Step Connected Node Pipeline */}
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-4">
            {active.steps[locale].map((stepText, idx) => (
              <div key={stepText} className="relative flex items-center gap-3">
                <div className="flex-1 rounded-2xl border border-white/12 bg-[#09090b] p-5">
                  <span dir="ltr" className="font-mono-telemetry text-[11px] text-[#2dd4bf]">
                    NODE 0{idx + 1}
                  </span>
                  <p className="mt-2 text-sm font-medium text-white">{stepText}</p>
                </div>
                {idx < 3 && (
                  <ArrowIcon
                    aria-hidden="true"
                    className="hidden h-4 w-4 shrink-0 text-[#52525b] md:block"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Projected ROI & Tool Stack */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
              <p className="text-xs text-[#a1a1aa]">{copy.savedLabel}</p>
              <p dir="ltr" className="mt-1 font-mono-telemetry text-2xl font-bold text-[#2dd4bf]">
                {active.hoursSaved}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
              <p className="text-xs text-[#a1a1aa]">{copy.accuracyLabel}</p>
              <p dir="ltr" className="mt-1 font-mono-telemetry text-2xl font-bold text-[#a78bfa]">
                {active.accuracy}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-black/35 p-4">
              {active.tools.map((tool) => (
                <span
                  key={tool}
                  dir="ltr"
                  className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1 font-mono-telemetry text-xs text-[#e4e4e7]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#71717a] sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </footer>
      </main>
    </div>
  );
}
