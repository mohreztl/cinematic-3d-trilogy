"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Award, Play, Sparkles } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_WAVE2_EDITIONS } from "@/i18n/easternWave2Meta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { resolveAssetUrl } from "@/lib/assets";
import type { Locale } from "@/i18n/types";

interface HouseRoom {
  num: string;
  client: string;
  scope: string;
  empty?: boolean;
}

interface RichardCopy {
  brand: string;
  ctaNav: string;
  visionWord: string;
  heroRest: string;
  heroSub: string;
  awardsBadge: string;
  filmLabel: string;
  filmTitle: string;
  houseHeading: string;
  houseSub: string;
  rooms: HouseRoom[];
  emptyCta: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, RichardCopy> = {
  fa: {
    brand: "عمارتِ کد",
    ctaNav: "شروع پروژه",
    visionWord: "چشم‌انداز",
    heroRest: "و اجرا — زیبایی‌شناسی کدنویسی‌شده، جان‌گرفته در وب.",
    heroSub:
      "الهام‌گرفته از Richárd Puszta مجارستان؛ شبِ اسلیت (#020617)، هالهٔ ذرات چرخان آبی–نیلی در Three.js، پورتال فیلم سینمایی و «خانهٔ ۱۲ اتاق مشتریان».",
    awardsBadge: "★★★★★ جوایز حرفه‌ای ۲۰۲۴ — ۲۰۲۶",
    filmLabel: "INTRODUCTION FILM · 01:48",
    filmTitle: "پشت‌صحنهٔ تلفیق طراحی UX، شیدرهای Three.js و مشاورهٔ هوش مصنوعی",
    houseHeading: "خانهٔ من: ۱۲ اتاق برای مشتریان (اتاق ۱۲ هنوز خالی است)",
    houseSub: "روی هر اتاق کلیک کنید تا پروژهٔ ساخته‌شده در آن را ببینید — یا اتاق دوازدهم را برای برند خودتان رزرو کنید:",
    rooms: [
      { num: "01", client: "اینترنست ریلتی", scope: "پلتفرم املاک و داده‌نمایی" },
      { num: "02", client: "بوداپست فین‌تک", scope: "سیستم طراحی و اپلیکیشن وب" },
      { num: "03", client: "آئورا مدیکال", scope: "دستیار AI و پورتال کلینیک" },
      { num: "04", client: "دانوب لجستیک", scope: "داشبورد ناوگان ریل‌تایم" },
      { num: "05", client: "سولار گرید", scope: "پورتال انرژی پاک Next.js" },
      { num: "06", client: "کُرِکس کلود", scope: "لندینگ سه‌بعدی و داکیومنت" },
      { num: "07", client: "تِرا آرکیتکت", scope: "گالری تعاملی معماری" },
      { num: "08", client: "وِلوسیتی پی", scope: "چک‌اوت و فین‌تک B2B" },
      { num: "09", client: "نوردیک سنس", scope: "سخت‌افزار IoT و وب ۳D" },
      { num: "10", client: "آتلیه نووا", scope: "فروشگاه لوکس Headless" },
      { num: "11", client: "کوانتوم اِجو", scope: "پلتفرم یادگیری هوشمند" },
      { num: "12", client: "اتاق خالی — پروژهٔ بعدی شما", scope: "بگویید چه چیزی باید در این اتاق ساخته شود", empty: true },
    ],
    emptyCta: "این اتاق برای ایدهٔ شما آماده است — شروع گفتگو",
    footerLeft: "عمارتِ کد · توسعه‌دهنده و مشاور UX و هوش مصنوعی",
    footerRight: "Three.js Particle Halo · #020617 / #38BDF8 / #6366F1",
  },
  en: {
    brand: "Atelier Puszta",
    ctaNav: "C o n t a c t",
    visionWord: "Vision",
    heroRest: "& execution — coded aesthetics, brought to life.",
    heroSub:
      "Inspired by Hungary's Richárd Puszta—midnight slate (#020617), rotating Three.js sky-cyan to indigo particle halo, 5-star award laurels, cinematic film portal, and 'The House' 12-room client explorer.",
    awardsBadge: "★★★★★ Professional Awards 2024–2026",
    filmLabel: "INTRODUCTION FILM · 01:48",
    filmTitle: "Where UX craft, real-time WebGL shaders, and applied AI converge",
    houseHeading: "The House: My Clients (One Empty Room Remains)",
    houseSub: "Explore the 11 shipped client rooms—or claim Room 12 and tell us what should live inside it:",
    rooms: [
      { num: "01", client: "InterNest Realty", scope: "PropTech & Data Visualization" },
      { num: "02", client: "Budapest FinTech", scope: "Design System & Web App" },
      { num: "03", client: "Aura Medical AI", scope: "Clinical AI Copilot Portal" },
      { num: "04", client: "Danube Logistics", scope: "Real-Time Fleet Telemetry" },
      { num: "05", client: "SolarGrid HU", scope: "Clean Energy Next.js Platform" },
      { num: "06", client: "Corex Cloud", scope: "3D Product Launch & Docs" },
      { num: "07", client: "Terra Architects", scope: "Spatial Monograph & WebGL" },
      { num: "08", client: "Velocity Pay", scope: "B2B Treasury & Checkout" },
      { num: "09", client: "Nordic Sense", scope: "IoT Hardware 3D Showcase" },
      { num: "10", client: "Atelier Nova", scope: "Headless Luxury Commerce" },
      { num: "11", client: "Quantum Edu", scope: "Adaptive AI Learning Lab" },
      { num: "12", client: "The Empty Room", scope: "Tell me what should go in it", empty: true },
    ],
    emptyCta: "Room 12 is open — L e t ' s  b e g i n !",
    footerLeft: "Atelier Puszta · Developer, UX & AI Consultant",
    footerRight: "Rotating Three.js Particle Halo · #020617 / #38BDF8 / #6366F1",
  },
  ar: {
    brand: "قصرُ الكود",
    ctaNav: "تواصل معنا",
    visionWord: "الرؤية",
    heroRest: "والتنفيذ — جماليات برمجية تنبض بالحياة.",
    heroSub:
      "مستوحى من Richárd Puszta المجري؛ أزرق ليلي (#020617)، هالة ذرات Three.js دوّارة بالأزرق والنيلي، بوابة فيلم سينمائي ومنزل العملاء التفاعلي.",
    awardsBadge: "★★★★★ جوائز مهنية ٢٠٢٤ — ٢٠٢٦",
    filmLabel: "INTRODUCTION FILM · 01:48",
    filmTitle: "كيف يلتقي تصميم UX بمظلّلات WebGL واستشارات الذكاء الاصطناعي",
    houseHeading: "المنزل: عملائي (تبقى غرفة واحدة فارغة)",
    houseSub: "تصفّح الـ ١١ غرفة من المشاريع المنجزة — أو اختر الغرفة ١٢ لمشروعك القادم:",
    rooms: [
      { num: "01", client: "إنترنست العقارية", scope: "منصة عقارات وتمثيل بيانات" },
      { num: "02", client: "بودابست فينتك", scope: "نظام تصميم وتطبيق ويب" },
      { num: "03", client: "أورا الطبية AI", scope: "بوابة ذكاء اصطناعي طبي" },
      { num: "04", client: "دانوب لوجستيك", scope: "لوحة متابعة أسطول حية" },
      { num: "05", client: "سولار غريد", scope: "منصة طاقة متجددة Next.js" },
      { num: "06", client: "كوريكس كلاود", scope: "إطلاق منتج ثلاثي الأبعاد" },
      { num: "07", client: "تيرا للعمارة", scope: "معرض معماري WebGL" },
      { num: "08", client: "فيلوسيتي باي", scope: "بوابة مدفوعات B2B" },
      { num: "09", client: "نورديك سنس", scope: "عرض أجهزة ذكية ٣D" },
      { num: "10", client: "أتيليه نوفا", scope: "متجر فاخر Headless" },
      { num: "11", client: "كوانتم إيدو", scope: "مختبر تعليم بالذكاء الاصطناعي" },
      { num: "12", client: "الغرفة الفارغة", scope: "أخبرنا ماذا نضع في هذه الغرفة", empty: true },
    ],
    emptyCta: "الغرفة ١٢ بانتظار مشروعك — لنبدأ الآن",
    footerLeft: "قصرُ الكود · تطوير ومستشار UX والذكاء الاصطناعي",
    footerRight: "هالة ذرات Three.js دوّارة · #020617 / #38BDF8",
  },
};

export function RichardHouseView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_WAVE2_EDITIONS["richard-house"];
  const rootRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [selectedRoom, setSelectedRoom] = useState(11);
  const [filmPlaying, setFilmPlaying] = useState(false);

