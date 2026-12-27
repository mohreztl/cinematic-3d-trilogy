"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Crosshair, ShieldAlert } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_EDITIONS } from "@/i18n/easternMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import type { Locale } from "@/i18n/types";

interface SystemModule {
  code: string;
  name: string;
  range: string;
  speed: string;
  ceiling: string;
  summary: string;
  wingspan: number;
}

interface CherryCopy {
  brand: string;
  ctaNav: string;
  hudTag: string;
  heroTitle: string;
  heroSub: string;
  ctaPrimary: string;
  telemetry: Array<{ label: string; count: string }>;
  systemsHeading: string;
  systems: SystemModule[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, CherryCopy> = {
  fa: {
    brand: "والکیری اسکای",
    ctaNav: "مشخصات سامانه‌ها",
    hudTag: "NEXT—GEN AEROSPACE // ZERO-RADIUS HUD",
    heroTitle: "تسلط بر آسمان با سامانه‌های هوافضایی نسل جدید.",
    heroSub:
      "الهام‌گرفته از طراحی صنعتی General Cherry اوکراین؛ سیاهِ خالص (#000000)، گرید ماژولار بدون انحنا (0px)، دکمه‌های پخ‌خوردهٔ سرخ (#E63946) و رادار سه‌بعدی زندهٔ Three.js.",
    ctaPrimary: "مشاهدهٔ ناوگان هوافضا",
    telemetry: [
      { label: "ماموریت‌های موفق", count: "2,806" },
      { label: "واحدهای عملیاتی فعال", count: "200+" },
      { label: "رتبهٔ سامانهٔ ردیابی", count: "#1 DELTA" },
      { label: "تأخیر لینک فیبر نوری", count: "0.8 ms" },
    ],
    systemsHeading: "انتخاب پلتفرم هوافضا (مدل سه‌بعدی زنده)",
    systems: [
      { code: "UNIT-01", name: "رهگیر پرسرعت X-9", range: "85 km", speed: "240 km/h", ceiling: "4,500 m", wingspan: 1.6, summary: "بدنهٔ کامپوزیت بال‌دلتا با ناوبری بینایی ماشین و مقاومت کامل در برابر اختلال الکترونیکی." },
      { code: "UNIT-02", name: "لینک فیبر نوری F-12", range: "25 km", speed: "135 km/h", ceiling: "1,800 m", wingspan: 1.15, summary: "انتقال تصویر ۴K بدون تأخیر و کاملاً ایمن در محیط‌های دارای پارازیت سنگین رادیویی." },
      { code: "UNIT-03", name: "ایستگاه زمینی کنترل", range: "120 km", speed: "STATIC", ceiling: "SATCOM", wingspan: 0.9, summary: "کنسول کنترل چندپهپاده با تله‌متری رمزنگاری‌شده و باتری تعویض سریع." },
      { code: "UNIT-04", name: "رلهٔ مخابراتی ارتفاع بالا", range: "160 km", speed: "110 km/h", ceiling: "6,200 m", wingspan: 2.1, summary: "گسترش پوشش رادیویی شبکهٔ هوشمند برای مأموریت‌های فراافق و امدادی." },
    ],
    footerLeft: "والکیری اسکای · سامانه‌های هوافضا و ناوبری خودران",
    footerRight: "Three.js UAV Wireframe + Radar · 0px Grid · #000000 / #E63946",
  },
  en: {
    brand: "Valkyrie Sky",
    ctaNav: "Inspect Fleet",
    hudTag: "NEXT—GEN AEROSPACE // ZERO-RADIUS HUD",
    heroTitle: "Rule the Sky — Next-Gen Autonomous Aerospace.",
    heroSub:
      "Inspired by Ukraine's General Cherry Honorable Mention—pure tactical black (#000000), sharp 0px grid architecture (#323232), chamfered crimson CTAs (#E63946), and a live Three.js stealth UAV & radar HUD.",
    ctaPrimary: "View Systems",
    telemetry: [
      { label: "Verified Missions", count: "2,806" },
      { label: "Active Units Deployed", count: "200+" },
      { label: "DELTA Telemetry Rank", count: "#1" },
      { label: "Optical Link Latency", count: "0.8 ms" },
    ],
    systemsHeading: "Select Aerospace Platform (Live 3D Wireframe)",
    systems: [
      { code: "UNIT-01", name: "X-9 High-Speed Interceptor", range: "85 km", speed: "240 km/h", ceiling: "4,500 m", wingspan: 1.6, summary: "Delta-wing carbon airframe equipped with onboard edge vision and jam-resistant guidance." },
      { code: "UNIT-02", name: "F-12 Fiber-Optic Link", range: "25 km", speed: "135 km/h", ceiling: "1,800 m", wingspan: 1.15, summary: "Zero-RF optical tether delivering crisp 4K telemetry through contested electromagnetic zones." },
      { code: "UNIT-03", name: "Modular Ground Station", range: "120 km", speed: "STATIC", ceiling: "SATCOM", wingspan: 0.9, summary: "Rugged multi-aircraft command console with hot-swap cells and encrypted relay." },
      { code: "UNIT-04", name: "High-Altitude Mesh Relay", range: "160 km", speed: "110 km/h", ceiling: "6,200 m", wingspan: 2.1, summary: "Long-endurance stratospheric repeater extending autonomous telemetry beyond visual horizon." },
    ],
    footerLeft: "Valkyrie Sky · Next-Gen Autonomous Aerospace Systems",
    footerRight: "Live Three.js UAV Wireframe + Tactical Radar · #000000 / #E63946",
  },
  ar: {
    brand: "فالكيري سكاي",
    ctaNav: "استعراض المنظومات",
    hudTag: "NEXT—GEN AEROSPACE // ZERO-RADIUS HUD",
    heroTitle: "السيادة الجوية عبر منظومات الطيران الذاتي للجيل الجديد.",
    heroSub:
      "مستوحى من تصميم General Cherry الأوكراني؛ أسود تكتيكي خالص (#000000)، شبكة حادة بزاوية 0px، أزرار قرمزية مشطوفة (#E63946) ورادار Three.js ثلاثي الأبعاد حيّ.",
    ctaPrimary: "عرض المنظومات",
    telemetry: [
      { label: "مهام موثّقة", count: "2,806" },
      { label: "وحدات عاملة", count: "200+" },
      { label: "تصنيف DELTA", count: "#1" },
      { label: "زمن وصلة الألياف", count: "0.8 ms" },
    ],
    systemsHeading: "اختر منصة الطيران (نموذج Three.js حيّ)",
    systems: [
      { code: "UNIT-01", name: "المعترض فائق السرعة X-9", range: "85 km", speed: "240 km/h", ceiling: "4,500 m", wingspan: 1.6, summary: "هيكل جناح دلتا كربوني برؤية حاسوبية مدمجة ومقاومة للتشويش." },
      { code: "UNIT-02", name: "منظومة الألياف الضوئية F-12", range: "25 km", speed: "135 km/h", ceiling: "1,800 m", wingspan: 1.15, summary: "بث فيديو ٤K فوري ومؤمّن بالكامل في البيئات عالية التشويش." },
      { code: "UNIT-03", name: "محطة التحكم الأرضية", range: "120 km", speed: "STATIC", ceiling: "SATCOM", wingspan: 0.9, summary: "وحدة قيادة ميدانية لإدارة عدة منصات متزامنة مع تشفير كامل." },
      { code: "UNIT-04", name: "مُرحِّل الاتصالات العالي", range: "160 km", speed: "110 km/h", ceiling: "6,200 m", wingspan: 2.1, summary: "توسيع مدى التغطية الراديوية للعمليات البعيدة والإنقاذ الذاتي." },
    ],
    footerLeft: "فالكيري سكاي · منظومات الطيران الذاتي والرادار",
    footerRight: "نموذج Three.js + رادار تكتيكي حيّ · #000000 / #E63946",
  },
};

export function CherryDefenseView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_EDITIONS["cherry-defense"];
  const rootRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [selectedIdx, setSelectedIdx] = useState(0);
  const wingspanRef = useRef(copy.systems[0].wingspan);
  const activeSys = copy.systems[selectedIdx] ?? copy.systems[0];
  wingspanRef.current = activeSys.wingspan;

  useFlagshipScroll(rootRef);

  // Live Three.js Tactical Delta-Wing UAV Wireframe + Sweeping Radar Grid
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / Math.max(1, mount.clientHeight), 0.1, 80);
    camera.position.set(0, 2.7, 6.2);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const redLight = new THREE.DirectionalLight(0xe63946, 2.2);
    redLight.position.set(4, 5, 4);
    const greenRim = new THREE.DirectionalLight(0x92fb85, 1.3);
    greenRim.position.set(-4, 2, -4);
    scene.add(redLight, greenRim);

