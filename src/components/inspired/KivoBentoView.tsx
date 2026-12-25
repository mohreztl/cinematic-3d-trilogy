"use client";

import { useState, type MouseEvent, type FormEvent } from "react";
import {
  Activity,
  Check,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Lock,
  MessageSquare,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { useLanguageStore } from "@/store/useLanguageStore";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/cn";

type AgentTab = "code" | "sql" | "triage";

interface KivoCopy {
  brand: string;
  headline: string;
  lead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  workbenchTitle: string;
  tabs: Record<AgentTab, { label: string; prompt: string; output: string[]; saved: string }>;
  metricsLabel: string;
  metricsSub: string;
  securityTitle: string;
  securityBody: string;
  stackTitle: string;
  pricingTitle: string;
  pricingSub: string;
  seatsLabel: string;
  perMonth: string;
  planName: string;
  features: [string, string, string, string];
  emailPlaceholder: string;
  joinBtn: string;
  joinedMsg: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, KivoCopy> = {
  fa: {
    brand: "کیوو AI",
    headline: "زیرساختِ ایجنت‌های مهندسی برای تیم‌هایی که سریع شیپ می‌کنند",
    lead: "بررسی خودکار پول‌ریکوئست، تحلیل کوئری‌های پایگاه‌داده و تریاژ تیکت‌های فنی در یک فضای بنتو با نورافکن زنده و کنترل کامل دسترسی.",
    ctaPrimary: "شروع آزمایش رایگان",
    ctaSecondary: "تست محیط زنده",
    workbenchTitle: "میز کار زندهٔ ایجنت‌ها",
    tabs: {
      code: {
        label: "بازبینی کد",
        prompt: "kivo review --pr 418 --strict",
        output: [
          "✓ شناسایی کوئری N+1 در orders.service.ts:94",
          "✓ پیشنهاد include یکپارچه — کاهش تأخیر 74ms",
          "✓ تأیید پوشش تست واحد (96.2%)",
        ],
        saved: "4.2 h / PR",
      },
      sql: {
        label: "کوپایلوت SQL",
        prompt: "kivo query \"درآمد ماهانه به تفکیک کانال\"",
        output: [
          "SELECT channel, SUM(net_total) FROM invoices",
          "WHERE paid_at >= now() - interval '90 days'",
          "→ اجرا در 11.4ms روی Postgres Read-Replica",
        ],
        saved: "18 min / report",
      },
      triage: {
        label: "تریاژ فنی",
        prompt: "kivo triage --queue support-tier2",
        output: [
          "• اولویت بالا: خطای Timeout در وبهوک پرداخت #921",
          "• اتصال خودکار به لاگ Caddy و کامیت d41f8c",
          "• پیش‌نویس پاسخ آماده برای تأیید مهندس",
        ],
        saved: "68% auto-routed",
      },
    },
    metricsLabel: "تأخیر P95 خوشهٔ اجرا",
    metricsSub: "پایش زنده در ۳ منطقه اروپایی و خاورمیانه",
    securityTitle: "امنیت در حد بانک و ایزوله‌سازی کامل",
    securityBody: "مدل‌ها فقط در سندباکس اختصاصی شما اجرا می‌شوند و هیچ داده‌ای برای آموزش مجدد ذخیره نمی‌شود.",
    stackTitle: "اتصال یکپارچه با ابزارهای تیم",
    pricingTitle: "برآوردگر شفاف هزینه بر اساس تعداد مهندس",
    pricingSub: "هر صندلی شامل ۵٬۰۰۰ اجرای سندباکس و لاگ کامل ممیزی است.",
    seatsLabel: "تعداد اعضای تیم مهندسی",
    perMonth: "دلار در ماه",
    planName: "پلن Growth Cloud",
    features: [
      "سندباکس ایزولهٔ Docker برای هر وظیفه",
      "گزارش کامل ممیزی و RBAC سازمانی",
      "اتصال بومی با GitHub، Linear و Slack",
      "SLA پایداری 99.95% با پشتیبانی مهندسی",
    ],
    emailPlaceholder: "dev@company.com",
    joinBtn: "دریافت کلید Sandbox",
    joinedMsg: "کلید آزمایشی محیط سندباکس آماده و به ایمیل شما ارسال شد.",
    footerLeft: "کیوو AI · معماری بنتوگرید تاریک با الهام از Dribbble",
    footerRight: "Next.js · Tailwind v4 · تعامل نورافکن نشانگر",
  },
  en: {
    brand: "Kivo AI",
    headline: "Autonomous engineering agents built for teams that ship daily",
    lead: "Automated pull-request reviews, read-replica SQL diagnostics, and tier-2 incident triage unified inside a cursor-reactive dark bento workspace.",
    ctaPrimary: "Start free sandbox",
    ctaSecondary: "Try live workbench",
    workbenchTitle: "Live agent execution bench",
    tabs: {
      code: {
        label: "Code Review",
        prompt: "kivo review --pr 418 --strict",
        output: [
          "✓ Caught N+1 query inside orders.service.ts:94",
          "✓ Proposed batched include — 74 ms faster",
          "✓ Verified unit test coverage (96.2%)",
        ],
        saved: "4.2 h / PR",
      },
      sql: {
        label: "SQL Copilot",
        prompt: "kivo query \"Monthly net revenue by channel\"",
        output: [
          "SELECT channel, SUM(net_total) FROM invoices",
          "WHERE paid_at >= now() - interval '90 days'",
          "→ Executed in 11.4 ms on Postgres read-replica",
        ],
        saved: "18 min / report",
      },
      triage: {
        label: "Support Triage",
        prompt: "kivo triage --queue support-tier2",
        output: [
          "• High priority: Webhook timeout on order #921",
          "• Linked trace to Caddy logs & commit d41f8c",
          "• Root-cause reply drafted for engineer sign-off",
        ],
        saved: "68% auto-routed",
      },
    },
    metricsLabel: "P95 Cluster Latency",
    metricsSub: "Streaming live across EU and GCC edge regions",
    securityTitle: "Zero-retention isolated execution",
    securityBody: "Every run spins up inside your private VPC sandbox with zero third-party training retention.",
    stackTitle: "Native developer stack integrations",
    pricingTitle: "Transparent team pricing estimator",
    pricingSub: "Every seat includes 5,000 sandbox runs and full audit logging.",
    seatsLabel: "Engineering team seats",
    perMonth: "/ month",
    planName: "Growth Cloud",
    features: [
      "Isolated Docker sandbox per agent run",
      "Full audit trails and enterprise RBAC",
      "Native GitHub, Linear & Slack triggers",
      "99.95% uptime SLA with engineer support",
    ],
    emailPlaceholder: "dev@company.com",
    joinBtn: "Issue sandbox key",
    joinedMsg: "Your isolated sandbox key has been queued for your inbox.",
    footerLeft: "Kivo AI · Dark Spotlight Bento Inspired by Dribbble",
    footerRight: "Next.js · Tailwind v4 · Live Cursor Spotlight",
  },
  ar: {
    brand: "كيفو AI",
    headline: "وكلاء هندسة برمجيات مستقلون للفرق سريعة الإطلاق",
    lead: "مراجعة تلقائية لطلبات الدمج، وتحليل استعلامات قواعد البيانات، وفرز الأعطال التقنية داخل مساحة بنتو داكنة تستجيب لحركة المؤشر.",
    ctaPrimary: "ابدأ البيئة التجريبية",
    ctaSecondary: "جرّب المنصة الحيّة",
    workbenchTitle: "منصة تنفيذ الوكلاء المباشرة",
    tabs: {
      code: {
        label: "مراجعة الكود",
        prompt: "kivo review --pr 418 --strict",
        output: [
          "✓ رصد استعلام N+1 في orders.service.ts:94",
          "✓ اقتراح دمج الاستعلام — تسريع 74ms",
          "✓ تأكيد تغطية الاختبارات (96.2%)",
        ],
        saved: "4.2 h / PR",
      },
      sql: {
        label: "مساعد SQL",
        prompt: "kivo query \"صافي الإيرادات حسب القناة\"",
        output: [
          "SELECT channel, SUM(net_total) FROM invoices",
          "WHERE paid_at >= now() - interval '90 days'",
          "→ تنفيذ خلال 11.4ms على نسخة القراءة",
        ],
        saved: "18 min / report",
      },
      triage: {
        label: "فرز البلاغات",
        prompt: "kivo triage --queue support-tier2",
        output: [
          "• أولوية عالية: تأخر وبهوك الدفع للطلب #921",
          "• ربط تلقائي بسجلات Caddy والالتزام d41f8c",
          "• مسودة رد جاهزة لموافقة المهندس",
        ],
        saved: "68% auto-routed",
      },
    },
    metricsLabel: "زمن استجابة P95",
    metricsSub: "مراقبة مباشرة عبر مناطق أوروبا والخليج",
    securityTitle: "عزل كامل بلا احتفاظ بالبيانات",
    securityBody: "يُنفّذ كل أمر داخل بيئة خاصة معزولة دون استخدام بياناتك لتدريب أي نماذج خارجية.",
    stackTitle: "تكامل أصلي مع أدوات الفريق",
    pricingTitle: "حاسبة تسعير واضحة حسب حجم الفريق",
    pricingSub: "يشمل كل مقعد ٥٬٠٠٠ عملية تنفيذ وسجل تدقيق كامل.",
    seatsLabel: "عدد المهندسين",
    perMonth: "دولار / شهرياً",
    planName: "باقة Growth Cloud",
    features: [
      "بيئة Docker معزولة لكل مهمة",
      "سجل تدقيق كامل وصلاحيات RBAC",
      "تكامل مباشر مع GitHub وLinear وSlack",
      "اتفاقية توافر 99.95% بدعم هندسي مباشر",
    ],
    emailPlaceholder: "dev@company.com",
    joinBtn: "إصدار مفتاح التجربة",
    joinedMsg: "تم تجهيز مفتاح البيئة التجريبية وإرساله إلى بريدك الإلكتروني.",
    footerLeft: "كيفو AI · تصميم بنتو داكن مستوحى من Dribbble",
    footerRight: "Next.js · Tailwind v4 · إضاءة مؤشر تفاعلية",
  },
};

const SPARK_POINTS = [32, 28, 35, 22, 19, 24, 17, 15, 18, 13, 14, 11];

function updateSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
}

export function KivoBentoView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const [tab, setTab] = useState<AgentTab>("code");
  const [seats, setSeats] = useState(12);
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const monthlyCost = seats <= 5 ? seats * 39 : seats <= 20 ? seats * 32 : seats * 26;
  const activeTab = copy.tabs[tab];

  const sparkPath = SPARK_POINTS.map((v, i) => {
    const x = (i / (SPARK_POINTS.length - 1)) * 280;
    const y = 76 - ((v - 8) / 34) * 58;
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");

  const handleJoin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
  };

  return (
    <div className="theme-kivo-bento relative min-h-screen overflow-x-clip bg-[#07090e] font-sans-body text-[#f4f7fb]">
      {/* Subtle architectural dot grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(rgba(99,102,241,0.22) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[520px]"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(99,102,241,0.22), transparent 72%)",
        }}
      />

      <TopNav
        brand={copy.brand}
        world="kivo-bento"
        ctaLabel={copy.ctaPrimary}
        ctaHref="#pricing"
        accentClass="border-[#6366f1]/45 text-[#eef2ff] hover:bg-[#6366f1]/20"
      />

      <main className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        {/* Hero Statement */}
        <section className="mx-auto max-w-3xl text-center">
          <h1 className="font-display-marine marine-leading text-4xl font-bold tracking-tight text-white sm:text-6xl">
            {copy.headline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#a8b4c9] sm:text-lg">
            {copy.lead}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#pricing"
              className="rounded-full bg-[#6366f1] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#818cf8]"
            >
              {copy.ctaPrimary}
            </a>
            <a
              href="#bento"
              className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-[#e2e8f0] transition hover:border-white/30"
            >
              {copy.ctaSecondary}
            </a>
          </div>
        </section>

        {/* Cursor-Spotlight 12-Column Asymmetric Bento Matrix */}
        <section
          id="bento"
          className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-12"
        >
          {/* Large Hero Workbench Tile (8 cols) */}
          <div
            onMouseMove={updateSpotlight}
            className="bento-spotlight-card rounded-3xl border border-white/12 bg-[#0e121b]/92 p-6 sm:p-8 md:col-span-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Terminal className="h-4 w-4 text-[#818cf8]" />
                <span>{copy.workbenchTitle}</span>
              </div>
              <div className="flex gap-1.5 rounded-full border border-white/10 bg-black/40 p-1">
                {(["code", "sql", "triage"] as AgentTab[]).map((key) => {
                  const Icon =
                    key === "code" ? Code2 : key === "sql" ? Database : MessageSquare;
                  const active = tab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTab(key)}
                      aria-pressed={active}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition",
                        active
                          ? "bg-[#6366f1] text-white"
                          : "text-[#94a3b8] hover:text-white",
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{copy.tabs[key].label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#06080d] p-5">
              <div
                dir="ltr"
                className="flex items-center gap-2 font-mono-telemetry text-xs text-[#22d3ee]"
              >
                <span className="text-[#6366f1]">$</span>
                <span>{activeTab.prompt}</span>
              </div>
              <div className="mt-4 space-y-2.5 text-sm text-[#dbe4f3]">
                {activeTab.output.map((line) => (
                  <p key={line} className="leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#34d399]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Sandbox Verified
                </span>
                <span
                  dir="ltr"
                  className="rounded-full bg-[#6366f1]/20 px-3 py-1 font-mono-telemetry text-[#c7d2fe]"
                >
                  {activeTab.saved}
                </span>
              </div>
            </div>
          </div>

          {/* Live Latency Sparkline Tile (4 cols) */}
          <div
            onMouseMove={updateSpotlight}
            className="bento-spotlight-card flex flex-col justify-between rounded-3xl border border-white/12 bg-[#0e121b]/92 p-6 md:col-span-4"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#94a3b8]">
                <span className="inline-flex items-center gap-1.5">
                  <Activity className="h-3.5 w-3.5 text-[#22d3ee]" />
                  {copy.metricsLabel}
                </span>
                <span dir="ltr" className="font-mono-telemetry text-[#34d399]">
                  -41%
                </span>
              </div>
              <p
                dir="ltr"
                className="mt-3 font-mono-telemetry text-4xl font-bold text-white"
              >
                11.4 ms
              </p>
              <p className="mt-1 text-xs text-[#94a3b8]">{copy.metricsSub}</p>
            </div>
            <svg
              viewBox="0 0 280 84"
              className="mt-6 h-24 w-full"
              role="img"
              aria-label={copy.metricsLabel}
            >
              <path
                d={`${sparkPath} L280,84 L0,84 Z`}
                fill="rgba(34,211,238,0.12)"
              />
              <path
                d={sparkPath}
                fill="none"
                stroke="#22d3ee"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Security Tile (4 cols) */}
          <div
            onMouseMove={updateSpotlight}
            className="bento-spotlight-card rounded-3xl border border-white/12 bg-[#0e121b]/92 p-6 md:col-span-4"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#6366f1]/15 text-[#818cf8]">
              <Lock className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-white">
              {copy.securityTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#a8b4c9]">
              {copy.securityBody}
            </p>
            <div
              dir="ltr"
              className="mt-5 flex flex-wrap gap-2 font-mono-telemetry text-[11px] text-[#cbd5e1]"
            >
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1">
                SOC2 Type II
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1">
                Zero-Retention
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1">
                Private VPC
              </span>
            </div>
          </div>

          {/* Stack Integrations Tile (4 cols) */}
          <div
            onMouseMove={updateSpotlight}
            className="bento-spotlight-card rounded-3xl border border-white/12 bg-[#0e121b]/92 p-6 md:col-span-4"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#22d3ee]/15 text-[#22d3ee]">
              <GitBranch className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-white">
              {copy.stackTitle}
            </h2>
            <div
              dir="ltr"
              className="mt-5 grid grid-cols-2 gap-2.5 font-mono-telemetry text-xs"
            >
              {["GitHub PRs", "Linear Issues", "Postgres", "Slack Ops", "Cloudflare", "Sentry"].map(
                (tool) => (
                  <div
                    key={tool}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-[#dbe4f3]"
                  >
                    <Cpu className="h-3.5 w-3.5 text-[#818cf8]" />
                    <span>{tool}</span>
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Velocity Tile (4 cols) */}
          <div
            onMouseMove={updateSpotlight}
            className="bento-spotlight-card flex flex-col justify-between rounded-3xl border border-[#6366f1]/35 bg-gradient-to-br from-[#141936] to-[#0b0e18] p-6 md:col-span-4"
          >
            <Zap className="h-7 w-7 text-[#a5b4fc]" />
            <div className="mt-8">
              <p
                dir="ltr"
                className="font-mono-telemetry text-4xl font-bold text-white"
              >
                3.8×
              </p>
              <p className="mt-2 text-sm text-[#c7d2fe]">
                {locale === "fa"
                  ? "سرعت بالاتر در بستن تسک‌های بک‌اند و رفع باگ"
                  : locale === "ar"
                    ? "سرعة أعلى في إغلاق المهام البرمجية وإصلاح الأعطال"
                    : "Faster backend PR merge velocity across teams"}
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Seat Pricing Matrix */}
        <section id="pricing" className="mt-20 scroll-mt-28">
          <div
            onMouseMove={updateSpotlight}
            className="bento-spotlight-card mx-auto grid max-w-5xl grid-cols-1 gap-8 rounded-3xl border border-white/12 bg-[#0e121b]/95 p-7 sm:p-10 md:grid-cols-12"
          >
            <div className="space-y-5 md:col-span-7">
              <h2 className="font-display-marine text-2xl font-bold text-white sm:text-3xl">
                {copy.pricingTitle}
              </h2>
              <p className="text-sm text-[#a8b4c9]">{copy.pricingSub}</p>

              <label className="block space-y-3 pt-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#cbd5e1]">{copy.seatsLabel}</span>
                  <span
                    dir="ltr"
                    className="font-mono-telemetry text-sm font-semibold text-[#818cf8]"
                  >
                    {seats} seats
                  </span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={50}
                  value={seats}
                  onChange={(e) => setSeats(Number(e.target.value))}
                  className="w-full accent-[#6366f1]"
                />
              </label>

              <ul className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
                {copy.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs text-[#dbe4f3]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34d399]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#6366f1]/35 bg-[#070a12] p-6 md:col-span-5">
              <div>
                <span className="text-xs font-medium text-[#a5b4fc]">
                  {copy.planName}
                </span>
                <div className="mt-3 flex items-baseline gap-2">
                  <span
                    dir="ltr"
                    className="font-mono-telemetry text-4xl font-bold text-white"
                  >
                    ${monthlyCost}
                  </span>
                  <span className="text-xs text-[#94a3b8]">{copy.perMonth}</span>
                </div>
              </div>

              {joined ? (
                <p
                  role="status"
                  className="mt-6 rounded-xl border border-[#34d399]/35 bg-[#34d399]/10 p-3 text-xs text-[#a7f3d0]"
                >
                  {copy.joinedMsg}
                </p>
              ) : (
                <form onSubmit={handleJoin} className="mt-6 space-y-3">
                  <input
                    type="email"
                    required
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.emailPlaceholder}
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#6366f1] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-xl bg-[#6366f1] py-2.5 text-sm font-semibold text-white transition hover:bg-[#818cf8]"
                  >
                    {copy.joinBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        <footer className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#94a3b8] sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </footer>
      </main>
    </div>
  );
}
