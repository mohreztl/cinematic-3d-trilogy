"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ArrowUpLeft, ArrowUpRight, Flame } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_EDITIONS } from "@/i18n/easternMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import type { Locale } from "@/i18n/types";

type ShaderMood = "vermilion" | "cobalt" | "amber";

interface MelonCopy {
  brand: string;
  ctaNav: string;
  cityTag: string;
  heroTitle: string;
  heroSub: string;
  shaderLabel: string;
  moods: Record<ShaderMood, string>;
  workTitle: string;
  works: Array<{ name: string; tag: string; metric: string; screenTitle: string; accent: string }>;
  pricingTitle: string;
  tiers: Array<{ name: string; price: string; cadence: string; bullets: string[] }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, MelonCopy> = {
  fa: {
    brand: "مِلون فاندری",
    ctaNav: "رزرو اسپرینت محصول",
    cityTag: "POZNAŃ · UTC+1",
    heroTitle: "طراحی محصول و وب برای استارتاپ‌ها و تیم‌های SaaS جاه‌طلب.",
    heroSub:
      "الهام‌گرفته از Melon Studio لهستان؛ موج شنگرفی دانه‌دار GLSL Paper-Shader روی پس‌زمینهٔ زرشکی–سیاه (#140402)، ساعت زندهٔ استودیو و کارت‌های SaaS زاویه‌دار.",
    shaderLabel: "طیف شیدر زندهٔ Paper-Shader",
    moods: { vermilion: "شنگرفی اصلی #E83529", cobalt: "کبالت نیمه‌شب", amber: "کهربای مذاب" },
    workTitle: "work(04) · کیس‌استادی‌های منتخب SaaS",
    works: [
      { name: "وکتور کلود", tag: "زیرساخت داده AI", metric: "+۲۱۰٪ دموهای سازمانی", screenTitle: "Realtime Vector Mesh", accent: "#e83529" },
      { name: "نُوا پی‌رول", tag: "فین‌تک اروپایی", metric: "راند €18M Series A", screenTitle: "Multi-Currency Treasury", accent: "#ff6b4a" },
      { name: "کادنس لبز", tag: "ابزار توسعه‌دهندگان", metric: "۹۹ امتیاز Core Web Vitals", screenTitle: "Edge Build Telemetry", accent: "#f59e0b" },
      { name: "آرکا بایو", tag: "بیوتک و کشف دارو", metric: "لانچ در ۲۱ روز", screenTitle: "Molecular Simulation UI", accent: "#fb7185" },
    ],
    pricingTitle: "مدل همکاری شفاف اسپرینت",
    tiers: [
      { name: "اسپرینت لانچ", price: "€8,500", cadence: "۲ هفته · تحویل کامل", bullets: ["طراحی سیستم بصری و لندینگ Next.js", "انیمیشن‌ها و شیدر اختصاصی هیرو", "تحویل مستقیم در گیت‌هاب و Vercel"] },
      { name: "شریک محصول ماهانه", price: "€12,000", cadence: "ماهانه · تیم اختصاصی", bullets: ["طراحی محصول SaaS + دیزاین سیستم Figma", "توسعهٔ همزمان فرانت‌اند React / Next.js", "آپدیت‌های روزانه بدون جلسهٔ اضافه"] },
    ],
    footerLeft: "مِلون فاندری · استودیوی طراحی محصول و وب SaaS",
    footerRight: "شیدر زندهٔ GLSL Paper-Shader روی #140402 · ساعت زنده",
  },
  en: {
    brand: "Melon Foundry",
    ctaNav: "Book Product Sprint",
    cityTag: "POZNAŃ · UTC+1",
    heroTitle: "Product & web design for high-velocity SaaS and AI startups.",
    heroSub:
      "Inspired by Poznań's Honorable Mention studio—a real-time grainy vermilion (#E83529) GLSL paper-shader cascading into oxblood-black (#140402), paired with a live studio clock and skewed SaaS showcase cards.",
    shaderLabel: "Live GLSL Paper-Shader Spectrum",
    moods: { vermilion: "Oxblood Vermilion", cobalt: "Midnight Cobalt", amber: "Molten Amber" },
    workTitle: "work(04) · Selected SaaS & Product Shipments",
    works: [
      { name: "VectorCloud", tag: "AI Data Infrastructure", metric: "+210% enterprise demos", screenTitle: "Realtime Vector Mesh", accent: "#e83529" },
      { name: "Nova Payroll", tag: "European FinTech", metric: "€18M Series A closed", screenTitle: "Multi-Currency Treasury", accent: "#ff6b4a" },
      { name: "Cadence Labs", tag: "Developer Tooling", metric: "99 Lighthouse Score", screenTitle: "Edge Build Telemetry", accent: "#f59e0b" },
      { name: "Arca Bio", tag: "Computational Biotech", metric: "Shipped in 21 days", screenTitle: "Molecular Simulation UI", accent: "#fb7185" },
    ],
    pricingTitle: "Transparent Sprint Engagement",
    tiers: [
      { name: "Launch Sprint", price: "€8,500", cadence: "2 weeks · Fixed scope", bullets: ["Visual direction & flagship Next.js landing", "Bespoke GLSL / WebGL hero shader", "Production handoff on GitHub & Vercel"] },
      { name: "Embedded Product Partner", price: "€12,000", cadence: "per month · Pause anytime", bullets: ["Core SaaS UX + Figma token architecture", "Continuous React / Next.js implementation", "Async daily shipments, zero agency bloat"] },
    ],
    footerLeft: "Melon Foundry · Product & Web Design for Startups & SaaS",
    footerRight: "Custom Grainy GLSL Paper-Shader · #140402 / #E83529",
  },
  ar: {
    brand: "ميلون فاوندري",
    ctaNav: "احجز سبرنت منتج",
    cityTag: "POZNAŃ · UTC+1",
    heroTitle: "تصميم المنتجات والويب للشركات الناشئة ومنصات SaaS الطموحة.",
    heroSub:
      "مستوحى من استوديو بولندا الفائز في Awwwards؛ موجة GLSL قرمزية حبيبية (#E83529) تنساب فوق أسود عنابي (#140402) مع ساعة حية وبطاقات منتجات مائلة.",
    shaderLabel: "طيف مظلّل Paper-Shader الحيّ",
    moods: { vermilion: "قرمزي عنابي #E83529", cobalt: "كوبالت ليلي", amber: "كهرمان منصهر" },
    workTitle: "work(04) · أعمال مختارة لمنصات SaaS",
    works: [
      { name: "فيكتور كلاود", tag: "بنية بيانات الذكاء الاصطناعي", metric: "+٢١٠٪ طلبات عرض", screenTitle: "Realtime Vector Mesh", accent: "#e83529" },
      { name: "نوفا بيرول", tag: "تقنية مالية أوروبية", metric: "جولة €18M Series A", screenTitle: "Multi-Currency Treasury", accent: "#ff6b4a" },
      { name: "كادنس لابز", tag: "أدوات المطورين", metric: "٩٩ نقطة أداء Lighthouse", screenTitle: "Edge Build Telemetry", accent: "#f59e0b" },
      { name: "أركا بايو", tag: "تقنية حيوية", metric: "إطلاق خلال ٢١ يوماً", screenTitle: "Molecular Simulation UI", accent: "#fb7185" },
    ],
    pricingTitle: "باقات عمل واضحة ومرنة",
    tiers: [
      { name: "سبرنت الإطلاق", price: "€8,500", cadence: "أسبوعان · نطاق ثابت", bullets: ["هوية رقمية وصفحة Next.js رائدة", "مظلّل GLSL مخصّص للواجهة الرئيسية", "تسليم جاهز للإنتاج على Vercel"] },
      { name: "شريك منتج شهري", price: "€12,000", cadence: "شهرياً · فريق مخصّص", bullets: ["تصميم تجربة SaaS ونظام تصميم كامل", "تطوير واجهات React / Next.js متواصل", "تحديثات يومية سريعة بدون تعقيد"] },
    ],
    footerLeft: "ميلون فاوندري · استوديو تصميم المنتجات و SaaS",
    footerRight: "مظلّل GLSL حبيبي حيّ فوق #140402 · ساعة حية",
  },
};

const SHADER_PALETTES: Record<ShaderMood, { a: string; b: string; c: string }> = {
  vermilion: { a: "#140402", b: "#9e140d", c: "#ff4136" },
  cobalt: { a: "#05091a", b: "#1d3b9e", c: "#38bdf8" },
  amber: { a: "#170c02", b: "#a14608", c: "#fbbf24" },
};

export function MelonShaderView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = EASTERN_EDITIONS["melon-shader"];
  const rootRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [mood, setMood] = useState<ShaderMood>("vermilion");
  const [clock, setClock] = useState("12:00");
  const moodRef = useRef<ShaderMood>("vermilion");
  moodRef.current = mood;

