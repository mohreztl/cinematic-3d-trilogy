"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { CheckCircle2, MailCheck, ShieldCheck } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_WAVE2_EDITIONS } from "@/i18n/easternWave2Meta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import type { Locale } from "@/i18n/types";

interface MailCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  ctaPrimary: string;
  badges: string[];
  simHeading: string;
  simSub: string;
  warmupOn: string;
  warmupOff: string;
  buckets: { primary: string; promo: string; spam: string };
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, MailCopy> = {
  fa: {
    brand: "مِیل‌استرایک",
    ctaNav: "رزرو دمو",
    heroTitle: "هر ایمیلی که برای ارسال آن هزینه می‌کنید باید به دست خریدار برسد.",
    heroSub:
      "الهام‌گرفته از MailStrike لهستان؛ ترکیب توروس ذرات نعنایی درخشان (#5BE39A) در Three.js با گذار معماری به بدنهٔ سفید B2B و شبیه‌ساز زندهٔ نرخ ورود به اینباکس.",
    ctaPrimary: "رزرو دموی اختصاصی",
    badges: ["Trustpilot 5.0 ★", "G2 Leader 4.9", "CASA Tier 2 Verified", "SPF / DKIM / DMARC"],
    simHeading: "شبیه‌ساز زندهٔ تحویل ایمیل هوشمند (Agentic Warm-up)",
    simSub: "حالت موتور Agentic AI را روشن و خاموش کنید تا تأثیر آن بر ورود به Primary Inbox را ببینید:",
    warmupOn: "موتور Agentic AI روشن است",
    warmupOff: "ارسال معمولی بدون Warm-up",
    buckets: { primary: "اینباکس اصلی (Primary)", promo: "تبلیغات (Promotions)", spam: "اسپم (Spam)" },
    footerLeft: "مِیل‌استرایک · موتور هوشمند تحویل‌پذیری ایمیل B2B",
    footerRight: "Three.js Mint Particle Torus · #04101F → #FFFFFF",
  },
  en: {
    brand: "MailStrike Core",
    ctaNav: "Book a Demo",
    heroTitle: "Every email you pay to send should reach a buyer.",
    heroSub:
      "Inspired by Poland's MailStrike launch—deep midnight-to-forest hero (#04101F → #041609) anchored by a live glowing electric-mint (#5BE39A) Three.js particle torus transitioning into Stripe-grade white B2B proof.",
    ctaPrimary: "Book a Demo",
    badges: ["Trustpilot 5.0 ★", "G2 Leader 4.9", "CASA Tier 2 Certified", "Zero-Spam Protocol"],
    simHeading: "Live Agentic Inbox Placement Simulator",
    simSub: "Toggle autonomous AI warm-up to watch live placement shift from Spam into Primary Inbox:",
    warmupOn: "Agentic AI Warm-up Active",
    warmupOff: "Cold Domain (Unwarmed)",
    buckets: { primary: "Primary Inbox", promo: "Promotions Tab", spam: "Spam Folder" },
    footerLeft: "MailStrike Core · Agentic AI Email Warmup & Deliverability",
    footerRight: "Live Three.js Electric-Mint Particle Torus · #04101F / #5BE39A",
  },
  ar: {
    brand: "ميل سترايك",
    ctaNav: "احجز عرضاً",
    heroTitle: "كل بريد تدفع لإرساله يجب أن يصل إلى صندوق المشتري.",
    heroSub:
      "مستوحى من MailStrike البولندية؛ واجهة ليلية بحلقة ذرات نعناعية مضيئة (#5BE39A) عبر Three.js تنتقل إلى قسم B2B أبيض نقي ومحاكي حي لوصول الرسائل.",
    ctaPrimary: "احجز عرضاً حياً",
    badges: ["Trustpilot 5.0 ★", "G2 Leader 4.9", "CASA Tier 2 معتمد", "حماية SPF / DMARC"],
    simHeading: "محاكي وصول البريد بالذكاء الاصطناعي",
    simSub: "بدّل وضع التسخين الذكي لرؤية الفرق الفوري في نسبة الوصول إلى صندوق الوارد الرئيسي:",
    warmupOn: "التسخين الذكي AI مفعّل",
    warmupOff: "إرسال عادي بدون تسخين",
    buckets: { primary: "الوارد الرئيسي (Primary)", promo: "العروض (Promotions)", spam: "البريد المزعج (Spam)" },
    footerLeft: "ميل سترايك · منصة تسليم البريد الذكي لفرق B2B",
    footerRight: "حلقة ذرات نعناعية Three.js · #04101F → #FFFFFF",
  },
};

