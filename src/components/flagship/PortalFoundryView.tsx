"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight, Play, X } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { FLAGSHIP_EDITIONS } from "@/i18n/flagshipMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import { useFlagshipScroll } from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface StudioCase {
  id: string;
  folderName: string;
  title: string;
  category: string;
  tags: string[];
  year: string;
  summary: string;
  image: string;
  folderFrom: string;
  folderTo: string;
  glyph: "ring" | "blade" | "pavilion" | "crest" | "prism" | "grid";
}

interface QuoteItem {
  idx: string;
  quote: string;
  author: string;
  role: string;
}

interface PortalFoundryCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  reelBadge: string;
  reelTitle: string;
  reelDuration: string;
  workHeading: string;
  workSub: string;
  foldersWordmark: string;
  foldersLabel: string;
  foldersHint: string;
  lightboxClose: string;
  quotesHeading: string;
  footerLeft: string;
  footerRight: string;
  cases: StudioCase[];
  quotes: QuoteItem[];
}

const COPY: Record<Locale, PortalFoundryCopy> = {
  fa: {
    brand: "کُوا استودیو",
    ctaNav: "آرشیو پوشه‌ها",
    heroTitle: "شکل‌دادن به نسل بعدیِ برندهایی که ماندگار می‌شوند.",
    heroSub: "هویت فضایی، CGI سینمایی و فناوری بصری برای پیشگامان سخت‌افزار، خودرو و هوش مصنوعی.",
    reelBadge: "شوریل ۲۰۲۶",
    reelTitle: "تماشای ریل فضایی",
    reelDuration: "01:42 · 4K CGI",
    workHeading: "آثار برگزیدهٔ CGI و برند",
    workSub: "برای بازکردن نمایشگر لایت‌باکس سیاه مطلق روی هر اثر کلیک کنید",
    foldersWordmark: "KOVA",
    foldersLabel: "استودیوی فناوری بصری پیشرفته · پوشه‌های پروژه",
    foldersHint: "روی هر پوشهٔ رنگی کلیک کنید تا آرتیفکت اختصاصی در لایت‌باکس سیاه باز شود",
    lightboxClose: "بستن نمایشگر",
    quotesHeading: "صدای رهبران برند",
    footerLeft: "کُوا استودیو · فناوری بصری و CGI فضایی",
    footerRight: "الهام‌گرفته از Oui Will (Awwwards SOTD) و Area Technology",
    cases: [
      {
        id: "aura-ring",
        folderName: "TORUS",
        title: "تونل پورتالِ تورس مسین",
        category: "فناوری پوشیدنی و CGI فضایی",
        tags: ["3D CGI", "SPATIAL WEB", "IDENTITY"],
        year: "2026",
        summary: "طراحی تونل معماری پله‌ای و مجسمهٔ حلقهٔ مس و اوبسیدین برای لانچ جهانی نسل جدید پوشیدنی هوشمند.",
        image: "/art/portal-foundry/hero-portal.webp",
        folderFrom: "#f97316",
        folderTo: "#b45309",
        glyph: "ring",
      },
      {
        id: "volt-blade",
        folderName: "VOLT EV",
        title: "چراغ کریستالیِ هایپرکار برقی",
        category: "طراحی صنعتی و خودرو",
        tags: ["AUTOMOTIVE", "MACRO CGI", "OPTICS"],
        year: "2026",
        summary: "مطالعهٔ اپتیکی و رندر ماکرو از تیغهٔ نور سیان و کهربایی روی بدنهٔ کربن خیس.",
        image: "/art/portal-foundry/work-headlight.webp",
        folderFrom: "#00b4ff",
        folderTo: "#0066ff",
        glyph: "blade",
      },
      {
        id: "mojave-mono",
        folderName: "SOLARIS",
        title: "پاویون کویری و مونولیت صوتی",
        category: "معماری و سخت‌افزار لوکس",
        tags: ["HARDWARE", "CAMPAIGN", "ANAMORPHIC"],
        year: "2025",
        summary: "عکاسی و CGI آنامورفیک در بیابان موهاوی با تیتانیوم برس‌خورده و بتن کنسول‌شده.",
        image: "/art/portal-foundry/work-desert-monolith.webp",
        folderFrom: "#94a3b8",
        folderTo: "#475569",
        glyph: "pavilion",
      },
      {
        id: "nexus-crest",
        folderName: "NEXUS",
        title: "نشان کروم مایع و هستهٔ زمردی",
        category: "سیستم برند هوش مصنوعی",
        tags: ["EMBLEM 3D", "REDSHIFT", "MOTION"],
        year: "2026",
        summary: "نماد سه‌بعدی کروم پخ‌خورده با گوی ماتریس زمردی در فضای سیاه مطلق.",
        image: "/art/portal-foundry/work-chrome-emblem.webp",
        folderFrom: "#10b981",
        folderTo: "#047857",
        glyph: "crest",
      },
      {
        id: "kroma-lab",
        folderName: "KROMA",
        title: "لابراتوار شکست نور و شیشه",
        category: "موتور بصری تعاملی",
        tags: ["WEBGL", "SHADERS", "SYSTEM"],
        year: "2025",
        summary: "مجموعه‌ای از سیستم‌های بصری ریل‌تایم برای رویدادهای زنده و نمایشگرهای غول‌پیکر.",
        image: "/art/portal-foundry/hero-portal.webp",
        folderFrom: "#ec4899",
        folderTo: "#be185d",
        glyph: "prism",
      },
      {
        id: "vortex-os",
        folderName: "VORTEX",
        title: "رابط فضایی نسل آینده",
        category: "طراحی محصول و سیستم‌عامل",
        tags: ["SPATIAL UI", "PROTOTYPE", "DESIGN"],
        year: "2026",
        summary: "معماری رابط کاربری با کنتراست استودیویی و انیمیشن‌های فیزیکی دقیق.",
        image: "/art/portal-foundry/work-chrome-emblem.webp",
        folderFrom: "#ef4444",
        folderTo: "#b91c1c",
        glyph: "grid",
      },
    ],
    quotes: [
      {
        idx: "01 / 04",
        quote: "کُوا نه فقط وب‌سایت ما را بازطراحی کرد، بلکه کل زبان سه‌بعدی سخت‌افزار ما را به سطح موزه‌ای رساند.",
        author: "آرش فرهادی",
        role: "معاون طراحی محصول، تورس",
      },
      {
        idx: "02 / 04",
        quote: "دقت نورپردازی CGI و سرعت اجرای ۶۰ فریم در مرورگر باعث شد نرخ تعامل سرمایه‌گذاران سه برابر شود.",
        author: "النا مارتینز",
        role: "مدیر برند، ولت موتورز",
      },
      {
        idx: "03 / 04",
        quote: "هیچ آژانس دیگری این‌گونه کارگردانی سینمایی و مهندسی فرانت‌اند را در یک تیم جمع نکرده است.",
        author: "طارق المنصور",
        role: "هم‌بنیان‌گذار، نکسوس AI",
      },
      {
        idx: "04 / 04",
        quote: "از اولین فریم تونل پورتال تا آخرین دکمه، همه‌چیز مثل یک فیلم علمی‌تخیلی واقعی حس می‌شود.",
        author: "سوفیا لیند",
        role: "کارگردان خلاقیت، سولاریس آکوستیک",
      },
    ],
  },
  en: {
    brand: "Kova Studio",
    ctaNav: "Studio Folders",
    heroTitle: "Shaping the next generation of brands that matter.",
    heroSub: "Spatial brand transformation, hyper-real CGI, and visual technology for pioneers in hardware, mobility, and AI.",
    reelBadge: "SHOWREEL 2026",
    reelTitle: "Play Spatial Reel",
    reelDuration: "01:42 · 4K CGI",
    workHeading: "Selected CGI & Brand Systems",
    workSub: "Select any frame to inspect inside the pitch-black artifact lightbox",
    foldersWordmark: "KOVA",
    foldersLabel: "DESIGN STUDIO FOR ADVANCED VISUAL TECHNOLOGY",
    foldersHint: "Open any glossy studio folder to inspect its dedicated 3D emblem & case artifact",
    lightboxClose: "Close Viewer",
    quotesHeading: "Client Perspectives",
    footerLeft: "Kova Studio · Visual Technology & Spatial CGI Foundry",
    footerRight: "Inspired by Awwwards SOTD Oui Will & Area Technology",
    cases: [
      {
        id: "aura-ring",
        folderName: "TORUS",
        title: "Copper Toroid Architectural Portal",
        category: "Spatial Wearables & CGI",
        tags: ["3D CGI", "SPATIAL WEB", "IDENTITY"],
        year: "2026",
        summary: "Monumental stepped slate tunnel framing a levitating copper-obsidian torus for a flagship hardware reveal.",
        image: "/art/portal-foundry/hero-portal.webp",
        folderFrom: "#f97316",
        folderTo: "#b45309",
        glyph: "ring",
      },
      {
        id: "volt-blade",
        folderName: "VOLT EV",
        title: "Crystalline Hypercar Optical Blade",
        category: "Electric Mobility & Optics",
        tags: ["AUTOMOTIVE", "MACRO CGI", "OPTICS"],
        year: "2026",
        summary: "Macro optical refraction study pairing wet-carbon bodywork with icy-cyan and amber laser arrays.",
        image: "/art/portal-foundry/work-headlight.webp",
        folderFrom: "#00b4ff",
        folderTo: "#0066ff",
        glyph: "blade",
      },
      {
        id: "mojave-mono",
        folderName: "SOLARIS",
        title: "Mojave Pavilion & Titanium Monolith",
        category: "Architectural Hardware",
        tags: ["HARDWARE", "CAMPAIGN", "ANAMORPHIC"],
        year: "2025",
        summary: "Sun-bleached Mojave concrete pavilion staging a brushed-titanium acoustic sculpture at golden hour.",
        image: "/art/portal-foundry/work-desert-monolith.webp",
        folderFrom: "#94a3b8",
        folderTo: "#475569",
        glyph: "pavilion",
      },
      {
        id: "nexus-crest",
        folderName: "NEXUS",
        title: "Liquid-Chrome Crest & Emerald Core",
        category: "AI Protocol Visual Identity",
        tags: ["EMBLEM 3D", "REDSHIFT", "MOTION"],
        year: "2026",
        summary: "Bevelled liquid-chrome sculptural emblem suspended over a glowing emerald matrix sphere in pitch black.",
        image: "/art/portal-foundry/work-chrome-emblem.webp",
        folderFrom: "#10b981",
        folderTo: "#047857",
        glyph: "crest",
      },
      {
        id: "kroma-lab",
        folderName: "KROMA",
        title: "Refractive Stage & Light Engine",
        category: "Interactive Visual Engine",
        tags: ["WEBGL", "SHADERS", "SYSTEM"],
        year: "2025",
        summary: "Real-time generative optics powering keynote monoliths and spatial launch sites.",
        image: "/art/portal-foundry/hero-portal.webp",
        folderFrom: "#ec4899",
        folderTo: "#be185d",
        glyph: "prism",
      },
      {
        id: "vortex-os",
        folderName: "VORTEX",
        title: "Next-Gen Spatial Interface",
        category: "OS & Industrial Product",
        tags: ["SPATIAL UI", "PROTOTYPE", "DESIGN"],
        year: "2026",
        summary: "High-contrast industrial operating system graphics engineered for zero-latency hardware.",
        image: "/art/portal-foundry/work-chrome-emblem.webp",
        folderFrom: "#ef4444",
        folderTo: "#b91c1c",
        glyph: "grid",
      },
    ],
    quotes: [
      {
        idx: "01 / 04",
        quote: "Kova didn't merely redesign our launch site—they elevated our entire industrial design language into cultural iconography.",
        author: "Arash Farhadi",
        role: "VP of Design, Torus Labs",
      },
      {
        idx: "02 / 04",
        quote: "The precision of their CGI lighting paired with silky browser choreography tripled qualified enterprise inquiries.",
        author: "Elena Martinez",
        role: "Brand Director, Volt Mobility",
      },
      {
        idx: "03 / 04",
        quote: "Rarely do you find cinema-grade 3D art direction and obsessive frontend craftsmanship inside a single studio.",
        author: "Tariq Al-Mansoor",
        role: "Co-founder, Nexus Protocol",
      },
      {
        idx: "04 / 04",
        quote: "From the first vanishing-point portal frame to the pitch-black artifact viewer, every pixel commands authority.",
        author: "Sofia Lind",
        role: "Creative Director, Solaris Audio",
      },
    ],
  },
  ar: {
    brand: "كوفا ستوديو",
    ctaNav: "مجلدات الاستوديو",
    heroTitle: "نصوغ الجيل القادم من العلامات التجارية المؤثرة.",
    heroSub: "تحوّل بصري فضائي وتصيير CGI واقعي وتقنيات عرض متقدمة لروّاد العتاد والسيارات والذكاء الاصطناعي.",
    reelBadge: "شوريـل ٢٠٢٦",
    reelTitle: "تشغيل العرض الفضائي",
    reelDuration: "01:42 · 4K CGI",
    workHeading: "أعمال CGI وهويات مختارة",
    workSub: "انقر على أي لوحة لفتح عارض اللايت بوكس الأسود الكامل",
    foldersWordmark: "KOVA",
    foldersLabel: "استوديو تصميم للتكنولوجيا البصرية المتقدمة",
    foldersHint: "افتح أي مجلد كرومي لامع لاستعراض الرمز ثلاثي الأبعاد والملف الكامل",
    lightboxClose: "إغلاق العارض",
    quotesHeading: "آراء قادة العلامات",
    footerLeft: "كوفا ستوديو · تكنولوجيا بصرية وCGI فضائي",
    footerRight: "مستوحى من Oui Will (Awwwards SOTD) وArea Technology",
    cases: [
      {
        id: "aura-ring",
        folderName: "TORUS",
        title: "نفق البوابة والحلقة النحاسية",
        category: "أجهزة قابلة للارتداء وCGI",
        tags: ["3D CGI", "SPATIAL WEB", "IDENTITY"],
        year: "2026",
        summary: "نفق خرساني متدرج يؤطر حلقة نحاسية معلّقة لإطلاق الجيل الجديد من الأجهزة الذكية.",
        image: "/art/portal-foundry/hero-portal.webp",
        folderFrom: "#f97316",
        folderTo: "#b45309",
        glyph: "ring",
      },
      {
        id: "volt-blade",
        folderName: "VOLT EV",
        title: "شفرة إضاءة السيارة الكهربائية",
        category: "تصميم صناعي وبصريات",
        tags: ["AUTOMOTIVE", "MACRO CGI", "OPTICS"],
        year: "2026",
        summary: "لقطة ماكرو بصرية لانكسارات الضوء السماوي والعنبري داخل هيكل ألياف الكربون.",
        image: "/art/portal-foundry/work-headlight.webp",
        folderFrom: "#00b4ff",
        folderTo: "#0066ff",
        glyph: "blade",
      },
      {
        id: "mojave-mono",
        folderName: "SOLARIS",
        title: "جناح الصحراء ومونوليث الصوت",
        category: "عمارة وعتاد فاخر",
        tags: ["HARDWARE", "CAMPAIGN", "ANAMORPHIC"],
        year: "2025",
        summary: "جناح خرساني في صحراء موهافي يحتضن جهازاً صوتياً من التيتانيوم المصقول عند الغروب.",
        image: "/art/portal-foundry/work-desert-monolith.webp",
        folderFrom: "#94a3b8",
        folderTo: "#475569",
        glyph: "pavilion",
      },
      {
        id: "nexus-crest",
        folderName: "NEXUS",
        title: "شعار الكروم السائل والنواة الزمردية",
        category: "هوية ذكاء اصطناعي",
        tags: ["EMBLEM 3D", "REDSHIFT", "MOTION"],
        year: "2026",
        summary: "شعار كروم سائل منحوت يحوم حول نواة نقطية زمردية في فضاء أسود مطلق.",
        image: "/art/portal-foundry/work-chrome-emblem.webp",
        folderFrom: "#10b981",
        folderTo: "#047857",
        glyph: "crest",
      },
      {
        id: "kroma-lab",
        folderName: "KROMA",
        title: "محرك الانكسار الضوئي",
        category: "تكنولوجيا بصرية تفاعلية",
        tags: ["WEBGL", "SHADERS", "SYSTEM"],
        year: "2025",
        summary: "بصريات فورية لمسارح المؤتمرات وتجارب الإطلاق الفضائية.",
        image: "/art/portal-foundry/hero-portal.webp",
        folderFrom: "#ec4899",
        folderTo: "#be185d",
        glyph: "prism",
      },
      {
        id: "vortex-os",
        folderName: "VORTEX",
        title: "واجهة الجيل القادم الفضائية",
        category: "تصميم أنظمة ومنتجات",
        tags: ["SPATIAL UI", "PROTOTYPE", "DESIGN"],
        year: "2026",
        summary: "نظام رسومي عالي التباين للعتاد المتطور بحركة سلسة ودقيقة.",
        image: "/art/portal-foundry/work-chrome-emblem.webp",
        folderFrom: "#ef4444",
        folderTo: "#b91c1c",
        glyph: "grid",
      },
    ],
    quotes: [
      {
        idx: "01 / 04",
        quote: "لم يكتفِ كوفا بإعادة تصميم موقعنا، بل ارتقى بلغة التصميم الصناعي لدينا إلى مستوى أيقوني.",
        author: "آرش فرهادي",
        role: "نائب رئيس التصميم، تورس",
      },
      {
        idx: "02 / 04",
        quote: "دقة إضاءة CGI مع سلاسة الحركة في المتصفح ضاعفت تفاعل الشركاء ثلاث مرات.",
        author: "إلينا مارتينيز",
        role: "مديرة العلامة، فولت موتورز",
      },
      {
        idx: "03 / 04",
        quote: "نادراً ما تجتمع جودة الإخراج السينمائي ثلاثي الأبعاد مع هندسة الواجهات في استوديو واحد.",
        author: "طارق المنصور",
        role: "شريك مؤسس، نيكسوس AI",
      },
      {
        idx: "04 / 04",
        quote: "من أول إطار لنفق البوابة حتى العارض الأسود، كل تفصيل يمنح إحساساً بالهيبة.",
        author: "صوفيا ليند",
        role: "المديرة الإبداعية، سولاريس",
      },
    ],
  },
};

