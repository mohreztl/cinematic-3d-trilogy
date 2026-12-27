"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Radar, ScanLine } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { EASTERN_EDITIONS } from "@/i18n/easternMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import type { Locale } from "@/i18n/types";

type ScanMode = "lidar" | "thermal" | "wireframe";

interface LidarCopy {
  brand: string;
  ctaNav: string;
  leftTag: string;
  rightTag: string;
  heroTitle: string;
  heroSub: string;
  modeLabel: string;
  modes: Record<ScanMode, string>;
  altitudeLabel: string;
  specs: Array<{ bracket: string; value: string; desc: string }>;
  capabilities: Array<{ code: string; title: string; detail: string }>;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, LidarCopy> = {
  fa: {
    brand: "اِویون لایدار",
    ctaNav: "درخواست دمو فنی",
    leftTag: "[ AUTONOMOUS LIDAR SYSTEMS ]",
    rightTag: "[ 240,000 PTS/S · ±2 CM ]",
    heroTitle: "اسکن لیزری سه‌بعدی با دقت سانتی‌متری در پرواز خودران.",
    heroSub:
      "الهام‌گرفته از برندهٔ Site of the Day و Developer Award لهستان؛ آزمایشگاه سفید کلینیکال (#FDFDFD) با پهپاد سه‌بعدی Three.js و اسکنر زندهٔ ابر نقاط ۴۵۰۰تایی.",
    modeLabel: "حالت رندرینگ سنسور لایدار",
    modes: { lidar: "ابر نقاط سیان", thermal: "حرارتی IR", wireframe: "مش مهندسی CAD" },
    altitudeLabel: "ارتفاع پرواز اسکن",
    specs: [
      { bracket: "[ ACCURACY ]", value: "±2 cm", desc: "دقت مطلق RTK در نقشه‌برداری دکل‌ها، معادن و پل‌های صنعتی" },
      { bracket: "[ RANGE ]", value: "450 m", desc: "برد مؤثر پرتو لیزر ۹۰۵ نانومتر با ۳ بازگشت همزمان" },
      { bracket: "[ THROUGHPUT ]", value: "240,000 pts/s", desc: "ثبت لحظه‌ای ابر نقاط رنگی و پردازش لبه روی برد پرواز" },
      { bracket: "[ COVERAGE ]", value: "360°", desc: "پوشش کامل گنبدی با تشخیص مانع خودکار در مه و شب" },
    ],
    capabilities: [
      { code: "GEAR / 01", title: "بدنه فیبرکربن یکپارچه با تورت چرخان", detail: "طراحی آیرودینامیک مقاوم در برابر باد ۶۰ کیلومتر بر ساعت با لرزش‌گیر فعال." },
      { code: "SOLUTIONS / 02", title: "بازرسی خطوط انتقال و سازه‌های مرتفع", detail: "تولید خودکار دوقلوی دیجیتال سه‌بعدی بدون نیاز به توقف خط تولید." },
      { code: "SOFTWARE / 03", title: "خروجی مستقیم LAS / E57 و تحلیل AI", detail: "تشخیص خودکار ترک سازه‌ای، انحراف هندسی و حجم‌سنجی در کمتر از ۱۰ دقیقه." },
    ],
    footerLeft: "اِویون لایدار · سامانهٔ بازرسی خودران سه‌بعدی",
    footerRight: "Three.js 3D LiDAR Drone + ابر نقاط زنده ۴۵۰۰تایی · #FDFDFD / #00D4FF",
  },
  en: {
    brand: "Aevion LiDAR",
    ctaNav: "Request Flight Demo",
    leftTag: "[ AUTONOMOUS LIDAR SYSTEMS ]",
    rightTag: "[ 240,000 PTS/S · ±2 CM ]",
    heroTitle: "Autonomous LiDAR inspection engineered to ±2 cm precision.",
    heroSub:
      "Inspired by Poland's SOTD + Developer Award flagship—clinical lab white (#FDFDFD), ice-mist gradient (#E1E8EC), and a real-time Three.js 3D LiDAR quad-rotor sweeping a live 4,500-point terrain cloud.",
    modeLabel: "Live LiDAR Sensor Visualization",
    modes: { lidar: "Cyan Point Cloud", thermal: "Thermal IR", wireframe: "CAD Elevation" },
    altitudeLabel: "Flight Scan Altitude",
    specs: [
      { bracket: "[ ACCURACY ]", value: "±2 cm", desc: "RTK-locked absolute precision across bridges, grids, and quarries" },
      { bracket: "[ RANGE ]", value: "450 m", desc: "905 nm laser pulse with triple-return foliage penetration" },
      { bracket: "[ THROUGHPUT ]", value: "240,000 pts/s", desc: "Real-time onboard SLAM registration and edge point compression" },
      { bracket: "[ COVERAGE ]", value: "360°", desc: "Full spherical obstacle avoidance in zero-visibility mist" },
    ],
    capabilities: [
      { code: "GEAR / 01", title: "Monocoque Carbon Airframe & Gimbal", detail: "IP54 weather-sealed chassis stabilizing dual optical + LiDAR payloads in 60 km/h gusts." },
      { code: "SOLUTIONS / 02", title: "Zero-Downtime Infrastructure Twins", detail: "Autonomous corridor flight plans converting towers and pipelines into verifiable 3D twins." },
      { code: "SOFTWARE / 03", title: "Instant LAS / E57 Export & Anomaly AI", detail: "Automated crack detection, deflection heatmaps, and volumetric stockpile reports." },
    ],
    footerLeft: "Aevion LiDAR · Autonomous 3D Inspection Systems",
    footerRight: "Live Three.js 3D Drone + 4,500-Point Laser Sweep · #FDFDFD / #00D4FF",
  },
  ar: {
    brand: "إيفيون لايدار",
    ctaNav: "طلب عرض طيران",
    leftTag: "[ AUTONOMOUS LIDAR SYSTEMS ]",
    rightTag: "[ 240,000 PTS/S · ±2 CM ]",
    heroTitle: "مسح ليزري ذاتي بدقة ±٢ سم عبر مسيّرات الجيل الجديد.",
    heroSub:
      "مستوحى من فائز بولندا بجائزتي SOTD و Developer Award؛ بياض مخبري نقي (#FDFDFD) ومسيّرة Three.js ثلاثية الأبعاد تمسح سحابة تضاريس حيّة من ٤٥٠٠ نقطة.",
    modeLabel: "وضع عرض مستشعر اللايدار",
    modes: { lidar: "سحابة نقاط سماوية", thermal: "رؤية حرارية IR", wireframe: "شبكة هندسية CAD" },
    altitudeLabel: "ارتفاع الطيران والمسح",
    specs: [
      { bracket: "[ ACCURACY ]", value: "±2 cm", desc: "دقة RTK مطلقة لفحص الجسور وخطوط الطاقة والمناجم" },
      { bracket: "[ RANGE ]", value: "450 m", desc: "نبض ليزري بمدى ٤٥٠ متراً مع اختراق الغطاء النباتي" },
      { bracket: "[ THROUGHPUT ]", value: "240,000 pts/s", desc: "تسجيل فوري لسحابة النقاط ومعالجة حوسبة حافية على المتن" },
      { bracket: "[ COVERAGE ]", value: "360°", desc: "تغطية كروية شاملة لتفادي العقبات في الضباب والليل" },
    ],
    capabilities: [
      { code: "GEAR / 01", title: "هيكل ألياف كربون وبرج مسح دوّار", detail: "تصميم مقاوم للرياح بقوة ٦٠ كم/س مع تثبيت بصري وليزري فائق." },
      { code: "SOLUTIONS / 02", title: "توائم رقمية فورية للبنية التحتية", detail: "مسارات طيران آلية تحوّل المنشآت إلى نماذج ثلاثية الأبعاد قابلة للقياس." },
      { code: "SOFTWARE / 03", title: "تصدير LAS / E57 وتحليل بالذكاء الاصطناعي", detail: "كشف تلقائي للشقوق والانحرافات وحساب الحجوم في دقائق." },
    ],
    footerLeft: "إيفيون لايدار · أنظمة المسح والفحص الذاتي ثلاثي الأبعاد",
    footerRight: "مسيّرة Three.js حية + مسح ٤٥٠٠ نقطة ليزرية · #FDFDFD / #00D4FF",
  },
};

export function AevionLidarView() {
  const locale = useLanguageStore((s) => s.locale);
  const copy = COPY[locale];
  const meta = EASTERN_EDITIONS["aevion-lidar"];
  const rootRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<ScanMode>("lidar");
  const [altitude, setAltitude] = useState(42);
  const modeRef = useRef<ScanMode>("lidar");
  const altRef = useRef(42);
  modeRef.current = mode;
  altRef.current = altitude;

  useFlagshipScroll(rootRef);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / Math.max(1, mount.clientHeight), 0.1, 100);
    camera.position.set(0, 3.3, 8.2);
    camera.lookAt(0, -0.3, 0);

