"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Globe2, Orbit, Sparkles } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { PREMIER_EDITIONS } from "@/i18n/premierMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface GravitySuite {
  id: string;
  g: string;
  name: string;
  rate: string;
  detail: string;
}

interface OrbitalCopy {
  brand: string;
  ctaNav: string;
  telemetryTag: string;
  heroTitle: string;
  heroSub: string;
  orbitLabel: string;
  altLabel: string;
  velLabel: string;
  sunrisesLabel: string;
  suitesLabel: string;
  suites: GravitySuite[];
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, OrbitalCopy> = {
  fa: {
    brand: "زنیت مداری ۴۰۰",
    ctaNav: "رزرو پرواز مداری",
    telemetryTag: "LEO STATION · ALTITUDE 408 KM · 92 MIN ORBIT",
    heroTitle: "شانزده طلوع خورشید در یک شبانه‌روز، ۴۰۸ کیلومتر بالای زمین.",
    heroSub:
      "نخستین پناهگاه اقامتی مدار پایین زمین با حلقهٔ گرانش مصنوعی؛ زاویهٔ مدار کرهٔ زمین سه‌بعدی Three.js را بچرخانید و بین سه حلقهٔ گرانش (بی‌وزنی، ماه و مریخ) جابه‌جا شوید.",
    orbitLabel: "موقعیت مداری گذر بر فراز زمین",
    altLabel: "ارتفاع مداری",
    velLabel: "سرعت خطی ایستگاه",
    sunrisesLabel: "طلوع خورشید روزانه",
    suitesLabel: "انتخاب حلقهٔ گرانش و سوئیت اقامتی",
    suites: [
      { id: "cupola", g: "0.00 G", name: "سوئیت بی‌وزنی کوپولا", rate: "$480K / 3 Nights", detail: "پنجرهٔ ۳۶۰ درجه رو به انحنای آبی زمین در مرکز بدون گرانش ایستگاه." },
      { id: "lunar", g: "0.16 G", name: "اسپای گرانش ماه", rate: "$620K / 3 Nights", detail: "جاذبهٔ یک‌ششم زمین برای قدم‌زدن سبک و شناوری کنترل‌شده." },
      { id: "mars", g: "0.38 G", name: "حلقهٔ مسکونی مریخ", rate: "$790K / 3 Nights", detail: "چرخش آرام حلقهٔ بیرونی برای خواب راحت، صرف غذا و تندرستی." },
    ],
    footerLeft: "زنیت مداری ۴۰۰ · اقامتگاه تجاری مدار پایین زمین",
    footerRight: "کرهٔ سه‌بعدی زمین در Three.js با هالهٔ جوی Fresnel و حلقه ایستگاه",
  },
  en: {
    brand: "Zenith Orbital 400",
    ctaNav: "Book Launch Seat",
    telemetryTag: "LEO STATION · ALTITUDE 408 KM · 92 MIN ORBIT",
    heroTitle: "Sixteen Sunrises Every Day, 408 km Above Earth.",
    heroSub:
      "Commercial low-Earth-orbit sanctuary with a rotating artificial-gravity ring—scrub orbital longitude across our live Three.js Earth with Fresnel atmosphere and explore 3 gravity decks.",
    orbitLabel: "Live Orbital Longitude Pass",
    altLabel: "Orbital Altitude",
    velLabel: "Station Velocity",
    sunrisesLabel: "Daily Sunrises",
    suitesLabel: "Select Gravity Ring Suite",
    suites: [
      { id: "cupola", g: "0.00 G", name: "Zero-G Cupola Suite", rate: "$480K / 3 Nights", detail: "Panoramic observation dome suspended at the station's silent zero-gravity hub." },
      { id: "lunar", g: "0.16 G", name: "Lunar Gravity Spa", rate: "$620K / 3 Nights", detail: "One-sixth Earth gravity lounge engineered for effortless floating choreography." },
      { id: "mars", g: "0.38 G", name: "Martian Outer Ring", rate: "$790K / 3 Nights", detail: "Gentle centrifugal rotation enabling restorative sleep and fine dining." },
    ],
    footerLeft: "Zenith Orbital 400 · Low-Earth-Orbit Commercial Space Sanctuary",
    footerRight: "Real-Time Three.js Earth with Atmospheric Fresnel Halo & Station Ring",
  },
  ar: {
    brand: "زينيث أوربيتال ٤٠٠",
    ctaNav: "حجز مقعد الإطلاق",
    telemetryTag: "LEO STATION · ALTITUDE 408 KM · 92 MIN ORBIT",
    heroTitle: "ستة عشر شروقاً كل يوم، على ارتفاع ٤٠٨ كم فوق الأرض.",
    heroSub:
      "ملاذ فضائي تجاري في المدار الأرضي المنخفض؛ حرّك زاوية الدوران فوق كرة الأرض ثلاثية الأبعاد Three.js واستكشف ثلاثة مستويات جاذبية صناعية.",
    orbitLabel: "موقع العبور المداري الحي",
    altLabel: "الارتفاع المداري",
    velLabel: "السرعة المدارية",
    sunrisesLabel: "شروق الشمس يومياً",
    suitesLabel: "اختر حلقة الجاذبية والجناح",
    suites: [
      { id: "cupola", g: "0.00 G", name: "جناح انعدام الوزن", rate: "$480K / 3 Nights", detail: "قبة مراقبة بانورامية تطل مباشرة على انحناء كوكب الأرض الأزرق." },
      { id: "lunar", g: "0.16 G", name: "سبا جاذبية القمر", rate: "$620K / 3 Nights", detail: "سدس جاذبية الأرض لتجربة طفو وحركة انسيابية فريدة." },
      { id: "mars", g: "0.38 G", name: "حلقة المريخ السكنية", rate: "$790K / 3 Nights", detail: "دوران هادئ يوفّر راحة النوم وتجربة الطعام الفاخر في الفضاء." },
    ],
    footerLeft: "زينيث أوربيتال ٤٠٠ · الفندق المداري التجاري حول الأرض",
    footerRight: "كرة أرضية Three.js حية بهالة غلاف جوي Fresnel وحلقة مدارية",
  },
};

export function OrbitalHotelView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = PREMIER_EDITIONS["orbital-hotel"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const planetRef = useRef<THREE.Group | null>(null);
  const orbitLonRef = useRef(42);

  useFlagshipScroll(rootRef);

  const [orbitLon, setOrbitLon] = useState(42);
  const [suiteIdx, setSuiteIdx] = useState(0);

  useEffect(() => {
    orbitLonRef.current = orbitLon;
  }, [orbitLon]);

  // Mount Real-Time Three.js Rotating Earth + Atmospheric Fresnel Rim + Orbital Ring Station
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#050811");

    const camera = new THREE.PerspectiveCamera(38, host.clientWidth / Math.max(1, host.clientHeight), 0.1, 60);
    camera.position.set(0, 0.35, 5.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight("#1e3a5f", 0.55));
    const sun = new THREE.DirectionalLight("#fff8ea", 2.8);
    sun.position.set(5, 2.5, 4);
    scene.add(sun);

    const planetGroup = new THREE.Group();
    planetRef.current = planetGroup;

    // Procedural Ocean + Continents Texture on Canvas for crisp Earth look
    const texCanvas = document.createElement("canvas");
    texCanvas.width = 512;
    texCanvas.height = 256;
    const tctx = texCanvas.getContext("2d");
    if (tctx) {
      const og = tctx.createLinearGradient(0, 0, 0, 256);
      og.addColorStop(0, "#103159");
      og.addColorStop(0.5, "#0a2547");
      og.addColorStop(1, "#0d2e52");
      tctx.fillStyle = og;
      tctx.fillRect(0, 0, 512, 256);
      // Stylized continents & warm desert/gold city flecks
      tctx.fillStyle = "#1b4d3e";
      const blobs = [
        [110, 96, 66, 36], [260, 108, 84, 46], [395, 92, 62, 34], [150, 168, 42, 48], [420, 178, 46, 26],
      ];
      for (const [bx, by, rx, ry] of blobs) {
        tctx.beginPath();
        tctx.ellipse(bx, by, rx, ry, 0.25, 0, Math.PI * 2);
        tctx.fill();
      }
      // Subtle swirling clouds
      tctx.fillStyle = "rgba(248, 250, 252, 0.28)";
      for (let i = 0; i < 24; i++) {
        tctx.beginPath();
        tctx.ellipse((i * 47) % 512, 28 + ((i * 29) % 200), 42, 7, 0.15, 0, Math.PI * 2);
        tctx.fill();
      }
    }
    const earthTex = new THREE.CanvasTexture(texCanvas);
    const earthGeo = new THREE.SphereGeometry(1.68, 64, 48);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTex,
      roughness: 0.65,
      metalness: 0.08,
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    planetGroup.add(earth);

    // Custom GLSL Atmospheric Fresnel Glow Shell
    const atmoGeo = new THREE.SphereGeometry(1.78, 64, 48);
    const atmoMat = new THREE.ShaderMaterial({
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
          gl_FragColor = vec4(0.22, 0.74, 0.97, 1.0) * intensity * 1.65;
        }
      `,
    });
    const atmo = new THREE.Mesh(atmoGeo, atmoMat);
    planetGroup.add(atmo);

    // Rotating Gold-Foil Zenith Orbital Ring Station
    const stationGroup = new THREE.Group();
    const ringGeo = new THREE.TorusGeometry(2.26, 0.045, 16, 96);
    const foilMat = new THREE.MeshStandardMaterial({ color: "#eab308", metalness: 0.88, roughness: 0.22 });
    const stationRing = new THREE.Mesh(ringGeo, foilMat);
    stationRing.rotation.x = Math.PI * 0.42;
    stationRing.rotation.y = 0.25;
    stationGroup.add(stationRing);

    const hubGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const hubMat = new THREE.MeshStandardMaterial({ color: "#f8fafc", emissive: "#38bdf8", emissiveIntensity: 0.8 });
    const hub = new THREE.Mesh(hubGeo, hubMat);
    hub.position.set(2.2, 0.45, 0.35);
    stationGroup.add(hub);

    scene.add(planetGroup);
    scene.add(stationGroup);

    // Deep-Space Starfield Points
    const starPositions = new Float32Array(360 * 3);
    for (let i = 0; i < 360; i++) {
      const h1 = Math.sin(i * 127.1) * 43758.5453;
      const h2 = Math.sin(i * 269.5) * 43758.5453;
      const h3 = Math.sin(i * 419.2) * 43758.5453;
      starPositions[i * 3] = ((h1 - Math.floor(h1)) - 0.5) * 26;
      starPositions[i * 3 + 1] = ((h2 - Math.floor(h2)) - 0.5) * 18;
      starPositions[i * 3 + 2] = -6 - (h3 - Math.floor(h3)) * 12;
    }
    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starsMat = new THREE.PointsMaterial({ color: "#e2e8f0", size: 0.055 });
    scene.add(new THREE.Points(starsGeo, starsMat));

    const handleResize = () => {
      if (!host) return;
      camera.aspect = host.clientWidth / Math.max(1, host.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(host);

    renderer.render(scene, camera);

    let raf = 0;
    let spin = 0;
    const animate = () => {
      spin += 0.0028;
      planetGroup.rotation.y = (orbitLonRef.current * Math.PI) / 180 + spin;
      stationGroup.rotation.z += 0.004;
      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(animate);
    };
    raf = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      earthTex.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      ringGeo.dispose();
      foilMat.dispose();
      hubGeo.dispose();
      hubMat.dispose();
      starsGeo.dispose();
      starsMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  const suite = copy.suites[suiteIdx] ?? copy.suites[0];

  return (
    <div
      ref={rootRef}
      className="theme-orbital-hotel min-h-screen bg-[#050811] font-sans-body text-[#f8fafc]"
    >
      <TopNav
        brand={copy.brand}
        world="orbital-hotel"
        ctaLabel={copy.ctaNav}
        ctaHref="#gravity-suites"
        accentClass={meta.navAccentBtn}
      />

      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-24 sm:px-10 sm:pt-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Typography & Orbital Pass Scrubber */}
          <div className="space-y-6 lg:col-span-5">
            <div dir="ltr" className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-3.5 py-1 font-mono-telemetry text-[11px] font-bold text-[#38bdf8]">
              <Orbit className="h-3.5 w-3.5" />
              <span>{copy.telemetryTag}</span>
            </div>

            <h1
              data-hero-stagger
              className="font-display-marine marine-leading text-[clamp(2.35rem,4.3vw,4rem)] font-black text-white"
            >
              {copy.heroTitle}
            </h1>

            <p data-hero-stagger className="text-sm leading-relaxed text-[#a8bdd4] sm:text-base">
              {copy.heroSub}
            </p>

            {/* Orbital Longitude Scrubber + Live Metrics */}
            <div className="space-y-4 rounded-3xl border border-[#38bdf8]/25 bg-[#0a1122]/90 p-6">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 text-[#38bdf8]">
                  <Globe2 className="h-4 w-4" />
                  <span>{copy.orbitLabel}</span>
                </span>
                <span dir="ltr" className="font-mono-telemetry text-[#eab308]">
                  {orbitLon}° E
                </span>
              </div>
              <input
                type="range"
                min={-180}
                max={180}
                step={2}
                value={orbitLon}
                onChange={(e) => setOrbitLon(Number(e.target.value))}
                className="w-full accent-[#38bdf8]"
              />

              <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
                <div>
                  <div className="text-[11px] text-[#8ba3bd]">{copy.altLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-base font-bold text-white">
                    <span dir="ltr" className="inline-block">408 km</span>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#8ba3bd]">{copy.velLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-base font-bold text-[#38bdf8]">
                    <span dir="ltr" className="inline-block">27,580 km/h</span>
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#8ba3bd]">{copy.sunrisesLabel}</div>
                  <div className="mt-1 font-mono-telemetry text-base font-bold text-[#eab308]">
                    <span dir="ltr" className="inline-block">16 / 24h</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Three.js Rotating Earth Cupola Window */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[36px] border border-[#38bdf8]/30 bg-[#050811] shadow-[0_0_90px_rgba(56,189,248,0.18)]">
              <div ref={hostRef} className="h-[440px] w-full sm:h-[520px]" />
              <div className="flex items-center justify-between border-t border-white/10 bg-[#080f1f]/95 px-6 py-3.5 font-mono-telemetry text-xs">
                <span className="inline-flex items-center gap-2 text-[#eab308]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{suite.name}</span>
                </span>
                <span dir="ltr" className="text-[#38bdf8]">{suite.g} · {suite.rate}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE GRAVITY RING SUITES */}
      <section id="gravity-suites" className="mx-auto max-w-[1440px] px-5 pb-20 pt-2 sm:px-10">
        <div className="mb-5 text-xs font-bold text-[#38bdf8]">{copy.suitesLabel}</div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {copy.suites.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSuiteIdx(idx)}
              className={cn(
                "rounded-3xl border p-6 text-start transition active:scale-[0.98]",
                idx === suiteIdx
                  ? "border-[#eab308] bg-[#0d1830] shadow-[0_0_32px_rgba(234,179,8,0.18)]"
                  : "border-white/10 bg-[#091020] hover:border-[#38bdf8]/45",
              )}
            >
              <div className="flex items-center justify-between font-mono-telemetry text-xs">
                <span dir="ltr" className="rounded-full bg-[#38bdf8]/15 px-2.5 py-0.5 font-bold text-[#38bdf8]">{s.g}</span>
                <span dir="ltr" className="text-[#eab308]">{s.rate}</span>
              </div>
              <div className="mt-3 font-display-marine text-xl font-bold text-white">{s.name}</div>
              <p className="mt-2 text-xs leading-relaxed text-[#9eb4cc]">{s.detail}</p>
            </button>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#03050c] px-5 py-6 text-xs text-[#839ab3] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span className="font-bold text-[#38bdf8]">{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
