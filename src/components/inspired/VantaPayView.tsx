"use client";

import { useState } from "react";
import { ArrowLeftRight, CreditCard, Lock, ShieldCheck, Unlock } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { useLanguageStore } from "@/store/useLanguageStore";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/cn";

type Currency = "USD" | "EUR" | "AED" | "GBP";

const RATES_FROM_USD: Record<Currency, number> = {
  USD: 1,
  EUR: 0.92,
  AED: 3.6725,
  GBP: 0.79,
};

interface VantaCopy {
  brand: string;
  headline: string;
  lead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  trustNote: string;
  fxTitle: string;
  sendLabel: string;
  receiveLabel: string;
  savingsLabel: string;
  cardTitle: string;
  frozenText: string;
  activeText: string;
  freezeBtn: string;
  unfreezeBtn: string;
  limitLabel: string;
  apiTitle: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, VantaCopy> = {
  fa: {
    brand: "وانتا پِی",
    headline: "خزانه‌داریِ چندارزی برای شرکت‌های بین‌المللی و استارتاپ‌ها",
    lead: "حساب‌های واقعی دلار، یورو، درهم و پوند با کارمزد نزدیک به نرخ واقعی بازار، کارت‌های مجازی کنترل‌پذیر و API آماده برای تسویهٔ آنی.",
    ctaPrimary: "افتتاح حساب شرکتی",
    ctaSecondary: "تور تعاملی",
    trustNote: "فقط می‌خوانیم و هیچ برداشت بدون تأیید شما انجام نمی‌شود · رمزنگاری ۲۵۶ بیتی",
    fxTitle: "مبدل زندهٔ خزانه و صرفه‌جویی",
    sendLabel: "مبلغ انتقال",
    receiveLabel: "مبلغ دریافتی (نرخ لحظه‌ای)",
    savingsLabel: "صرفه‌جویی نسبت به بانک سنتی",
    cardTitle: "کنترل زندهٔ کارت مجازی تیم",
    frozenText: "کارت مسدود است — تمام تراکنش‌ها متوقف شدند",
    activeText: "کارت فعال است — آماده پرداخت آنلاین",
    freezeBtn: "مسدودسازی آنی کارت",
    unfreezeBtn: "فعال‌سازی دوباره کارت",
    limitLabel: "سقف مصرف ماهانه",
    apiTitle: "تسویهٔ خودکار با چند خط کد",
    footerLeft: "وانتا پِی · اسپلیت‌هیرو فین‌تک چندارزی",
    footerRight: "الهام از Fintech UI 2026 در Dribbble",
  },
  en: {
    brand: "VantaPay",
    headline: "Multi-currency treasury built for borderless teams",
    lead: "Hold USD, EUR, AED, and GBP with transparent interbank FX, programmable virtual cards, and instant payout APIs engineered for modern CFOs.",
    ctaPrimary: "Open corporate account",
    ctaSecondary: "Take interactive tour",
    trustNote: "Read-only bank syncing — we never move funds without sign-off · AES-256",
    fxTitle: "Live FX & savings calculator",
    sendLabel: "You send",
    receiveLabel: "Recipient gets (mid-market)",
    savingsLabel: "Saved vs legacy bank",
    cardTitle: "Virtual team card controls",
    frozenText: "Card frozen — all authorizations paused",
    activeText: "Card active — ready for online spend",
    freezeBtn: "Freeze card instantly",
    unfreezeBtn: "Unfreeze card",
    limitLabel: "Monthly spend limit",
    apiTitle: "Programmable treasury API",
    footerLeft: "VantaPay · Split-Hero Multi-Currency Fintech",
    footerRight: "Inspired by Dribbble Fintech Concepts",
  },
  ar: {
    brand: "فانتا باي",
    headline: "خزينة متعددة العملات للشركات العالمية والفرق العابرة للحدود",
    lead: "احتفظ بحسابات الدولار واليورو والدرهم والجنيه الإسترليني بأسعار صرف شفافة وبطاقات افتراضية قابلة للتحكم وAPI للتسويات الفورية.",
    ctaPrimary: "افتح حساباً للشركة",
    ctaSecondary: "جولة تفاعلية",
    trustNote: "مزامنة للقراءة فقط — لا نُجري أي تحويل دون موافقتك · تشفير AES-256",
    fxTitle: "محوّل العملات وحساب التوفير الحي",
    sendLabel: "المبلغ المرسَل",
    receiveLabel: "المبلغ المستلَم (سعر السوق)",
    savingsLabel: "التوفير مقارنة بالبنك التقليدي",
    cardTitle: "تحكم فوري بالبطاقة الافتراضية",
    frozenText: "البطاقة مجمدة — جميع العمليات متوقفة",
    activeText: "البطاقة نشطة — جاهزة للدفع الإلكتروني",
    freezeBtn: "تجميد البطاقة فوراً",
    unfreezeBtn: "إعادة تفعيل البطاقة",
    limitLabel: "الحد الشهري للإنفاق",
    apiTitle: "تسويات تلقائية عبر API",
    footerLeft: "فانتا باي · خزينة فينتك متعددة العملات",
    footerRight: "مستوحى من تصاميم Fintech في Dribbble",
  },
};

export function VantaPayView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const [amount, setAmount] = useState(25000);
  const [fromCur, setFromCur] = useState<Currency>("USD");
  const [toCur, setToCur] = useState<Currency>("EUR");
  const [frozen, setFrozen] = useState(false);
  const [limit, setLimit] = useState(12000);

