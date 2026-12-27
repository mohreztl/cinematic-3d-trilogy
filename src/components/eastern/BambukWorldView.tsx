"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Gift, Sparkles, X } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_EDITIONS } from "@/i18n/easternMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { resolveAssetUrl } from "@/lib/assets";
import type { Locale } from "@/i18n/types";

interface BiomeConfig {
  id: string;
  label: string;
  sky: string;
  water: string;
  island: string;
  accent: string;
  chapter: string;
}

interface BambukCopy {
  brand: string;
  ctaNav: string;
  giftBadge: string;
  heroTitle: string;
  heroSub: string;
  biomeLabel: string;
  biomes: BiomeConfig[];
  chapters: Array<{ num: string; title: string; detail: string }>;
  giftModalTitle: string;
  giftModalBody: string;
  giftClose: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, BambukCopy> = {
  fa: {
    brand: "اُدیسه بامبوک",
    ctaNav: "شروع سفر برند",
    giftBadge: "کپسول هدیه",
    heroTitle: "دنیاهای سوررئال سه‌بعدی برای برندهایی که می‌خواهند ماندگار شوند.",
    heroSub:
      "الهام‌گرفته از استودیوی خلاقانهٔ اوکراین؛ آسمان و آب فیروزه‌ای آرام (#5C7E88)، جزیرهٔ سه‌بعدی معلق با کاوشگر سرامیکی در Three.js و تغییر زندهٔ ۴ اقلیم رویایی.",
    biomeLabel: "انتخاب اقلیم دنیای سه‌بعدی (زنده)",
    biomes: [
      { id: "cerulean", label: "ساحل فیروزه‌ای", sky: "#5c7e88", water: "#3f6570", island: "#d9ddd8", accent: "#d63333", chapter: "اقلیم اول: سکون دریاچهٔ فیروزه‌ای و بامبوهای معلق" },
      { id: "emerald", label: "بیشهٔ زمردین", sky: "#2e5b4f", water: "#1e4238", island: "#dce6dc", accent: "#f4b942", chapter: "اقلیم دوم: جنگل سرامیکی و گوی‌های یشمی" },
      { id: "apricot", label: "غروب زردآلویی", sky: "#9a6454", water: "#71463a", island: "#f2e7dc", accent: "#333e2e", chapter: "اقلیم سوم: نور طلایی تپه‌های شنی و ابرهای نرم" },
      { id: "starlit", label: "فانوس شب", sky: "#1d2c3a", water: "#121d27", island: "#cfd8df", accent: "#ff7e47", chapter: "اقلیم چهارم: شب پرستاره با گوی‌های نورانی معلق" },
    ],
    chapters: [
      { num: "۰۱", title: "کارگردانی هنری و شخصیت برند", detail: "ساخت کاراکترهای سه‌بعدی اصیل که داستان برند شما را بدون کلیشه روایت می‌کنند." },
      { num: "۰۲", title: "روایت پیوسته و اسکرول سینماتیک", detail: "جایگزینی صفحات خشک سازمانی با سفر پیوستهٔ دوربین در یک جهان تعاملی." },
      { num: "۰۳", title: "مهندسی بهینهٔ WebGL در Next.js", detail: "اجرای نرم ۶۰ فریم بر ثانیه روی دسکتاپ و موبایل با سئوی کامل App Router." },
    ],
    giftModalTitle: "کپسول هدیهٔ استودیو باز شد",
    giftModalBody: "پکیج ممیزی تجربهٔ برند + کانسپت سه‌بعدی هیرو در ۴۸ ساعت برای پروژه‌های فصل جدید آماده است.",
    giftClose: "بستن",
    footerLeft: "اُدیسه بامبوک · استودیوی تحول دیجیتال و دنیاهای ۳D",
    footerRight: "دیورامای زندهٔ Three.js با ۴ اقلیم · پالت #5C7E88 و #D63333",
  },
  en: {
    brand: "Bambuk Odyssey",
    ctaNav: "Start Odyssey",
    giftBadge: "Gift Capsule",
    heroTitle: "Surrealist 3D brand worlds crafted to feel alive.",
    heroSub:
      "Inspired by Lviv's Honorable Mention creative studio—dreamy teal-cerulean waters (#5C7E88), dark olive controls (#333E2E), crimson gift capsule (#D63333), and a live Three.js floating island with 4 switchable biomes.",
    biomeLabel: "Switch Live 3D Surrealist Biome",
    biomes: [
      { id: "cerulean", label: "Cerulean Coast", sky: "#5c7e88", water: "#3f6570", island: "#d9ddd8", accent: "#d63333", chapter: "Biome 01: Calm teal-cerulean waters & floating bamboo spheres" },
      { id: "emerald", label: "Emerald Grove", sky: "#2e5b4f", water: "#1e4238", island: "#dce6dc", accent: "#f4b942", chapter: "Biome 02: Ceramic moss monoliths & jade botanical orbs" },
      { id: "apricot", label: "Apricot Dusk", sky: "#9a6454", water: "#71463a", island: "#f2e7dc", accent: "#333e2e", chapter: "Biome 03: Warm terracotta sky & drifting pastel cloud rings" },
      { id: "starlit", label: "Starlit Tide", sky: "#1d2c3a", water: "#121d27", island: "#cfd8df", accent: "#ff7e47", chapter: "Biome 04: Midnight lagoon illuminated by hovering lantern orbs" },
    ],
    chapters: [
      { num: "01", title: "Sculpted Brand Mascots & Worldbuilding", detail: "Original ceramic-matte 3D characters that anchor emotional recall far beyond stock layouts." },
      { num: "02", title: "Continuous Spatial Storytelling", detail: "Camera choreography across surrealist biomes that transforms scrolling into exploration." },
      { num: "03", title: "60 FPS WebGL on Next.js App Router", detail: "Featherweight procedural geometry paired with crisp multilingual SEO and instant responsiveness." },
    ],
    giftModalTitle: "Studio Gift Capsule Unlocked",
    giftModalBody: "Complimentary 48-hour brand world audit & interactive 3D hero storyboard included with new Q1 partnerships.",
    giftClose: "Close",
    footerLeft: "Bambuk Odyssey · Brand & Digital Transformation World",
    footerRight: "Live Three.js Floating-Island Diorama · 4 Biomes · #5C7E88",
  },
  ar: {
    brand: "أوديسة بامبوك",
    ctaNav: "ابدأ رحلة العلامة",
    giftBadge: "كبسولة هدايا",
    heroTitle: "عوالم سريالية ثلاثية الأبعاد للعلامات التي تبحث عن التميّز.",
    heroSub:
      "مستوحى من الاستوديو الأوكراني الفائز في Awwwards؛ مياه فيروزية حالمة (#5C7E88)، جزيرة Three.js عائمة مع شخصية استكشافية و٤ مناخات حيّة قابلة للتبديل.",
    biomeLabel: "اختر مناخ العالم ثلاثي الأبعاد (حيّ)",
    biomes: [
      { id: "cerulean", label: "الساحل الفيروزي", sky: "#5c7e88", water: "#3f6570", island: "#d9ddd8", accent: "#d63333", chapter: "المناخ الأول: مياه فيروزية هادئة وكرات بامبو عائمة" },
      { id: "emerald", label: "بستان الزمرد", sky: "#2e5b4f", water: "#1e4238", island: "#dce6dc", accent: "#f4b942", chapter: "المناخ الثاني: جزر خزفية وكرات يشمية سابحة" },
      { id: "apricot", label: "غسق المشمش", sky: "#9a6454", water: "#71463a", island: "#f2e7dc", accent: "#333e2e", chapter: "المناخ الثالث: سماء دافئة وغيوم باستيل ناعمة" },
      { id: "starlit", label: "ليل النجوم", sky: "#1d2c3a", water: "#121d27", island: "#cfd8df", accent: "#ff7e47", chapter: "المناخ الرابع: بحيرة ليلية تضيئها كرات مضيئة" },
    ],
    chapters: [
      { num: "٠١", title: "شخصيات ثلاثية الأبعاد وبناء عوالم", detail: "تصميم شخصيات خزفية أصيلة تمنح العلامة ذاكرة بصرية لا تُنسى." },
      { num: "٠٢", title: "سرد مكاني متصل وحركة كاميرا", detail: "تحويل التصفح العادي إلى رحلة تفاعلية سلسة عبر فصول بصرية." },
      { num: "٠٣", title: "هندسة WebGL فائقة السلاسة", detail: "أداء ٦٠ إطاراً بالثانية على Next.js App Router مع توافق كامل للعربية." },
    ],
    giftModalTitle: "تم فتح كبسولة هدايا الاستوديو",
    giftModalBody: "تدقيق مجاني لتجربة العلامة التجارية وتصور ثلاثي الأبعاد للواجهة خلال ٤٨ ساعة.",
    giftClose: "إغلاق",
    footerLeft: "أوديسة بامبوك · استوديو التحول الرقمي والعوالم التفاعلية",
    footerRight: "ديوراما Three.js حية بأربعة مناخات · #5C7E88",
  },
};

export function BambukWorldView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_EDITIONS["bambuk-world"];
  const rootRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [biomeIdx, setBiomeIdx] = useState(0);
  const [giftOpen, setGiftOpen] = useState(false);
  const biomeRef = useRef(copy.biomes[0]);
  const activeBiome = copy.biomes[biomeIdx] ?? copy.biomes[0];
  biomeRef.current = activeBiome;