function FolderGlyph({ type }: { type: StudioCase["glyph"] }) {
  return (
    <svg viewBox="0 0 48 48" className="h-11 w-11 text-white drop-shadow-sm" aria-hidden="true">
      {type === "ring" && (
        <>
          <circle cx="24" cy="24" r="14" fill="none" stroke="currentColor" strokeWidth="4.5" />
          <circle cx="24" cy="24" r="5" fill="currentColor" />
        </>
      )}
      {type === "blade" && (
        <path d="M6 28 L24 14 L42 20 L24 34 Z" fill="currentColor" />
      )}
      {type === "pavilion" && (
        <>
          <rect x="8" y="14" width="32" height="5" fill="currentColor" />
          <rect x="13" y="22" width="6" height="14" fill="currentColor" />
          <rect x="29" y="22" width="6" height="14" fill="currentColor" />
        </>
      )}
      {type === "crest" && (
        <polygon points="24,6 40,18 34,38 14,38 8,18" fill="none" stroke="currentColor" strokeWidth="4" />
      )}
      {type === "prism" && (
        <polygon points="24,7 41,37 7,37" fill="none" stroke="currentColor" strokeWidth="4" />
      )}
      {type === "grid" && (
        <>
          <rect x="10" y="10" width="11" height="11" fill="currentColor" />
          <rect x="27" y="10" width="11" height="11" fill="currentColor" />
          <rect x="10" y="27" width="11" height="11" fill="currentColor" />
          <rect x="27" y="27" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="3" />
        </>
      )}
    </svg>
  );
}