  const usdVal = amount / RATES_FROM_USD[fromCur];
  const converted = usdVal * RATES_FROM_USD[toCur];
  const legacyFee = amount * 0.032;
  const vantaFee = amount * 0.004;
  const saved = Math.max(0, Math.round(legacyFee - vantaFee));

  return (
    <div className="theme-vanta-pay min-h-screen bg-[#080b12] font-sans-body text-[#f8fafc]">
      <TopNav
        brand={copy.brand}
        world="vanta-pay"
        ctaLabel={copy.ctaPrimary}
        ctaHref="#controls"
        accentClass="border-[#10b981]/45 text-[#ecfdf5] hover:bg-[#10b981]/20"
      />

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        {/* 50/50 Split Hero with Live FX Converter */}
        <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <h1 className="font-display-marine marine-leading text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              {copy.headline}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#94a3b8]">
              {copy.lead}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#controls"
                className="rounded-full bg-[#10b981] px-6 py-3 text-sm font-semibold text-[#04140e] transition hover:bg-[#34d399]"
              >
                {copy.ctaPrimary}
              </a>
              <a
                href="#api"
                className="rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white transition hover:border-white/30"
              >
                {copy.ctaSecondary}
              </a>
            </div>
            <p className="flex items-center gap-2 text-xs text-[#94a3b8]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#10b981]" />
              <span>{copy.trustNote}</span>
            </p>
          </div>

          {/* Live FX Widget Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/12 bg-[#101622] p-6 shadow-[0_28px_72px_rgba(0,0,0,0.45)] sm:p-8">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-white">{copy.fxTitle}</h2>
                <span
                  dir="ltr"
                  className="rounded-full bg-[#10b981]/15 px-3 py-1 font-mono-telemetry text-[11px] text-[#34d399]"
                >
                  0.4% FX
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-[#080b12] p-4">
                  <div className="flex items-center justify-between text-xs text-[#94a3b8]">
                    <span>{copy.sendLabel}</span>
                    <select
                      aria-label="Source currency"
                      value={fromCur}
                      onChange={(e) => setFromCur(e.target.value as Currency)}
                      className="rounded-lg bg-white/10 px-2.5 py-1 font-mono-telemetry text-xs text-white focus:outline-none"
                    >
                      {(["USD", "EUR", "AED", "GBP"] as Currency[]).map((c) => (
                        <option key={c} value={c} className="bg-[#101622]">
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    type="number"
                    min={100}
                    dir="ltr"
                    value={amount}
                    onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-2 w-full bg-transparent font-mono-telemetry text-3xl font-bold text-white focus:outline-none"
                  />
                </div>

                <div className="flex justify-center">
                  <button
                    type="button"
                    aria-label="Swap currencies"
                    onClick={() => {
                      setFromCur(toCur);
                      setToCur(fromCur);
                    }}
                    className="cursor-pointer rounded-full border border-white/15 bg-[#101622] p-2.5 text-[#34d399] transition hover:border-[#10b981]"
                  >
                    <ArrowLeftRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="rounded-2xl border border-[#10b981]/30 bg-[#080b12] p-4">
                  <div className="flex items-center justify-between text-xs text-[#94a3b8]">
                    <span>{copy.receiveLabel}</span>
                    <select
                      aria-label="Target currency"
                      value={toCur}
                      onChange={(e) => setToCur(e.target.value as Currency)}
                      className="rounded-lg bg-white/10 px-2.5 py-1 font-mono-telemetry text-xs text-white focus:outline-none"
                    >
                      {(["USD", "EUR", "AED", "GBP"] as Currency[]).map((c) => (
                        <option key={c} value={c} className="bg-[#101622]">
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <p dir="ltr" className="mt-2 font-mono-telemetry text-3xl font-bold text-[#34d399]">
                    {converted.toLocaleString("en-US", { maximumFractionDigits: 2 })} {toCur}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#10b981]/12 px-4 py-3 text-xs">
                <span className="text-[#d1fae5]">{copy.savingsLabel}</span>
                <span dir="ltr" className="font-mono-telemetry text-sm font-bold text-[#34d399]">
                  +{saved.toLocaleString("en-US")} {fromCur}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Virtual Card Controls + API Preview */}
        <section id="controls" className="mt-20 grid scroll-mt-28 grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-white/12 bg-[#101622] p-7 lg:col-span-6">
            <h2 className="text-xl font-semibold text-white">{copy.cardTitle}</h2>

            {/* Virtual Card Visual */}
            <div
              className={cn(
                "mt-6 rounded-2xl border p-6 transition-all duration-300",
                frozen
                  ? "border-sky-400/40 bg-gradient-to-br from-slate-800 to-sky-950/60 opacity-75"
                  : "border-[#10b981]/40 bg-gradient-to-br from-[#0f241f] via-[#0c141d] to-[#080b12]",
              )}
            >
              <div className="flex items-center justify-between">
                <CreditCard className={cn("h-6 w-6", frozen ? "text-sky-300" : "text-[#34d399]")} />
                <span dir="ltr" className="font-mono-telemetry text-xs text-white/80">
                  CORPORATE · VIRTUAL
                </span>
              </div>
              <p dir="ltr" className="mt-8 font-mono-telemetry text-xl tracking-widest text-white">
                4532 •••• •••• 8842
              </p>
              <div className="mt-4 flex items-center justify-between text-xs text-white/75">
                <span>{frozen ? copy.frozenText : copy.activeText}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <label className="flex-1 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#94a3b8]">{copy.limitLabel}</span>
                  <span dir="ltr" className="font-mono-telemetry text-[#34d399]">
                    ${limit.toLocaleString("en-US")}
                  </span>
                </div>
                <input
                  type="range"
                  min={1000}
                  max={50000}
                  step={1000}
                  value={limit}
                  onChange={(e) => setLimit(Number(e.target.value))}
                  className="w-full accent-[#10b981]"
                />
              </label>

              <button
                type="button"
                onClick={() => setFrozen((v) => !v)}
                aria-pressed={frozen}
                className={cn(
                  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition",
                  frozen
                    ? "border-[#10b981] bg-[#10b981] text-[#04140e]"
                    : "border-white/20 bg-white/5 text-white hover:border-white/40",
                )}
              >
                {frozen ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                <span>{frozen ? copy.unfreezeBtn : copy.freezeBtn}</span>
              </button>
            </div>
          </div>

          <div
            id="api"
            className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#101622] p-7 lg:col-span-6"
          >
            <h2 className="text-xl font-semibold text-white">{copy.apiTitle}</h2>
            <pre
              dir="ltr"
              className="mt-5 overflow-x-auto rounded-2xl border border-white/10 bg-[#05070c] p-5 font-mono-telemetry text-xs leading-relaxed text-[#dbeafe]"
            >{`POST https://api.vantapay.io/v2/payouts
{
  "source_currency": "${fromCur}",
  "target_currency": "${toCur}",
  "amount": ${amount},
  "lock_rate": "interbank_spot",
  "idempotency_key": "pay_2026_0942"
}

// 201 Created · settled in 1.4s
{ "status": "settled", "saved_fee": "${saved} ${fromCur}" }`}</pre>
            <div
              dir="ltr"
              className="mt-5 flex flex-wrap gap-3 font-mono-telemetry text-[11px] text-[#94a3b8]"
            >
              <span>Plaid Verified</span>
              <span>•</span>
              <span>Stripe Treasury</span>
              <span>•</span>
              <span>ISO 27001</span>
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