  useFlagshipScroll(rootRef);

  // Live Three.js Surrealist Floating Island & Minimalist Ceramic Explorer Diorama
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, mount.clientWidth / Math.max(1, mount.clientHeight), 0.1, 80);
    camera.position.set(0, 2.35, 8.2);
    camera.lookAt(0, 0.35, 0);

    const hemi = new THREE.HemisphereLight(0xffffff, 0x33444c, 1.4);
    const key = new THREE.DirectionalLight(0xfff6e8, 2.0);
    key.position.set(4, 7, 5);
    const rim = new THREE.DirectionalLight(0x9be7f5, 0.9);
    rim.position.set(-5, 3, -4);
    scene.add(hemi, key, rim);

    const world = new THREE.Group();
    scene.add(world);

    // Floating stepped basalt/ceramic island
    const islandMat = new THREE.MeshStandardMaterial({ color: 0xd9ddd8, roughness: 0.65, metalness: 0.05 });
    const baseCone = new THREE.Mesh(new THREE.ConeGeometry(2.35, 1.9, 9), islandMat);
    baseCone.rotation.x = Math.PI;
    baseCone.position.y = -1.25;
    const topDisc = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.25, 0.35, 24), islandMat);
    topDisc.position.y = -0.15;
    world.add(baseCone, topDisc);

    // Minimalist Ceramic Explorer Panda Figurine
    const panda = new THREE.Group();
    const ceramicWhite = new THREE.MeshStandardMaterial({ color: 0xfbfaf7, roughness: 0.32, metalness: 0.05 });
    const charcoal = new THREE.MeshStandardMaterial({ color: 0x222624, roughness: 0.4 });
    const scarfMat = new THREE.MeshStandardMaterial({ color: 0xd63333, roughness: 0.45 });

    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 20), ceramicWhite);
    torso.scale.set(1, 1.12, 0.92);
    torso.position.y = 0.55;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 24, 20), ceramicWhite);
    head.position.y = 1.38;
    const earL = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), charcoal);
    earL.position.set(-0.34, 1.76, 0);
    const earR = earL.clone();
    earR.position.x = 0.34;
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), charcoal);
    eyeL.position.set(-0.15, 1.43, 0.4);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.15;
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.09, 12, 24), scarfMat);
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 1.02;
    panda.add(torso, head, earL, earR, eyeL, eyeR, scarf);
    world.add(panda);

    // Orbiting surreal bamboo & ceramic spheres
    const orbs: Array<{ mesh: THREE.Mesh; radius: number; speed: number; phase: number; yBase: number }> = [];
    const orbColors = [0xa8d5ba, 0xf2e9dc, 0xd63333, 0x89c2d9, 0x333e2e, 0xf7d08a];
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.16 + (i % 3) * 0.06, 20, 20),
        new THREE.MeshStandardMaterial({ color: orbColors[i], roughness: 0.25, metalness: 0.12 }),
      );
      world.add(m);
      orbs.push({ mesh: m, radius: 2.75 + (i % 3) * 0.45, speed: 0.32 + i * 0.07, phase: i * 1.05 + 0.55, yBase: 0.85 + (i % 3) * 0.52 });
    }

    // Subtle mirror water ring below
    const ringMat = new THREE.MeshStandardMaterial({ color: 0x3f6570, roughness: 0.12, metalness: 0.35, transparent: true, opacity: 0.55 });
    const waterRing = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.8, 0.04, 48), ringMat);
    waterRing.position.y = -2.2;
    scene.add(waterRing);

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
    const targetAccent = new THREE.Color();
    const targetWater = new THREE.Color();
    const targetIsland = new THREE.Color();

    renderer.setAnimationLoop(() => {
      timer.update();
      const t = timer.getElapsed();
      const b = biomeRef.current;

      targetAccent.set(b.accent);
      targetWater.set(b.water);
      targetIsland.set(b.island);
      scarfMat.color.lerp(targetAccent, 0.06);
      ringMat.color.lerp(targetWater, 0.06);
      islandMat.color.lerp(targetIsland, 0.06);

      world.position.y = Math.sin(t * 1.1) * 0.16;
      world.rotation.y += (mx * 0.65 + t * 0.18 - world.rotation.y) * 0.05;
      panda.rotation.y = Math.sin(t * 0.8) * 0.25;

      orbs.forEach((o) => {
        const a = t * o.speed + o.phase;
        o.mesh.position.set(Math.cos(a) * o.radius, o.yBase + Math.sin(t * 1.4 + o.phase) * 0.24, Math.sin(a) * o.radius);
      });

      camera.position.y += (2.1 - my * 0.5 - camera.position.y) * 0.05;
      camera.lookAt(0, 0.3, 0);
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      mount.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="min-h-screen text-white font-sans-body transition-colors duration-700"
      style={{ backgroundColor: activeBiome.sky }}
    >
      <TopNav
        brand={copy.brand}
        world="bambuk-world"
        ctaLabel={copy.ctaNav}
        ctaHref="#chapters"
        accentClass={meta.navAccentBtn}
      />

      {/* Surrealist Full-Screen Interactive Biome Hero */}
      <section className="relative pt-28 pb-16 px-6 sm:px-10 overflow-hidden">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6" data-hero-stagger>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#333e2e] px-4 py-1.5 text-xs font-medium text-white">
                {meta.romanIndex} · SURREALIST 3D WORLD
              </span>
              <button
                type="button"
                onClick={() => setGiftOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#d63333] px-4 py-1.5 text-xs font-semibold text-white shadow-lg transition-transform duration-150 active:scale-[0.96] hover:bg-[#e84343]"
              >
                <Gift className="h-3.5 w-3.5" />
                <span>{copy.giftBadge}</span>
              </button>
            </div>

            <h1 className="font-serif-editorial text-4xl sm:text-6xl font-medium leading-[1.08] tracking-tight text-white">
              {copy.heroTitle}
            </h1>
            <p className="text-base leading-relaxed text-white/88 max-w-xl">{copy.heroSub}</p>

            {/* 4-Biome Switcher */}
            <div className="rounded-2xl border border-white/20 bg-[#333e2e]/55 p-4 backdrop-blur-md space-y-3">
              <div className="flex items-center gap-2 text-xs text-white/80">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{copy.biomeLabel}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {copy.biomes.map((b, i) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBiomeIdx(i)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-transform duration-150 active:scale-[0.97] ${
                      biomeIdx === i
                        ? "bg-white text-[#1f2924]"
                        : "bg-white/12 text-white hover:bg-white/22"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-white/80">{activeBiome.chapter}</p>
            </div>
          </div>

          {/* Live Three.js Island Diorama */}
          <div className="lg:col-span-6 relative">
            <div
              ref={mountRef}
              className="h-[420px] sm:h-[500px] w-full rounded-[2rem] border border-white/20 bg-white/8 backdrop-blur-sm cursor-grab"
            />
          </div>
        </div>
      </section>

      {/* Editorial Storyboard Banner + 3 Chapters */}
      <section id="chapters" className="mx-auto max-w-6xl px-6 sm:px-10 py-14 space-y-12">
        <div className="overflow-hidden rounded-[2rem] border border-white/20 shadow-[0_28px_70px_rgba(0,0,0,0.22)]">
          <img
            src={resolveAssetUrl("/images/eastern/bambuk_world.jpg")}
            alt={copy.brand}
            className="w-full aspect-[16/9] object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {copy.chapters.map((ch) => (
            <div
              key={ch.num}
              className="rounded-3xl border border-white/18 bg-[#333e2e]/52 p-7 backdrop-blur-md space-y-3"
            >
              <span className="font-mono-telemetry text-xs text-white/70">{ch.num}</span>
              <h3 className="text-xl font-semibold text-white">{ch.title}</h3>
              <p className="text-sm leading-relaxed text-white/84">{ch.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gift Capsule Modal */}
      {giftOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-6 backdrop-blur-sm">
          <div className="max-w-md w-full rounded-3xl border border-white/20 bg-[#333e2e] p-7 text-white shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#d63333] px-3 py-1 text-xs font-semibold">
                <Gift className="h-3.5 w-3.5" />
                {copy.giftBadge}
              </span>
              <button
                type="button"
                onClick={() => setGiftOpen(false)}
                className="rounded-full p-1.5 text-white/75 hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h3 className="font-serif-editorial text-2xl">{copy.giftModalTitle}</h3>
            <p className="text-sm leading-relaxed text-white/85">{copy.giftModalBody}</p>
            <button
              type="button"
              onClick={() => setGiftOpen(false)}
              className="w-full rounded-full bg-white py-2.5 text-sm font-semibold text-[#333e2e] transition-transform active:scale-[0.98]"
            >
              {copy.giftClose}
            </button>
          </div>
        </div>
      )}

      <footer className="border-t border-white/15 px-6 py-8 text-xs text-white/75">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