  useFlagshipScroll(rootRef);
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  // Live Poznań UTC+1 Studio Clock
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      try {
        setClock(
          new Intl.DateTimeFormat("en-GB", {
            timeZone: "Europe/Warsaw",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(now),
        );
      } catch {
        setClock(now.toTimeString().slice(0, 8));
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Custom Grainy Paper-Shader GLSL Wave
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.7) },
      uColA: { value: new THREE.Color(SHADER_PALETTES.vermilion.a) },
      uColB: { value: new THREE.Color(SHADER_PALETTES.vermilion.b) },
      uColC: { value: new THREE.Color(SHADER_PALETTES.vermilion.c) },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        precision mediump float;
        varying vec2 vUv;
        uniform float uTime;
        uniform vec2 uMouse;
        uniform vec3 uColA;
        uniform vec3 uColB;
        uniform vec3 uColC;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
        }
        void main() {
          vec2 uv = vUv;
          float wave1 = sin(uv.x * 4.2 + uTime * 0.65 + (uMouse.x - 0.5) * 2.0) * 0.14;
          float wave2 = cos(uv.x * 7.8 - uTime * 0.45) * 0.06;
          float band = smoothstep(0.18 + wave1 + wave2, 0.96, uv.y);
          float crest = smoothstep(0.56 + wave1, 0.98, uv.y + sin(uv.x * 3.0 + uTime * 0.3) * 0.08);

          vec3 col = mix(uColA, uColB, band);
          col = mix(col, uColC, crest * 0.85);

          // Tactile paper grain
          float grain = (hash(uv * 540.0 + fract(uTime * 0.15)) - 0.5) * 0.085;
          col += grain;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    const onMove = (e: PointerEvent) => {
      uniforms.uMouse.value.set(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
    };
    const onResize = () => {
      if (!mount) return;
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", onResize);

    const timer = new THREE.Timer();
    timer.connect(document);
    const tA = new THREE.Color();
    const tB = new THREE.Color();
    const tC = new THREE.Color();

    renderer.setAnimationLoop(() => {
      timer.update();
      uniforms.uTime.value = timer.getElapsed();
      const pal = SHADER_PALETTES[moodRef.current];
      tA.set(pal.a);
      tB.set(pal.b);
      tC.set(pal.c);
      uniforms.uColA.value.lerp(tA, 0.05);
      uniforms.uColB.value.lerp(tB, 0.05);
      uniforms.uColC.value.lerp(tC, 0.05);
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      mesh.geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#140402] text-white font-sans-body">
      <TopNav
        brand={copy.brand}
        world="melon-shader"
        ctaLabel={copy.ctaNav}
        ctaHref="#pricing"
        accentClass={meta.navAccentBtn}
      />

      {/* Luminous Paper-Shader Hero */}
      <section className="relative min-h-[82svh] flex items-end overflow-hidden pt-28 pb-16 px-6 sm:px-10 border-b border-white/15">
        <div ref={mountRef} className="pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto w-full max-w-6xl space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono-telemetry text-xs text-white/80">
            <span>{meta.romanIndex} · WORK(04) · SERVICES(07) · ARTICLES(13)</span>
            <span className="rounded-full border border-white/25 bg-black/30 px-3.5 py-1 backdrop-blur-md">
              {clock} {copy.cityTag}
            </span>
          </div>

          <h1
            data-hero-stagger
            className="font-display-marine max-w-4xl text-4xl sm:text-6xl lg:text-[4.2rem] font-semibold tracking-tight leading-[1.04] text-white"
          >
            {copy.heroTitle}
          </h1>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <p data-hero-stagger className="max-w-xl text-base leading-relaxed text-white/80">
              {copy.heroSub}
            </p>
            <div className="rounded-2xl border border-white/18 bg-black/45 p-3 backdrop-blur-md space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-mono-telemetry text-white/75">
                <Flame className="h-3.5 w-3.5 text-[#e83529]" />
                <span>{copy.shaderLabel}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(["vermilion", "cobalt", "amber"] as ShaderMood[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMood(m)}
                    className={`rounded-full px-3.5 py-1.5 text-xs transition-transform active:scale-[0.97] ${
                      mood === m ? "bg-white text-[#140402] font-semibold" : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {copy.moods[m]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skewed Curved SaaS Mockup Case Grid */}
      <section className="mx-auto max-w-6xl px-6 sm:px-10 py-20 space-y-10">
        <div className="flex items-center justify-between border-b border-white/15 pb-4">
          <h2 className="font-mono-telemetry text-sm text-white/75">{copy.workTitle}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {copy.works.map((w, idx) => (
            <div
              key={w.name}
              className="group relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#1e0906] p-7 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-white">{w.name}</h3>
                  <span className="text-xs text-white/60">{w.tag}</span>
                </div>
                <span className="rounded-full border border-white/20 px-3 py-1 font-mono-telemetry text-xs text-[#ff7966]">
                  {w.metric}
                </span>
              </div>

              {/* Angled Desktop + Mobile UI Mockup Frame */}
              <div className="mt-7 relative h-52 overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br from-black/80 to-black/30 p-5">
                <div
                  className="h-full w-4/5 rounded-xl border border-white/18 bg-[#120403] p-4 shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]"
                  style={{ transform: idx % 2 === 0 ? "rotate(-2.2deg)" : "rotate(2.2deg)" }}
                >
                  <div className="flex items-center gap-1.5 mb-3">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: w.accent }} />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                  </div>
                  <div className="font-mono-telemetry text-xs text-white/60">{w.screenTitle}</div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <div className="h-14 rounded-lg bg-white/8" />
                    <div className="h-14 rounded-lg" style={{ backgroundColor: `${w.accent}38` }} />
                    <div className="h-14 rounded-lg bg-white/8" />
                  </div>
                </div>

                {/* Companion Mobile Pill Preview */}
                <div className="absolute end-4 bottom-3 w-24 h-36 rounded-2xl border border-white/25 bg-[#190604] p-2.5 shadow-xl">
                  <div className="h-1.5 w-8 mx-auto rounded-full bg-white/25 mb-2.5" />
                  <div className="h-12 rounded-lg mb-2" style={{ backgroundColor: `${w.accent}45` }} />
                  <div className="space-y-1.5">
                    <div className="h-1.5 w-full rounded bg-white/20" />
                    <div className="h-1.5 w-2/3 rounded bg-white/15" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sprint Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-6 sm:px-10 pb-20 space-y-8">
        <h2 className="font-display-marine text-3xl sm:text-4xl font-semibold text-white">
          {copy.pricingTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {copy.tiers.map((tier, i) => (
            <div
              key={tier.name}
              className={`rounded-3xl border p-8 space-y-6 ${
                i === 0 ? "border-[#e83529]/55 bg-[#230906]" : "border-white/15 bg-white/[0.04]"
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-2xl font-semibold">{tier.name}</h3>
                <span className="font-mono-telemetry text-xs text-white/60">{tier.cadence}</span>
              </div>
              <div className="font-display-marine text-5xl font-semibold text-[#ff5b4d]">{tier.price}</div>
              <ul className="space-y-2.5 text-sm text-white/80">
                {tier.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e83529]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-full bg-[#e83529] px-6 py-3 text-sm font-medium text-white transition-transform active:scale-[0.97] hover:bg-white hover:text-[#140402]"
              >
                <span>{copy.ctaNav}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/15 px-6 py-8 text-xs text-white/60">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