export function MailstrikeAiView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_WAVE2_EDITIONS["mailstrike-ai"];
  const rootRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [aiEnabled, setAiEnabled] = useState(true);
  const aiRef = useRef(true);
  aiRef.current = aiEnabled;

  useFlagshipScroll(rootRef);

  // Glowing Electric-Mint Three.js Particle Torus
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, mount.clientWidth / Math.max(1, mount.clientHeight), 0.1, 60);
    camera.position.set(0, 0, 6.2);

    const count = 3400;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cMint = new THREE.Color("#5be39a");
    const cEmerald = new THREE.Color("#1fb84d");
    const cWhite = new THREE.Color("#e2ecf6");

    for (let i = 0; i < count; i++) {
      const u = Math.random() * Math.PI * 2;
      const v = Math.random() * Math.PI * 2;
      const R = 2.05;
      const r = 0.68 + (Math.random() - 0.5) * 0.28;
      pos[i * 3] = (R + r * Math.cos(v)) * Math.cos(u);
      pos[i * 3 + 1] = (R + r * Math.cos(v)) * Math.sin(u);
      pos[i * 3 + 2] = r * Math.sin(v);

      const mixCol = i % 5 === 0 ? cWhite : i % 2 === 0 ? cMint : cEmerald;
      col[i * 3] = mixCol.r;
      col[i * 3 + 1] = mixCol.g;
      col[i * 3 + 2] = mixCol.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({ size: 0.048, vertexColors: true, transparent: true, opacity: 0.9 });
    const torus = new THREE.Points(geo, mat);
    scene.add(torus);

    let mx = 0;
    let my = 0;
    const onMove = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      mx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      my = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
    };
    const onResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / Math.max(1, mount.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", onResize);

    const timer = new THREE.Timer();
    timer.connect(document);

    renderer.setAnimationLoop(() => {
      timer.update();
      const t = timer.getElapsed();
      const speed = aiRef.current ? 1 : 0.35;
      torus.rotation.x = 0.55 + Math.sin(t * 0.4) * 0.16 + my * 0.25;
      torus.rotation.y = t * 0.28 * speed + mx * 0.35;
      torus.rotation.z = t * 0.12 * speed;
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  const stats = aiEnabled
    ? { primary: 98.4, promo: 1.2, spam: 0.4 }
    : { primary: 41.0, promo: 26.5, spam: 32.5 };

  return (
    <div ref={rootRef} className="min-h-screen bg-white text-[#0a2540] font-sans-body">
      <TopNav
        brand={copy.brand}
        world="mailstrike-ai"
        ctaLabel={copy.ctaNav}
        ctaHref="#simulator"
        accentClass={meta.navAccentBtn}
      />

      {/* Dark Midnight-to-Forest WebGL Particle Torus Hero */}
      <section
        className="relative overflow-hidden pt-28 pb-28 px-6 sm:px-10 text-white"
        style={{ background: "linear-gradient(155deg, #04101f 0%, #041609 100%)" }}
      >
        <div ref={mountRef} className="pointer-events-none absolute inset-0 opacity-85" />
        <div className="relative z-10 mx-auto max-w-4xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#5be39a]/35 bg-[#5be39a]/10 px-4 py-1.5 font-mono-telemetry text-xs text-[#5be39a]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{meta.romanIndex} · AGENTIC DELIVERABILITY ENGINE</span>
          </div>

          <h1
            className="font-display-marine text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-tight leading-[1.06] text-white drop-shadow-[0_4px_24px_rgba(4,16,31,0.95)]"
          >
            {copy.heroTitle}
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#f0f6fc] drop-shadow-[0_2px_14px_rgba(4,16,31,0.98)]">
            {copy.heroSub}
          </p>

          <div className="pt-2">
            <a
              href="#simulator"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#5be39a] px-8 py-3.5 text-sm font-semibold text-[#04101f] shadow-[0_14px_40px_rgba(91,227,154,0.3)] transition-transform duration-150 active:scale-[0.97] hover:bg-white"
            >
              <MailCheck className="h-4 w-4" />
              <span>{copy.ctaPrimary}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Architectural Rounded White Transition + B2B Inbox Simulator */}
      <section
        id="simulator"
        className="relative -mt-10 rounded-t-[2.5rem] bg-white pt-14 pb-20 px-6 sm:px-10 shadow-[0_-20px_60px_rgba(4,16,31,0.18)]"
      >
        <div className="mx-auto max-w-5xl space-y-12">
          {/* Trust Strip */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {copy.badges.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0a2540]/12 bg-[#f6f9fc] px-4 py-1.5 text-xs font-semibold text-[#0a2540]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#1fb84d]" />
                {b}
              </span>
            ))}
          </div>

          {/* Interactive Inbox Placement Simulator */}
          <div className="rounded-3xl border border-[#0a2540]/12 bg-[#f6f9fc] p-7 sm:p-10 space-y-7">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="font-display-marine text-2xl sm:text-3xl font-semibold text-[#0a2540]">
                  {copy.simHeading}
                </h2>
                <p className="text-sm text-[#425466]">{copy.simSub}</p>
              </div>
              <button
                type="button"
                onClick={() => setAiEnabled((v) => !v)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-200 active:scale-[0.97] ${
                  aiEnabled
                    ? "bg-[#1fb84d] text-white shadow-md"
                    : "bg-[#0a2540] text-white"
                }`}
              >
                {aiEnabled ? copy.warmupOn : copy.warmupOff}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { label: copy.buckets.primary, pct: stats.primary, bar: "#1fb84d" },
                { label: copy.buckets.promo, pct: stats.promo, bar: "#f59e0b" },
                { label: copy.buckets.spam, pct: stats.spam, bar: "#ef4444" },
              ].map((b) => (
                <div key={b.label} className="rounded-2xl border border-[#0a2540]/10 bg-white p-6 space-y-3">
                  <div className="text-xs font-medium text-[#425466]">{b.label}</div>
                  <div className="font-display-marine text-4xl font-bold text-[#0a2540]">{b.pct}%</div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#e6edf5]">
                    <div
                      className="h-full rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${b.pct}%`, backgroundColor: b.bar }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#0a2540]/10 bg-white px-6 py-8 text-xs text-[#425466]">
        <div className="mx-auto max-w-5xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry text-[#1fb84d]">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
