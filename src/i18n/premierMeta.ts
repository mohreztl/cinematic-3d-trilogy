export type PremierSlug =
  | "haute-joaillerie"
  | "vintage-champagne"
  | "alpine-rail"
  | "kinetic-sculpture"
  | "silk-couture"
  | "cyber-cybernetics"
  | "solar-yacht"
  | "rare-vinyl-hifi"
  | "orbital-hotel"
  | "artisan-chocolatier";

export interface PremierMetaEntry {
  slug: PremierSlug;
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

export const PREMIER_EDITIONS: Record<PremierSlug, PremierMetaEntry> = {
  "haute-joaillerie": {
    slug: "haute-joaillerie",
    romanIndex: "LXXXV",
    sourceTag: {
      fa: "جواهرسازی پلاس واندوم · الماس سه‌بعدی Three.js و تراش زنده",
      en: "Place Vendôme Haute Joaillerie · Live 3D Refractive Diamond",
      ar: "مجوهرات بلاس فاندوم · ألماسة Three.js ثلاثية الأبعاد حيّة",
    },
    brand: { fa: "مِزون لومیر پاریس", en: "Maison Lumière", ar: "ميزون لوميير" },
    discipline: {
      fa: "جواهرسازی فاخر پاریس · استودیوی تراش و قیراط زنده ۳D",
      en: "High Jewelry Salon · Live 3D Cut & Carat Atelier",
      ar: "دار مجوهرات باريسية · مختبر قصّ الألماس ثلاثي الأبعاد",
    },
    title: {
      fa: "سالن جواهرات پاریسی با الماس سه‌بعدی شفاف (IOR 2.42) و انتخابگر زندهٔ تراش و قیراط",
      en: "Alabaster Place Vendôme salon with real-time 3D refractive diamond & 4Cs configurator",
      ar: "صالون مجوهرات باريسي بألماسة ثلاثية الأبعاد حقيقية ومخصّص فوري للقص والقيراط",
    },
    summary: {
      fa: "ترکیب ابریشم مرمرین (#F8F6F2)، سرمه‌ای یاقوتی و پلاتین شامپاینی؛ الماس تراش‌خوردهٔ سه‌بعدی در Three.js با شکست نور واقعی که با انتخاب تراش (زمردی، کوشن، مارکیز، اشر)، وزن قیراط و فلز رکاب زنده تغییر شکل می‌دهد.",
      en: "Alabaster silk (#F8F6F2), deep sapphire ink, and platinum framing a real-time Three.js refractive diamond solitaire—swap Emerald, Cushion, Marquise & Asscher cuts, carat weight, and metal alloy live.",
      ar: "حرير مرمرى وكحلي ياقوتي مع ألماسة Three.js ثلاثية الأبعاد تتبدّل قصّاتها ووزنها ومعدنها لحظياً.",
    },
    craftNote: {
      fa: "الماس شفاف ۳D با IOR 2.42 · انتخاب ۴ تراش و ۳ فلز رکاب",
      en: "3D Refractive Diamond (IOR 2.42) · Live 4-Cut & Carat Studio",
      ar: "ألماسة ٣D بانكسار ضوئي حقيقي · مخصّص القص والقيراط",
    },
    paletteAccent: "#0d1b2a",
    paletteBg: "#f8f6f2",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#f8f6f2]/94 border-[#0d1b2a]/14 text-[#0d1b2a]",
    navActive: "bg-[#0d1b2a] text-[#f8f6f2]",
    navAccentBtn: "border-[#c5b08b] bg-[#0d1b2a] text-[#f8f6f2] hover:bg-[#c5b08b] hover:text-[#0d1b2a]",
  },
  "vintage-champagne": {
    slug: "vintage-champagne",
    romanIndex: "LXXXVI",
    sourceTag: {
      fa: "تاکستان گرند کرو · شبیه‌ساز حباب زنده Canvas و سال‌شمار",
      en: "Grand Cru Chalk Cellar · Live Perlage Effervescence",
      ar: "أقبية غراند كرو · محاكاة فقاعات Canvas حيّة",
    },
    brand: { fa: "دومِن اکلا ۱۹۹۸", en: "Domaine Éclat 1998", ar: "دومين إيكلا ١٩٩٨" },
    discipline: {
      fa: "سرداب نوشیدنی‌های کلکسیونی · انتخابگر سال محصول و پرلاژ",
      en: "Vintage Grand Cru House · Live Millésime & Perlage",
      ar: "دار إصدارات عتيقة · مختار السنوات والتعتيق الحي",
    },
    title: {
      fa: "مونوگراف فرانسوی بر بوم آهک و مخمل عنابی با حباب‌های زندهٔ طلایی و انتخابگر سال محصول",
      en: "Limestone & burgundy velvet Grand Cru monograph with live rising perlage Canvas",
      ar: "لوحة فرنسية من الحجر الجيري والعنابي المخملي مع محاكاة فقاعات ذهبية صاعدة",
    },
    summary: {
      fa: "پالت سنگ آهک شامپاین (#F3EFE7)، عنابی عمیق (#4A0E1E) و طلایی ملایم؛ شبیه‌ساز زندهٔ صعود حباب‌های ظریف (Perlage) در Canvas همراه با انتخابگر ۴ سال محصول نادر (۱۹۹۸ تا ۲۰۱۸) و پروفایل طعم.",
      en: "Chalk limestone (#F3EFE7), deep burgundy velvet (#4A0E1E), and pale gold paired with a real-time HTML5 Canvas effervescence simulation and an interactive 1998–2018 Millésime cellar dial.",
      ar: "ألوان الحجر الجيري والعنابي العميق والذهب الهادئ مع محاكاة حية لصعود الفقاعات ومؤشر سنوات التعتيق.",
    },
    craftNote: {
      fa: "شبیه‌ساز حباب زنده Canvas · پالت عنابی و سنگ آهک فرانسوی",
      en: "Live Canvas perlage physics · Chalk & Burgundy Velvet",
      ar: "محاكاة فقاعات Canvas حية · عنابي مخملي وحجر جيري",
    },
    paletteAccent: "#4a0e1e",
    paletteBg: "#f3efe7",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#f3efe7]/94 border-[#4a0e1e]/18 text-[#4a0e1e]",
    navActive: "bg-[#4a0e1e] text-[#f3efe7]",
    navAccentBtn: "border-[#4a0e1e] bg-[#4a0e1e] text-[#f3efe7] hover:bg-[#d8b979] hover:text-[#2a0811] hover:border-[#d8b979]",
  },
  "alpine-rail": {
    slug: "alpine-rail",
    romanIndex: "LXXXVII",
    sourceTag: {
      fa: "قطار لوکس آلپ · پنجرهٔ پانورامای متحرک و جدول مسیر برنجی",
      en: "Belle Époque Alpine Rail · Moving Scenic Window",
      ar: "قطار الألب الفاخر · نافذة بانورامية متحركة",
    },
    brand: { fa: "ترنس‌آلپاین اکسپرس", en: "Trans-Alpine Express", ar: "ترانس ألبين إكسبريس" },
    discipline: {
      fa: "سفر ریلی لوکس کوهستان · واگن خواب و سرعت زندهٔ منظره",
      en: "Luxury Mountain Sleeper Train · Live Parallax Window",
      ar: "قطار جبلي فاخر · نافذة مناظر حيّة وجدول المسار",
    },
    title: {
      fa: "پنجرهٔ پانورامای قطار لوکس آلپ با حرکت زندهٔ قله‌های برفی و انتخابگر کوپه و مسیر",
      en: "Midnight-forest & brass sleeper train with live gliding Alpine window & route deck",
      ar: "قطار فاخر بالأخضر الغابي والنحاس مع نافذة جبلية متحركة حيّة ومختار المقصورات",
    },
    summary: {
      fa: "شکوه قطارهای کلاسیک اروپا در پالت سبز جنگلی شب (#0E2421)، برنج گرم (#D4A359) و کتان کرم؛ منظره‌ساز زندهٔ Canvas از پشت پنجرهٔ قوسی قطار که سرعت حرکت قله‌های برفی و پل سنگی با کنترلر شما تغییر می‌کند.",
      en: "Orient-Express heritage in midnight forest (#0E2421), warm brass (#D4A359), and dining linen—complete with a live arched train window whose parallax snow peaks respond to your speed & route.",
      ar: "فخامة القطارات الأوروبية الكلاسيكية بنافذة بانورامية حية تتحرك خلفها القمم الثلجية وفق السرعة والمسار المختار.",
    },
    craftNote: {
      fa: "پنجرهٔ پارالاکس زندهٔ آلپ · کنترل سرعت و مسیر سنت‌موریتز تا ونیز",
      en: "Live parallax Alpine train window · Speed & Suite switcher",
      ar: "نافذة بانوراما جبلية حية · تحكم بالسرعة والأجنحة",
    },
    paletteAccent: "#d4a359",
    paletteBg: "#0e2421",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#0e2421]/88 border-[#d4a359]/28 text-[#f6efe2]",
    navActive: "bg-[#d4a359] text-[#0e2421]",
    navAccentBtn: "border-[#9b2335] bg-[#9b2335] text-[#f6efe2] hover:bg-[#d4a359] hover:text-[#0e2421] hover:border-[#d4a359]",
  },
  "kinetic-sculpture": {
    slug: "kinetic-sculpture",
    romanIndex: "LXXXVIII",
    sourceTag: {
      fa: "مجسمهٔ کینتیک معلق · شبیه‌ساز فیزیک باد و آونگ زنده",
      en: "Suspended Kinetic Mobile · Live Pendulum Physics",
      ar: "نحت حركي معلّق · فيزياء بندول ونسيم حيّة",
    },
    brand: { fa: "آتلیه کالدرا", en: "Atelier Caldera", ar: "أتيليه كالديرا" },
    discipline: {
      fa: "گالری مجسمه‌های متحرک · تعامل مستقیم با جریان هوا",
      en: "Kinetic Sculpture Exhibition · Live Breeze Physics",
      ar: "معرض النحت الحركي · تفاعل مباشر مع تيار الهواء",
    },
    title: {
      fa: "مجسمهٔ معلق کینتیک در فضای موزه که با نسیم ماوس و اسلایدر باد زنده در تعادل نوسان می‌کند",
      en: "MoMA-inspired suspended kinetic mobile responding physically to breeze & cursor",
      ar: "مجسّم حركي معلّق في قاعة متحف يتمايل فيزيائياً مع نسيم المؤشّر والرياح",
    },
    summary: {
      fa: "روی گچ مات موزه (#EFECE6) با دیسک‌های شنگرفی، کبالت و زرد؛ یک مجسمهٔ کینتیک ۴بازویی با شبیه‌سازی فیزیک آونگ واقعی در Canvas که با حرکت ماوس یا دکمهٔ «وزش نسیم» در فضا موج می‌زند.",
      en: "Museum chalk plaster (#EFECE6) hosting a real-time 4-arm physics-driven suspended mobile sculpture in vermilion, cobalt, and canary that sways organically from your cursor and breeze impulse.",
      ar: "جص متحفي هادئ يحتضن نحتاً معلّقاً من ٤ أذرع متوازنة تتفاعل بفيزياء البندول الحقيقية مع حركة المؤشر.",
    },
    craftNote: {
      fa: "فیزیک زندهٔ آونگ و باد Canvas · ۳ چیدمان کلکسیونی موزه",
      en: "Live Canvas pendulum physics · 3 museum installations",
      ar: "فيزياء بندول حية على Canvas · ٣ تنصيبات متحفية",
    },
    paletteAccent: "#d9381e",
    paletteBg: "#efece6",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#efece6]/94 border-[#18181b]/16 text-[#18181b]",
    navActive: "bg-[#18181b] text-[#efece6]",
    navAccentBtn: "border-[#d9381e] bg-[#d9381e] text-white hover:bg-[#1d4ed8] hover:border-[#1d4ed8]",
  },
  "silk-couture": {
    slug: "silk-couture",
    romanIndex: "LXXXIX",
    sourceTag: {
      fa: "اوت‌کوتور ابریشم · شیدر زندهٔ GLSL پارچهٔ ساتن موج‌دار",
      en: "Haute Couture Liquid Silk · Live GLSL Cloth Shader",
      ar: "أوت كوتور الحرير السائل · مظلّل قماش GLSL حي",
    },
    brand: { fa: "مِزون سوا", en: "Maison Soie", ar: "ميزون سوا" },
    discipline: {
      fa: "خانهٔ ابریشم و ژاکارد پاریس · شیدر پارچهٔ زنده در Three.js",
      en: "Parisian Silk Couture · Real-Time GLSL Drapery",
      ar: "دار الحرير الباريسية · قماش ثلاثي الأبعاد حي",
    },
    title: {
      fa: "پردهٔ ابریشم مایع با شیدر اختصاصی GLSL در Three.js و تعویض زندهٔ ۵ بافت و رنگ کوتور",
      en: "Pearl-rose & mulberry couture house powered by a live GLSL liquid silk cloth shader",
      ar: "دار أزياء حريرية بمظلّل GLSL حي لقماش الساتان المتموّج مع تبديل ٥ خامات فاخرة",
    },
    summary: {
      fa: "پالت رز مرواریدی (#F7ECEA) و آلبالویی عمیق (#3A1429)؛ پارچهٔ ابریشم موج‌دار واقعی با شیدر GLSL و نورپردازی ساتن که با تغییر ۵ رنگ کوتور (توت‌فرنگی عمیق، شامپاین، زمرد، زعفران و نیمه‌شب) و شدت نسیم زنده می‌درخشد.",
      en: "Pearl rose blush (#F7ECEA) and mulberry plum (#3A1429) showcasing a custom Three.js GLSL liquid-silk shader—switch 5 couture silk weaves and modulate breeze ripple tension in real time.",
      ar: "لوحة الوردي اللؤلؤي والبرقوقي العميق مع مظلّل GLSL مخصّص لتموّجات الحرير وتبديل ٥ أقمشة كوتور حية.",
    },
    craftNote: {
      fa: "شیدر زندهٔ پارچه GLSL · ۵ بافت ابریشم و کنترل نسیم",
      en: "Custom GLSL liquid silk shader · 5 weaves & drape tension",
      ar: "مظلّل حرير GLSL مخصّص · ٥ أنسجة وتحكم بالتموّج",
    },
    paletteAccent: "#3a1429",
    paletteBg: "#f7ecea",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#f7ecea]/94 border-[#3a1429]/16 text-[#3a1429]",
    navActive: "bg-[#3a1429] text-[#f7ecea]",
    navAccentBtn: "border-[#3a1429] bg-[#3a1429] text-[#f7ecea] hover:bg-[#9d4467] hover:border-[#9d4467]",
  },
  "cyber-cybernetics": {
    slug: "cyber-cybernetics",
    romanIndex: "XC",
    sourceTag: {
      fa: "فناوری عصبی-پزشکی سوئیس · اسیلوسکوپ ۴ کاناله EMG",
      en: "Swiss Bio-Interface MedTech · 4-Channel EMG Scope",
      ar: "التكنولوجيا الحيوية العصبية · راسم إشارات EMG حي",
    },
    brand: { fa: "نورالیس لبز", en: "Neuralis Labs", ar: "نوراليس لابز" },
    discipline: {
      fa: "پروتز هوشمند و رابط عصبی · شبیه‌ساز امواج EMG زنده",
      en: "Bionic Neural Prosthetics · Live EMG Telemetry",
      ar: "أطراف بيونيك ذكية · تليمترية عصبية حيّة",
    },
    title: {
      fa: "رابط پزشکی فوق‌تمیز سوئیسی با اسیلوسکوپ ۴ کانالهٔ عصبی EMG و ۴ حالت چنگش بیونیک",
      en: "Surgical titanium MedTech showcase with live 4-channel EMG oscilloscope & grip lab",
      ar: "واجهة طبية سويسرية نقية براسم موجات EMG رباعي القنوات ومختبر قبضة بيونيك",
    },
    summary: {
      fa: "سفید تیتانیوم جراحی (#F5F7FA)، آبی الکتریک کلینیکال (#2563EB) و سبز بیو-مینت (#059669)؛ اسیلوسکوپ ۴ کانالهٔ زندهٔ Canvas که با تغییر ۴ الگوی حرکتی دست هوشمند، نیرو، تأخیر ۳.۲ میلی‌ثانیه و دامنه موج را زنده نمایش می‌دهد.",
      en: "Surgical white (#F5F7FA), clinical cobalt (#2563EB), and bio-mint (#059669) hosting a real-time 4-channel EMG neural Canvas waveform monitor coupled to 4 selectable bionic hand grip profiles.",
      ar: "أبيض جراحي وأزرق سريري مع راسم إشارات عصبية حي من ٤ قنوات ومبدّل لـ٤ أوضاع قبضة ذكية.",
    },
    craftNote: {
      fa: "اسیلوسکوپ ۴ کاناله EMG زنده · پالت تیتانیوم کلینیکال",
      en: "Live 4-channel EMG Canvas · Clinical Titanium & Bio-Mint",
      ar: "راسم EMG رباعي القنوات · أبيض جراحي وأخضر حيوي",
    },
    paletteAccent: "#2563eb",
    paletteBg: "#f5f7fa",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#f5f7fa]/94 border-[#0f172a]/14 text-[#0f172a]",
    navActive: "bg-[#2563eb] text-white",
    navAccentBtn: "border-[#059669] bg-[#059669] text-white hover:bg-[#0f172a] hover:border-[#0f172a]",
  },
  "solar-yacht": {
    slug: "solar-yacht",
    romanIndex: "XCI",
    sourceTag: {
      fa: "کاتاماران خورشیدی ریویرا · پلان ۳ عرشه و تراز انرژی زنده",
      en: "Zero-Emission Solar Catamaran · 3-Deck Plan & Autonomy",
      ar: "كاتاماران شمسي فاخر · مخطّط ٣ طوابق وطاقة حيّة",
    },
    brand: { fa: "سولاریس کت ۸۸", en: "Solaris Cat 88", ar: "سولاريس كات ٨٨" },
    discipline: {
      fa: "یخت برقی-خورشیدی بی‌صدا · محاسبه‌گر بُرد بی‌نهایت",
      en: "Solar-Electric Luxury Catamaran · Range Autonomy Sim",
      ar: "يخت شمسي كهربائي صامت · محاكي المدى اللانهائي",
    },
    title: {
      fa: "یخت کاتاماران خورشیدی مدیترانه با نقشهٔ تعاملی ۳ عرشه و محاسبه‌گر زندهٔ خودکفایی انرژی",
      en: "Sunlit Riviera catamaran with interactive 3-deck blueprint & solar autonomy engine",
      ar: "يخت كاتاماران شمسي متوسطي بمخطّط تفاعلي لـ٣ طوابق وحاسبة الاكتفاء الذاتي للطاقة",
    },
    summary: {
      fa: "سفید آفتابی مدیترانه (#FAFCFE)، فیروزه‌ای عمیق اژه (#0A3642)، چوب ساج گرم و کهربای خورشیدی؛ اسلایدر سرعت کروز و شدت تابش که تراز کیلووات پنل‌ها، برد بی‌نهایت (∞) و نقشهٔ ۳ عرشه را زنده نشان می‌دهد.",
      en: "Sunlit Mediterranean white (#FAFCFE), deep Aegean teal (#0A3642), teak wood, and solar amber—combining an interactive 3-deck architectural blueprint with a live solar-harvest vs. knot-speed simulator.",
      ar: "أبيض متوسطي مشمس وفيروزي عميق مع حاسبة حية لتوليد الطاقة الشمسية ومخطّط هندسي لـ٣ طوابق.",
    },
    craftNote: {
      fa: "تراز زندهٔ انرژی خورشیدی (∞) · پلان تعاملی ۳ عرشه",
      en: "Live Solar Autonomy (∞ Range) · 3-Deck SVG Blueprint",
      ar: "حاسبة المدى اللانهائي (∞) · مخطّط SVG لـ٣ طوابق",
    },
    paletteAccent: "#0a3642",
    paletteBg: "#fafcfe",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#fafcfe]/94 border-[#0a3642]/15 text-[#0a3642]",
    navActive: "bg-[#0a3642] text-[#fafcfe]",
    navAccentBtn: "border-[#b67b48] bg-[#b67b48] text-white hover:bg-[#0a3642] hover:border-[#0a3642]",
  },
  "rare-vinyl-hifi": {
    slug: "rare-vinyl-hifi",
    romanIndex: "XCII",
    sourceTag: {
      fa: "آکوستیک دست‌ساز ژاپن · هورن سه‌بعدی چوبی و طیف صوتی",
      en: "Kōbe Wood Horn Hi-Fi · 3D Horn & Web Audio Spectrum",
      ar: "صوتيات كوبي الخشبية · بوق ٣D وطيف صوتي حي",
    },
    brand: { fa: "لابراتوار آکوستیک کوبه", en: "Kōbe Acoustic Lab", ar: "مختبر كوبي الصوتي" },
    discipline: {
      fa: "اسپیکر هورن چوب سدر و آمپلی‌فایر لامپی · صدای زنده",
      en: "Hand-Turned Cedar Horn Speakers · Live Class-A Audio",
      ar: "سماعات بوق خشبية ومضخّم صمامي · عزف حي",
    },
    title: {
      fa: "اسپیکر هورن تراکتیکس سه‌بعدی چوب گردو در Three.js با پخش آکورد گرم لامپی و طیف زنده",
      en: "Hinoki cedar & tube-amber audio room with live 3D Three.js horn & Web Audio harmonics",
      ar: "غرفة استماع يابانية ببوق خشبي ثلاثي الأبعاد Three.js وعزف صمامي حي عبر Web Audio",
    },
    summary: {
      fa: "گرمای چوب سدر هینوکی (#F2E8D8)، گردوی دودی (#2C1D14) و تابش کهربایی لامپ خلاء (#EA580C)؛ اسپیکر هورن سه‌بعدی در Three.js همراه با ۳ پیش‌تنظیم صوتی واقعی Web Audio و تحلیل‌گر زندهٔ فرکانس.",
      en: "Warm Hinoki cedar (#F2E8D8), smoked walnut (#2C1D14), and glowing vacuum-tube amber (#EA580C) uniting a real-time Three.js sculpted horn speaker with playable Class-A Web Audio chords & spectrum bars.",
      ar: "دفء خشب الأرز والجوز المدخّن وتوهّج الصمامات مع بوق ثلاثي الأبعاد Three.js وأكوردات Web Audio حيّة.",
    },
    craftNote: {
      fa: "هورن سه‌بعدی چوبی Three.js · آکورد لامپی Web Audio",
      en: "3D Three.js Cedar Horn · Playable Class-A Web Audio",
      ar: "بوق خشبي ثلاثي الأبعاد Three.js · صوت Web Audio حي",
    },
    paletteAccent: "#ea580c",
    paletteBg: "#f2e8d8",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#f2e8d8]/94 border-[#2c1d14]/18 text-[#2c1d14]",
    navActive: "bg-[#2c1d14] text-[#f2e8d8]",
    navAccentBtn: "border-[#ea580c] bg-[#ea580c] text-white hover:bg-[#2c1d14] hover:border-[#2c1d14]",
  },
  "orbital-hotel": {
    slug: "orbital-hotel",
    romanIndex: "XCIII",
    sourceTag: {
      fa: "ایستگاه اقامتی مدار زمین · کرهٔ سه‌بعدی Three.js و گذر مداری",
      en: "LEO Commercial Space Sanctuary · Live 3D Orbital Earth",
      ar: "فندق مداري حول الأرض · كرة أرضية Three.js حيّة",
    },
    brand: { fa: "زنیت مداری ۴۰۰", en: "Zenith Orbital 400", ar: "زينيث أوربيتال ٤٠٠" },
    discipline: {
      fa: "هتل فضایی ارتفاع ۴۰۸ کیلومتر · چرخش زندهٔ زمین و گرانش",
      en: "408km Low-Earth-Orbit Hotel · Live Earth Cupola",
      ar: "فندق فضائي على ارتفاع ٤٠٨ كم · نافذة كوكب الأرض",
    },
    title: {
      fa: "پنجرهٔ کوپولا رو به کرهٔ سه‌بعدی زمین با هالهٔ جوی Fresnel و کنترل زندهٔ مدار ۹۲ دقیقه‌ای",
      en: "Deep-space cupola framing a live Three.js Earth with Fresnel atmosphere & orbit dial",
      ar: "نافذة فضائية تطل على كرة أرضية Three.js حيّة بهالة جوية ومؤشر دوران مداري",
    },
    summary: {
      fa: "تاریکی فضای عمیق (#050811)، آبی جوّ زمین (#38BDF8) و فویل طلایی حرارتی (#EAB308)؛ کرهٔ زمین سه‌بعدی در Three.js با اتمسفر درخشان، حلقهٔ ایستگاه مداری و انتخابگر ۳ حلقهٔ گرانش (۰G، ماه و مریخ).",
      en: "Deep orbital void (#050811), atmospheric cyan (#38BDF8), and thermal gold foil (#EAB308) anchoring a real-time Three.js rotating Earth with Fresnel atmosphere, ring station, and 3 gravity-deck suites.",
      ar: "فضاء عميق وأزرق الغلاف الجوي وذهب حراري مع كرة أرضية Three.js دوّارة ومختار أجنحة الجاذبية.",
    },
    craftNote: {
      fa: "کرهٔ زمین سه‌بعدی Three.js + هالهٔ جوی · ۳ حلقهٔ گرانش",
      en: "Live Three.js Earth & Fresnel Rim · 3 Gravity Suites",
      ar: "كرة أرضية Three.js حيّة · ٣ مستويات جاذبية",
    },
    paletteAccent: "#38bdf8",
    paletteBg: "#050811",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#050811]/86 border-[#38bdf8]/25 text-[#f8fafc]",
    navActive: "bg-[#38bdf8] text-[#050811]",
    navAccentBtn: "border-[#eab308] bg-[#eab308] text-[#050811] hover:bg-[#38bdf8] hover:border-[#38bdf8]",
  },
  "artisan-chocolatier": {
    slug: "artisan-chocolatier",
    romanIndex: "XCIV",
    sourceTag: {
      fa: "شکلات تک‌خاستگاه · تبلت سه‌بعدی براق و رادار طعم ۵محوره",
      en: "Single-Origin Bean-to-Bar · 3D Tempered Bar & Radar",
      ar: "شوكولاتة فاخرة أحادية المنشأ · لوح ٣D ورادار نكهات",
    },
    brand: { fa: "مِزون کاکائو", en: "Maison Cacao", ar: "ميزون كاكاو" },
    discipline: {
      fa: "شکلات‌سازی اوت‌کوتور · تبلت ۳D براق و جعبه‌چینی فویل مسی",
      en: "Haute Chocolaterie · Live 3D Bar & Tasting Radar",
      ar: "دار الشوكولاتة الحرفية · لوح ٣D حي ومخطّط النكهات",
    },
    title: {
      fa: "تبلت شکلات برجستهٔ سه‌بعدی در Three.js با تغییر رنگ برشتگی و رادار زندهٔ ۵ نت طعم",
      en: "Velvet cacao & copper-foil atelier with live 3D tempered chocolate bar & SVG flavor radar",
      ar: "دار شوكولاتة فاخرة بلوح Three.js لامع يتبدّل حسب نسبة الكاكاو ورادار نكهات خماسي",
    },
    summary: {
      fa: "تضاد کاکائوی مخملی (#24130D)، کرم کره کاکائو (#F6EDE4)، فویل مس و پسته؛ تبلت شکلات هندسی سه‌بعدی در Three.js که با انتخاب ۴ خاستگاه (ماداگاسکار ۶۴٪، اکوادور ۷۲٪، پرو ۸۵٪ و پرالین پسته) و نمودار رادار SVG زنده تغییر می‌کند.",
      en: "Velvet roast cacao (#24130D), cacao butter cream (#F6EDE4), copper foil, and pistachio hosting a glossy Three.js embossed chocolate bar synced with a 5-axis SVG origin flavor radar & coffret builder.",
      ar: "كاكاو مخملي وكريمة دافئة ونحاس وفستق مع لوح شوكولاتة ثلاثي الأبعاد حي ورادار نكهات SVG خماسي.",
    },
    craftNote: {
      fa: "تبلت شکلات ۳D براق Three.js · رادار طعم ۵محوره SVG",
      en: "Glossy 3D Three.js Chocolate Bar · 5-Axis SVG Flavor Radar",
      ar: "لوح شوكولاتة ٣D حي · رادار نكهات خماسي SVG",
    },
    paletteAccent: "#c97848",
    paletteBg: "#24130d",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#24130d]/88 border-[#c97848]/30 text-[#f6ede4]",
    navActive: "bg-[#c97848] text-[#24130d]",
    navAccentBtn: "border-[#c97848] bg-[#c97848] text-[#24130d] hover:bg-[#f6ede4] hover:border-[#f6ede4]",
  },
};

export const PREMIER_SLUGS: PremierSlug[] = [
  "haute-joaillerie",
  "vintage-champagne",
  "alpine-rail",
  "kinetic-sculpture",
  "silk-couture",
  "cyber-cybernetics",
  "solar-yacht",
  "rare-vinyl-hifi",
  "orbital-hotel",
  "artisan-chocolatier",
];