    // Delta-wing UAV mesh + crisp wireframe edges
    const uavGroup = new THREE.Group();
    const hullMat = new THREE.MeshStandardMaterial({ color: 0x161616, metalness: 0.75, roughness: 0.3 });
    const wireMat = new THREE.LineBasicMaterial({ color: 0xe63946, transparent: true, opacity: 0.9 });

    const fuselageGeo = new THREE.ConeGeometry(0.32, 2.7, 5);
    fuselageGeo.rotateX(Math.PI / 2);
    const fuselage = new THREE.Mesh(fuselageGeo, hullMat);
    const fuselageWire = new THREE.LineSegments(new THREE.EdgesGeometry(fuselageGeo), wireMat);

    // Swept delta wing
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0.8);
    wingShape.lineTo(1.75, -0.75);
    wingShape.lineTo(1.75, -1.05);
    wingShape.lineTo(0, -0.55);
    wingShape.lineTo(-1.75, -1.05);
    wingShape.lineTo(-1.75, -0.75);
    wingShape.closePath();

    const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.08, bevelEnabled: false });
    wingGeo.rotateX(Math.PI / 2);
    const wingMesh = new THREE.Mesh(wingGeo, hullMat);
    const wingWire = new THREE.LineSegments(new THREE.EdgesGeometry(wingGeo), wireMat);

    const tailGeo = new THREE.BoxGeometry(0.06, 0.55, 0.65);
    const tailL = new THREE.Mesh(tailGeo, hullMat);
    tailL.position.set(-0.48, 0.25, -0.82);
    tailL.rotation.z = 0.28;
    const tailR = tailL.clone();
    tailR.position.x = 0.48;
    tailR.rotation.z = -0.28;

    uavGroup.add(fuselage, fuselageWire, wingMesh, wingWire, tailL, tailR);
    uavGroup.position.y = 0.65;
    scene.add(uavGroup);

    // Tactical Radar Rings + Green Sweep Arm
    const radarGroup = new THREE.Group();
    radarGroup.position.y = -1.1;
    [1.2, 2.2, 3.2].forEach((r) => {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(r - 0.015, r, 64),
        new THREE.MeshBasicMaterial({ color: 0x92fb85, transparent: true, opacity: 0.28, side: THREE.DoubleSide }),
      );
      ring.rotation.x = -Math.PI / 2;
      radarGroup.add(ring);
    });

    const sweepGeo = new THREE.PlaneGeometry(3.2, 0.04);
    sweepGeo.translate(1.6, 0, 0);
    const sweepArm = new THREE.Mesh(
      sweepGeo,
      new THREE.MeshBasicMaterial({ color: 0x92fb85, transparent: true, opacity: 0.85, side: THREE.DoubleSide }),
    );
    sweepArm.rotation.x = -Math.PI / 2;
    radarGroup.add(sweepArm);

    // Blip targets
    for (let i = 0; i < 6; i++) {
      const a = i * 1.15 + 0.4;
      const dist = 1.0 + (i % 3) * 0.85;
      const blip = new THREE.Mesh(
        new THREE.SphereGeometry(0.06, 10, 10),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xe63946 : 0x92fb85 }),
      );
      blip.position.set(Math.cos(a) * dist, 0.05, Math.sin(a) * dist);
      radarGroup.add(blip);
    }
    scene.add(radarGroup);

    let mx = 0;
    const onMove = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      mx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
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
      const targetScale = wingspanRef.current / 1.45;
      uavGroup.scale.x += (targetScale - uavGroup.scale.x) * 0.08;
      uavGroup.rotation.y = t * 0.38 + mx * 0.65;
      uavGroup.rotation.z = Math.sin(t * 1.1) * 0.14;
      uavGroup.position.y = 0.55 + Math.sin(t * 1.8) * 0.12;
      sweepArm.rotation.z = -t * 1.5;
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
    <div ref={rootRef} className="min-h-screen bg-black text-white font-sans-body">
      <TopNav
        brand={copy.brand}
        world="cherry-defense"
        ctaLabel={copy.ctaNav}
        ctaHref="#fleet"
        accentClass={meta.navAccentBtn}
      />

      {/* Pure Black 0px Tactical HUD Hero */}
      <section className="pt-24 sm:pt-28 border-b border-[#323232]">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-e border-[#323232] p-6 sm:p-10 lg:p-14 flex flex-col justify-between gap-10">
            <div className="flex items-center justify-between gap-4 font-mono-telemetry text-xs text-[#92fb85]">
              <span className="inline-flex items-center gap-2">
                <ShieldAlert className="h-3.5 w-3.5 text-[#e63946]" />
                {copy.hudTag}
              </span>
              <span>{meta.romanIndex}</span>
            </div>

            <div className="space-y-5" data-hero-stagger>
              <h1 className="font-display-marine text-4xl sm:text-6xl font-black uppercase tracking-tight leading-[0.98] text-white">
                {copy.heroTitle}
              </h1>
              <p className="text-base leading-relaxed text-[#9a9a9a] max-w-xl">{copy.heroSub}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#fleet"
                style={{ clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))" }}
                className="inline-flex items-center gap-2.5 bg-[#e63946] px-7 py-3.5 font-mono-telemetry text-xs font-bold uppercase tracking-wider text-white transition-transform duration-150 active:scale-[0.97] hover:bg-white hover:text-black"
              >
                <Crosshair className="h-4 w-4" />
                <span>{copy.ctaPrimary}</span>
              </a>
              <div className="bg-[#28333a]/70 border border-[#92fb85]/30 px-4 py-2.5 font-mono-telemetry text-xs text-[#e3ffe0]">
                STATUS: LOCKED · {activeSys.code}
              </div>
            </div>
          </div>

          {/* Live Three.js UAV & Radar HUD */}
          <div className="lg:col-span-6 relative bg-[#070809] min-h-[420px] sm:min-h-[520px]">
            <div ref={mountRef} className="h-full min-h-[420px] sm:min-h-[520px] w-full cursor-crosshair" />
            <div className="pointer-events-none absolute top-4 inset-x-4 flex justify-between font-mono-telemetry text-[11px] text-[#92fb85]/80">
              <span>RNG: {activeSys.range}</span>
              <span>SPD: {activeSys.speed}</span>
              <span>CEIL: {activeSys.ceiling}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Telemetry Strip (0px radius cells) */}
      <section className="mx-auto max-w-[1440px] border-b border-[#323232]">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#323232] rtl:sm:divide-x-reverse">
          {copy.telemetry.map((t) => (
            <div key={t.label} className="bg-[#141414] p-6 sm:p-8 space-y-2">
              <div dir="ltr" className="inline-block font-mono-telemetry text-3xl sm:text-4xl font-bold text-[#92fb85]">{t.count}</div>
              <div className="text-xs text-[#9a9a9a]">{t.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Modular 0px Aerospace Fleet Selector */}
      <section id="fleet" className="mx-auto max-w-[1440px] p-6 sm:p-10 lg:p-14 space-y-8">
        <div className="font-mono-telemetry text-xs tracking-widest text-[#e63946]">{copy.systemsHeading}</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[#323232]">
          {copy.systems.map((sys, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={sys.code}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`text-start p-6 border-b md:border-b-0 md:border-e border-[#323232] last:border-0 transition-colors ${
                  active ? "bg-[#1a0a0c] border-t-2 border-t-[#e63946]" : "bg-[#141414] hover:bg-[#1e1e1e]"
                }`}
              >
                <div className="flex items-center justify-between font-mono-telemetry text-xs">
                  <span className="text-[#e63946]">{sys.code}</span>
                  <span className="text-[#92fb85]">{sys.range}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">{sys.name}</h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#9a9a9a]">{sys.summary}</p>
              </button>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-[#323232] px-6 py-8 text-xs text-[#9a9a9a]">
        <div className="mx-auto max-w-[1440px] flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry text-[#e63946]">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