export function PortalFoundryView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = FLAGSHIP_EDITIONS["portal-foundry"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;
  const PrevIcon = dir === "rtl" ? ArrowRight : ArrowLeft;
  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const activeCase = lightboxIdx !== null ? copy.cases[lightboxIdx] : null;
  const activeQuote = copy.quotes[quoteIdx] ?? copy.quotes[0];

  return (
    <div
      ref={rootRef}
      className="theme-portal-foundry min-h-screen bg-[#08090c] font-sans-body text-[#f4f6fa]"
    >
      <TopNav
        brand={copy.brand}
        world="portal-foundry"
        ctaLabel={copy.ctaNav}
        ctaHref="#studio-folders"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. OUI WILL ARCHITECTURAL 3D PORTAL HERO — Vanishing-Point Copper Toroid + Floating Showreel Card */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#0c1118]">
        <img
          src={resolveAssetUrl("/art/portal-foundry/hero-portal.webp")}
          alt={copy.brand}
          data-parallax="9"
          className="absolute inset-0 h-[114%] w-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,9,12,0.52) 0%, rgba(8,9,12,0.08) 45%, rgba(8,9,12,0.82) 100%)",
          }}
        />

        <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-between px-5 pb-10 pt-28 sm:px-8 sm:pb-14 sm:pt-32">
          {/* Upper-Start Editorial Display Headline */}
          <div data-hero-stagger className="max-w-2xl space-y-4">
            <h1 className="font-display-marine marine-leading text-[clamp(2.2rem,5.2vw,4.7rem)] font-semibold tracking-[-0.03em] text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.5)]">
              {copy.heroTitle}
            </h1>
            <p className="max-w-lg text-sm leading-relaxed text-[#d7dde8] sm:text-base">
              {copy.heroSub}
            </p>
          </div>

          {/* Bottom-End Floating Showreel Preview Card */}
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="flex items-center gap-3 font-mono-telemetry text-[11px] tracking-widest text-white/65">
              <span className="h-2 w-2 rounded-full bg-[#d87a4a]" />
              <span dir="ltr">OCTANE / REDSHIFT / WEBGL 2.0</span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              data-hero-stagger
              className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-white/18 bg-[#0b0e14]/72 p-2.5 pe-5 text-start shadow-[0_24px_64px_rgba(0,0,0,0.6)] backdrop-blur-xl transition hover:border-[#d87a4a]/70 active:scale-[0.98]"
            >
              <div className="relative h-16 w-24 overflow-hidden rounded-xl bg-black">
                <img
                  src={resolveAssetUrl("/art/portal-foundry/work-chrome-emblem.webp")}
                  alt={copy.reelTitle}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                  <Play className="h-4 w-4 fill-white text-white" />
                </span>
              </div>
              <div>
                <p className="font-mono-telemetry text-[10px] tracking-widest text-[#d87a4a]">
                  {copy.reelBadge}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {copy.reelTitle}
                </p>
                <p dir="ltr" className="mt-0.5 font-mono-telemetry text-[11px] text-white/60">
                  {copy.reelDuration}
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 2. ASYMMETRIC SELECTED CGI WORK GRID */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/12 pb-6 sm:flex-row sm:items-end">
          <h2 className="font-display-marine text-3xl font-semibold text-white sm:text-5xl">
            {copy.workHeading}
          </h2>
          <p className="text-xs text-[#a4aebf] sm:text-sm">{copy.workSub}</p>
        </div>

        <div data-stagger-group className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Primary Wide Macro Automotive CGI Card */}
          <button
            type="button"
            onClick={() => setLightboxIdx(1)}
            data-stagger-item
            className="group relative overflow-hidden rounded-3xl border border-white/12 bg-[#11151d] text-start lg:col-span-7"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={resolveAssetUrl(copy.cases[1].image)}
                alt={copy.cases[1].title}
                data-reveal-img
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end">
              <div>
                <div className="flex flex-wrap gap-1.5">
                  {copy.cases[1].tags.map((t) => (
                    <span
                      key={t}
                      dir="ltr"
                      className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono-telemetry text-[10px] text-[#c7d1e0]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="mt-3 font-display-marine text-2xl font-semibold text-white">
                  {copy.cases[1].title}
                </h3>
                <p className="mt-1 text-xs text-[#9ba6b8]">{copy.cases[1].summary}</p>
              </div>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition group-hover:border-[#d87a4a] group-hover:bg-[#d87a4a] group-hover:text-black">
                <ArrowIcon className="h-4 w-4" />
              </span>
            </div>
          </button>

          {/* Right Vertical Chrome Crest Artifact */}
          <button
            type="button"
            onClick={() => setLightboxIdx(3)}
            data-stagger-item
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-black text-start lg:col-span-5"
          >
            <div className="aspect-[16/10] overflow-hidden lg:aspect-auto lg:flex-1">
              <img
                src={resolveAssetUrl(copy.cases[3].image)}
                alt={copy.cases[3].title}
                data-reveal-img
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex items-end justify-between gap-4 border-t border-white/10 bg-[#0b0d12] p-6">
              <div>
                <p className="font-mono-telemetry text-[11px] text-[#10b981]">
                  {copy.cases[3].category}
                </p>
                <h3 className="mt-1 font-display-marine text-xl font-semibold text-white">
                  {copy.cases[3].title}
                </h3>
              </div>
              <ArrowIcon className="h-5 w-5 shrink-0 text-white/75 transition group-hover:text-[#10b981]" />
            </div>
          </button>

          {/* Full-Bleed Sun-Bleached Desert Architectural Monolith */}
          <button
            type="button"
            onClick={() => setLightboxIdx(2)}
            data-stagger-item
            className="group relative overflow-hidden rounded-3xl border border-white/12 bg-[#141210] text-start lg:col-span-12"
          >
            <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden">
              <img
                src={resolveAssetUrl(copy.cases[2].image)}
                alt={copy.cases[2].title}
                data-reveal-img
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-10">
                <div className="max-w-xl">
                  <div className="flex flex-wrap gap-2">
                    {copy.cases[2].tags.map((t) => (
                      <span
                        key={t}
                        dir="ltr"
                        className="rounded-full bg-black/55 px-3 py-1 font-mono-telemetry text-[10px] text-[#f6d6be] backdrop-blur-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-3 font-display-marine text-2xl font-semibold text-white sm:text-4xl">
                    {copy.cases[2].title}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/80">
                    {copy.cases[2].summary}
                  </p>
                </div>
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d87a4a] text-black transition group-hover:scale-110">
                  <ArrowIcon className="h-5 w-5" />
                </span>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* 3. AREA TECHNOLOGY CLINICAL WHITE GLOSSY CHROMATIC FOLDERS SHELF */}
      <section
        id="studio-folders"
        className="border-y border-white/12 bg-[#ffffff] px-5 py-20 text-[#12161f] sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl text-center">
          <div
            dir="ltr"
            className="font-display-marine select-none text-[clamp(3.2rem,10vw,8.4rem)] font-extrabold leading-none tracking-[0.14em] text-[#171c26]"
          >
            {copy.foldersWordmark}
          </div>
          <p className="mt-3 font-mono-telemetry text-xs tracking-widest text-[#7d8fa3]">
            {copy.foldersLabel}
          </p>
          <p className="mx-auto mt-2 max-w-xl text-xs text-[#596778] sm:text-sm">
            {copy.foldersHint}
          </p>

          {/* 6 Tactile Glossy OS-Style Gradient Studio Folders */}
          <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {copy.cases.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group flex cursor-pointer flex-col items-center gap-3 focus-visible:outline-[#0066ff]"
              >
                <div className="relative w-full max-w-[144px] pt-3 transition-transform duration-300 ease-out group-hover:-translate-y-2 group-active:scale-95">
                  {/* Top folder tab */}
                  <div
                    className="h-4 w-14 rounded-t-lg"
                    style={{ background: item.folderFrom }}
                  />
                  {/* Glossy chromatic folder body */}
                  <div
                    className="relative -mt-1 flex aspect-[1.22/1] w-full items-center justify-center overflow-hidden rounded-xl rounded-tl-none shadow-[0_18px_34px_rgba(18,22,31,0.18)]"
                    style={{
                      background: `linear-gradient(160deg, ${item.folderFrom} 0%, ${item.folderTo} 100%)`,
                    }}
                  >
                    {/* Crisp specular top lip gloss */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-white/45 to-transparent"
                    />
                    <FolderGlyph type={item.glyph} />
                  </div>
                </div>
                <span
                  dir="ltr"
                  className="font-mono-telemetry text-[11px] font-semibold tracking-widest text-[#232a36]"
                >
                  {item.folderName}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 01 / 04 CLIENT TESTIMONIAL SWITCHER (Oui Will) */}
      <section className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex items-center justify-between border-b border-white/12 pb-5">
          <span className="text-xs font-medium text-[#9ba6b8]">
            {copy.quotesHeading}
          </span>
          <div className="flex items-center gap-3">
            <span dir="ltr" className="font-mono-telemetry text-xs text-[#d87a4a]">
              {activeQuote.idx}
            </span>
            <button
              type="button"
              onClick={() =>
                setQuoteIdx((i) => (i - 1 + copy.quotes.length) % copy.quotes.length)
              }
              aria-label="Previous testimonial"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/18 text-white transition hover:border-[#d87a4a] hover:bg-[#d87a4a] hover:text-black active:scale-95"
            >
              <PrevIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setQuoteIdx((i) => (i + 1) % copy.quotes.length)}
              aria-label="Next testimonial"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/18 text-white transition hover:border-[#d87a4a] hover:bg-[#d87a4a] hover:text-black active:scale-95"
            >
              <NextIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        <blockquote className="mt-10 font-serif-editorial display-leading text-2xl font-medium text-white sm:text-4xl">
          “{activeQuote.quote}”
        </blockquote>
        <div className="mt-6 flex items-center gap-3 text-xs text-[#a4aebf] sm:text-sm">
          <span className="font-semibold text-white">{activeQuote.author}</span>
          <span className="opacity-40">—</span>
          <span>{activeQuote.role}</span>
        </div>
      </section>

      <footer className="border-t border-white/12 bg-[#060709] px-5 py-8 text-xs text-[#8d96a6] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>

      {/* AREA-STYLE FULL-BLEED PITCH-BLACK ARTIFACT LIGHTBOX */}
      {activeCase && lightboxIdx !== null && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-black p-5 text-white sm:p-8">
          {/* Dimmed monumental KOVA background watermark */}
          <div
            aria-hidden="true"
            dir="ltr"
            className="pointer-events-none fixed inset-x-0 top-10 text-center font-display-marine text-[clamp(4rem,16vw,14rem)] font-extrabold leading-none tracking-[0.14em] text-white/[0.04]"
          >
            {copy.foldersWordmark}
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: activeCase.folderFrom }}
              />
              <span dir="ltr" className="font-mono-telemetry text-xs tracking-widest text-white/80">
                {activeCase.folderName} · {activeCase.year}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-xs text-white transition hover:bg-white hover:text-black"
            >
              <span>{copy.lightboxClose}</span>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center gap-6">
            <div className="w-full overflow-hidden rounded-2xl border border-white/12 bg-[#07080a]">
              <img
                src={resolveAssetUrl(activeCase.image)}
                alt={activeCase.title}
                className="max-h-[60vh] w-full object-cover"
              />
            </div>
            <div className="flex w-full flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-display-marine text-2xl font-semibold sm:text-3xl">
                  {activeCase.title}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm text-white/70">
                  {activeCase.summary}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + copy.cases.length) % copy.cases.length,
                    )
                  }
                  aria-label="Previous artifact"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 hover:bg-white hover:text-black"
                >
                  <PrevIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % copy.cases.length)
                  }
                  aria-label="Next artifact"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 hover:bg-white hover:text-black"
                >
                  <NextIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Timeline dot pager */}
          <div className="relative z-10 flex items-center justify-center gap-2">
            {copy.cases.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={c.title}
                className={cn(
                  "h-2 cursor-pointer rounded-full transition-all",
                  idx === lightboxIdx ? "w-8 bg-white" : "w-2 bg-white/30 hover:bg-white/60",
                )}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
