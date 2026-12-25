export type InspiredEditionSlug =
  | "kivo-bento"
  | "helvetik-swiss"
  | "sable-noir"
  | "neopop-studio"
  | "vanta-pay"
  | "solstice-escape"
  | "forma-grid"
  | "onda-vinyl"
  | "calma-breath"
  | "prompt-canvas";

export interface InspiredMetaEntry {
  slug: InspiredEditionSlug;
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

export const INSPIRED_EDITIONS: Record<InspiredEditionSlug, InspiredMetaEntry> = {
  "kivo-bento": {
    slug: "kivo-bento",
    romanIndex: "XXXIX",
    sourceTag: { fa: "الهام از Dribbble Dark Bento", en: "Dribbble Dark Bento", ar: "إلهام Dribbble Dark Bento" },
    brand: { fa: "کیوو AI", en: "Kivo AI", ar: "كيفو AI" },
    discipline: { fa: "بنتوگرید تاریک · SaaS و هوش مصنوعی", en: "Dark Bento Grid · AI SaaS", ar: "شبكة بنتو داكنة · SaaS وذكاء اصطناعي" },
    title: {
      fa: "داشبورد بنتو با نورافکن نشانگر و مهندسی خودکار",
      en: "Cursor-spotlight bento hub for autonomous engineering",
      ar: "لوحة بنتو تفاعلية بإضاءة المؤشر لهندسة البرمجيات",
    },
    summary: {
      fa: "چیدمان نامتقارن بنتو الهام‌گرفته از برترین شات‌های Dribbble با حاشیهٔ نورانی واکنش‌گر به ماوس، پیش‌نمایش زندهٔ ایجنت‌ها، نمودار تأخیر و محاسبه‌گر قیمت‌گذاری تیمی.",
      en: "Asymmetric bento SaaS hub inspired by trending Dribbble shots, featuring cursor-reactive border spotlight glow, live agent workbench, latency sparklines, and seat pricing slider.",
      ar: "تصميم بنتو غير متماثل مستوحى من أشهر أعمال Dribbble مع توهّج حدود يتبع المؤشر، ومحاكاة حيّة للوكلاء، ومؤشر تسعير تفاعلي.",
    },
    craftNote: {
      fa: "Spotlight Bento · نمودار زنده SVG · ماشین‌حساب پلن",
      en: "Spotlight Bento · Live SVG sparkline · Seat slider",
      ar: "توهّج المؤشر · مخطط SVG حي · حاسبة مقاعد",
    },
    paletteAccent: "#6366f1",
    paletteBg: "#07090e",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#0a0e17]/86 border-[#6366f1]/30 text-[#f4f7fb]",
    navActive: "bg-[#6366f1] text-white",
    navAccentBtn: "border-[#6366f1]/45 text-[#eef2ff] hover:bg-[#6366f1]/20",
  },
  "helvetik-swiss": {
    slug: "helvetik-swiss",
    romanIndex: "XL",
    sourceTag: { fa: "الهام از Swiss Grid & Awwwards", en: "Swiss Grid & Awwwards", ar: "إلهام Swiss Grid وAwwwards" },
    brand: { fa: "هلوتیک تایپ", en: "Helvetik Type", ar: "هلفتيك تايب" },
    discipline: { fa: "طراحی سوئیسی روشن · کارگاه فونت", en: "Light Swiss Grid · Type Foundry", ar: "شبكة سويسرية فاتحة · مسبك خطوط" },
    title: {
      fa: "شبکهٔ دقیق سوئیسی با آزمایشگر زندهٔ تایپوگرافی",
      en: "International Swiss grid with live interactive specimen",
      ar: "شبكة سويسرية دقيقة مع مختبر حيّ للخطوط والطباعة",
    },
    summary: {
      fa: "قالب روشن و ریاضی‌محور به سبک بین‌المللی سوئیس با خطوط تقسیم ۱ پیکسلی، تستر زندهٔ وزن و اندازه و فاصلهٔ حروف (سازگار با فارسی، انگلیسی و عربی) و ماتریس لایسنس.",
      en: "Stark daylight Swiss International layout with 1px structural dividers, a live interactive specimen tester (FA/EN/AR) for size, weight, and tracking, plus license tiers.",
      ar: "تخطيط سويسري نهاري صارم بخطوط تقسيم ١ بكسل، ومختبر حي للتحكم بالحجم والوزن والتباعد باللغات الثلاث مع جدول التراخيص.",
    },
    craftNote: {
      fa: "تم روشن سوئیسی · تایپ تستر زنده · بدون سایه اضافه",
      en: "Light Swiss poster · Live type tester · Hairline grid",
      ar: "نمط سويسري فاتح · مختبر خطوط حي · شبكة دقيقة",
    },
    paletteAccent: "#0044ff",
    paletteBg: "#f5f5f0",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#f5f5f0]/92 border-[#0d0d0d]/20 text-[#0d0d0d]",
    navActive: "bg-[#0044ff] text-white",
    navAccentBtn: "border-[#0d0d0d]/35 text-[#0d0d0d] hover:bg-[#0044ff] hover:text-white hover:border-[#0044ff]",
  },
  "sable-noir": {
    slug: "sable-noir",
    romanIndex: "XLI",
    sourceTag: { fa: "الهام از Editorial Quiet Luxury", en: "Editorial Quiet Luxury", ar: "إلهام Editorial Quiet Luxury" },
    brand: { fa: "سابل بوتانیکال", en: "Maison Sable", ar: "دار سابل" },
    discipline: { fa: "لوک‌بوک ادیتوریال روشن · مراقبت پوست", en: "Light Editorial · Botanical Skincare", ar: "لوک‌بوك تحريري فاتح · عناية بالبشرة" },
    title: {
      fa: "سادگیِ آرامِ گیاهی با سازندهٔ روتین روز و شب",
      en: "Quiet botanical luxury with an interactive ritual builder",
      ar: "فخامة نباتية هادئة مع منشئ روتين يومي تفاعلي",
    },
    summary: {
      fa: "ترکیب دو-ستونی ادیتوریال روی بوم روشن کتان و زیتونی تیره؛ انتخابگر زندهٔ روتین (صبح، بازسازی، شب) که مراحل، ترکیبات و جمع سبد را آنی به‌روزرسانی می‌کند.",
      en: "Warm linen-and-olive editorial split lookbook featuring a live ritual builder (Morning Glow, Barrier Repair, Night Renewal) with dynamic drawer summary and botanical index.",
      ar: "تصميم تحريري دافئ بألوان الكتان والزيتوني يضم منشئ روتين تفاعلي للصباح والمساء مع ملخص ديناميكي وفهرس مكونات طبيعية.",
    },
    craftNote: {
      fa: "ادیتوریال روشن · سازندهٔ روتین · تصویرسازی SVG گیاهی",
      en: "Warm linen editorial · Ritual drawer · Botanical SVG",
      ar: "تصميم كتان دافئ · قائمة روتين حية · رسوم نباتية",
    },
    paletteAccent: "#2f5238",
    paletteBg: "#faf8f4",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#faf8f4]/90 border-[#1f2b21]/18 text-[#1f2b21]",
    navActive: "bg-[#1f2b21] text-[#faf8f4]",
    navAccentBtn: "border-[#1f2b21]/30 text-[#1f2b21] hover:bg-[#1f2b21] hover:text-[#faf8f4]",
  },
  "neopop-studio": {
    slug: "neopop-studio",
    romanIndex: "XLII",
    sourceTag: { fa: "الهام از Dribbble Neo-Brutalism", en: "Dribbble Neo-Brutalism", ar: "إلهام Dribbble Neo-Brutalism" },
    brand: { fa: "زیپ‌دراپ استودیو", en: "ZipDrop Studio", ar: "استوديو زيب دروب" },
    discipline: { fa: "نئوبروتالیسم شاد · آژانس خلاقیت", en: "Neo-Brutalism · Creative Sprint Agency", ar: "نيوبروتاليسم · وكالة تصميم إبداعي" },
    title: {
      fa: "نئوبروتالیسم با کادرهای ضخیم و برآوردگر زندهٔ اسپرینت",
      en: "Neo-brutalist agency with tactile switches & sprint estimator",
      ar: "وكالة نيوبروتاليسم بحدود جريئة وحاسبة مشاريع حيّة",
    },
    summary: {
      fa: "رنگ زرد کاناری، سایه‌های سخت بدون بلور، نوار مارکی متحرک، سوییچ‌های لمسی مکانیکی و برآوردگر زندهٔ هزینه و زمان اسپرینت طراحی.",
      en: "Electric canary palette, crisp 2.5px ink borders, zero-blur hard drop shadows, kinetic marquee tape, tactile scope toggles, and real-time sprint budget estimator.",
      ar: "لوحة صفراء جريئة بحدود حبرية واضحة وظلال صلبة وشريط متحرك ومفاتيح تبديل لمسية لحساب تكلفة المشروع فورياً.",
    },
    craftNote: {
      fa: "نئوبروتالیسم · نوار مارکی زنده · برآوردگر اسپرینت",
      en: "Hard-shadow brutalism · Marquee tape · Live estimator",
      ar: "ظلال صلبة · شريط متحرك · حاسبة فورية",
    },
    paletteAccent: "#7c3aed",
    paletteBg: "#fffdf5",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#ffe500] border-[#0e0e0e] border-2 text-[#0e0e0e] shadow-[4px_4px_0_#0e0e0e]",
    navActive: "bg-[#0e0e0e] text-[#ffe500]",
    navAccentBtn: "border-2 border-[#0e0e0e] bg-white text-[#0e0e0e] hover:bg-[#10e59a]",
  },
  "vanta-pay": {
    slug: "vanta-pay",
    romanIndex: "XLIII",
    sourceTag: { fa: "الهام از Dribbble Fintech 2026", en: "Dribbble Fintech 2026", ar: "إلهام Dribbble Fintech 2026" },
    brand: { fa: "وانتا پِی", en: "VantaPay", ar: "فانتا باي" },
    discipline: { fa: "فین‌تک اسپلیت‌هیرو · خزانه‌داری ارزی", en: "Split-Hero Fintech · Multi-Currency", ar: "فينتك متقدم · خزينة متعددة العملات" },
    title: {
      fa: "اسپلیت‌هیرو بانکی با مبدل زندهٔ ارز و کنترل کارت",
      en: "Split-hero treasury platform with live FX & card controls",
      ar: "منصة خزينة بمحول عملات حيّ وتحكم فوري بالبطاقة",
    },
    summary: {
      fa: "مبدل زندهٔ چندارزی (USD / EUR / AED / GBP) با نمایش لحظه‌ای صرفه‌جویی نسبت به بانک سنتی، کلید فریز کردن کارت و اسنیپت API توسعه‌دهندگان.",
      en: "Balanced 50/50 split hero featuring a live multi-currency FX fee calculator, interactive virtual card freeze/limit controls, security tabs, and live API code preview.",
      ar: "واجهة منقسمة تضم محول عملات حي وحساب التوفير مقارنة بالبنوك التقليدية، مع تجميد البطاقة الافتراضية ومعاينة API.",
    },
    craftNote: {
      fa: "ماشین‌حساب زنده FX · قفل کارت · تب‌های امنیتی API",
      en: "Live FX calculator · Card freeze toggle · API snippet",
      ar: "حاسبة صرف حية · قفل البطاقة · معاينة API",
    },
    paletteAccent: "#10b981",
    paletteBg: "#080b12",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#0b101b]/88 border-[#10b981]/28 text-[#f8fafc]",
    navActive: "bg-[#10b981] text-[#04140e]",
    navAccentBtn: "border-[#10b981]/45 text-[#ecfdf5] hover:bg-[#10b981]/20",
  },
  "solstice-escape": {
    slug: "solstice-escape",
    romanIndex: "XLIV",
    sourceTag: { fa: "الهام از Travel Mood-Shift UI", en: "Travel Mood-Shift UI", ar: "إلهام Travel Mood-Shift UI" },
    brand: { fa: "سولستیس ریتریت", en: "Solstice Retreats", ar: "سولستيس للسفر" },
    discipline: { fa: "سفر و بوتیک‌هتل · تغییر رنگ هوشمند", en: "Travel & Hospitality · Mood-Shift UI", ar: "الضيافة والسفر · واجهة متغيرة المزاج" },
    title: {
      fa: "لندینگ سفر با نوار جست‌وجوی شناور و تغییر زندهٔ اتمسفر",
      en: "Cinematic travel with mood-shifting palettes & route map",
      ar: "صفحة سفر سينمائية بتغيير فوري للأجواء وخريطة مسارات",
    },
    summary: {
      fa: "با انتخاب هر مقصد (جزایر اژه، صحرای مراکش یا کوهستان آلپ) کل رنگ‌بندی صفحه، نقشهٔ توپوگرافی SVG و برنامهٔ سفر به‌طور زنده متحول می‌شود.",
      en: "Floating pill search bar and destination switcher that morphs the entire page color palette, topographic SVG route map, and curated itinerary in real time.",
      ar: "شريط بحث عائم ومبدّل وجهات يغيّر لوحة ألوان الصفحة كاملة وخريطة المسار الطبوغرافية والبرنامج اليومي مباشرة.",
    },
    craftNote: {
      fa: "۳ اتمسفر زنده · نوار جست‌وجوی شناور · نقشه SVG",
      en: "3 live palettes · Floating search pill · Topo SVG map",
      ar: "٣ أجواء حيّة · بحث عائم · خريطة طبوغرافية",
    },
    paletteAccent: "#0d9488",
    paletteBg: "#f2f6f7",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-white/80 border-slate-900/12 text-[#0f2933] shadow-[0_8px_32px_rgba(15,41,51,0.08)]",
    navActive: "bg-[#0d3b4c] text-white",
    navAccentBtn: "border-[#0d3b4c]/30 text-[#0d3b4c] hover:bg-[#0d3b4c] hover:text-white",
  },
  "forma-grid": {
    slug: "forma-grid",
    romanIndex: "XLV",
    sourceTag: { fa: "الهام از Awwwards Architecture", en: "Awwwards Architecture", ar: "إلهام Awwwards Architecture" },
    brand: { fa: "فورما آرشیتکت", en: "Forma Architects", ar: "فورما للعمارة" },
    discipline: { fa: "مونوگراف معماری · پلان تعاملی", en: "Architecture Monograph · Floor Plan", ar: "عمارة ومخططات · مساقط أفقية تفاعلية" },
    title: {
      fa: "شبکهٔ مهندسی معمار با پلان طبقات و پین‌های تعاملی",
      en: "Architectural monograph with interactive floor-plan viewer",
      ar: "ملف معماري تفاعلي مع مستعرض مخططات الطوابق",
    },
    summary: {
      fa: "الهام‌گرفته از نامزدهای Awwwards در بخش معماری؛ نمایشگر پلان SVG سه طبقه با پین‌های قابل کلیک، مشخصات جهت تابش آفتاب، متراژ و متریال.",
      en: "Dark drafting-table monograph featuring a 3-level interactive SVG floor plan switcher with clickable room pins detailing orientation, finishes, and exact area.",
      ar: "طاولة رسم معمارية داكنة تضم مخططاً أفقياً تفاعلياً لثلاثة طوابق مع دبابيس غرف تكشف التوجيه الشمسي والمساحات والخامات.",
    },
    craftNote: {
      fa: "پلان SVG سه‌طبقه · پین اتاق‌ها · شبکهٔ مختصات",
      en: "3-level SVG plan · Interactive room pins · Blueprint grid",
      ar: "مخطط ٣ طوابق SVG · نقاط غرف حيّة · شبكة هندسية",
    },
    paletteAccent: "#d4b483",
    paletteBg: "#111315",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#111315]/90 border-white/14 text-[#f2f0eb]",
    navActive: "bg-[#d4b483] text-[#111315]",
    navAccentBtn: "border-[#d4b483]/45 text-[#f2f0eb] hover:bg-[#d4b483]/18",
  },
  "onda-vinyl": {
    slug: "onda-vinyl",
    romanIndex: "XLVI",
    sourceTag: { fa: "الهام از Awwwards Music & Sound", en: "Awwwards Music & Sound", ar: "إلهام Awwwards Music & Sound" },
    brand: { fa: "اوندا رکوردز", en: "Onda Records", ar: "أوندا ريكوردز" },
    discipline: { fa: "نشر موسیقی وینیل · سینث Web Audio", en: "Vinyl Label · Live Web Audio Synth", ar: "تسجيلات فينيل · صوت Web Audio حي" },
    title: {
      fa: "قفسهٔ صفحهٔ گرام با پخش واقعیِ آکورد زندهٔ سینتی‌سایزر",
      en: "Interactive vinyl shelf with live Web Audio synthesis",
      ar: "رفّ أسطوانات فينيل مع توليد صوتي حي عبر المتصفح",
    },
    summary: {
      fa: "با کلیک روی هر یک از ۴ آلبوم وینیل، صفحهٔ شیاردار شروع به چرخش کرده و صدای آکورد محیطی واقعی در مرورگر (Web Audio API) همراه با اکولایزر زنده پخش می‌شود.",
      en: "Switch between 4 illustrated LP vinyl editions, spin the grooved platter, and audition real ambient harmonic Web Audio chords alongside animated equalizer bars.",
      ar: "تنقل بين ٤ ألبومات فينيل مصوّرة، دوّر الأسطوانة واستمع لأوتار صوتية حقيقية مولّدة مباشرة في المتصفح مع معادل طيفي متحرك.",
    },
    craftNote: {
      fa: "صدای زنده Web Audio · چرخش وینیل · ۴ آلبوم",
      en: "Live Web Audio synth · Spinning LP · 4 releases",
      ar: "توليد صوتي Web Audio · دوران أسطوانة · ٤ ألبومات",
    },
    paletteAccent: "#f59e0b",
    paletteBg: "#120609",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#17080c]/90 border-[#f59e0b]/28 text-[#f5ede0]",
    navActive: "bg-[#f59e0b] text-[#17080c]",
    navAccentBtn: "border-[#f59e0b]/45 text-[#f5ede0] hover:bg-[#f59e0b]/18",
  },
  "calma-breath": {
    slug: "calma-breath",
    romanIndex: "XLVII",
    sourceTag: { fa: "الهام از Dribbble Organic Wellness", en: "Dribbble Organic Wellness", ar: "إلهام Dribbble Organic Wellness" },
    brand: { fa: "کالما هِلت", en: "Calma Health", ar: "كالما هيلث" },
    discipline: { fa: "سلامت ارگانیک روشن · تمرین تنفس زنده", en: "Organic Wellness · Live Breath Pacer", ar: "عافية عضوية فاتحة · مدرّب تنفس حي" },
    title: {
      fa: "رابط آرامش‌بخش ارگانیک با ریتم تنفس تعاملی و نمودار خواب",
      en: "Calming organic UI with live guided breathing circle",
      ar: "واجهة عافية هادئة مع دائرة تنفس تفاعلية ومخطط نوم",
    },
    summary: {
      fa: "پالت اوکالیپتوس و کتان روشن، دایرهٔ تمرین تنفس زنده با ۳ تکنیک علمی (۴-۷-۸، تنفس جعبه‌ای و آرام ۵-۵)، تایمر شمارشگر و نمودار هفتگی کیفیت خواب.",
      en: "Soothing eucalyptus-and-mist daylight design hosting an interactive guided breathing circle (4-7-8, Box 4-4-4-4, Calm 5-5) with real-time phase timer and sleep rhythm SVG.",
      ar: "تصميم نهاري مريح بألوان الأوكالبتوس يضم دائرة تنفس تفاعلية بثلاث تقنيات علمية ومؤقت فوري ومخطط أسبوعي لجودة النوم.",
    },
    craftNote: {
      fa: "تمرین تنفس زنده · تم ارگانیک روشن · نمودار خواب SVG",
      en: "Live breath pacer · Soft daylight UI · Sleep SVG",
      ar: "تمرين تنفس حي · تصميم نهاري هادئ · مخطط نوم",
    },
    paletteAccent: "#2f5d50",
    paletteBg: "#f4f7f4",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#f4f7f4]/90 border-[#2f5d50]/18 text-[#182924]",
    navActive: "bg-[#2f5d50] text-[#f4f7f4]",
    navAccentBtn: "border-[#2f5d50]/30 text-[#182924] hover:bg-[#2f5d50] hover:text-white",
  },
  "prompt-canvas": {
    slug: "prompt-canvas",
    romanIndex: "XLVIII",
    sourceTag: { fa: "الهام از 2026 AI-Native Hero", en: "2026 AI-Native Hero", ar: "إلهام 2026 AI-Native Hero" },
    brand: { fa: "سینث‌فلو AI", en: "SynthFlow AI", ar: "سينث فلو AI" },
    discipline: { fa: "لندینگ هوشمند AI-Native · سازندهٔ جریان کار", en: "AI-Native Conversational · Workflow Canvas", ar: "صفحة محادثة AI-Native · منشئ تدفقات" },
    title: {
      fa: "لندینگ مکالمه‌ای که با پرامپت کاربر زنده بازچینی می‌شود",
      en: "Conversational landing page reshaped live by your prompt",
      ar: "صفحة ذكية تعيد تشكيل محتواها مباشرة حسب أمرك",
    },
    summary: {
      fa: "به جای بروشور ثابت، نوار دستور هوش مصنوعی در بالای صفحه با کلیک روی سناریوها یا تایپ نیاز شما، نمودار گره‌های اتوماسیون، ساعات صرفه‌جویی و ابزارهای متصل را زنده می‌سازد.",
      en: "Prompt-first conversational hero replacing static brochures: enter any goal or pick a preset to dynamically regenerate workflow nodes, time-saved KPIs, and integration stacks.",
      ar: "شريط أوامر ذكي في صدارة الصفحة يعيد بناء مخطط الأتمتة والساعات الموفّرة والتكاملات فورياً عند اختيار سيناريو أو كتابة هدفك.",
    },
    craftNote: {
      fa: "پرامپت زنده AI · گراف گره‌های پویا · محاسبه ROI",
      en: "Live AI prompt bar · Dynamic node graph · ROI readout",
      ar: "شريط أوامر حي · رسم عقد ديناميكي · حساب العائد",
    },
    paletteAccent: "#2dd4bf",
    paletteBg: "#09090b",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#0c0c10]/88 border-[#2dd4bf]/28 text-[#f4f4f5]",
    navActive: "bg-[#2dd4bf] text-[#051412]",
    navAccentBtn: "border-[#2dd4bf]/45 text-[#ccfbf1] hover:bg-[#2dd4bf]/18",
  },
};

export const INSPIRED_EDITION_SLUGS: InspiredEditionSlug[] = [
  "kivo-bento",
  "helvetik-swiss",
  "sable-noir",
  "neopop-studio",
  "vanta-pay",
  "solstice-escape",
  "forma-grid",
  "onda-vinyl",
  "calma-breath",
  "prompt-canvas",
];