  useFlagshipScroll(rootRef);

  // Rotating Blue-Indigo Three.js Particle Halo Ring
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / Math.max(1, mount.clientHeight), 0.1, 60);
    camera.position.set(0, 0, 6.8);

    const count = 2600;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cSky = new THREE.Color("#38bdf8");
    const cIndigo = new THREE.Color("#6366f1");
    const cStar = new THREE.Color("#e2e8f0");

    for (let i = 0; i < count; i++) {
      if (i < 2000) {
        const a = (i / 2000) * Math.PI * 2;
        const rad = 2.25 + (Math.random() - 0.5) * 0.65;
        const spread = (Math.random() - 0.5) * 0.5;
        pos[i * 3] = Math.cos(a) * rad;
        pos[i * 3 + 1] = Math.sin(a) * rad * 0.85 + Math.sin(a * 3) * 0.16;
        pos[i * 3 + 2] = spread;
        const c = i % 2 === 0 ? cSky : cIndigo;
        col[i * 3] = c.r;
        col[i * 3 + 1] = c.g;
        col[i * 3 + 2] = c.b;
      } else {
        pos[i * 3] = (Math.random() - 0.5) * 14;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
        col[i * 3] = cStar.r;
        col[i * 3 + 1] = cStar.g;
        col[i * 3 + 2] = cStar.b;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({ size: 0.046, vertexColors: true, transparent: true, opacity: 0.9 });
    const halo = new THREE.Points(geo, mat);
    scene.add(halo);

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
      halo.rotation.z = t * 0.14;
      halo.rotation.y = mx * 0.35 + Math.sin(t * 0.3) * 0.12;
      halo.rotation.x = my * 0.22;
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

  const activeRoom = copy.rooms[selectedRoom] ?? copy.rooms[11];

  return (
    <div ref={rootRef} className="min-h-screen bg-[#020617] text-white font-sans-body">
      <TopNav
        brand={copy.brand}
        world="richard-house"
        ctaLabel={copy.ctaNav}
        ctaHref="#house"
        accentClass={meta.navAccentBtn}
      />

      {/* Midnight Particle Halo Hero */}
      <section className="relative min-h-[82svh] flex items-end pt-28 pb-16 px-6 sm:px-10 overflow-hidden border-b border-white/10">
        <div ref={mountRef} className="pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto w-full max-w-6xl flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-5" data-hero-stagger>
            <span className="font-mono-telemetry text-xs tracking-widest text-[#38bdf8]">
              {meta.romanIndex} · UX & AI ARCHITECTURE
            </span>
            <h1 className="font-display-marine text-4xl sm:text-6xl lg:text-[4.2rem] font-semibold tracking-tight leading-[1.06]">
              <span className="bg-gradient-to-r from-[#38bdf8] to-[#6366f1] bg-clip-text text-transparent">
                {copy.visionWord}
              </span>{" "}
              <span className="text-white">{copy.heroRest}</span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#94a3b8]">{copy.heroSub}</p>
          </div>

          <div className="rounded-2xl border border-[#facc15]/30 bg-[#0b1120]/80 px-5 py-4 backdrop-blur-md space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#facc15]">
              <Award className="h-4 w-4" />
              <span>{copy.awardsBadge}</span>
            </div>
            <div className="font-mono-telemetry text-[11px] text-[#94a3b8]">BUDAPEST · EUROPE</div>
          </div>
        </div>
      </section>

      {/* Concentric Film Portal Card */}
      <section className="mx-auto max-w-6xl px-6 sm:px-10 py-16">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#0b1120] aspect-[16/8.5] min-h-[300px] flex items-center justify-center group">
          <img
            src={resolveAssetUrl("/images/eastern/richard_film.jpg")}
            alt={copy.filmTitle}
            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${
              filmPlaying ? "scale-105 opacity-90" : "opacity-65 group-hover:scale-[1.03]"
            }`}
          />
          <div className="relative z-10 text-center px-6 space-y-4">
            <button
              type="button"
              onClick={() => setFilmPlaying((p) => !p)}
              className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#38bdf8]/60 bg-[#020617]/75 text-[#38bdf8] shadow-[0_0_0_12px_rgba(56,189,248,0.12)] backdrop-blur-md transition-transform duration-200 active:scale-95 hover:scale-105"
            >
              <Play className="h-7 w-7 fill-current" />
            </button>
            <div className="font-mono-telemetry text-xs tracking-[0.22em] text-[#38bdf8]">{copy.filmLabel}</div>
            <p className="max-w-xl mx-auto text-lg sm:text-2xl font-medium text-white">{copy.filmTitle}</p>
          </div>
        </div>
      </section>

      {/* "The House: My Clients" 12-Room Architectural Explorer */}
      <section id="house" className="mx-auto max-w-6xl px-6 sm:px-10 pb-20 space-y-8">
        <div className="space-y-2">
          <h2 className="font-display-marine text-3xl sm:text-4xl font-semibold text-white">{copy.houseHeading}</h2>
          <p className="text-sm text-[#94a3b8]">{copy.houseSub}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {copy.rooms.map((rm, idx) => {
            const active = idx === selectedRoom;
            return (
              <button
                key={rm.num}
                type="button"
                onClick={() => setSelectedRoom(idx)}
                className={`text-start rounded-2xl border p-5 transition-all duration-200 active:scale-[0.98] ${
                  rm.empty
                    ? active
                      ? "border-[#38bdf8] bg-gradient-to-br from-[#38bdf8]/20 to-[#6366f1]/20"
                      : "border-dashed border-[#38bdf8]/55 bg-[#0b1120]"
                    : active
                      ? "border-[#38bdf8] bg-[#0f172a]"
                      : "border-white/10 bg-[#0b1120] hover:border-white/25"
                }`}
              >
                <div className="font-mono-telemetry text-xs text-[#38bdf8]">ROOM {rm.num}</div>
                <div className="mt-2 font-semibold text-white">{rm.client}</div>
                <div className="mt-1 text-xs text-[#94a3b8]">{rm.scope}</div>
              </button>
            );
          })}
        </div>

        <div className="rounded-3xl border border-[#38bdf8]/35 bg-[#0b1120] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 font-mono-telemetry text-xs text-[#38bdf8]">
              <Sparkles className="h-3.5 w-3.5" /> ROOM {activeRoom.num} SELECTED
            </span>
            <h3 className="text-xl font-semibold text-white">
              {activeRoom.client} — {activeRoom.scope}
            </h3>
          </div>
          <span className="rounded-full bg-gradient-to-r from-[#38bdf8] to-[#6366f1] px-6 py-2.5 text-xs font-semibold text-white">
            {copy.emptyCta}
          </span>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-xs text-[#94a3b8]">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry text-[#38bdf8]">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
