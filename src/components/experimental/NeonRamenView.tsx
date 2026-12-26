"use client";

import { useEffect, useRef, useState } from "react";
import { Flame, Receipt, Sparkles, Utensils } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EXPERIMENTAL_EDITIONS } from "@/i18n/experimentalMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

type BrothId = "tonkotsu" | "black-garlic" | "fiery-miso";
type ToppingId = "egg" | "chashu" | "naruto" | "nori" | "chili";

interface RamenCopy {
  brand: string;
  ctaNav: string;
  alleyTag: string;
  heroTitle: string;
  heroSub: string;
  brothLabel: string;
  toppingsLabel: string;
  firmnessLabel: string;
  ticketHeader: string;
  ticketBtn: string;
  ticketIssued: (n: number) => string;
  broths: Array<{ id: BrothId; name: string; color: string; price: number; umami: number }>;
  toppings: Array<{ id: ToppingId; name: string; price: number }>;
  firmness: string[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, RamenCopy> = {
  fa: {
    brand: "یوکوچو نایت",
    ctaNav: "چاپ بلیت رامن",
    alleyTag: "شینجوکو · کوچهٔ بارانی · باز تا ۴ بامداد",
    heroTitle: "بارانِ نئون، بخارِ عصاره و کاسهٔ رامنِ نیمه‌شب.",
    heroSub:
      "آشپزخانهٔ شبانهٔ توکیو با تابلوهای نئون ساکورا و کهربایی؛ عصاره، بافت نودل و مخلفات را زنده انتخاب کنید تا کاسهٔ بخارآلود و قبض کاغذی دستگاه بلیت ژاپنی آنی آماده شود.",
    brothLabel: "۱. انتخاب عصارهٔ ۱۸ ساعته",
    toppingsLabel: "۲. مخلفات روی کاسه (کلیک برای افزودن/حذف)",
    firmnessLabel: "۳. بافت نودل دست‌ساز",
    ticketHeader: "بلیت دستگاه شوکِن · میز پیشخوان ۰۷",
    ticketBtn: "صدور قبض سفارش نیمه‌شب",
    ticketIssued: (n) => `بلیت #${n} به آشپزخانهٔ پیشخوان ارسال شد!`,
    broths: [
      { id: "tonkotsu", name: "تونکوتسو خامه‌ای", color: "#e5c285", price: 1280, umami: 92 },
      { id: "black-garlic", name: "سیر سیاه شویو", color: "#4d2f1e", price: 1380, umami: 97 },
      { id: "fiery-miso", name: "میسو تند ساپورو", color: "#c94324", price: 1340, umami: 95 },
    ],
    toppings: [
      { id: "egg", name: "تخم‌مرغ عسلی آجیتاما", price: 180 },
      { id: "chashu", name: "برش گریل‌شده چاشو", price: 320 },
      { id: "naruto", name: "ناروتوماکی مارپیچ", price: 140 },
      { id: "nori", name: "ورق جلبک نوری برشته", price: 120 },
      { id: "chili", name: "روغن فلفل دودی", price: 110 },
    ],
    firmness: ["نرم", "آل‌دنته", "سفت (کاتا)"],
    footerLeft: "یوکوچو نایت · آشپزخانهٔ نئونی نیمه‌شب توکیو",
    footerRight: "باران نئون Canvas زنده + سازندهٔ تصویری رامن و قبض شوکِن",
  },
  en: {
    brand: "Yokocho Night",
    ctaNav: "Print Ticket",
    alleyTag: "SHINJUKU ALLEY · OPEN UNTIL 04:00 AM",
    heroTitle: "Neon Rain, Rising Steam & Midnight Broth.",
    heroSub:
      "Step inside a rain-slicked Tokyo lantern alley—customize your 18-hour broth, hand-cut noodle bite, and toppings live to watch the steaming bowl and shokken meal ticket update.",
    brothLabel: "1. Choose 18-Hour Broth Base",
    toppingsLabel: "2. Toggle Bowl Toppings Live",
    firmnessLabel: "3. Noodle Firmness",
    ticketHeader: "SHOKKEN VENDING TICKET · COUNTER SEAT 07",
    ticketBtn: "Issue Midnight Meal Ticket",
    ticketIssued: (n) => `Ticket #${n} stamped & dispatched to the counter chef!`,
    broths: [
      { id: "tonkotsu", name: "Velvet Tonkotsu", color: "#e5c285", price: 1280, umami: 92 },
      { id: "black-garlic", name: "Black Garlic Shoyu", color: "#4d2f1e", price: 1380, umami: 97 },
      { id: "fiery-miso", name: "Sapporo Fiery Miso", color: "#c94324", price: 1340, umami: 95 },
    ],
    toppings: [
      { id: "egg", name: "Soft Ajitama Egg", price: 180 },
      { id: "chashu", name: "Torched Chashu", price: 320 },
      { id: "naruto", name: "Narutomaki Swirl", price: 140 },
      { id: "nori", name: "Toasted Nori", price: 120 },
      { id: "chili", name: "Smoked Chili Oil", price: 110 },
    ],
    firmness: ["Soft", "Al Dente", "Firm (Kata)"],
    footerLeft: "Yokocho Night · Midnight Tokyo Neon Ramen Counter",
    footerRight: "Live Canvas Neon Rain + Visual SVG Bowl & Shokken Ticket",
  },
  ar: {
    brand: "يوكوتشو نايت",
    ctaNav: "تذكرة الرامن",
    alleyTag: "زقاق شينجوكو الماطر · مفتوح حتى ٤ فجراً",
    heroTitle: "مطرُ النيون، بخارُ المرق ووعاءُ منتصف الليل.",
    heroSub:
      "مطبخ رامن ليلي مضاء بلافتات الساكورا والعنبر؛ اختر المرق والنودلز والإضافات لتشاهد الوعاء البخاري وتذكرة الطعام اليابانية تتحدّث لحظياً.",
    brothLabel: "١. اختر مرق الطهي البطيء ١٨ ساعة",
    toppingsLabel: "٢. إضافات الوعاء (انقر للتبديل)",
    firmnessLabel: "٣. قوام النودلز اليدوي",
    ticketHeader: "تذكرة شوكن اليابانية · مقعد المنضدة ٠٧",
    ticketBtn: "إصدار تذكرة الطلب الليلي",
    ticketIssued: (n) => `تم إرسال التذكرة #${n} مباشرة إلى طاهي المنضدة!`,
    broths: [
      { id: "tonkotsu", name: "تونكوتسو كريمي", color: "#e5c285", price: 1280, umami: 92 },
      { id: "black-garlic", name: "شويو الثوم الأسود", color: "#4d2f1e", price: 1380, umami: 97 },
      { id: "fiery-miso", name: "ميسو سابورو الحار", color: "#c94324", price: 1340, umami: 95 },
    ],
    toppings: [
      { id: "egg", name: "بيضة أجيتاما", price: 180 },
      { id: "chashu", name: "شرائح تشاشو مشوية", price: 320 },
      { id: "naruto", name: "ناروتوماكي حلزوني", price: 140 },
      { id: "nori", name: "رقائق نوري محمّصة", price: 120 },
      { id: "chili", name: "زيت فلفل مدخّن", price: 110 },
    ],
    firmness: ["طري", "متوسط", "متماسك (كاتا)"],
    footerLeft: "يوكوتشو نايت · مطبخ الرامن الليلي في طوكيو",
    footerRight: "مطر نيون حي على Canvas + منسّق الوعاء وتذكرة شوكن",
  },
};

export function NeonRamenView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EXPERIMENTAL_EDITIONS["neon-ramen"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const rainCanvasRef = useRef<HTMLCanvasElement | null>(null);
  useFlagshipScroll(rootRef);

  const [brothId, setBrothId] = useState<BrothId>("fiery-miso");
  const [selectedToppings, setSelectedToppings] = useState<ToppingId[]>(["egg", "chashu", "naruto", "nori"]);
  const [firmIdx, setFirmIdx] = useState(1);
  const [ticketNum, setTicketNum] = useState<number | null>(null);

  // Subtle animated Tokyo Neon Rain Canvas
  useEffect(() => {
    const canvas = rainCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const drops = Array.from({ length: 68 }, (_, i) => ({
      x: (i * 97) % 1440,
      y: (i * 53) % 900,
      len: 14 + (i % 5) * 6,
      speed: 3.2 + (i % 4) * 1.4,
      color: i % 3 === 0 ? "#ff2e88" : i % 3 === 1 ? "#00f0ff" : "#ffb800",
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const d of drops) {
        ctx.strokeStyle = d.color;
        ctx.globalAlpha = 0.24;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 3, d.y + d.len);
        ctx.stroke();
        d.y += d.speed;
        d.x -= 0.45;
        if (d.y > window.innerHeight + 20) {
          d.y = -20;
          d.x = Math.random() * window.innerWidth;
        }
      }
      rafId = window.requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const broth = copy.broths.find((b) => b.id === brothId) ?? copy.broths[0];
  const toggleTopping = (id: ToppingId) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };
  const totalYen =
    broth.price +
    copy.toppings
      .filter((t) => selectedToppings.includes(t.id))
      .reduce((acc, t) => acc + t.price, 0);

  return (
    <div
      ref={rootRef}
      className="theme-neon-ramen relative min-h-screen overflow-x-clip bg-[#0b0a12] font-sans-body text-[#faf6ff]"
    >
      <canvas
        ref={rainCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />

      {/* Ambient Neon Lantern Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-24 start-12 z-0 h-80 w-80 rounded-full bg-[#ff2e88]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 end-10 z-0 h-96 w-96 rounded-full bg-[#00f0ff]/14 blur-[130px]"
      />

      <TopNav
        brand={copy.brand}
        world="neon-ramen"
        ctaLabel={copy.ctaNav}
        ctaHref="#shokken-ticket"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. TOKYO NEON ALLEYWAY + LIVE VISUAL RAMEN BOWL CUSTOMIZER */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-4 pb-16 pt-24 sm:px-8 sm:pt-28">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Vertical Neon Alley Signboard Column */}
          <div className="hidden flex-col items-center gap-4 lg:col-span-1 lg:flex">
            <div className="rounded-xl border-2 border-[#ff2e88] bg-[#ff2e88]/12 px-3 py-5 text-center font-mono-telemetry text-lg font-black leading-tight text-[#ff2e88] shadow-[0_0_24px_rgba(255,46,136,0.45)]">
              <div>ラ</div>
              <div>ー</div>
              <div>メ</div>
              <div>ン</div>
            </div>
            <div className="rounded-xl border-2 border-[#00f0ff] bg-[#00f0ff]/10 px-3 py-4 text-center font-mono-telemetry text-base font-bold text-[#00f0ff] shadow-[0_0_20px_rgba(0,240,255,0.35)]">
              <div>深</div>
              <div>夜</div>
              <div>食</div>
              <div>堂</div>
            </div>
            <div className="rounded-full border-2 border-[#ffb800] bg-[#ffb800]/18 px-3 py-3 text-center font-mono-telemetry text-xs font-bold text-[#ffb800] shadow-[0_0_20px_rgba(255,184,0,0.4)]">
              24H
            </div>
          </div>

          {/* Center Hero Headline + Interactive Visual Steaming Ramen Bowl */}
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ffb800]/45 bg-[#ffb800]/10 px-3.5 py-1 font-mono-telemetry text-[11px] font-bold text-[#ffb800]">
              <Flame className="h-3.5 w-3.5" />
              <span>{copy.alleyTag}</span>
            </div>

            <h1
              data-hero-stagger
              className="font-display-marine marine-leading text-[clamp(2.35rem,4.3vw,4rem)] font-black text-white"
            >
              {copy.heroTitle}
            </h1>

            <p data-hero-stagger className="text-sm leading-relaxed text-[#cfc8df] sm:text-base">
              {copy.heroSub}
            </p>

            {/* Live Layered Visual SVG Ramen Bowl */}
            <div className="relative overflow-hidden rounded-3xl border border-[#ff2e88]/35 bg-[#12101f]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between font-mono-telemetry text-[11px] text-[#00f0ff]">
                <span dir="ltr">UMAMI INDEX · {broth.umami}/100</span>
                <span dir="ltr">BOWL TEMP · 88°C</span>
              </div>

              <svg viewBox="0 0 420 290" className="mx-auto my-2 w-full max-w-[380px]">
                {/* Animated rising steam wisps */}
                <g stroke="#ffffff" strokeOpacity="0.32" strokeWidth="3" strokeLinecap="round" fill="none">
                  <path d="M150 68 Q138 42 154 20" className="animate-pulse" />
                  <path d="M210 56 Q226 32 208 10" className="animate-pulse" />
                  <path d="M270 68 Q258 42 272 22" className="animate-pulse" />
                </g>
                {/* Lacquered black ceramic bowl rim */}
                <ellipse cx="210" cy="176" rx="154" ry="86" fill="#171521" stroke="#ff2e88" strokeWidth="3" />
                {/* Live Broth Color */}
                <ellipse cx="210" cy="172" rx="138" ry="74" fill={broth.color} />
                {/* Wavy Hand-Cut Noodles */}
                <g stroke="#f5dfa0" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.9">
                  <path d="M112 175 Q148 145 186 175 T262 172 T316 178" />
                  <path d="M122 194 Q166 164 208 194 T296 192" />
                  <path d="M140 156 Q184 134 228 158 T300 154" />
                </g>
                {/* Roasted Nori Sheets */}
                {selectedToppings.includes("nori") && (
                  <g>
                    <polygon points="276,84 328,96 312,158 264,142" fill="#18271e" stroke="#2f4d3b" strokeWidth="2" />
                    <polygon points="304,102 352,118 334,174 288,158" fill="#121e17" stroke="#2f4d3b" strokeWidth="2" />
                  </g>
                )}
                {/* Torched Chashu Slices */}
                {selectedToppings.includes("chashu") && (
                  <g>
                    <ellipse cx="145" cy="154" rx="40" ry="26" fill="#a85c3a" stroke="#5c2b16" strokeWidth="4" />
                    <ellipse cx="145" cy="154" rx="22" ry="13" fill="#deb392" opacity="0.65" />
                    <ellipse cx="176" cy="186" rx="38" ry="24" fill="#9a5030" stroke="#5c2b16" strokeWidth="4" />
                  </g>
                )}
                {/* Soft-Boiled Ajitama Egg Halves */}
                {selectedToppings.includes("egg") && (
                  <g>
                    <ellipse cx="242" cy="146" rx="28" ry="21" fill="#fffaf0" stroke="#c8955c" strokeWidth="3" />
                    <circle cx="242" cy="146" r="12" fill="#ff7b00" />
                    <circle cx="238" cy="142" r="3.5" fill="#ffd99e" />
                  </g>
                )}
                {/* Narutomaki Swirl */}
                {selectedToppings.includes("naruto") && (
                  <g transform="translate(268, 194)">
                    <circle cx="0" cy="0" r="22" fill="#ffffff" stroke="#ff2e88" strokeWidth="2.5" strokeDasharray="6 3" />
                    <path d="M0 0 C6 -8 12 -2 8 6 C2 14 -12 8 -10 -4 C-8 -16 10 -16 14 -6" fill="none" stroke="#ff2e88" strokeWidth="3" strokeLinecap="round" />
                  </g>
                )}
                {/* Smoked Chili Oil Droplets */}
                {selectedToppings.includes("chili") && (
                  <g fill="#ff1e38" opacity="0.88">
                    <circle cx="195" cy="134" r="6" />
                    <circle cx="218" cy="212" r="7" />
                    <circle cx="152" cy="216" r="5" />
                    <circle cx="294" cy="176" r="5.5" />
                  </g>
                )}
                {/* Chopsticks resting across bowl */}
                <line x1="94" y1="252" x2="352" y2="210" stroke="#ffb800" strokeWidth="5.5" strokeLinecap="round" />
                <line x1="96" y1="266" x2="356" y2="226" stroke="#d99700" strokeWidth="5.5" strokeLinecap="round" />
              </svg>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-[#cfc8df]">
                <span className="inline-flex items-center gap-1.5 text-[#ffb800]">
                  <Utensils className="h-3.5 w-3.5" />
                  <span>{broth.name} · {copy.firmness[firmIdx]}</span>
                </span>
                <span dir="ltr" className="font-mono-telemetry font-bold text-[#00f0ff]">
                  ¥{totalYen.toLocaleString("en-US")}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Live Builder Controls + Authentic Perforated Japanese Shokken Ticket */}
          <div id="shokken-ticket" className="space-y-5 lg:col-span-5">
            <div className="space-y-5 rounded-3xl border border-white/12 bg-[#141221]/92 p-6 backdrop-blur-md">
              {/* Broth Selector */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-[#ffb800]">{copy.brothLabel}</div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {copy.broths.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBrothId(b.id)}
                      className={cn(
                        "flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition active:scale-[0.97]",
                        brothId === b.id
                          ? "border-[#ff2e88] bg-[#ff2e88]/20 text-white shadow-[0_0_16px_rgba(255,46,136,0.3)]"
                          : "border-white/12 bg-white/5 text-[#cfc8df] hover:border-white/30",
                      )}
                    >
                      <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/40" style={{ backgroundColor: b.color }} />
                      <span className="truncate">{b.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Toppings Checkboxes */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-[#00f0ff]">{copy.toppingsLabel}</div>
                <div className="flex flex-wrap gap-2">
                  {copy.toppings.map((t) => {
                    const active = selectedToppings.includes(t.id);
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => toggleTopping(t.id)}
                        className={cn(
                          "rounded-lg border px-3 py-2 text-xs font-semibold transition active:scale-[0.97]",
                          active
                            ? "border-[#00f0ff] bg-[#00f0ff]/18 text-[#00f0ff]"
                            : "border-white/15 bg-white/5 text-[#a9a1be] hover:text-white",
                        )}
                      >
                        {active ? "✓ " : "+ "}
                        {t.name} <span dir="ltr" className="opacity-70">(+¥{t.price})</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Noodle Firmness */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-[#ff2e88]">{copy.firmnessLabel}</div>
                <div className="grid grid-cols-3 gap-2">
                  {copy.firmness.map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setFirmIdx(idx)}
                      className={cn(
                        "rounded-xl border py-2 text-xs font-bold transition active:scale-[0.97]",
                        firmIdx === idx
                          ? "border-[#ffb800] bg-[#ffb800] text-[#0b0a12]"
                          : "border-white/15 bg-white/5 text-[#cfc8df]",
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Authentic Perforated Shokken Paper Vending Ticket */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-[#0b0a12] bg-[#f8f1dc] p-6 text-[#181512] shadow-[0_20px_50px_rgba(255,46,136,0.22)]">
              <div className="flex items-center justify-between border-b-2 border-dotted border-[#181512]/30 pb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#c92a49]">
                  <Receipt className="h-4 w-4" />
                  <span>{copy.ticketHeader}</span>
                </span>
                <span dir="ltr" className="font-mono-telemetry text-xs font-black">
                  NO. {ticketNum ?? 804}
                </span>
              </div>

              <div className="mt-4 space-y-2 text-xs font-semibold">
                <div className="flex justify-between">
                  <span>{broth.name} ({copy.firmness[firmIdx]})</span>
                  <span dir="ltr" className="font-mono-telemetry">¥{broth.price}</span>
                </div>
                {copy.toppings
                  .filter((t) => selectedToppings.includes(t.id))
                  .map((t) => (
                    <div key={t.id} className="flex justify-between text-[#4c453c]">
                      <span>+ {t.name}</span>
                      <span dir="ltr" className="font-mono-telemetry">¥{t.price}</span>
                    </div>
                  ))}
              </div>

              <div className="mt-4 flex items-baseline justify-between border-t-2 border-[#181512] pt-3">
                <span className="text-sm font-black">TOTAL</span>
                <span dir="ltr" className="font-mono-telemetry text-2xl font-black text-[#c92a49]">
                  ¥{totalYen.toLocaleString("en-US")}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setTicketNum((n) => (n ? n + 1 : 805))}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#181512] px-4 py-3 text-xs font-black text-[#ffb800] transition hover:bg-[#ff2e88] hover:text-white active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4" />
                <span>{copy.ticketBtn}</span>
              </button>

              {ticketNum && (
                <p className="mt-3 text-center text-xs font-bold text-[#0f766e]">
                  {copy.ticketIssued(ticketNum)}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 bg-[#07060c] px-4 py-6 text-xs text-[#9c94b2] sm:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="font-bold text-[#ff2e88]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
