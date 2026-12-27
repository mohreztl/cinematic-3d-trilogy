export type EasternSlug =
  | "swiss-baseline"
  | "arbor-residence"
  | "aevion-lidar"
  | "bambuk-world"
  | "melon-shader"
  | "running-gallery"
  | "cherry-defense"
  | "nine-lanterns"
  | "velvet-stage"
  | "ascii-codex";

export interface EasternMetaEntry {
  slug: EasternSlug;
  romanIndex: string;
  sourceTag: { fa: string; en: string; ar: string };
  brand: { fa: string; en: string; ar: string };
  discipline: { fa: string; en: string; ar: string };
  title: { fa: string; en: string; ar: string };
  summary: { fa: string; en: string; ar: string };
  craftNote: { fa: string; en: string; ar: string };
  paletteAccent: string;
  paletteBg: string;
  isLight: boolean;
  typography: "editorial" | "tech";
  navSurface: string;
  navActive: string;
  navAccentBtn: string;
}

export const EASTERN_EDITIONS: Record<EasternSlug, EasternMetaEntry> = {
  "swiss-baseline": {
    slug: "swiss-baseline",
    romanIndex: "XCV",
    sourceTag: {
      fa: "رومانی · Awwwards SOTD · شبکهٔ سوئیسی Crosshair",
      en: "Romania · Awwwards SOTD · Swiss Crosshair Grid",
      ar: "رومانيا · Awwwards SOTD · شبكة سويسرية دقيقة",
    },
    brand: { fa: "بیس‌لاین آتلیه", en: "Baseline Atelier", ar: "بيسلاين أتيليه" },
    discipline: {
      fa: "مشاوره سیستم‌های هویت برند · شبکهٔ سوئیسی ۲×۲",
      en: "Brand Identity Systems · 2×2 Swiss Crosshair Grid",
      ar: "أنظمة الهوية البصرية · شبكة سويسرية ٢×٢",
    },
    title: {
      fa: "شبکهٔ سوئیسی سنگ‌خاکستری با شمارنده‌های غول‌پیکر سریف و کارت‌های پویا",
      en: "Architectural stone-gray Swiss grid with oversized serif KPIs & live poster canvas",
      ar: "شبكة حجرية سويسرية بأرقام Serif ضخمة وملصقات حية متفاعلة",
    },
    summary: {
      fa: "الهام‌گرفته از برندهٔ Site of the Day رومانی؛ بوم سنگ‌خاکستری (#C8C8C6) با خطوط Crosshair، تایپوگرافی دقیق، افکت صوتی تعاملی و کیس‌استادی‌های زندهٔ برندینگ.",
      en: "Inspired by Romania's SOTD winner: architectural stone gray (#C8C8C6), razor-thin crosshair intersections, oversized serif numerals, kinetic poster canvas, and audio-tactile cues.",
      ar: "مستوحى من فائز SOTD في رومانيا بلوحة الرمادي الحجري (#C8C8C6) وتقاطعات سويسرية دقيقة.",
    },
    craftNote: {
      fa: "بوم سنگی #C8C8C6 · شبکهٔ ۲×۲ Crosshair · بوم پوستر کینتیک + صدا",
      en: "Stone #C8C8C6 · 2×2 Crosshair Grid · Live Kinetic Canvas + Audio",
      ar: "رمادي حجري #C8C8C6 · شبكة سويسرية · كانفاس حيّ مع صوت",
    },
    paletteAccent: "#1e1e1e",
    paletteBg: "#c8c8c6",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#c8c8c6]/94 border-[#1e1e1e]/18 text-[#1e1e1e]",
    navActive: "bg-[#1e1e1e] text-[#f5f5f3]",
    navAccentBtn: "border-[#1e1e1e] bg-[#1e1e1e] text-[#f5f5f3] hover:bg-transparent hover:text-[#1e1e1e]",
  },
  "arbor-residence": {
    slug: "arbor-residence",
    romanIndex: "XCVI",
    sourceTag: {
      fa: "صربستان · Awwwards SOTD · معماری و مه شیدر WebGL",
      en: "Serbia · Awwwards SOTD · Misty Forest Architecture",
      ar: "صربيا · Awwwards SOTD · معمار فاخر بمظلّل ضبابي",
    },
    brand: { fa: "اقامتگاه آربور", en: "Arbor Sanctuary", ar: "أربور سانكتشواري" },
    discipline: {
      fa: "معماری مسکونی لوکس · شیدر نورِ برگ و سنگ تراورتن",
      en: "Architectural Sanctuary · Dappled Foliage WebGL",
      ar: "عمارة سكنية فاخرة · مظلّل ضوء الشجر والضباب",
    },
    title: {
      fa: "نمای سنگ تراورتن و جنگل زیتونی زیر شیدر زندهٔ نورِ لابه‌لای برگ‌ها",
      en: "Olive-forest & warm travertine flagship veiled in live WebGL dappled sunbeams",
      ar: "عمارة الحجر الجيري وغابات الزيتون تحت مظلّل WebGL حي لضوء أوراق الشجر",
    },
    summary: {
      fa: "پالت سبز زیتونی (#3F4B35)، سنگ آهک گرم (#E8DFD5) و برنز شامپاین (#C5A880) با شیدر زندهٔ WebGL سایه‌روشن برگ‌ها و نقشهٔ فاصلهٔ ۰۱ تا ۰۶ محله.",
      en: "Deep olive forest (#3F4B35), warm limestone (#E8DFD5), and champagne bronze (#C5A880) with a live WebGL canopy-mist shader and 01–06 neighborhood proximity index.",
      ar: "أخضر زيتوني (#3F4B35) وحجر دافئ وبرونز شامبانيا مع مظلّل ضباب وغابة حيّ.",
    },
    craftNote: {
      fa: "شیدر WebGL مه و سایهٔ برگ · پالت #3F4B35 / #C5A880 · راهنمای ۰۱–۰۶",
      en: "WebGL Canopy Mist Shader · #3F4B35 / #C5A880 · 01–06 Proximity Map",
      ar: "مظلّل ضباب وأوراق شجر WebGL · لوحة زيتونية وبرونزية",
    },
    paletteAccent: "#c5a880",
    paletteBg: "#3f4b35",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#242420]/90 border-[#c5a880]/25 text-[#f5f0ea]",
    navActive: "bg-[#c5a880] text-[#242420]",
    navAccentBtn: "border-[#c5a880]/55 bg-[#c5a880] text-[#242420] hover:bg-[#f5f0ea]",
  },
  "aevion-lidar": {
    slug: "aevion-lidar",
    romanIndex: "XCVII",
    sourceTag: {
      fa: "لهستان · Awwwards SOTD + Dev Award · پهپاد لایدار ۳D",
      en: "Poland · Awwwards SOTD + Dev Award · 3D LiDAR Drone",
      ar: "بولندا · Awwwards SOTD · مسيّرة لايدار ثلاثية الأبعاد",
    },
    brand: { fa: "اِویون لایدار", en: "Aevion LiDAR", ar: "إيفيون لايدار" },
    discipline: {
      fa: "سامانه اسکن لیزری خودران · ابر نقاط ۴۰۰۰تایی Three.js",
      en: "Autonomous LiDAR Systems · Live 3D Point-Cloud Drone",
      ar: "أنظمة المسح الليزري · سحابة نقاط Three.js حيّة",
    },
    title: {
      fa: "آزمایشگاه سفید کلینیکال با پهپاد سه‌بعدی Three.js و اسکنر زندهٔ ابر نقاط",
      en: "Clinical white hardware showcase with live Three.js LiDAR drone & 4,000-pt terrain scan",
      ar: "مختبر أبيض دقيق مع مسيّرة Three.js حيّة ومسح سحابة نقاط ليزرية",
    },
    summary: {
      fa: "الهام‌گرفته از برندهٔ SOTD و Dev Award لهستان؛ سفید آزمایشگاهی (#FDFDFD)، مه یخی (#E1E8EC) و پرتو سیان (#00D4FF) با پهپاد سه‌بعدی تعاملی و تله‌متری ۲۴۰ هزار نقطه در ثانیه.",
      en: "Inspired by Poland's SOTD + Dev Award winner: clinical white (#FDFDFD), ice-mist (#E1E8EC), and cyan LiDAR sweep (#00D4FF) driving a real-time Three.js drone and 4,000-point terrain mesh.",
      ar: "مستوحى من فائز بولندا بـSOTD مع مسيّرة Three.js حية ومسح تضاريس بالليزر الأزرق السماوي.",
    },
    craftNote: {
      fa: "پهپاد ۳D Three.js + اسکنر ابر نقاط لیزری + ۴ مد دید زنده",
      en: "Three.js 3D LiDAR Drone + Live Point-Cloud Sweep + 4 Scan Modes",
      ar: "مسيّرة Three.js + مسح سحابة نقاط ليزرية + ٤ أوضاع رؤية",
    },
    paletteAccent: "#00b4d8",
    paletteBg: "#e1e8ec",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#fdfdfd]/92 border-[#111315]/12 text-[#111315]",
    navActive: "bg-[#111315] text-[#fdfdfd]",
    navAccentBtn: "border-[#00b4d8] bg-[#111315] text-[#fdfdfd] hover:bg-[#00b4d8] hover:text-[#111315]",
  },
  "bambuk-world": {
    slug: "bambuk-world",
    romanIndex: "XCVIII",
    sourceTag: {
      fa: "اوکراین · Awwwards HM · دنیای سوررئال سه‌بعدی",
      en: "Ukraine · Awwwards HM · Surrealist 3D Odyssey",
      ar: "أوكرانيا · Awwwards HM · عالم سريالي ثلاثي الأبعاد",
    },
    brand: { fa: "اُدیسه بامبوک", en: "Bambuk Odyssey", ar: "أوديسة بامبوك" },
    discipline: {
      fa: "استودیوی تحول دیجیتال سوررئال · جزیرهٔ ۳D با ۴ اقلیم",
      en: "Surrealist Digital Studio · 4-Biome 3D Floating Island",
      ar: "استوديو سريالي رقمي · جزيرة ٣D بأربعة مناخات",
    },
    title: {
      fa: "جهان سوررئال فیروزه‌ای با جزیرهٔ سه‌بعدی Three.js، پاندای کاوشگر و ۴ اقلیم زنده",
      en: "Dreamy teal-cerulean 3D island diorama with sculpted explorer mascot & 4 live biomes",
      ar: "عالم سريالي فيروزي بجزيرة Three.js ثلاثية الأبعاد و٤ عوالم متبدّلة حياً",
    },
    summary: {
      fa: "آسمان و آب فیروزه‌ای آرام (#5C7E88)، دکمهٔ زیتونی (#333E2E) و کپسول هدیهٔ سرخ (#D63333) با دیورامای سه‌بعدی تعاملی و تغییر زندهٔ اقلیم‌ها و نورپردازی.",
      en: "Serene teal-cerulean sky & water (#5C7E88), dark olive pill (#333E2E), and crimson gift badge (#D63333) framing a live Three.js floating island with 4 switchable surrealist biomes.",
      ar: "ألوان فيروزية حالمة (#5C7E88) وشارة هدايا قرمزية مع جزيرة Three.js تفاعلية.",
    },
    craftNote: {
      fa: "دیورامای جزیرهٔ ۳D Three.js · تعویض ۴ اقلیم + کپسول هدیهٔ تعاملی",
      en: "Live Three.js 3D Island Diorama · 4 Biomes + Interactive Gift Capsule",
      ar: "جزيرة Three.js تفاعلية · تبديل ٤ مناخات وكبسولة هدايا",
    },
    paletteAccent: "#d63333",
    paletteBg: "#5c7e88",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#333e2e]/88 border-white/18 text-white",
    navActive: "bg-white text-[#333e2e]",
    navAccentBtn: "border-[#d63333] bg-[#d63333] text-white hover:bg-white hover:text-[#d63333]",
  },
  "melon-shader": {
    slug: "melon-shader",
    romanIndex: "XCIX",
    sourceTag: {
      fa: "لهستان · Awwwards HM · شیدر موج شنگرفی Paper-Shader",
      en: "Poland · Awwwards HM · Vermilion Paper-Shader SaaS",
      ar: "بولندا · Awwwards HM · مظلّل أمواج قرمزي لـSaaS",
    },
    brand: { fa: "مِلون فاندری", en: "Melon Foundry", ar: "ميلون فاوندري" },
    discipline: {
      fa: "استودیوی طراحی محصول SaaS · شیدر زندهٔ GLSL شنگرفی",
      en: "SaaS Product Studio · Grainy Vermilion GLSL Wave",
      ar: "استوديو منتجات SaaS · مظلّل أمواج GLSL حبيبي",
    },
    title: {
      fa: "موجِ شنگرفیِ دانه‌دار GLSL روی پس‌زمینهٔ زرشکی–سیاه با ساعت زنده و کارت‌های زاویه‌دار",
      en: "Grainy vermilion GLSL paper-shader cascading into deep oxblood-black with live clock",
      ar: "موجة GLSL قرمزية حبيبية تنساب فوق أسود عنابي مع ساعة حية وبطاقات SaaS",
    },
    summary: {
      fa: "پس‌زمینهٔ زرشکی–تاریک (#140402) و موج نورانی شنگرفی (#E83529) با شیدر اختصاصی GLSL واکنش‌پذیر به ماوس، ساعت زندهٔ شهر، پیش‌نمایش دسکتاپ/موبایل و تعرفهٔ اسپرینت.",
      en: "Deep oxblood-black (#140402) bathed in an interactive grainy vermilion (#E83529) GLSL paper-shader wave, paired with a live studio clock, skewed SaaS showcase cards, and sprint tiers.",
      ar: "خلفية عنابية داكنة (#140402) وموجة GLSL قرمزية متفاعلة مع المؤشر وساعة حية.",
    },
    craftNote: {
      fa: "شیدر زندهٔ GLSL Paper-Shader + ۳ طیف رنگی + ساعت زنده و تعرفه",
      en: "Custom GLSL Grainy Paper-Shader · 3 Moods · Live Clock & Sprints",
      ar: "مظلّل GLSL حبيبي مخصّص · ٣ أطياف · ساعة حية وباقات سبرنت",
    },
    paletteAccent: "#e83529",
    paletteBg: "#140402",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#140402]/88 border-white/16 text-white",
    navActive: "bg-[#e83529] text-white",
    navAccentBtn: "border-[#e83529] bg-[#e83529] text-white hover:bg-white hover:text-[#140402]",
  },
  "running-gallery": {
    slug: "running-gallery",
    romanIndex: "C",
    sourceTag: {
      fa: "لهستان · Awwwards HM · دیوار هنر خیابانی و بوم فلوئو",
      en: "Poland · Awwwards HM · Tactile Street-Art Wall",
      ar: "بولندا · Awwwards HM · جدار فن الشارع واللون الفلوري",
    },
    brand: { fa: "دیوارِ هنرِ زنده", en: "Kinetik Wall", ar: "جدار الفنّ الحيّ" },
    discipline: {
      fa: "گالری هنر خیابانی تعاملی · قلم‌موی فلوئو Canvas و کارت استیکری",
      en: "Interactive Street Gallery · Fluo Brush Canvas & Stickers",
      ar: "معرض فنون شارع تفاعلي · فرشاة فلورية وبطاقات ملصقة",
    },
    title: {
      fa: "دیوار ذغالی مات با کارت‌های کاغذی کج‌شده، قلم‌موی فلوئو صورتی و برچسب متریال",
      en: "Matte charcoal sticker-wall with live fluo-pink brush Canvas & tilted paper editions",
      ar: "جدار فحمي مطفي ببطاقات ورقية مائلة وفرشاة وردية فلورية حيّة على Canvas",
    },
    summary: {
      fa: "بافت دیوار بتنی (#2B2B2A)، کارت‌های کاغذی کرم (#EDEBE6) و صورتی نئون فلوئو (#F24998)؛ امکان کشیدن ضربهٔ قلم‌موی زنده روی بوم و ورق زدن آثار همراه با متریال فویل و رنگ فلوئو.",
      en: "Matte charcoal wall (#2B2B2A), tilted cream sticker cards (#EDEBE6), and electric fluo pink (#F24998)—paint live fluo strokes directly on the canvas and inspect foil & acrylic editions.",
      ar: "جدار فحمي (#2B2B2A) وبطاقات ورقية (#EDEBE6) ووردي فلوري (#F24998) مع رسم حيّ.",
    },
    craftNote: {
      fa: "بوم نقاشی زندهٔ Canvas با رنگ فلوئو #F24998 + گالری استیکری کج",
      en: "Interactive Fluo Brush Canvas #F24998 + Tilted Paper Sticker Gallery",
      ar: "كانفاس رسم فلوري تفاعلي #F24998 + معرض بطاقات ملصقة",
    },
    paletteAccent: "#f24998",
    paletteBg: "#2b2b2a",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#2b2b2a]/92 border-white/14 text-white",
    navActive: "bg-[#f24998] text-[#1a1a1a]",
    navAccentBtn: "border-[#f24998] bg-[#f24998] text-[#1a1a1a] hover:bg-[#edebe6]",
  },
  "cherry-defense": {
    slug: "cherry-defense",
    romanIndex: "CI",
    sourceTag: {
      fa: "اوکراین · Awwwards HM · سامانه هوافضایی HUD تاکتیکی",
      en: "Ukraine · Awwwards HM · Tactical Aerospace HUD",
      ar: "أوكرانيا · Awwwards HM · منظومة جوية تكتيكية HUD",
    },
    brand: { fa: "والکیری اسکای", en: "Valkyrie Sky", ar: "فالكيري سكاي" },
    discipline: {
      fa: "فناوری هوافضا و پهپاد رهگیر · شبکهٔ 0px و رادار ۳D",
      en: "Next-Gen Aerospace & UAV · Zero-Radius Tactical HUD",
      ar: "تكنولوجيا الطيران والمسيّرات · واجهة HUD بزاوية حادة",
    },
    title: {
      fa: "سیاهِ مطلق صنعتی با گوشه‌های پخ‌خوردهٔ سرخ، رادار سه‌بعدی Three.js و تله‌متری زنده",
      en: "Pure tactical black with chamfered crimson CTAs, live Three.js UAV radar & HUD board",
      ar: "أسود تكتيكي خالص مع أزرار قرمزية مشطوفة ورادار Three.js حي ولوحة قياسات",
    },
    summary: {
      fa: "سیاه خالص (#000000)، کارت‌های بدون انحنا (`0px`)، دکمه‌های پخ‌خوردهٔ سرخ آلبالویی (#E63946) و تله‌متری سبز HUD (#92FB85) کنار مدل سه‌بعدی پهپاد رهگیر و رادار زنده.",
      en: "Zero-radius pure black (#000000) modular engineering, chamfered crimson (#E63946) actions, and tactical green HUD readouts (#92FB85) anchoring a live Three.js interceptor wireframe & radar.",
      ar: "أسود صناعي خالص (#000000) وأزرار مشطوفة قرمزية ورادار Three.js ثلاثي الأبعاد.",
    },
    craftNote: {
      fa: "پهپاد و رادار زندهٔ Three.js · گوشه‌های 0px + دکمه پخ‌خورده #E63946",
      en: "Live Three.js UAV Wireframe & Radar · 0px Grid + Chamfered #E63946",
      ar: "مسيّرة ورادار Three.js حيّ · شبكة حادة 0px وتله‌متری HUD",
    },
    paletteAccent: "#e63946",
    paletteBg: "#000000",
    isLight: false,
    typography: "tech",
    navSurface: "bg-black/92 border-[#323232] text-white",
    navActive: "bg-[#e63946] text-white",
    navAccentBtn: "border-[#e63946] bg-[#e63946] text-white hover:bg-white hover:text-black",
  },
  "nine-lanterns": {
    slug: "nine-lanterns",
    romanIndex: "CII",
    sourceTag: {
      fa: "لهستان · Awwwards HM · برج سنگی و ۹ فانوس ۳D",
      en: "Poland · Awwwards HM · 3D Spire & Nine Lanterns",
      ar: "بولندا · Awwwards HM · برج حجري و٩ فوانيس ٣D",
    },
    brand: { fa: "نه فانوس", en: "Nine Lanterns", ar: "الفوانيس التسعة" },
    discipline: {
      fa: "دیورامای گوتیک تعاملی · چرخش مارپیچی دوربین در Three.js",
      en: "Gothic WebGL Diorama · Spiral-Orbit Lantern Spire",
      ar: "ديوراما قوطية WebGL · دوران حلزوني حول ٩ فوانيس",
    },
    title: {
      fa: "منارهٔ سنگی مه‌آلود با ۹ فانوس آتشین معلق و پرواز مارپیچی دوربین در Three.js",
      en: "Smoky obsidian stone spire orbited by 9 glowing ember lanterns in volumetric Three.js fog",
      ar: "برج حجري ضبابي تحوم حوله ٩ فوانيس متوهجة مع حركة كاميرا حلزونية في Three.js",
    },
    summary: {
      fa: "شب دودی (#0C0F0E)، سنگ خزه‌گرفته (#1E2421) و نور کهربایی فانوس‌ها (#FF8C2B)؛ روی هر یک از ۹ فانوس کلیک کنید تا دوربین سه‌بعدی دور برج بچرخد و فصل داستانی و صدای محیط را فعال کند.",
      en: "Smoky night (#0C0F0E), mossy basalt spire (#1E2421), and ember glow (#FF8C2B)—click any of the 9 floating lanterns to orbit the Three.js camera, unlock its chapter, and trigger ambient Web Audio.",
      ar: "ليل دخاني (#0C0F0E) وفوانيس كهرمانية متوهجة (#FF8C2B) مع ٩ فصول تفاعلية وصوت محيطي.",
    },
    craftNote: {
      fa: "صحنهٔ کامل ۳D برج و ۹ فانوس + پرواز دوربین + صوت محیطی Web Audio",
      en: "Full Three.js Spire & 9 Ember Lanterns + Camera Orbit + Web Audio",
      ar: "مشهد Three.js كامل لبرج و٩ فوانيس متوهجة + صوت محيطي",
    },
    paletteAccent: "#ff8c2b",
    paletteBg: "#0c0f0e",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#0c0f0e]/86 border-[#ff8c2b]/22 text-[#f2efe9]",
    navActive: "bg-[#ff8c2b] text-[#0c0f0e]",
    navAccentBtn: "border-[#ff8c2b]/55 bg-[#ff8c2b] text-[#0c0f0e] hover:bg-[#ffe29a]",
  },
  "velvet-stage": {
    slug: "velvet-stage",
    romanIndex: "CIII",
    sourceTag: {
      fa: "رومانی · Awwwards HM · زین موسیقی آلترناتیو و گاوصندوق مخفی",
      en: "Romania · Awwwards HM · Alt-Rock Zine & Secret Vault",
      ar: "رومانيا · Awwwards HM · مجلة موسيقى وخزنة سرية",
    },
    brand: { fa: "استیج نوکتورْن", en: "Nocturne Stage", ar: "مسرح نوكتورن" },
    discipline: {
      fa: "پورتال هنرمند موسیقی · صفحهٔ وینیل Side A/B و قفل نگه‌داشتنی",
      en: "Alt-Rock Artist Portal · Side A/B Vinyl & Hold-to-Unlock",
      ar: "بوابة فنان موسيقي · أسطوانة Side A/B وخزنة بالضغط المطوّل",
    },
    title: {
      fa: "صحنهٔ تک‌رنگ کنسرت با جزئیات سرخ استیج، کشوی وینیل Side A/B و خزانهٔ مخفی پشت‌صحنه",
      en: "Monochrome concert zine with crimson accents, Side A/B vinyl drawer & hold-to-unlock vault",
      ar: "أجواء حفلات أحادية اللون بلمسات قرمزية وخزنة صور كواليس تُفتح بالضغط المطوّل",
    },
    summary: {
      fa: "سیاه استیج (#0B090A)، عاج کاغذی (#F2EFEA) و سرخ تند (#D92B2B)؛ شامل جدول تور، ریل مرچندایز افقی، پخش پیش‌نمایش آکورد Web Audio و دکمهٔ «نگه دارید تا باز شود» برای نمایش پلارویدهای محرمانه.",
      en: "Stage-black (#0B090A), warm parchment (#F2EFEA), and stage crimson (#D92B2B) uniting a Side A/B vinyl deck, playable synth chords, tour ledger, merch rail, and a real Hold-to-Unlock backstage vault.",
      ar: "أسود المسرح (#0B090A) وقرمزي جريء (#D92B2B) مع خزنة كواليس تفتح بالضغط المستمر.",
    },
    craftNote: {
      fa: "مکانیزم Hold-to-Unlock واقعی + کشوی Side A/B + پخش Web Audio",
      en: "Real Hold-to-Unlock Clip-Path Vault + Side A/B Vinyl + Web Audio",
      ar: "خزنة ضغط مطوّل حقيقية + مشغّل Side A/B + صوت Web Audio",
    },
    paletteAccent: "#d92b2b",
    paletteBg: "#0b090a",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#0b090a]/90 border-[#d92b2b]/28 text-[#f2efea]",
    navActive: "bg-[#d92b2b] text-white",
    navAccentBtn: "border-[#d92b2b] bg-[#d92b2b] text-white hover:bg-[#f2efea] hover:text-[#0b090a]",
  },
  "ascii-codex": {
    slug: "ascii-codex",
    romanIndex: "CIV",
    sourceTag: {
      fa: "اوکراین · Awwwards HM · دفترچهٔ شیدر ASCII زنده",
      en: "Ukraine · Awwwards HM · Live ASCII Shader Notebook",
      ar: "أوكرانيا · Awwwards HM · دفتر مظلّل ASCII حيّ",
    },
    brand: { fa: "زادهٔ کد", en: "Born From Code", ar: "مولودٌ من الكود" },
    discipline: {
      fa: "پورتفولیوی مهندسی خلاق · پرترهٔ ASCII زنده و تله‌متری مونو",
      en: "Computational Editorial · Real-Time ASCII Canvas & Telemetry",
      ar: "هندسة إبداعية سويسرية · بورتريه ASCII حيّ وتله‌متري",
    },
    title: {
      fa: "دفترچهٔ نقطه‌چین سفید با تیتر سریف کلاسیک و پرترهٔ زندهٔ کاراکترهای ASCII واکنش‌پذیر",
      en: "White dot-matrix notebook pairing classic editorial serif with a live ASCII-shader canvas",
      ar: "دفتر شبكي أبيض يمزج خطوط Serif الكلاسيكية ببورتريه ASCII حيّ يتفاعل مع المؤشر",
    },
    summary: {
      fa: "بوم سفید نقطه‌چین (#FCFCFC)، جوهر سیاه (#0A0A0A) و درخشش زمردی (#2E7D4B)؛ موتور زندهٔ رندر ASCII در Canvas که با حرکت ماوس می‌تپد و آرشیو پروژه‌هایی که روی هاور از بیت‌مپ ASCII به رنگ کامل تبدیل می‌شوند.",
      en: "Paper-white dot-matrix grid (#FCFCFC), crisp ink (#0A0A0A), and emerald pixel glint (#2E7D4B) powered by an interactive live ASCII-shader portrait and hover-to-reveal ASCII→Color archive cards.",
      ar: "شبكة نقطية بيضاء (#FCFCFC) مع محرّك ASCII حيّ وبطاقات أرشيف تتحوّل للألوان عند التمرير.",
    },
    craftNote: {
      fa: "شیدر زندهٔ ASCII در Canvas + تبدیل هاور ASCII→Color + تله‌متری SYS",
      en: "Live Interactive ASCII Portrait Canvas + Hover ASCII→Color Archive",
      ar: "محرّك بورتريه ASCII حيّ + تحوّل البطاقات من ASCII إلى ألوان",
    },
    paletteAccent: "#2e7d4b",
    paletteBg: "#fcfcfc",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#fcfcfc]/94 border-[#0a0a0a]/16 text-[#0a0a0a]",
    navActive: "bg-[#0a0a0a] text-[#fcfcfc]",
    navAccentBtn: "border-[#0a0a0a] bg-[#0a0a0a] text-[#fcfcfc] hover:bg-[#2e7d4b] hover:border-[#2e7d4b]",
  },
};

export const EASTERN_SLUGS: EasternSlug[] = [
  "swiss-baseline",
  "arbor-residence",
  "aevion-lidar",
  "bambuk-world",
  "melon-shader",
  "running-gallery",
  "cherry-defense",
  "nine-lanterns",
  "velvet-stage",
  "ascii-codex",
];
