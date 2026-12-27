export type EasternWave2Slug =
  | "hamol-orbital"
  | "awake-kinetic"
  | "chladni-acoustics"
  | "mailstrike-ai"
  | "dope-brutalist"
  | "uixmat-signal"
  | "adventza-calendar"
  | "pixel-meadow"
  | "fusio-cryo"
  | "richard-house";

export interface EasternWave2MetaEntry {
  slug: EasternWave2Slug;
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

export const EASTERN_WAVE2_EDITIONS: Record<EasternWave2Slug, EasternWave2MetaEntry> = {
  "hamol-orbital": {
    slug: "hamol-orbital",
    romanIndex: "CV",
    sourceTag: {
      fa: "اسلواکی · Awwwards HM · کلکسیون مداری سه‌بعدی فضا",
      en: "Slovakia · Awwwards HM · 3D Deep-Space Orbital Studio",
      ar: "سلوفاكيا · Awwwards HM · استوديو مداري ثلاثي الأبعاد",
    },
    brand: { fa: "همول اوربیتال", en: "Hamol Orbital", ar: "هامول أوربيتال" },
    discipline: {
      fa: "استودیوی وب و نرم‌افزار · منظومهٔ ۵ گرهٔ فضایی Three.js",
      en: "Custom Web & Software · 5-Node Orbital 3D Collection",
      ar: "تصميم الويب والبرمجيات · مجموعة مدارية Three.js",
    },
    title: {
      fa: "فضای تیرهٔ #0B0D10 با ۵ گرهٔ مداری تعاملی Three.js، مختصات جهانی و تعرفه‌های شفاف",
      en: "Deep-space obsidian (#0B0D10) hosting a draggable 5-node 3D orbital carousel & global coordinates",
      ar: "فضاء عميق (#0B0D10) يحتضن ٥ عقد مدارية تفاعلية عبر Three.js وإحداثيات عالمية",
    },
    summary: {
      fa: "الهام‌گرفته از Hamol Studio اسلواکی؛ چرخش سه‌بعدی کلکسیون پروژه‌های فضایی (`01 / 05`)، امتیازهای داوری و پلن‌های شفاف طراحی و توسعه.",
      en: "Inspired by Slovakia's Hamol Studio Honorable Mention: interactive 3D orbital carousel (01/05), global city coordinates, award scorecards (8.01), and transparent service tiers.",
      ar: "مستوحى من استوديو Hamol السلوفاكي مع عرض مداري ٣D وبطاقات جوائز وباقات شفافة.",
    },
    craftNote: {
      fa: "کلکسیون مداری ۵گره‌ای Three.js + ناوبری شیشه‌ای + امتیاز 8.01",
      en: "5-Node Three.js Orbital Carousel + Frosted Pill Nav + Scorecards",
      ar: "منظومة مدارية Three.js من ٥ عقد + بطاقات جوائز",
    },
    paletteAccent: "#38bdf8",
    paletteBg: "#0b0d10",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#0b0d10]/88 border-white/15 text-white",
    navActive: "bg-white text-[#0b0d10]",
    navAccentBtn: "border-white bg-white text-[#0b0d10] hover:bg-[#38bdf8] hover:border-[#38bdf8]",
  },
  "awake-kinetic": {
    slug: "awake-kinetic",
    romanIndex: "CVI",
    sourceTag: {
      fa: "لهستان · Awwwards HM · تایپوگرافی کینتیک و خطوط بزیه",
      en: "Poland · Awwwards HM · Neo-Swiss Syne & Bezier Canvas",
      ar: "بولندا · Awwwards HM · تيبوغرافيا حركية وخطوط بيزييه",
    },
    brand: { fa: "اِوِیک کینتیک", en: "Awake Kinetic", ar: "أويك كينتيك" },
    discipline: {
      fa: "استودیوی دیجیتال ورشو · هندسهٔ بزیه زنده و انتخابگر نیاز",
      en: "Warsaw Digital Studio · Live Bezier Geometry & Scope Builder",
      ar: "استوديو وارسو الرقمي · هندسة بيزييه حية ومخصّص نطاق العمل",
    },
    title: {
      fa: "سفیدِ سردِ سوئیسی (#F2F2F3) با تیتر پهن Syne، ساعت ورشو و بوم خطوط هندسی بزیه",
      en: "Cool off-white (#F2F2F3) anchored by oversized Syne type, Warsaw clock & live Bezier canvas",
      ar: "أبيض سويسري بارد (#F2F2F3) بعناوين Syne ضخمة وكانفاس خطوط هندسية حيّة",
    },
    summary: {
      fa: "الهام‌گرفته از Awake Agency ورشو؛ خطوط هندسی بزیه واکنش‌پذیر به ماوس پشت مانیفست، فهرست خدمات ۰۱ تا ۰۴ و سازندهٔ تعاملی بریف «من نیاز دارم به...».",
      en: "Inspired by Warsaw's Awake Agency HM: live interactive Bezier construction curves behind bold Syne statements, 01–04 service accordion, and interactive project-scope selector.",
      ar: "مستوحى من Awake Agency في وارسو مع منحنيات بيزييه تفاعلية ومخصّص احتياجات المشروع.",
    },
    craftNote: {
      fa: "کانواس خطوط بزیه واکنش‌پذیر + تایپ Syne + بریف‌ساز تعاملی",
      en: "Reactive Bezier Construction Canvas + Syne Display + Scope Picker",
      ar: "كانفاس خطوط بيزييه متفاعلة + تيبوغرافيا Syne + مخصّص بريف",
    },
    paletteAccent: "#14161a",
    paletteBg: "#f2f2f3",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#f2f2f3]/94 border-[#14161a]/14 text-[#14161a]",
    navActive: "bg-[#14161a] text-white",
    navAccentBtn: "border-[#14161a] bg-[#14161a] text-white hover:bg-transparent hover:text-[#14161a]",
  },
  "chladni-acoustics": {
    slug: "chladni-acoustics",
    romanIndex: "CVII",
    sourceTag: {
      fa: "بلغارستان · Awwwards HM · فیزیک امواج ایستاده کلادنی",
      en: "Bulgaria · Awwwards HM · Chladni Standing-Wave Physics",
      ar: "بلغاريا · Awwwards HM · فيزياء أنماط كلادني الصوتية",
    },
    brand: { fa: "هندسهٔ صوت کلادنی", en: "Chladni Resonance", ar: "هندسة صوت كلادني" },
    discipline: {
      fa: "آزمایشگاه صوت و فیزیک · ۵۰۰۰ ذره شن طلایی + سنتیسایزر Hz",
      en: "Acoustic Physics Lab · 5,000 Brass Particles & Web Audio",
      ar: "مختبر فيزياء الصوت · ٥٠٠٠ ذرة رمل ذهبية ومولّد تردد حي",
    },
    title: {
      fa: "صفحهٔ رزونانس فلزی با ۵۰۰۰ ذرهٔ شن طلایی و سنتیسایزر واقعی فرکانس‌های (m, n)",
      en: "Obsidian resonance plate driving 5,000 brass sand particles via real Chladni equations & Web Audio",
      ar: "لوح رنين معدني يحرّك ٥٠٠٠ ذرة ذهبية بمعادلات كلادني الحقيقية ومولّد Web Audio",
    },
    summary: {
      fa: "الهام‌گرفته از Chladni بلغارستان؛ پالت تاریک موزه‌ای (#07070A) و طلای برنجی (#C9A44C) با اسلایدرهای زندهٔ مد فرکانسی (m, n) و صدای سینوسی واقعی.",
      en: "Inspired by Bulgaria's Chladni HM: museum obsidian (#07070A) and brushed brass (#C9A44C) running real Chladni standing-wave physics across 5,000 particles with live Web Audio synthesis.",
      ar: "مستوحى من تجربة كلادني البلغارية بلوحة برونزية داكنة ومعادلات أمواج مستقرة حيّة.",
    },
    craftNote: {
      fa: "موتور فیزیک کلادنی ۵۰۰۰ ذره‌ای + اسلایدر (m, n) + سنتیسایزر Web Audio",
      en: "Real 5,000-Particle Chladni Physics + (m, n) Dials + Web Audio",
      ar: "محرّك فيزياء كلادني ٥٠٠٠ ذرة + تحكّم بالتردد + صوت Web Audio",
    },
    paletteAccent: "#c9a44c",
    paletteBg: "#07070a",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#07070a]/90 border-[#c9a44c]/25 text-[#f2ede4]",
    navActive: "bg-[#c9a44c] text-[#07070a]",
    navAccentBtn: "border-[#c9a44c] bg-[#c9a44c] text-[#07070a] hover:bg-[#f2ede4]",
  },
  "mailstrike-ai": {
    slug: "mailstrike-ai",
    romanIndex: "CVIII",
    sourceTag: {
      fa: "لهستان · Awwwards Dec 2026 · SaaS هوش مصنوعی و توروس ۳D",
      en: "Poland · Awwwards Dec 2026 · Agentic AI SaaS & 3D Torus",
      ar: "بولندا · Awwwards Dec 2026 · SaaS ذكي وحلقة ٣D مضيئة",
    },
    brand: { fa: "مِیل‌استرایک", en: "MailStrike Core", ar: "ميل سترايك" },
    discipline: {
      fa: "پلتفرم تحویل ایمیل AI · توروس ذرات نعنایی Three.js و شبیه‌ساز اینباکس",
      en: "Agentic AI Deliverability · Mint 3D Torus & Inbox Lab",
      ar: "منصة تسليم بريد بالذكاء الاصطناعي · حلقة ذرات Three.js ومحاكي صندوق الوارد",
    },
    title: {
      fa: "هیروی تاریک با توروس ذرات نعنایی (#5BE39A) و گذار معماری به بدنهٔ سفید B2B",
      en: "Midnight-to-emerald hero with glowing mint 3D torus morphing into crisp white B2B proof",
      ar: "واجهة ليلية بحلقة ذرات نعناعية (#5BE39A) تنتقل بسلاسة لقسم B2B أبيض نقي",
    },
    summary: {
      fa: "الهام‌گرفته از MailStrike لهستان؛ ترکیب توروس ذرات درخشان Three.js با شبیه‌ساز زندهٔ نرخ ورود به Primary Inbox و امتیاز Trustpilot 5.0.",
      en: "Inspired by Poland's MailStrike launch: glowing electric-mint (#5BE39A) Three.js particle torus flowing into a Stripe-clean white SaaS band with a live Primary Inbox simulator.",
      ar: "مستوحى من MailStrike البولندية بحلقة ذرات نعناعية Three.js ومحاكي حي لصندوق الوارد.",
    },
    craftNote: {
      fa: "توروس ذرات نعنایی #5BE39A در Three.js + شبیه‌ساز زندهٔ Inbox AI",
      en: "Glowing Mint Three.js Particle Torus + Live AI Inbox Simulator",
      ar: "حلقة ذرات نعناعية Three.js + محاكي وصول البريد بالذكاء الاصطناعي",
    },
    paletteAccent: "#5be39a",
    paletteBg: "#04101f",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#04101f]/90 border-[#5be39a]/24 text-white",
    navActive: "bg-[#5be39a] text-[#04101f]",
    navAccentBtn: "border-[#5be39a] bg-[#5be39a] text-[#04101f] hover:bg-white",
  },
  "dope-brutalist": {
    slug: "dope-brutalist",
    romanIndex: "CIX",
    sourceTag: {
      fa: "اوکراین · Awwwards Dec 2026 · بروتالیسم بلوک‌رنگی و ترنزیشن موزاییک",
      en: "Ukraine · Awwwards Dec 2026 · Color-Block Neo-Brutalism",
      ar: "أوكرانيا · Awwwards Dec 2026 · بروتالية الكتل اللونية",
    },
    brand: { fa: "دوپ کالکتیو", en: "Dope Collective", ar: "دوب كولكتيف" },
    discipline: {
      fa: "استودیوی پوستر و هویت جسورانه · پالت آبی، سبز جنگلی و بنفش مات",
      en: "Bold Brutalist Studio · Saturated Blocks & Mosaic Wipe",
      ar: "استوديو بروتالي جريء · كتل لونية مشبعة وانتقال فسيفسائي",
    },
    title: {
      fa: "بلوک‌های رنگی اشباع (#5F88C4، #063218، #9C7B88) با ترنزیشن موزاییک و افکت صوتی",
      en: "Loud color-blocked brutalist bands (#5F88C4 / #063218 / #9C7B88) with pixel-wipe transitions",
      ar: "كتل لونية جريئة (#5F88C4 و #063218 و #9C7B88) مع انتقال فسيفسائي وصوت تفاعلي",
    },
    summary: {
      fa: "الهام‌گرفته از DOPE DEZ DEALEURS اوکراین؛ تایپوگرافی شکستهٔ نمایشی، سوئیچ زندهٔ پالت بلوک‌رنگی با افکت موزاییک Canvas و صداگذاری تعاملی.",
      en: "Inspired by Ukraine's D—D2 agency: bold fractured display headlines, interactive pixel-mosaic block transitions, sound toggle, and fearless full-bleed color inversions.",
      ar: "مستوحى من وكالة D—D2 الأوكرانية بعناوين جريئة وقلب فوري للألوان عبر انتقال فسيفسائي.",
    },
    craftNote: {
      fa: "بروتالیسم بلوک‌رنگی + ترنزیشن موزاییک زنده Canvas + سوییچ صوتی",
      en: "Saturated Color-Block Brutalism + Canvas Mosaic Wipe + Audio",
      ar: "بروتالية كتل لونية مشبعة + انتقال فسيفسائي Canvas + صوت",
    },
    paletteAccent: "#5f88c4",
    paletteBg: "#063218",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#111111]/92 border-white/18 text-[#f5f5f5]",
    navActive: "bg-[#5f88c4] text-[#063218]",
    navAccentBtn: "border-[#5f88c4] bg-[#5f88c4] text-[#063218] hover:bg-[#f5f5f5]",
  },
  "uixmat-signal": {
    slug: "uixmat-signal",
    romanIndex: "CX",
    sourceTag: {
      fa: "بلغارستان · Awwwards Dec 2026 · آزمایشگاه ذرات فضایی و ۳ ایستگاه",
      en: "Bulgaria · Awwwards Dec 2026 · Cosmic Particle Morph Lab",
      ar: "بلغاريا · Awwwards Dec 2026 · مختبر تحوّل الذرات الفضائية",
    },
    brand: { fa: "سیگنال لب", en: "Signal Lab", ar: "سيغنال لاب" },
    discipline: {
      fa: "مهندسی طراحی فضایی · مورف ۳۰۰۰ ذره در Three.js بین ۳ ایستگاه",
      en: "Spatial Design Engineering · 3,000-Particle Morph Stations",
      ar: "هندسة تصميم مكانية · تحوّل ٣٠٠٠ ذرة بين ٣ محطات فضائية",
    },
    title: {
      fa: "آسمان تاریک #0A0A0D با نشانهٔ بنفش الکتریک و مورفینگ زندهٔ ۳۰۰۰ ذره بین ۳ ایستگاه",
      en: "Obsidian starfield (#0A0A0D) with electric violet reticle morphing 3,000 particles across 3 stations",
      ar: "فضاء أسود (#0A0A0D) ومؤشر بنفسجي يحوّل ٣٠٠٠ ذرة بين ٣ محطات تفاعلية حياً",
    },
    summary: {
      fa: "الهام‌گرفته از uixmat بلغارستان؛ مختصات رادیوتلسکوپ (`43.08° N · 25.62° E`)، ۳ ایستگاه فضایی قابل سوئیچ (`Grid / Sphere / Vihren Peak`) و سنتیسایزر محیطی.",
      en: "Inspired by Bulgaria's uixmat portfolio: radio-telescope telemetry (43.08° N · 25.62° E), electric indigo (#7C6DFF) HUD reticles, and 3 spatial morphing stations with Web Audio.",
      ar: "مستوحى من uixmat البلغاري بإحداثيات فلكية وتحوّل حي لـ٣٠٠٠ ذرة عبر Three.js.",
    },
    craftNote: {
      fa: "موتور مورفینگ ۳۰۰۰ ذره Three.js بین ۳ ایستگاه + HUD بنفش #7C6DFF",
      en: "3,000-Particle Three.js Morph Engine + 3 Stations + Violet HUD",
      ar: "محرّك تحوّل ٣٠٠٠ ذرة Three.js بين ٣ محطات + واجهة بنفسجية",
    },
    paletteAccent: "#7c6dff",
    paletteBg: "#0a0a0d",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#0a0a0d]/90 border-[#7c6dff]/28 text-[#f3f3f5]",
    navActive: "bg-[#7c6dff] text-white",
    navAccentBtn: "border-[#7c6dff] bg-[#7c6dff] text-white hover:bg-white hover:text-[#0a0a0d]",
  },
  "adventza-calendar": {
    slug: "adventza-calendar",
    romanIndex: "CXI",
    sourceTag: {
      fa: "جمهوری چک · Awwwards Dec 2026 · تقویم چاپی لوکس ۲۴ درِ تعاملی",
      en: "Czech Republic · Awwwards Dec 2026 · 24-Door Print Advent",
      ar: "التشيك · Awwwards Dec 2026 · تقويم طباعي فاخر بـ٢٤ باباً",
    },
    brand: { fa: "تقویمِ ۲۴ هدیه", en: "Atelier Advent 24", ar: "تقويم الهدايا ٢٤" },
    discipline: {
      fa: "کمپین چاپی لوکس طراحان · ۲۴ درِ چرخشی سه‌بعدی با زرشکی و طلا",
      en: "Luxury Print Campaign · Interactive 24-Door 3D Flip Calendar",
      ar: "حملة طباعية فاخرة · تقويم تفاعلي من ٢٤ باباً ثلاثي الأبعاد",
    },
    title: {
      fa: "حاشیهٔ بافتنی زرشکی (#6A0400)، کارت بلیتی کرم (#F5EFEA) و ۲۴ درِ بازشوندهٔ هدایای طراحی",
      en: "Deep crimson knit frame (#6A0400), notched parchment ticket (#F5EFEA) & 24 interactive flip doors",
      ar: "إطار قرمزي محبوك (#6A0400) وبطاقة عاجية مع ٢٤ باب هدايا يُفتح تفاعلياً",
    },
    summary: {
      fa: "الهام‌گرفته از Adventza چک؛ هر ۲۴ درِ تقویم (۰۱ تا ۲۴) با چرخش سه‌بعدی باز می‌شوند و یک دارایی ارزشمند طراحی را همراه با دکمهٔ «باز کردن همه» نمایش می‌دهند.",
      en: "Inspired by Czechia's Adventza: rich burgundy (#6A0400) and brushed gold (#D4AF37) framing 24 tactile flip-open calendar doors revealing curated design gifts plus unlock-all control.",
      ar: "مستوحى من Adventza التشيكية؛ ٢٤ باباً قابلاً للفتح ثلاثي الأبعاد مع ذهب مطفي وقرمزي عميق.",
    },
    craftNote: {
      fa: "۲۴ درِ تقویم تعاملی سه‌بعدی + قاب زرشکی #6A0400 و طلای #D4AF37",
      en: "Interactive 24-Door 3D Flip Calendar · #6A0400 / #F5EFEA / #D4AF37",
      ar: "تقويم تفاعلي من ٢٤ باباً ثلاثي الأبعاد · قرمزي وذهبي",
    },
    paletteAccent: "#d4af37",
    paletteBg: "#6a0400",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#6a0400]/92 border-[#d4af37]/30 text-[#f5efea]",
    navActive: "bg-[#d4af37] text-[#2a0908]",
    navAccentBtn: "border-[#d4af37] bg-[#d4af37] text-[#2a0908] hover:bg-[#f5efea]",
  },
  "pixel-meadow": {
    slug: "pixel-meadow",
    romanIndex: "CXII",
    sourceTag: {
      fa: "جمهوری چک · Awwwards Dec 2026 · دشت پیکسل‌آرت و لبهٔ شطرنجی",
      en: "Czech Republic · Awwwards Dec 2026 · Pixel-Art Meadow",
      ar: "التشيك · Awwwards Dec 2026 · مرج بيكسل آرت وحافة متدرجة",
    },
    brand: { fa: "پراگ پیکسل", en: "Prague Pixel", ar: "براغ بيكسل" },
    discipline: {
      fa: "پورتفولیوی سازندهٔ مستقل · دشت کوهستانی پیکسل‌آرت زنده در Canvas",
      en: "Indie Maker Portfolio · Live 16-Bit Pixel Alpine Canvas",
      ar: "معرض مطوّر مستقل · مرج جبلي بيكسل آرت حيّ على Canvas",
    },
    title: {
      fa: "آسمان آبی پیکسل‌آرت (#8CC8F5) با آبشار زنده، گذار شطرنجی و بدنهٔ کرم کاغذی",
      en: "Sky-blue (#8CC8F5) animated 16-bit pixel alpine meadow with dithered transition into cream proof",
      ar: "سماء زرقاء (#8CC8F5) بمرج بيكسل آرت متحرك وشلال وحافة شطرنجية نحو العاجي",
    },
    summary: {
      fa: "الهام‌گرفته از Tadeas Jalovec پراگ؛ صحنهٔ زندهٔ پیکسل‌آرت کوه، ابر و آبشار با تغییر شب/روز، دکمه‌های سبز خزه‌ای (#6B8E3D) و معرفی اپلیکیشن‌های درآمدزا.",
      en: "Inspired by Prague's Tadeas Jalovec: animated HTML5 Canvas pixel-art waterfall & peaks, checkerboard dither edge, moss-olive CTAs (#6B8E3D), and indie app revenue cards.",
      ar: "مستوحى من Tadeas Jalovec في براغ بمشهد بيكسل آرت حيّ وزر أخضر طحلبي (#6B8E3D).",
    },
    craftNote: {
      fa: "دشت پیکسل‌آرت زنده در Canvas + گذار شطرنجی + سوئیچ روز و غروب",
      en: "Live 16-Bit Pixel-Art Meadow Canvas + Dither Edge + Sky Toggle",
      ar: "مرج بيكسل آرت حيّ على Canvas + حافة شطرنجية + تبديل السماء",
    },
    paletteAccent: "#6b8e3d",
    paletteBg: "#8cc8f5",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#f2efe6]/94 border-[#1b2028]/20 text-[#1b2028]",
    navActive: "bg-[#6b8e3d] text-white",
    navAccentBtn: "border-[#6b8e3d] bg-[#6b8e3d] text-white hover:bg-[#1b2028] hover:border-[#1b2028]",
  },
  "fusio-cryo": {
    slug: "fusio-cryo",
    romanIndex: "CXIII",
    sourceTag: {
      fa: "کرواسی · Awwwards Dec 2026 · نمایش سخت‌افزار برودتی ۳D",
      en: "Croatia · Awwwards Dec 2026 · 3D Industrial Cryo Hardware",
      ar: "كرواتيا · Awwwards Dec 2026 · عرض أجهزة تبريد ثلاثية الأبعاد",
    },
    brand: { fa: "فوزیو کرایو°", en: "Fusio Cryo°", ar: "فوزيو كرايو°" },
    discipline: {
      fa: "سخت‌افزار برودتی صنعتی · مدل ۳D بازشونده با ترموستات قرمز -12.5°C",
      en: "Commercial Cryo Hardware · Animated 3D Door & LED Dial",
      ar: "أجهزة تبريد صناعية · باب Three.js متحرك وترموستات LED أحمر",
    },
    title: {
      fa: "استیج مشکی صنعتی با دستگاه برودتی Three.js، درب بازشونده، فن یخی و ترموستات -12.5°C",
      en: "Pure black hardware stage with animated Three.js cryo cabinet door, icy fan & -12.5°C LED dial",
      ar: "منصة سوداء صناعية مع خزانة تبريد Three.js بباب يفتح ومروحة جليدية وشاشة -12.5°C",
    },
    summary: {
      fa: "الهام‌گرفته از FUSIO® کرواسی (و بهینه‌شده برای دسکتاپ و موبایل بدون محدودیت صفحه)؛ باز و بسته کردن زندهٔ درب استیل، تنظیم دما از -18°C تا +4°C و فن چرخان آبی یخی.",
      en: "Inspired by Croatia's FUSIO®—upgraded to work flawlessly on mobile & desktop: interactive Three.js cabinet door swing, spinning cyan cryo fan, and live -18.5°C to +4.0°C red LED thermostat.",
      ar: "مستوحى من FUSIO الكرواتية ومتوافق مع الجوال والحاسوب مع فتح الباب وضبط الحرارة حياً.",
    },
    craftNote: {
      fa: "مدل ۳D Three.js با درب بازشونده + فن یخی + ترموستات زنده #F03628",
      en: "Three.js 3D Cryo Unit + Door Swing + Live -18°C/+4°C LED Dial",
      ar: "وحدة تبريد Three.js ثلاثية الأبعاد + فتح الباب + ترموستات حي",
    },
    paletteAccent: "#f03628",
    paletteBg: "#000000",
    isLight: false,
    typography: "tech",
    navSurface: "bg-black/92 border-white/14 text-white",
    navActive: "bg-[#f03628] text-white",
    navAccentBtn: "border-[#f03628] bg-[#f03628] text-white hover:bg-white hover:text-black",
  },
  "richard-house": {
    slug: "richard-house",
    romanIndex: "CXIV",
    sourceTag: {
      fa: "مجارستان · Awwwards Nov 2026 · هالهٔ ذرات آبی و خانهٔ مشتریان",
      en: "Hungary · Awwwards Nov 2026 · Particle Halo & Client House",
      ar: "المجر · Awwwards Nov 2026 · هالة ذرات زرقاء ومنزل العملاء",
    },
    brand: { fa: "عمارتِ کد", en: "Atelier Puszta", ar: "قصرُ الكود" },
    discipline: {
      fa: "مشاور UX و هوش مصنوعی · حلقهٔ ذرات Three.js و نقشهٔ ۱۲ اتاق مشتری",
      en: "UX & AI Consultancy · 3D Particle Halo & 12-Room House",
      ar: "استشارات UX والذكاء الاصطناعي · هالة ذرات Three.js و١٢ غرفة عملاء",
    },
    title: {
      fa: "شبِ اسلیت #020617 با هالهٔ چرخان ذرات آبی–نیلی، تاج ۵ ستاره و «خانهٔ ۱۲ اتاق مشتریان»",
      en: "Midnight slate (#020617) with a rotating cyan-indigo particle halo & interactive 12-room client house",
      ar: "أزرق ليلي (#020617) بهالة ذرات سماوية دوّارة وخريطة منزل العملاء من ١٢ غرفة",
    },
    summary: {
      fa: "الهام‌گرفته از Richárd Puszta مجارستان؛ هالهٔ ذرات چرخان Three.js، پورتال سینمایی فیلم معرفی و استعارهٔ تعاملی «خانهٔ مشتریان» که اتاق دوازدهم آن برای پروژهٔ شما خالی است.",
      en: "Inspired by Hungary's Richárd Puszta: rotating Three.js sky-cyan/indigo particle halo, 5-star award laurel, cinematic introduction portal, and interactive 12-room client house.",
      ar: "مستوحى من Richárd Puszta المجري مع هالة ذرات Three.js ومنزل عملاء تفاعلي بـ١٢ غرفة.",
    },
    craftNote: {
      fa: "هالهٔ ذرات سه‌بعدی Three.js + پورتال فیلم + خانهٔ تعاملی ۱۲ اتاق",
      en: "Rotating Three.js Particle Halo + Film Portal + 12-Room House",
      ar: "هالة ذرات Three.js دوّارة + بوابة فيلم + منزل تفاعلي بـ١٢ غرفة",
    },
    paletteAccent: "#38bdf8",
    paletteBg: "#020617",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#020617]/90 border-[#38bdf8]/24 text-white",
    navActive: "bg-[#38bdf8] text-[#020617]",
    navAccentBtn: "border-[#38bdf8] bg-[#38bdf8] text-[#020617] hover:bg-[#6366f1] hover:text-white",
  },
};

export const EASTERN_WAVE2_SLUGS: EasternWave2Slug[] = [
  "hamol-orbital",
  "awake-kinetic",
  "chladni-acoustics",
  "mailstrike-ai",
  "dope-brutalist",
  "uixmat-signal",
  "adventza-calendar",
  "pixel-meadow",
  "fusio-cryo",
  "richard-house",
];
