"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { DoorOpen, Snowflake, Thermometer } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_WAVE2_EDITIONS } from "@/i18n/easternWave2Meta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import type { Locale } from "@/i18n/types";

interface FusioCopy {
  brand: string;
  ctaNav: string;
  eyebrow: string;
  heroTitle: string;
  heroSub: string;
  openDoor: string;
  closeDoor: string;
  tempLabel: string;
  seriesHeading: string;
  series: Array<{ code: string; name: string; range: string; volume: string; note: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, FusioCopy> = {
  fa: {
    brand: "فوزیو کرایو°",
    ctaNav: "مشخصات سری‌ها",
    eyebrow: "KEY FEATURES · INDUSTRIAL REFRIGERATION",
    heroTitle: "مهندسی برودتی دقیق؛ ساخته‌شده برای آشپزخانه‌ها و آزمایشگاه‌های حرفه‌ای.",
    heroSub:
      "الهام‌گرفته از FUSIO® کرواسی (با اجرای کامل روی موبایل و دسکتاپ بدون قفل صفحه)؛ کابین سه‌بعدی Three.js با درب بازشونده، فن یخی چرخان و ترموستات LED قرمز -12.5°C.",
    openDoor: "باز کردن درب استیل ۳D",
    closeDoor: "بستن درب کابین",
    tempLabel: "ترموستات دیجیتال LED",
    seriesHeading: "سری‌های محصول فوزیو (FUSIO™ SERIES)",
    series: [
      { code: "PRO-700", name: "کابین انجماد سریع", range: "-18.5°C تا -5°C", volume: "700 L", note: "بدنه استیل AISI 304 با عایق ۸۰ میلی‌متری و بازیابی دما در ۴۵ ثانیه." },
      { code: "LAB-420", name: "یونیت برودتی آزمایشگاهی", range: "-12.5°C تا +4°C", volume: "420 L", note: "ثبات حرارتی ±0.2°C با فن جریان یکنواخت کم‌صدا." },
      { code: "CHEF-1400", name: "دو-درب صنعتی رستوران", range: "-2°C تا +8°C", volume: "1,400 L", note: "کنترلر دیجیتال لمسی، رطوبت هوشمند و مصرف انرژی کلاس A++." },
    ],
    footerLeft: "فوزیو کرایو° · تجهیزات برودتی صنعتی و دقیق",
    footerRight: "Three.js 3D Cryo Cabinet + Animated Door + LED Dial · #000000 / #F03628",
  },
  en: {
    brand: "Fusio Cryo°",
    ctaNav: "Our Series",
    eyebrow: "KEY FEATURES · INDUSTRIAL REFRIGERATION",
    heroTitle: "Refrigeration engineered for professionals — sculpted in dark steel.",
    heroSub:
      "Inspired by Croatia's FUSIO®—upgraded to run smoothly on mobile and desktop with zero viewport lock: a live Three.js stainless cryo cabinet with animated door swing, spinning icy fan, and live -18.5°C to +4.0°C red LED thermostat.",
    openDoor: "Open 3D Cabinet Door",
    closeDoor: "Close Cabinet Door",
    tempLabel: "Digital Red LED Thermostat",
    seriesHeading: "FUSIO™ PRODUCT SERIES",
    series: [
      { code: "PRO-700", name: "Blast Cryo Upright", range: "-18.5°C to -5°C", volume: "700 L", note: "AISI 304 brushed stainless monocoque with 80mm polyurethane core and 45s recovery." },
      { code: "LAB-420", name: "Precision Lab Chiller", range: "-12.5°C to +4°C", volume: "420 L", note: "±0.2°C thermal stability driven by an acoustic-damped laminar cyan evaporator fan." },
      { code: "CHEF-1400", name: "Dual-Bay Gastronomy", range: "-2°C to +8°C", volume: "1,400 L", note: "Flush vermilion LED display, smart humidity lock, and Class A++ inverter drive." },
    ],
    footerLeft: "Fusio Cryo° · Industrial Luxury Refrigeration Systems",
    footerRight: "Live Three.js 3D Cabinet + Door Animation · #000000 / #F03628 / #38BDF8",
  },
  ar: {
    brand: "فوزيو كرايو°",
    ctaNav: "سلاسل المنتجات",
    eyebrow: "KEY FEATURES · INDUSTRIAL REFRIGERATION",
    heroTitle: "أنظمة تبريد صناعية فاخرة؛ صُمّمت بدقة للمحترفين.",
    heroSub:
      "مستوحى من FUSIO الكرواتية ومتوافق بالكامل مع الجوال والحاسوب؛ خزانة Three.js ثلاثية الأبعاد بباب يفتح ويغلق ومروحة جليدية وشاشة ترموستات LED حمراء.",
    openDoor: "فتح باب الخزانة ٣D",
    closeDoor: "إغلاق الباب",
    tempLabel: "ترموستات LED رقمي",
    seriesHeading: "سلاسل منتجات فوزيو (FUSIO™ SERIES)",
    series: [
      { code: "PRO-700", name: "خزانة تجميد فائق", range: "-18.5°C إلى -5°C", volume: "700 L", note: "فولاذ AISI 304 مع عزل ٨٠ مم واستعادة حرارة خلال ٤٥ ثانية." },
      { code: "LAB-420", name: "وحدة تبريد مخبرية", range: "-12.5°C إلى +4°C", volume: "420 L", note: "ثبات حراري ±0.2°C مع مروحة تدفق هواء هادئة." },
      { code: "CHEF-1400", name: "ثلاجة مطابخ مزدوجة", range: "-2°C إلى +8°C", volume: "1,400 L", note: "شاشة LED قرمزية وتحكم ذكي بالرطوبة وكفاءة A++." },
    ],
    footerLeft: "فوزيو كرايو° · أنظمة التبريد الصناعية الفاخرة",
    footerRight: "خزانة Three.js ثلاثية الأبعاد + باب متحرك · #000000 / #F03628",
  },
};

export function FusioCryoView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_WAVE2_EDITIONS["fusio-cryo"];
  const rootRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [doorOpen, setDoorOpen] = useState(true);
  const [temp, setTemp] = useState(-12.5);
  const stateRef = useRef({ doorOpen: true, temp: -12.5 });
  stateRef.current = { doorOpen, temp };

  useFlagshipScroll(rootRef);

  // Full Three.js 3D Matte-Black/Stainless Commercial Refrigerator Unit
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, mount.clientWidth / Math.max(1, mount.clientHeight), 0.1, 60);
    camera.position.set(1.8, 0.9, 6.2);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0x94a3b8, 0.8));
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(5, 6, 5);
    const rim = new THREE.DirectionalLight(0x38bdf8, 1.5);
    rim.position.set(-4, 2, -4);
    scene.add(key, rim);

    const unit = new THREE.Group();
    scene.add(unit);

    const steelMat = new THREE.MeshStandardMaterial({ color: 0x1a1e24, metalness: 0.78, roughness: 0.28 });
    const innerMat = new THREE.MeshStandardMaterial({ color: 0x2a333d, metalness: 0.55, roughness: 0.35 });
    const ledRedMat = new THREE.MeshStandardMaterial({ color: 0xf03628, emissive: 0xf03628, emissiveIntensity: 2.4 });
    const cyanFanMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.6 });

    // Cabinet outer shell (back + sides + top + bottom so interior is hollow)
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.6, 0.16), steelMat);
    back.position.z = -0.82;
    const left = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.6, 1.75), steelMat);
    left.position.x = -0.98;
    const right = left.clone();
    right.position.x = 0.98;
    const topBox = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.45, 1.78), steelMat);
    topBox.position.y = 1.58;
    const bottomBox = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.22, 1.78), steelMat);
    bottomBox.position.y = -1.7;

    // Red LED thermostat bar on top header
    const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.14, 0.04), ledRedMat);
    ledStrip.position.set(0.45, 1.58, 0.9);
    const logoDot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), ledRedMat);
    logoDot.position.set(-0.62, 1.58, 0.91);

    // 4 Interior glass/steel shelves
    for (let i = 0; i < 4; i++) {
      const shelf = new THREE.Mesh(
        new THREE.BoxGeometry(1.76, 0.04, 1.35),
        new THREE.MeshStandardMaterial({ color: 0x89c2d9, metalness: 0.3, roughness: 0.15, transparent: true, opacity: 0.65 }),
      );
      shelf.position.set(0, -1.1 + i * 0.65, -0.05);
      unit.add(shelf);
    }

    // Spinning Icy-Cyan Cooling Fan mounted inside back wall
    const fanGroup = new THREE.Group();
    fanGroup.position.set(0, 0.85, -0.68);
    const fanRing = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.035, 12, 32), cyanFanMat);
    fanGroup.add(fanRing);
    for (let b = 0; b < 5; b++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.32, 0.02), innerMat);
      const ang = (b / 5) * Math.PI * 2;
      blade.position.set(Math.cos(ang) * 0.16, Math.sin(ang) * 0.16, 0);
      blade.rotation.z = ang + 0.4;
      fanGroup.add(blade);
    }
    const cryoLight = new THREE.PointLight(0x38bdf8, 4.5, 4.5);
    cryoLight.position.set(0, 0.3, 0.15);

    // Hinged Stainless Door Pivot on Left Edge
    const doorPivot = new THREE.Group();
    doorPivot.position.set(-1.02, -0.18, 0.88);
    const doorMesh = new THREE.Mesh(new THREE.BoxGeometry(2.04, 3.06, 0.12), steelMat);
    doorMesh.position.x = 1.02;
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.35, 0.14), new THREE.MeshStandardMaterial({ color: 0xe5e5e5, metalness: 0.85, roughness: 0.2 }));
    handle.position.set(1.88, 0.1, 0.11);
    doorPivot.add(doorMesh, handle);

    unit.add(back, left, right, topBox, bottomBox, ledStrip, logoDot, fanGroup, cryoLight, doorPivot);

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
      const dt = timer.getDelta();
      const { doorOpen: open, temp: currentTemp } = stateRef.current;

      const targetDoorAngle = open ? -1.42 : 0;
      doorPivot.rotation.y += (targetDoorAngle - doorPivot.rotation.y) * 0.08;

      // Colder temp spins the cyan cryo fan faster & brightens icy glow
      const coldFactor = Math.max(0.25, (6 - currentTemp) / 24);
      fanGroup.rotation.z -= dt * (4.5 + coldFactor * 9);
      cryoLight.intensity = (open ? 4.8 : 1.5) * coldFactor;

      unit.rotation.y += (mx * 0.48 - 0.25 - unit.rotation.y) * 0.05;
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
        world="fusio-cryo"
        ctaLabel={copy.ctaNav}
        ctaHref="#series"
        accentClass={meta.navAccentBtn}
      />

      <section className="pt-28 pb-16 px-6 sm:px-10 border-b border-white/10">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6" data-hero-stagger>
            <div className="inline-flex items-center gap-2 font-mono-telemetry text-xs tracking-widest text-[#9ca3af]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#f03628]" />
              <span>{copy.eyebrow}</span>
            </div>

            <h1 className="font-display-marine text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06] text-white">
              {copy.heroTitle}
            </h1>
            <p className="text-base leading-relaxed text-[#9ca3af]">{copy.heroSub}</p>

            {/* Interactive Hardware Control Panel */}
            <div className="rounded-3xl border border-white/12 bg-[#141619] p-6 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-mono-telemetry text-[11px] text-[#9ca3af]">
                    <Thermometer className="h-3.5 w-3.5 text-[#f03628]" />
                    <span>{copy.tempLabel}</span>
                  </div>
                  <div dir="ltr" className="inline-block font-mono-telemetry text-4xl font-bold text-[#f03628] tracking-wider">
                    {temp.toFixed(1)}°C
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDoorOpen((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f03628] px-5 py-2.5 text-xs font-semibold text-white transition-transform active:scale-[0.96] hover:bg-white hover:text-black"
                >
                  <DoorOpen className="h-4 w-4" />
                  <span>{doorOpen ? copy.closeDoor : copy.openDoor}</span>
                </button>
              </div>

              <input
                type="range"
                min={-18.5}
                max={4}
                step={0.5}
                value={temp}
                onChange={(e) => setTemp(Number(e.target.value))}
                className="w-full accent-[#f03628]"
              />
              <div dir="ltr" className="flex justify-between font-mono-telemetry text-[11px] text-[#9ca3af]">
                <span className="inline-flex items-center gap-1 text-[#38bdf8]">
                  <Snowflake className="h-3 w-3" /> -18.5°C BLAST
                </span>
                <span>+4.0°C CHILL</span>
              </div>
            </div>
          </div>

          {/* Live Three.js 3D Cryo Unit Stage */}
          <div className="lg:col-span-7 relative rounded-3xl border border-white/10 bg-[#08090b] overflow-hidden">
            <div ref={mountRef} className="h-[440px] sm:h-[540px] w-full cursor-grab" />
            {/* Right-edge vermilion dot rail */}
            <div className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 flex flex-col gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#f03628]" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
            </div>
          </div>
        </div>
      </section>

      {/* Product Series */}
      <section id="series" className="mx-auto max-w-6xl px-6 sm:px-10 py-20 space-y-8">
        <h2 className="font-mono-telemetry text-xs tracking-widest text-[#f03628]">{copy.seriesHeading}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {copy.series.map((s) => (
            <div key={s.code} className="rounded-3xl border border-white/12 bg-[#141619] p-7 space-y-3">
              <div className="flex items-center justify-between font-mono-telemetry text-xs">
                <span className="text-[#f03628]">{s.code}</span>
                <span className="text-[#38bdf8]">{s.volume}</span>
              </div>
              <h3 className="text-xl font-semibold text-white">{s.name}</h3>
              <div className="font-mono-telemetry text-xs text-[#9ca3af]">{s.range}</div>
              <p className="text-sm leading-relaxed text-[#9ca3af]">{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-xs text-[#9ca3af]">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry text-[#f03628]">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
