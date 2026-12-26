export type VanguardSlug =
  | "cobalt-gallery"
  | "matcha-ceremony"
  | "hyper-synth"
  | "glacier-expedition"
  | "terracotta-med"
  | "crimson-editorial"
  | "violet-biolab"
  | "emerald-privatebank"
  | "coral-athletics"
  | "indigo-orchestra";

export interface VanguardMetaEntry {
  slug: VanguardSlug;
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

export const VANGUARD_EDITIONS: Record<VanguardSlug, VanguardMetaEntry> = {
  "cobalt-gallery": {
    slug: "cobalt-gallery",
    romanIndex: "LXV",
    sourceTag: {
      fa: "پالت آبی کلاین و سپید گالری · Museum Monograph",
      en: "Klein Blue & Gallery White · Contemporary Museum",
      ar: "أزرق كلاين وأبيض المعرض · متحف فن معاصر",
    },
    brand: { fa: "بنیاد کوبالت", en: "Fondazione Cobalt", ar: "مؤسسة كوبالت" },
    discipline: {
      fa: "بی‌ینال هنر معاصر · راهنمای صوتی گالری",
      en: "Contemporary Art Biennale · Audio Floor Guide",
      ar: "بينالي الفن المعاصر · دليل صوتي للقاعات",
    },
    title: {
      fa: "موزهٔ هنر معاصر با پالت آبی الکتریک کلاین، گالری سپید و راهنمای صوتی زنده",
      en: "Klein-blue contemporary art biennale with room switcher & Web Audio guide",
      ar: "متحف فن معاصر بالأزرق الكوبالتي ومبدّل قاعات مع دليل صوتي حي",
    },
    summary: {
      fa: "تضاد خالص سفید گالری و آبی الکتریک #0038FF؛ انتخابگر ۴ تالار نمایشگاهی با پخش صدای محیطی واقعی Web Audio، برنامهٔ کیوریتوری و رزرو بلیت ساعتی.",
      en: "Stark International Klein Blue (#0038FF) on pure museum white—featuring 3 monumental exhibition plates, interactive 4-wing curatorial room guide with Web Audio tone, and timed entry booking.",
      ar: "تباين نقي بين أبيض المعرض والأزرق الكوبالتي مع ٣ لوحات معمارية ومبدّل القاعات الأربع وصوت محيطي عبر Web Audio.",
    },
    craftNote: {
      fa: "پالت آبی کلاین + سپید · راهنمای صوتی Web Audio · ۳ اثر موزه",
      en: "Klein Blue + White · Live Web Audio guide · 3 Museum plates",
      ar: "أزرق كلاين وأبيض · دليل صوتي حي · ٣ لوحات متحفية",
    },
    paletteAccent: "#0038ff",
    paletteBg: "#ffffff",
    isLight: true,
    typography: "tech",
    navSurface: "bg-white/92 border-[#0b0b0c]/18 text-[#0b0b0c]",
    navActive: "bg-[#0038ff] text-white",
    navAccentBtn: "border-[#0038ff] bg-[#0038ff] text-white hover:bg-[#0b0b0c] hover:border-[#0b0b0c]",
  },
  "matcha-ceremony": {
    slug: "matcha-ceremony",
    romanIndex: "LXVI",
    sourceTag: {
      fa: "پالت سبز ماچا و کاغذ واشی · Kyoto Wabi-Sabi",
      en: "Ceremonial Matcha & Washi Paper · Kyoto Tea",
      ar: "أخضر ماتشا وورق الواشي · طقوس كيوتو",
    },
    brand: { fa: "کوئن ماچا", en: "Kōen Matcha", ar: "كوين ماتشا" },
    discipline: {
      fa: "چایخانهٔ آیینی کیوتو · تایمر زندهٔ هم‌زنی",
      en: "Kyoto Uji Tea House · Live Whisk Timer",
      ar: "بيت شاي كيوتو · مؤقت تحضير تفاعلي",
    },
    title: {
      fa: "زیبایی‌شناسی آرام کیوتو روی کاغذ واشی با تایمر زندهٔ دم‌آوری و مهر شنگرفی",
      en: "Kyoto wabi-sabi print aesthetic with live Usucha/Koicha whisk timer & ratios",
      ar: "جماليات كيوتو الهادئة على ورق الواشي مع مؤقت خفق حي ومقادير دقيقة",
    },
    summary: {
      fa: "پالت سبز یشمی ماچا، کاغذ واشی کرم و مهر قرمز هانکو؛ انتخابگر ۳ سبک دم‌آوری (اوسوچا، کویچا، کلدویسک) با محاسبهٔ دمای آب، نسبت گرم و تایمر شمارشگر زنده.",
      en: "Washi rice paper (#F4F1E8), deep Uji matcha green (#2D4A22), and vermilion hanko stamp—hosting an interactive Usucha/Koicha/Cold-Whisk brew calculator and live countdown whisk timer.",
      ar: "لوحة ورق الواشي وأخضر الماتشا العميق وختم أحمر تقليدي مع حاسبة تحضير حية ومؤقت تنازلي للخفق.",
    },
    craftNote: {
      fa: "پالت ماچا و واشی · تایمر زندهٔ دم‌آوری · ۳ اثر کیوتو",
      en: "Matcha & Washi palette · Live brew timer · 3 Kyoto plates",
      ar: "ألوان ماتشا وواشي · مؤقت تحضير حي · ٣ صور كيوتو",
    },
    paletteAccent: "#2d4a22",
    paletteBg: "#f4f1e8",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#f4f1e8]/92 border-[#2d4a22]/20 text-[#1d2e17]",
    navActive: "bg-[#2d4a22] text-[#f4f1e8]",
    navAccentBtn: "border-[#c93b2b] bg-[#c93b2b] text-[#faf7f2] hover:bg-[#2d4a22] hover:border-[#2d4a22]",
  },
  "hyper-synth": {
    slug: "hyper-synth",
    romanIndex: "LXVII",
    sourceTag: {
      fa: "پالت بژ صنعتی، فیروزه‌ای و زرد · Braun / Eurorack",
      en: "Retro Putty, Acid Teal & Yellow · Modular Synth",
      ar: "رمادي صناعي وفيروزي وأصفر · سنثسايزر معياري",
    },
    brand: { fa: "کودا ماژولار", en: "Kōda Modular", ar: "كودا موديولار" },
    discipline: {
      fa: "سینتی‌سایزر آنالوگ · اسیلوسکوپ و صدای زنده",
      en: "Analog Modular Synth · Live Web Audio Scope",
      ar: "سنثسايزر تماثلي · راسم إشارة وصوت Web Audio حي",
    },
    title: {
      fa: "پانل سخت‌افزار رترو با اسیلوسکوپ زنده و سینتی‌سایزر واقعی Web Audio در مرورگر",
      en: "Dieter Rams modular hardware grid with real Web Audio synth & phosphor scope",
      ar: "لوحة عتاد صناعي مع سنثسايزر Web Audio حقيقي وراسم موجات حي",
    },
    summary: {
      fa: "طراحی سخت‌افزار آلمانی روی پالت بژ استودیویی، گرافیت و کابل‌های پچ فیروزه‌ای و زرد؛ دارای اسیلوسکوپ Canvas زنده و ۴ شکل‌موج قابل نوازش واقعی با Web Audio API.",
      en: "Retro putty aluminum (#DCDAD3) and matte graphite hardware panel featuring a playable 4-voice Web Audio synthesizer (Sine, Triangle, Saw, FM Bell) paired with a live glowing phosphor oscilloscope.",
      ar: "تصميم عتاد ألماني بألوان استوديوية ومفاتيح حقيقية تعزف عبر Web Audio API مع راسم ذبذبات متوهّج حي.",
    },
    craftNote: {
      fa: "صدای زنده Web Audio · اسیلوسکوپ Canvas · پالت رترو براون",
      en: "Playable Web Audio synth · Live oscilloscope · Braun palette",
      ar: "عزف حي Web Audio · راسم إشارة · ألوان Braun الصناعية",
    },
    paletteAccent: "#00d4b8",
    paletteBg: "#dcdad3",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#dcdad3]/94 border-[#1c1d21]/22 text-[#1c1d21]",
    navActive: "bg-[#1c1d21] text-[#00d4b8]",
    navAccentBtn: "border-[#1c1d21] bg-[#1c1d21] text-[#ffd000] hover:bg-[#ff3b30] hover:text-white hover:border-[#ff3b30]",
  },
  "glacier-expedition": {
    slug: "glacier-expedition",
    romanIndex: "LXVIII",
    sourceTag: {
      fa: "پالت یخ قطبی، فیورد و شفق سیان · Nordic Arctic",
      en: "Glacial Ice, Fjord Slate & Aurora Cyan · Arctic",
      ar: "ثلج قطبي وأردواز فيورد وشفق سماوي · القطب الشمالي",
    },
    brand: { fa: "نورلند آرکتیک", en: "Norrland Arctic", ar: "نورلاند أركتيك" },
    discipline: {
      fa: "اقامتگاه معماری قطبی · شاخص زندهٔ شفق قطبی",
      en: "Polar Architecture Lodge · Aurora Kp Forecast",
      ar: "نُزل معماري قطبي · مؤشر الشفق القطبي الحي",
    },
    title: {
      fa: "اقامتگاه شیشه‌ای فیورد نروژ با پیش‌بینی زندهٔ شفق قطبی (Kp-Index) و فصل‌ها",
      en: "Nordic fjord glass sanctuary with interactive Aurora Kp-Index seasonal planner",
      ar: "ملاذ زجاجي على المضايق النرويجية مع مخطط حي لمؤشر الشفق القطبي",
    },
    summary: {
      fa: "ترکیب روشن یخ قطبی (#F0F5F9)، سنگ فیورد (#142636) و شفق سیان (#38BDF8)؛ ابزار تعاملی انتخاب ماه سفر که احتمال شفق قطبی، ساعات روز و عمق برف را زنده نشان می‌دهد.",
      en: "Sub-zero Scandinavian clarity uniting glacial white (#F0F5F9), deep fjord slate (#142636), and aurora cyan—plus an interactive seasonal Kp-Index & polar daylight expedition planner.",
      ar: "وضوح إسكندنافي بألوان الثلج والمضايق والشفق السماوي مع مخطط فصلي تفاعلي لاحتمال الشفق وساعات النهار.",
    },
    craftNote: {
      fa: "پالت یخی و فیورد · شاخص زنده شفق Kp · ۳ عکس نوردیک",
      en: "Ice & Fjord palette · Interactive Aurora Kp · 3 Nordic plates",
      ar: "ألوان الثلج والفيورد · مؤشر الشفق الحي · ٣ صور نوردية",
    },
    paletteAccent: "#38bdf8",
    paletteBg: "#f0f5f9",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#f0f5f9]/90 border-[#142636]/16 text-[#142636]",
    navActive: "bg-[#142636] text-[#38bdf8]",
    navAccentBtn: "border-[#142636] bg-[#142636] text-white hover:bg-[#0284c7] hover:border-[#0284c7]",
  },
  "terracotta-med": {
    slug: "terracotta-med",
    romanIndex: "LXIX",
    sourceTag: {
      fa: "پالت تراکوتا، آهک گرم و آبی اژه · Apartamento Med",
      en: "Sun-Baked Terracotta & Aegean Cobalt · Coastal Atelier",
      ar: "تيراكوتا مشمسة وأزرق إيجة · أتيليه متوسطي",
    },
    brand: { fa: "کاسا سوله", en: "Casa Solé", ar: "كاسا سوليه" },
    discipline: {
      fa: "روغن زیتون و سرامیک مدیترانه · جعبهٔ برداشت",
      en: "Mediterranean Ceramics & Olive Oil · Crate Builder",
      ar: "خزف وزيت زيتون متوسطي · منشئ صندوق الحصاد",
    },
    title: {
      fa: "آتلیهٔ آفتابی مدیترانه با طاق‌های قوسی تراکوتا و سازندهٔ زندهٔ جعبهٔ برداشت",
      en: "Sun-drenched terracotta courtyard editorial with interactive harvest crate builder",
      ar: "فناء متوسطي مشمس بأقواس تيراكوتا ومنشئ تفاعلي لصندوق الحصاد",
    },
    summary: {
      fa: "انرژی گرم مدیترانه با تراکوتا (#C85A32)، دیوار آهکی (#FAF5EC) و آبی کبالتی (#1B4D89)؛ قاب‌های قوسی، انتخابگر ۳ برداشت روغن زیتون و سرامیک دست‌ساز با جمع زندهٔ جعبهٔ هدیه.",
      en: "Vibrant Mediterranean sunshine pairing sun-baked terracotta (#C85A32), limewash cream (#FAF5EC), and Aegean cobalt (#1B4D89)—with arched editorial frames and a live harvest gift crate builder.",
      ar: "دفء متوسطي بألوان التيراكوتا والأزرق الإيجي وإطارات مقوّسة مع منشئ حي لصندوق هدايا الزيت والخزف.",
    },
    craftNote: {
      fa: "پالت تراکوتا و آبی اژه · سازنده جعبه برداشت · ۳ اثر آفتابی",
      en: "Terracotta & Cobalt · Harvest crate builder · 3 Coastal plates",
      ar: "تيراكوتا وكوبالت · منشئ صندوق الحصاد · ٣ صور ساحلية",
    },
    paletteAccent: "#c85a32",
    paletteBg: "#faf5ec",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#faf5ec]/92 border-[#c85a32]/25 text-[#2b1a14]",
    navActive: "bg-[#c85a32] text-[#faf5ec]",
    navAccentBtn: "border-[#1b4d89] bg-[#1b4d89] text-white hover:bg-[#c85a32] hover:border-[#c85a32]",
  },
  "crimson-editorial": {
    slug: "crimson-editorial",
    romanIndex: "LXX",
    sourceTag: {
      fa: "پالت سرخ شنگرفی و کاغذ مطبوعاتی · Print Magazine",
      en: "Editorial Vermilion & Newsprint · Independent Press",
      ar: "أحمر قرمزي وورق طباعة · مجلة ثقافية مستقلة",
    },
    brand: { fa: "وِرو پِرِس", en: "Verve Press", ar: "فيرف برس" },
    discipline: {
      fa: "مجلهٔ چاپی آوانگارد · آرشیو شماره‌ها",
      en: "Avant-Garde Print Journal · Issue Flipper",
      ar: "مجلة مطبوعة طليعية · مستعرض الأعداد",
    },
    title: {
      fa: "سرتیتر جلد مجلهٔ شنگرفی روی کاغذ کرم با ورق‌زن زندهٔ شماره‌ها و اشتراک چاپی",
      en: "Bold vermilion-red print magazine masthead with live issue archive flipper",
      ar: "غلاف مجلة قرمزي جريء مع متصفّح أعداد حي وخيارات الاشتراك المطبوع",
    },
    summary: {
      fa: "زیبایی‌شناسی نشریات هنری نیویورک و توکیو با سرخ شنگرفی (#E1261C)، کاغذ کرم (#F3EFE6) و خطوط ستون چاپی؛ جابه‌جایی زنده بین ۳ شمارهٔ مجله، خوانش خلاصهٔ مقالات و انتخاب نسخهٔ کلکسیونی.",
      en: "Iconic print-magazine masthead driven by editorial vermilion (#E1261C) and warm newsprint (#F3EFE6)—featuring a live 3-issue cover archive switcher, essay index, and collector slipcase tiers.",
      ar: "هوية مجلة فنية بالأحمر القرمزي وورق الطباعة العاجي مع تبديل حي لـ٣ أعداد مصوّرة وفهرس مقالات.",
    },
    craftNote: {
      fa: "پالت سرخ شنگرفی و کرم · ورق‌زن ۳ شماره · ۳ جلد اختصاصی",
      en: "Vermilion & Newsprint · 3-Issue cover flipper · Print tiers",
      ar: "قرمزي وكريمي · تبديل ٣ أغلفة · باقات طباعة فاخرة",
    },
    paletteAccent: "#e1261c",
    paletteBg: "#f3efe6",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#f3efe6]/94 border-[#111111]/25 text-[#111111]",
    navActive: "bg-[#e1261c] text-white",
    navAccentBtn: "border-[#111111] bg-[#111111] text-[#f3efe6] hover:bg-[#e1261c] hover:border-[#e1261c]",
  },
  "violet-biolab": {
    slug: "violet-biolab",
    romanIndex: "LXXI",
    sourceTag: {
      fa: "پالت سپید آزمایشگاهی و فرابنفش · Swiss Biotech",
      en: "Clinical White & Ultraviolet Iris · Cellular Lab",
      ar: "أبيض مختبري وبنفسجي فائق · مختبر حيوي",
    },
    brand: { fa: "هِلیکس بوتانیکا", en: "Helix Botanica", ar: "هيليكس بوتانيكا" },
    discipline: {
      fa: "آزمایشگاه پپتید سلولی · تایم‌لاین کلینیکی",
      en: "Cellular Peptide Lab · Clinical Week Timeline",
      ar: "مختبر ببتيدات خلوية · خط زمني سريري",
    },
    title: {
      fa: "آزمایشگاه بیوتک روشن با رنگ فرابنفش، کره‌های کریستالی و تایم‌لاین ۱۲ هفته‌ای",
      en: "Crisp Swiss white-and-ultraviolet biotech lab with 12-week clinical timeline",
      ar: "مختبر تكنولوجيا حيوية بالأبيض والبنفسجي مع خط زمني سريري لـ١٢ أسبوعاً",
    },
    summary: {
      fa: "پالت تمیز سفید مطلق (#FFFFFF)، فرابنفش الکتریک (#6D28D9) و یاسی روشن (#EDE9FE)؛ انتخابگر تعاملی هفته ۱ تا ۱۲ کارآزمایی بالینی با نمایش لحظه‌ای جهش کلاژن و آبرسانی.",
      en: "Ultra-clean Swiss biotech aesthetic pairing pure white (#FFFFFF), electric ultraviolet (#6D28D9), and soft lavender mist—with a live Week 1–12 clinical trial timeline & lab plate switcher.",
      ar: "تصميم سويسري نقي بالأبيض والبنفسجي الفائق مع خط زمني تفاعلي لنتائج التجارب السريرية من الأسبوع ١ حتى ١٢.",
    },
    craftNote: {
      fa: "پالت سپید و فرابنفش · تایم‌لاین ۱۲ هفته · ۳ اثر ماکرو بیوتک",
      en: "White & Ultraviolet · 12-week clinical timeline · 3 Lab plates",
      ar: "أبيض وبنفسجي · خط سريري ١٢ أسبوعاً · ٣ صور مختبرية",
    },
    paletteAccent: "#6d28d9",
    paletteBg: "#ffffff",
    isLight: true,
    typography: "tech",
    navSurface: "bg-white/90 border-[#6d28d9]/20 text-[#1b102e]",
    navActive: "bg-[#6d28d9] text-white",
    navAccentBtn: "border-[#6d28d9] bg-[#6d28d9] text-white hover:bg-[#1b102e] hover:border-[#1b102e]",
  },
  "emerald-privatebank": {
    slug: "emerald-privatebank",
    romanIndex: "LXXII",
    sourceTag: {
      fa: "پالت سبز زمردی بریتانیایی و کرم ولوم · Private Bank",
      en: "British Racing Emerald & Cream Vellum · Wealth",
      ar: "أخضر زمردي ملكي وكريمي · بنك خاص وثروات",
    },
    brand: { fa: "آئورلیا هریتیج", en: "Aurelia Heritage", ar: "أوريليا هيريتج" },
    discipline: {
      fa: "بانکداری خصوصی سوئیس · شبیه‌ساز وقف و دارایی",
      en: "Swiss Private Banking · Endowment Simulator",
      ar: "مصرفية سويسرية خاصة · محاكي توزيع الأصول",
    },
    title: {
      fa: "بانک خصوصی زمردی و کرم ولوم با شبیه‌ساز زندهٔ ترکیب دارایی و منحنی ۱۰ ساله",
      en: "Heritage racing-emerald private bank with live 10-year endowment allocation SVG",
      ar: "بنك خاص بالأخضر الزمردي مع محاكي حي لتوزيع الأصول ومنحنى ١٠ سنوات",
    },
    summary: {
      fa: "وقار نهادی با پالت سبز زمردی عمیق (#0C2920) و کاغذ کرم (#F7F4EC)؛ شبیه‌ساز تعاملی تخصیص سرمایه بین اوراق حاکمیتی، سهام خصوصی، هنر و املاک همراه با نمودار SVG ده-ساله.",
      en: "Institutional wealth gravitas uniting British racing emerald (#0C2920) and warm cream vellum (#F7F4EC)—powered by an interactive multi-asset endowment simulator and 10-year SVG yield curve.",
      ar: "وقار مصرفي يجمع الأخضر الزمردي العميق والورق العاجي مع محاكي تفاعلي للأصول ومنحنى نمو ١٠ سنوات.",
    },
    craftNote: {
      fa: "پالت زمردی و کرم ولوم · نمودار ۱۰ ساله SVG · ۳ اثر نهادی",
      en: "Racing Emerald & Vellum · 10-yr SVG curve · 3 Heritage plates",
      ar: "زمردي ملكي وعاجي · منحنى SVG ١٠ سنوات · ٣ صور مؤسسية",
    },
    paletteAccent: "#0c2920",
    paletteBg: "#0c2920",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#0c2920]/88 border-[#b9975b]/30 text-[#f7f4ec]",
    navActive: "bg-[#b9975b] text-[#0c2920]",
    navAccentBtn: "border-[#b9975b]/55 text-[#f7f4ec] hover:bg-[#b9975b] hover:text-[#0c2920]",
  },
  "coral-athletics": {
    slug: "coral-athletics",
    romanIndex: "LXXIII",
    sourceTag: {
      fa: "پالت مرجانی الکتریک، گچی و لیمویی · Nike / On Run",
      en: "Electric Coral, Volt Chalk & Kinetic Lime · Running",
      ar: "مرجاني مشعّ وطباشيري وليموني · جري احترافي",
    },
    brand: { fa: "کینو ران کلاب", en: "Kino Run Club", ar: "كينو رن كلوب" },
    discipline: {
      fa: "کفش مسابقه صفحه کربن · محاسبه‌گر سرعت پیست",
      en: "Carbon-Plate Running · Live Pace & Energy Calc",
      ar: "أحذية جري بكربون · حاسبة الإيقاع والطاقة",
    },
    title: {
      fa: "انرژی مرجانی و لیمویی با محاسبه‌گر زندهٔ رکورد ماراتن و بازگشت انرژی صفحهٔ کربن",
      en: "High-voltage signal-coral running flagship with live marathon pace & carbon calc",
      ar: "تصميم جري رياضي بالمرجاني والليموني مع حاسبة حيّة لسرعة الماراثون وعائد الطاقة",
    },
    summary: {
      fa: "پالت پرانرژی مرجانی (#FF4F38)، گچی روشن (#F4F5F0)، آسفالت (#16171A) و لیمویی (#CCFF00)؛ اسلایدر زندهٔ سرعت دویدن که زمان ۵K/۱۰K/ماراتن و بازگشت انرژی کربن را محاسبه می‌کند.",
      en: "High-energy athletic vanguard in signal coral (#FF4F38), chalk white (#F4F5F0), and kinetic lime (#CCFF00)—featuring a live target-pace calculator computing 5K/10K/Marathon splits & energy return.",
      ar: "طاقة رياضية عالية بألوان المرجاني والطباشيري والليموني مع حاسبة سرعة فورية لأزمنة الماراثون وعائد طاقة الكربون.",
    },
    craftNote: {
      fa: "پالت مرجانی و لیمویی · محاسبه‌گر رکورد پیست · ۳ اثر ورزشی",
      en: "Coral & Kinetic Lime · Live race pace calc · 3 Running plates",
      ar: "مرجاني وليموني · حاسبة سباق حية · ٣ لوحات رياضية",
    },
    paletteAccent: "#ff4f38",
    paletteBg: "#f4f5f0",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#f4f5f0]/92 border-[#16171a]/18 text-[#16171a]",
    navActive: "bg-[#ff4f38] text-white",
    navAccentBtn: "border-[#16171a] bg-[#16171a] text-[#ccff00] hover:bg-[#ff4f38] hover:text-white hover:border-[#ff4f38]",
  },
  "indigo-orchestra": {
    slug: "indigo-orchestra",
    romanIndex: "LXXIV",
    sourceTag: {
      fa: "پالت نیلی پروس، نقره‌ای و مس · Elbphilharmonie",
      en: "Midnight Prussian Indigo & Copper · Philharmonic",
      ar: "نيلي بروسي ونحاسي وفضي · أوركسترا فيلهارمونيك",
    },
    brand: { fa: "سمفونیا نوکتورن", en: "Sinfonia Nocturne", ar: "سيمفونيا نوكتورن" },
    discipline: {
      fa: "تالار کنسرت فیلارمونیک · نقشهٔ آکوستیک صندلی",
      en: "Philharmonic Hall · Interactive Acoustic Seat Map",
      ar: "قاعة أوركسترا · خريطة المقاعد والصوتيات",
    },
    title: {
      fa: "فصل کنسرت فیلارمونیک با نقشهٔ آکوستیک SVG صندلی‌ها، شاخص RT60 و انتخابگر رپرتوار",
      en: "Prussian-indigo philharmonic season with interactive SVG acoustic seating map",
      ar: "موسم أوركسترا بالنيلي العميق مع خريطة مقاعد صوتية تفاعلية SVG",
    },
    summary: {
      fa: "پالت شبانهٔ نیلی پروس (#0D132B)، نقره‌ای مرواریدی (#E5E9F5) و مس گرم (#E07A5F)؛ نقشهٔ تعاملی صندلی‌های تالار (ارکستر، لژ آکوستیک، بالکن) با شاخص طنین RT60 و رزرو بلیت.",
      en: "Grand European concert hall identity in Prussian indigo (#0D132B), pearl silver, and warm copper—featuring a clickable SVG acoustic seating hall showing RT60 reverberation & instant seat selection.",
      ar: "هوية أوركسترا أوروبية بالنيلي العميق والنحاسي مع خريطة قاعة SVG تفاعلية تعرض زمن الصدى RT60 وحجز التذاكر.",
    },
    craftNote: {
      fa: "پالت نیلی پروس و مس · نقشه آکوستیک SVG · ۳ اثر کنسرت",
      en: "Prussian Indigo & Copper · SVG acoustic hall · 3 Concert plates",
      ar: "نيلي ونحاسي · خريطة صوتية SVG · ٣ لوحات موسيقية",
    },
    paletteAccent: "#818cf8",
    paletteBg: "#0d132b",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#0d132b]/86 border-[#818cf8]/28 text-[#e5e9f5]",
    navActive: "bg-[#e07a5f] text-[#0d132b]",
    navAccentBtn: "border-[#e07a5f]/55 text-[#f6d5cb] hover:bg-[#e07a5f] hover:text-[#0d132b]",
  },
};

export const VANGUARD_SLUGS: VanguardSlug[] = [
  "cobalt-gallery",
  "matcha-ceremony",
  "hyper-synth",
  "glacier-expedition",
  "terracotta-med",
  "crimson-editorial",
  "violet-biolab",
  "emerald-privatebank",
  "coral-athletics",
  "indigo-orchestra",
];
