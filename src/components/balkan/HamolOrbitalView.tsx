"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Globe2, Orbit } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_WAVE2_EDITIONS } from "@/i18n/easternWave2Meta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import type { Locale } from "@/i18n/types";

interface OrbitalNode {
  index: string;
  name: string;
  sector: string;
  city: string;
  score: string;
  color: string;
  detail: string;
}

interface HamolCopy {
  brand: string;
  ctaNav: string;
  eyebrow: string;
  heroTitle: string;
  heroSub: string;
  dragHint: string;
  nodes: OrbitalNode[];
  scoresHeading: string;
  pricingHeading: string;
  tiers: Array<{ name: string; price: string; desc: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, HamolCopy> = {
  fa: {
    brand: "همول اوربیتال",
    ctaNav: "گفتگو درباره پروژه",
    eyebrow: "02 / DEEP SPACE · THE ORBITAL COLLECTION",
    heroTitle: "ایده‌ها را به برندها و نرم‌افزارهای ماندگار تبدیل می‌کنیم.",
    heroSub:
      "الهام‌گرفته از Hamol Studio اسلواکی؛ فضای تیرهٔ #0B0D10 با کلکسیون مداری ۵ گرهٔ سه‌بعدی تعاملی Three.js، مختصات جهانی و تعرفه‌های شفاف.",
    dragHint: "روی گره‌ها کلیک یا روی فضا درگ کنید تا مدار بچرخد",
    nodes: [
      { index: "01 / 05", name: "نود آسترا", sector: "فین‌تک فضایی", city: "براتیسلاوا · 48.14°N", score: "8.01", color: "#38bdf8", detail: "پلتفرم تحلیلی ریل‌تایم با هویت مینیمال و سرعت لود ۴۲۰ میلی‌ثانیه." },
      { index: "02 / 05", name: "وکتور اُپتیک", sector: "سخت‌افزار و AI", city: "لندن · 51.50°N", score: "7.91", color: "#818cf8", detail: "پیکربندی‌کنندهٔ سه‌بعدی محصول در مرورگر با معماری Next.js." },
      { index: "03 / 05", name: "مدار کروز", sector: "حمل‌ونقل پاک", city: "نیویورک · 40.71°N", score: "7.88", color: "#2dd4bf", detail: "نقشهٔ تله‌متری ناوگان برقی و داشبورد مدیریت ناوگان." },
      { index: "04 / 05", name: "آتلیه نورث", sector: "معماری دیجیتال", city: "سنگاپور · 1.35°N", score: "7.84", color: "#f472b6", detail: "گالری تعاملی پروژه با اسکرول فضایی و انیمیشن‌های دقیق." },
      { index: "05 / 05", name: "سیستم کُره", sector: "کلود سازمانی", city: "دبی · 25.20°N", score: "7.81", color: "#fbbf24", detail: "بازطراحی کامل وب‌سایت و اپلیکیشن مدیریت زیرساخت ابری." },
    ],
    scoresHeading: "شاخص‌های ارزیابی و کیفیت اجرا",
    pricingHeading: "بسته‌های شفاف طراحی و مهندسی",
    tiers: [
      { name: "هویت و لندینگ سریع", price: "€800", desc: "طراحی اختصاصی برند + لندینگ Next.js با انیمیشن تمیز." },
      { name: "سیستم طراحی محصول", price: "€490", desc: "کتابخانه کامپوننت Figma + توکن‌های آماده برای تیم فنی." },
      { name: "بهینه‌سازی سرعت و ۳D", price: "€390", desc: "ارتقای Core Web Vitals، شیدر سبک و تعاملات WebGL." },
    ],
    footerLeft: "همول اوربیتال · طراحی وب و نرم‌افزار سفارشی",
    footerRight: "Three.js 5-Node Orbital Collection · #0B0D10",
  },
  en: {
    brand: "Hamol Orbital",
    ctaNav: "Let's talk",
    eyebrow: "02 / DEEP SPACE · THE ORBITAL COLLECTION",
    heroTitle: "We turn ideas into cool brands and custom software.",
    heroSub:
      "Inspired by Slovakia's Hamol Studio Honorable Mention—deep space obsidian (#0B0D10), frosted glass pills, an interactive 5-node Three.js orbital collection, global city pins, and transparent service tiers.",
    dragHint: "Click any orbital node or move pointer to rotate the deep-space ring",
    nodes: [
      { index: "01 / 05", name: "Astra Node", sector: "Orbital FinTech", city: "Bratislava · 48.14°N", score: "8.01", color: "#38bdf8", detail: "High-frequency treasury platform engineered on Next.js App Router with 420ms LCP." },
      { index: "02 / 05", name: "Vector Optic", sector: "Hardware & AI", city: "London · 51.50°N", score: "7.91", color: "#818cf8", detail: "Interactive browser 3D hardware stage paired with clean monochrome specs." },
      { index: "03 / 05", name: "Orbit Cruise", sector: "Clean Mobility", city: "New York · 40.71°N", score: "7.88", color: "#2dd4bf", detail: "Real-time EV fleet telemetry maps and operator dispatch experience." },
      { index: "04 / 05", name: "North Atelier", sector: "Spatial Architecture", city: "Singapore · 1.35°N", score: "7.84", color: "#f472b6", detail: "Minimalist glassmorphic showcase with precision micro-interactions." },
      { index: "05 / 05", name: "Core Mesh", sector: "Cloud Infrastructure", city: "Dubai · 25.20°N", score: "7.81", color: "#fbbf24", detail: "Complete brand overhaul and developer console built for global latency." },
    ],
    scoresHeading: "Verified Craft & Recognition Index",
    pricingHeading: "Transparent Service Tiers",
    tiers: [
      { name: "Flagship Web Sprint", price: "€800", desc: "Bespoke visual identity & custom interactive Next.js build." },
      { name: "Design System Kit", price: "€490", desc: "Production Figma tokens and accessible UI primitives." },
      { name: "3D & Speed Tune-up", price: "€390", desc: "WebGL shader polish and 99+ Lighthouse performance tuning." },
    ],
    footerLeft: "Hamol Orbital · Custom Web Design & Software Studio",
    footerRight: "Interactive 5-Node Three.js Orbital Ring · #0B0D10",
  },
  ar: {
    brand: "هامول أوربيتال",
    ctaNav: "تواصل معنا",
    eyebrow: "02 / DEEP SPACE · THE ORBITAL COLLECTION",
    heroTitle: "نحوّل الأفكار إلى علامات رقمية وبرمجيات متفرّدة.",
    heroSub:
      "مستوحى من استوديو Hamol السلوفاكي الفائز في Awwwards؛ فضاء داكن (#0B0D10) يحتضن ٥ عقد مدارية تفاعلية عبر Three.js مع إحداثيات عالمية وباقات شفافة.",
    dragHint: "انقر على أي عقدة أو حرّك المؤشر لتدوير المجموعة المدارية",
    nodes: [
      { index: "01 / 05", name: "عقدة أسترا", sector: "تقنية مالية", city: "براتيسلافا · 48.14°N", score: "8.01", color: "#38bdf8", detail: "منصة خزينة رقمية فائقة السرعة على Next.js App Router." },
      { index: "02 / 05", name: "فيكتور أوبتيك", sector: "أجهزة وذكاء اصطناعي", city: "لندن · 51.50°N", score: "7.91", color: "#818cf8", detail: "عرض تفاعلي ثلاثي الأبعاد للمنتج داخل المتصفح." },
      { index: "03 / 05", name: "مدار كروز", sector: "تنقّل نظيف", city: "نيويورك · 40.71°N", score: "7.88", color: "#2dd4bf", detail: "خرائط قياسات حية لأسطول المركبات الكهربائية." },
      { index: "04 / 05", name: "أتيليه نورث", sector: "عمارة مكانية", city: "سنغافورة · 1.35°N", score: "7.84", color: "#f472b6", detail: "معرض زجاجي أنيق بتفاصيل حركة دقيقة." },
      { index: "05 / 05", name: "كور ميش", sector: "بنية سحابية", city: "دبي · 25.20°N", score: "7.81", color: "#fbbf24", detail: "إعادة تصميم شاملة للهوية ولوحة تحكم المطورين." },
    ],
    scoresHeading: "مؤشرات الجودة والتقييم العالمي",
    pricingHeading: "باقات خدمات شفافة",
    tiers: [
      { name: "موقع العلامة الرائد", price: "€800", desc: "تصميم هوية مخصّص وبناء Next.js تفاعلي بالكامل." },
      { name: "نظام تصميم المنتج", price: "€490", desc: "مكتبة مكونات وتوكنز جاهزة لفرق التطوير." },
      { name: "تحسين 3D والأداء", price: "€390", desc: "صقل مشاهد WebGL ورفع سرعة التحميل." },
    ],
    footerLeft: "هامول أوربيتال · تصميم الويب والبرمجيات المخصّصة",
    footerRight: "منظومة مدارية Three.js من ٥ عقد · #0B0D10",
  },
};

export function HamolOrbitalView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_WAVE2_EDITIONS["hamol-orbital"];
  const rootRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  activeIdxRef.current = activeIdx;
  const activeNode = copy.nodes[activeIdx] ?? copy.nodes[0];

  useFlagshipScroll(rootRef);

  // Full 5-Node Deep-Space Orbital Collection in Three.js
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / Math.max(1, mount.clientHeight), 0.1, 80);
    camera.position.set(0, 1.4, 7.8);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0x8fa8c8, 0.9));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(5, 6, 5);
    const rim = new THREE.DirectionalLight(0x38bdf8, 1.8);
    rim.position.set(-5, -2, -4);
    scene.add(key, rim);

    // Wireframe central globe
    const globe = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 2),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.25 }),
    );
    scene.add(globe);

    // Orbital ring
    const ring = new THREE.Group();
    const orbitTrack = new THREE.Mesh(
      new THREE.TorusGeometry(3.2, 0.012, 8, 96),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 }),
    );
    orbitTrack.rotation.x = Math.PI / 2;
    ring.add(orbitTrack);

    const colors = [0x38bdf8, 0x818cf8, 0x2dd4bf, 0xf472b6, 0xfbbf24];
    const nodeMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const geo =
        i % 3 === 0
          ? new THREE.DodecahedronGeometry(0.55, 0)
          : i % 3 === 1
            ? new THREE.OctahedronGeometry(0.58, 0)
            : new THREE.IcosahedronGeometry(0.55, 0);
      const mat = new THREE.MeshStandardMaterial({
        color: 0x161a22,
        emissive: colors[i],
        emissiveIntensity: 0.32,
        metalness: 0.72,
        roughness: 0.22,
        flatShading: true,
      });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(Math.sin(a) * 3.2, 0, Math.cos(a) * 3.2);
      ring.add(m);
      nodeMeshes.push(m);
    }
    scene.add(ring);

    // Starfield dust
    const starPos = new Float32Array(300 * 3);
    for (let i = 0; i < 300; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 20;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 3;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.04, transparent: true, opacity: 0.6 }),
    );
    scene.add(stars);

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
    mount.addEventListener("pointermove", onMove);
    window.addEventListener("resize", onResize);

    const timer = new THREE.Timer();
    timer.connect(document);

    renderer.setAnimationLoop(() => {
      timer.update();
      const t = timer.getElapsed();
      const targetRot = -(activeIdxRef.current / 5) * Math.PI * 2 + mx * 0.35;
      ring.rotation.y += (targetRot - ring.rotation.y) * 0.06;
      ring.rotation.x += (my * 0.14 - ring.rotation.x) * 0.05;
      globe.rotation.y = t * 0.18;
      stars.rotation.y = t * 0.02;

      nodeMeshes.forEach((m, i) => {
        const isCurrent = i === activeIdxRef.current;
        const s = isCurrent ? 1.25 : 0.86;
        m.scale.x += (s - m.scale.x) * 0.08;
        m.scale.y += (s - m.scale.y) * 0.08;
        m.scale.z += (s - m.scale.z) * 0.08;
        m.rotation.x = t * 0.5 + i;
        m.rotation.y = t * 0.6 + i;
      });
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      mount.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      starGeo.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#0b0d10] text-white font-sans-body">
      <TopNav
        brand={copy.brand}
        world="hamol-orbital"
        ctaLabel={copy.ctaNav}
        ctaHref="#tiers"
        accentClass={meta.navAccentBtn}
      />

      {/* Deep Space Interactive 3D Orbital Hero */}
      <section className="relative pt-24 pb-16 px-6 sm:px-10 border-b border-white/10">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono-telemetry text-xs text-[#9ca3af]">
            <span>{copy.eyebrow}</span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-white">
              {activeNode.index} · {activeNode.city}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-6" data-hero-stagger>
              <h1 className="font-display-marine text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06] text-white">
                {copy.heroTitle}
              </h1>
              <p className="text-base leading-relaxed text-[#9ca3af]">{copy.heroSub}</p>

              {/* Active Orbital Node Glass Card */}
              <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-5 backdrop-blur-md space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono-telemetry text-xs text-[#38bdf8]">
                    <Orbit className="h-3.5 w-3.5" />
                    {activeNode.index}
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono-telemetry text-xs text-white">
                    SCORE {activeNode.score}
                  </span>
                </div>
                <h2 className="text-2xl font-semibold text-white">{activeNode.name}</h2>
                <p className="text-sm leading-relaxed text-[#9ca3af]">{activeNode.detail}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {copy.nodes.map((n, i) => (
                    <button
                      key={n.index}
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      className={`rounded-full px-3.5 py-1.5 font-mono-telemetry text-xs transition-transform active:scale-[0.96] ${
                        i === activeIdx
                          ? "bg-white text-[#0b0d10] font-semibold"
                          : "border border-white/15 bg-white/5 text-white/75 hover:border-white/40"
                      }`}
                    >
                      0{i + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 relative rounded-3xl border border-white/12 bg-[#13161c]/70 overflow-hidden">
              <div ref={mountRef} className="h-[420px] sm:h-[500px] w-full cursor-grab" />
              <div className="pointer-events-none absolute bottom-4 inset-x-4 flex items-center justify-between font-mono-telemetry text-[11px] text-white/65">
                <span>{copy.dragHint}</span>
                <span className="inline-flex items-center gap-1.5 text-[#38bdf8]">
                  <Globe2 className="h-3.5 w-3.5" />
                  LIVE ORBIT
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Numbered Project Index & Award Scores */}
      <section className="mx-auto max-w-6xl px-6 sm:px-10 py-16 space-y-6">
        <h2 className="font-mono-telemetry text-xs tracking-widest text-[#9ca3af]">{copy.scoresHeading}</h2>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {copy.nodes.map((n, i) => (
            <button
              key={n.name}
              type="button"
              onClick={() => setActiveIdx(i)}
              className="w-full py-4 px-3 flex flex-wrap items-center justify-between gap-4 text-start hover:bg-white/[0.04] transition-colors"
            >
              <div className="flex items-center gap-4">
                <span className="font-mono-telemetry text-xs text-[#9ca3af]">0{i + 1}</span>
                <span className="text-lg font-medium text-white">{n.name}</span>
                <span className="rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-2.5 py-0.5 text-[11px] text-[#38bdf8]">
                  Active
                </span>
              </div>
              <div className="flex items-center gap-5 font-mono-telemetry text-xs text-[#9ca3af]">
                <span>{n.city}</span>
                <span className="text-white font-semibold">{n.score} / 10</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Transparent Euro Tiers */}
      <section id="tiers" className="mx-auto max-w-6xl px-6 sm:px-10 pb-20 space-y-6">
        <h2 className="font-display-marine text-3xl font-semibold text-white">{copy.pricingHeading}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {copy.tiers.map((t) => (
            <div key={t.name} className="rounded-3xl border border-white/12 bg-[#13161c] p-7 space-y-4">
              <div className="font-display-marine text-4xl font-semibold text-white">{t.price}</div>
              <h3 className="text-lg font-medium text-white">{t.name}</h3>
              <p className="text-sm leading-relaxed text-[#9ca3af]">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-xs text-[#9ca3af]">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry text-[#38bdf8]">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