    // Clinical studio lights
    scene.add(new THREE.AmbientLight(0xeef6fa, 1.15));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x00d4ff, 1.4);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    // Build Autonomous LiDAR Drone
    const droneGroup = new THREE.Group();
    const carbonMat = new THREE.MeshStandardMaterial({ color: 0x181c22, metalness: 0.55, roughness: 0.28 });
    const whiteShellMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.15, roughness: 0.22 });
    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x00d4ff,
      emissive: 0x00d4ff,
      emissiveIntensity: 1.8,
      roughness: 0.2,
    });

    // Fuselage + top dome
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.28, 1.35), carbonMat);
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.62, 0.22, 6), whiteShellMat);
    shell.position.y = 0.22;
    const lidarTurret = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.24, 24), carbonMat);
    lidarTurret.position.y = -0.24;
    const lidarRing = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.025, 10, 32), cyanGlowMat);
    lidarRing.rotation.x = Math.PI / 2;
    lidarRing.position.y = -0.25;
    droneGroup.add(body, shell, lidarTurret, lidarRing);

    // 4 carbon arms + spinning rotors
    const rotors: THREE.Mesh[] = [];
    const armAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    armAngles.forEach((ang) => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 1.75, 10), carbonMat);
      arm.rotation.z = Math.PI / 2;
      arm.rotation.y = ang;
      arm.position.set(Math.cos(ang) * 0.78, 0.06, -Math.sin(ang) * 0.78);
      droneGroup.add(arm);

      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.16, 16), whiteShellMat);
      pod.position.set(Math.cos(ang) * 1.55, 0.12, -Math.sin(ang) * 1.55);
      droneGroup.add(pod);

      const rotor = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.018, 0.09),
        new THREE.MeshStandardMaterial({ color: 0x111315, transparent: true, opacity: 0.72, roughness: 0.3 }),
      );
      rotor.position.set(Math.cos(ang) * 1.55, 0.22, -Math.sin(ang) * 1.55);
      droneGroup.add(rotor);
      rotors.push(rotor);
    });

    // Translucent cyan scan beam cone
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const scanCone = new THREE.Mesh(new THREE.ConeGeometry(2.6, 3.6, 32, 1, true), coneMat);
    scanCone.position.y = -2.05;
    droneGroup.add(scanCone);

    droneGroup.position.y = 1.45;
    scene.add(droneGroup);

    // 4,500-point Procedural LiDAR Terrain Cloud
    const gridN = 68;
    const totalPts = gridN * gridN;
    const positions = new Float32Array(totalPts * 3);
    const colors = new Float32Array(totalPts * 3);
    const baseY = new Float32Array(totalPts);

    let idx = 0;
    for (let ix = 0; ix < gridN; ix++) {
      for (let iz = 0; iz < gridN; iz++) {
        const x = (ix / (gridN - 1) - 0.5) * 11.5;
        const z = (iz / (gridN - 1) - 0.5) * 9.5;
        const ridge =
          Math.sin(x * 0.55) * Math.cos(z * 0.52) * 0.72 +
          Math.sin((x + z) * 0.9) * 0.22 +
          Math.exp(-((x - 1.2) ** 2 + (z + 0.5) ** 2) * 0.35) * 0.85;
        positions[idx * 3] = x;
        positions[idx * 3 + 1] = -2.1 + ridge;
        positions[idx * 3 + 2] = z;
        baseY[idx] = ridge;
        colors[idx * 3] = 0.08;
        colors[idx * 3 + 1] = 0.75;
        colors[idx * 3 + 2] = 0.92;
        idx++;
      }
    }

    const ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    ptGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const ptMat = new THREE.PointsMaterial({ size: 0.068, vertexColors: true, transparent: true, opacity: 0.9 });
    const pointCloud = new THREE.Points(ptGeo, ptMat);
    scene.add(pointCloud);

    // Wireframe CAD plane (visible in wireframe mode)
    const wireGeo = new THREE.PlaneGeometry(11.5, 9.5, 32, 26);
    wireGeo.rotateX(-Math.PI / 2);
    const wPos = wireGeo.attributes.position;
    for (let i = 0; i < wPos.count; i++) {
      const x = wPos.getX(i);
      const z = wPos.getZ(i);
      const ridge =
        Math.sin(x * 0.55) * Math.cos(z * 0.52) * 0.72 +
        Math.sin((x + z) * 0.9) * 0.22 +
        Math.exp(-((x - 1.2) ** 2 + (z + 0.5) ** 2) * 0.35) * 0.85;
      wPos.setY(i, -2.12 + ridge);
    }
    const wireMat = new THREE.MeshBasicMaterial({ color: 0x111315, wireframe: true, transparent: true, opacity: 0.22 });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    scene.add(wireMesh);

    let pointerX = 0;
    let pointerY = 0;
    const onMove = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      pointerX = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      pointerY = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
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
      const curMode = modeRef.current;
      const altNorm = (altRef.current - 15) / 85;

      // Hover & bank drone
      droneGroup.position.x = Math.sin(t * 0.65) * 1.45 + pointerX * 0.8;
      droneGroup.position.y = 1.05 + altNorm * 1.15 + Math.sin(t * 2.1) * 0.08;
      droneGroup.position.z = Math.cos(t * 0.45) * 0.75;
      droneGroup.rotation.y = -t * 0.22 + pointerX * 0.4;
      droneGroup.rotation.z = -Math.cos(t * 0.65) * 0.09;
      droneGroup.rotation.x = pointerY * 0.12;
      lidarRing.rotation.z = t * 4;
      rotors.forEach((r, i) => {
        r.rotation.y += i % 2 === 0 ? 0.55 : -0.55;
      });

      // Dynamic beam sweep highlighting terrain points directly beneath the drone
      const colAttr = ptGeo.attributes.color as THREE.BufferAttribute;
      const dx0 = droneGroup.position.x;
      const dz0 = droneGroup.position.z;

      for (let i = 0; i < totalPts; i++) {
        const px = positions[i * 3];
        const pz = positions[i * 3 + 2];
        const dist = Math.hypot(px - dx0, pz - dz0);
        const beamHit = Math.max(0, 1 - dist / 2.9);
        const hNorm = Math.min(1, Math.max(0, (baseY[i] + 0.9) / 2.2));

        if (curMode === "thermal") {
          colAttr.setXYZ(i, 0.85 + beamHit * 0.15, 0.22 + hNorm * 0.58 + beamHit * 0.2, 0.12 + beamHit * 0.15);
        } else if (curMode === "wireframe") {
          colAttr.setXYZ(i, 0.08 + beamHit * 0.05, 0.12 + beamHit * 0.65, 0.18 + beamHit * 0.78);
        } else {
          colAttr.setXYZ(i, 0.14 * (1 - beamHit) + 0.0, 0.34 + hNorm * 0.28 + beamHit * 0.45, 0.44 + hNorm * 0.35 + beamHit * 0.55);
        }
      }
      colAttr.needsUpdate = true;

      coneMat.color.setHex(curMode === "thermal" ? 0xff5a1f : 0x00d4ff);
      cyanGlowMat.color.setHex(curMode === "thermal" ? 0xff5a1f : 0x00d4ff);
      cyanGlowMat.emissive.setHex(curMode === "thermal" ? 0xff5a1f : 0x00d4ff);
      wireMesh.visible = curMode === "wireframe";
      wireMat.opacity = curMode === "wireframe" ? 0.32 : 0;

      camera.position.x += (pointerX * 1.4 - camera.position.x) * 0.04;
      camera.position.y += (3.1 + pointerY * -0.5 - camera.position.y) * 0.04;
      camera.lookAt(0, -0.35, 0);

      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      mount.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      ptGeo.dispose();
      ptMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#fdfdfd] text-[#111315] font-sans-body">
      <TopNav
        brand={copy.brand}
        world="aevion-lidar"
        ctaLabel={copy.ctaNav}
        ctaHref="#specs"
        accentClass={meta.navAccentBtn}
      />

      {/* Ice-Mist Clinical Hardware Hero with Live Three.js LiDAR Drone */}
      <section
        className="relative pt-24 sm:pt-28 pb-12 px-6 sm:px-10 border-b border-[#111315]/10"
        style={{ background: "linear-gradient(180deg, #e1e8ec 0%, #f3f6f8 68%, #fdfdfd 100%)" }}
      >
        <div className="mx-auto max-w-[1400px] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono-telemetry text-xs text-[#66707a]">
            <span>{copy.leftTag}</span>
            <span className="inline-flex items-center gap-2 text-[#111315]">
              <span className="h-2 w-2 rounded-full bg-[#00b4d8] animate-pulse" />
              {copy.rightTag}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-6" data-hero-stagger>
              <h1 className="font-display-marine text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight leading-[1.06] text-[#111315]">
                {copy.heroTitle}
              </h1>
              <p className="text-base leading-relaxed text-[#4f5862]">{copy.heroSub}</p>

              {/* Interactive Sensor Mode & Altitude Controls */}
              <div className="rounded-2xl border border-[#111315]/12 bg-white/85 p-5 space-y-4 backdrop-blur-md">
                <div className="flex items-center justify-between text-xs font-mono-telemetry text-[#66707a]">
                  <span className="inline-flex items-center gap-1.5">
                    <ScanLine className="h-3.5 w-3.5 text-[#00b4d8]" />
                    {copy.modeLabel}
                  </span>
                  <span>ALT: {altitude}m</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["lidar", "thermal", "wireframe"] as ScanMode[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMode(m)}
                      className={`rounded-full px-4 py-2 text-xs font-medium transition-transform duration-150 active:scale-[0.97] ${
                        mode === m
                          ? "bg-[#111315] text-white"
                          : "bg-[#edf2f5] text-[#111315] hover:bg-[#dfe7ec]"
                      }`}
                    >
                      {copy.modes[m]}
                    </button>
                  ))}
                </div>
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-xs text-[#66707a]">
                    <span>{copy.altitudeLabel}</span>
                    <span className="font-mono-telemetry">{altitude} m AGL</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={100}
                    value={altitude}
                    onChange={(e) => setAltitude(Number(e.target.value))}
                    className="w-full accent-[#00b4d8]"
                  />
                </div>
              </div>
            </div>

            {/* Live Three.js 3D LiDAR Stage */}
            <div className="lg:col-span-7 relative rounded-3xl border border-[#111315]/10 bg-[#eef3f6]/75 overflow-hidden shadow-[0_24px_60px_rgba(17,19,21,0.08)]">
              <div ref={mountRef} className="h-[420px] sm:h-[520px] w-full cursor-crosshair" />
              <div className="pointer-events-none absolute bottom-4 inset-x-4 flex flex-wrap items-center justify-between gap-2 font-mono-telemetry text-[11px] text-[#111315]/75">
                <span className="rounded-md bg-white/85 px-2.5 py-1 border border-[#111315]/10">
                  [ BEAM: {mode.toUpperCase()} ]
                </span>
                <span className="rounded-md bg-white/85 px-2.5 py-1 border border-[#111315]/10 inline-flex items-center gap-1.5">
                  <Radar className="h-3 w-3 text-[#00b4d8]" />
                  4,624 LIVE POINTS · 60 FPS
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Telemetry Specs Strip */}
      <section id="specs" className="mx-auto max-w-[1400px] px-6 sm:px-10 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {copy.specs.map((s) => (
            <div
              key={s.bracket}
              className="rounded-2xl border border-[#111315]/10 bg-[#f3f5f7] p-6 space-y-3"
            >
              <div className="font-mono-telemetry text-xs text-[#0096b8]">{s.bracket}</div>
              <div dir="ltr" className="inline-block font-display-marine text-4xl font-semibold text-[#111315]">{s.value}</div>
              <p className="text-sm leading-relaxed text-[#5c6670]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities Band */}
      <section className="mx-auto max-w-[1400px] px-6 sm:px-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {copy.capabilities.map((c) => (
            <div key={c.code} className="rounded-2xl border border-[#111315]/12 bg-white p-7 space-y-3">
              <span className="font-mono-telemetry text-xs text-[#66707a]">{c.code}</span>
              <h3 className="text-xl font-semibold text-[#111315]">{c.title}</h3>
              <p className="text-sm leading-relaxed text-[#525c66]">{c.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#111315]/10 px-6 py-8 text-xs text-[#66707a]">
        <div className="mx-auto max-w-[1400px] flex flex-wrap items-center justify-between gap-4">
          <span>{copy.footerLeft}</span>
          <span className="font-mono-telemetry">{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
