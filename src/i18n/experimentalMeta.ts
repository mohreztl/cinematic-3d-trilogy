export type ExperimentalSlug =
  | "kinetic-zine"
  | "origami-museum"
  | "arcade-retro"
  | "botanical-atlas"
  | "bauhaus-studio"
  | "neon-ramen"
  | "desert-cinema"
  | "ceramic-wheel"
  | "submarine-abyss"
  | "brutalist-arch";

export interface ExperimentalMetaEntry {
  slug: ExperimentalSlug;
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

export const EXPERIMENTAL_EDITIONS: Record<ExperimentalSlug, ExperimentalMetaEntry> = {
  "kinetic-zine": {
    slug: "kinetic-zine",
    romanIndex: "LXXV",
    sourceTag: {
      fa: "چاپ ریسوگراف · زرد اسیدی، آبی کبالت و سرخابی",
      en: "Risograph Print Lab · Acid Chartreuse, Cobalt & Magenta",
      ar: "مطبعة ريسوغراف · أصفر حمضي وكوبالت وفوشيا",
    },
    brand: { fa: "کینتیکا پرینت", en: "Kinetika Press", ar: "كينيتيكا برس" },
    discipline: {
      fa: "آتلیهٔ پوستر ریسوگراف · شبیه‌ساز خطای رجیستر چاپ",
      en: "Risograph Zine Foundry · Live Ink Misregistration",
      ar: "استوديو ملصقات ريسوغراف · محاكي إزاحة الحبر",
    },
    title: {
      fa: "کارگاه پوستر ریسوگراف با شبیه‌ساز زندهٔ جابه‌جایی لایه‌های جوهر و ساخت پوستر",
      en: "Tactile Risograph zine press with live ink misregistration & poster composer",
      ar: "ورشة ملصقات ريسوغراف مع محاكاة حيّة لإزاحة طبقات الحبر وتصميم الملصق",
    },
    summary: {
      fa: "هویت گرافیکی تند و چاپی روی کاغذ کاهی با زرد اسیدی (#E8FF52)، آبی ریسو (#0D25B8) و سرخابی (#FF1E6E)؛ اسلایدر زندهٔ خطای رجیستر چاپ، ۳ ترکیب جوهر سویا و پیش‌نمایش آنی پوستر.",
      en: "Unapologetic screenprint press on raw newsprint with acid chartreuse (#E8FF52), Riso blue (#0D25B8), and fluorescent pink—featuring a live ink misregistration offset slider and interactive zine poster composer.",
      ar: "مطبعة جريئة بالأصفر الحمضي والأزرق الكوبالتي والفوشيا مع شريط حي لإزاحة طبقات الحبر وتخصيص الملصق فوراً.",
    },
    craftNote: {
      fa: "شبیه‌ساز زندهٔ رجیستر جوهر ریسو · پالت اسیدی و کبالت",
      en: "Live Risograph ink-offset studio · Acid & Cobalt press",
      ar: "محاكي إزاحة حبر ريسوغراف حي · ألوان فائقة الجرأة",
    },
    paletteAccent: "#0d25b8",
    paletteBg: "#f7f4ea",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#f7f4ea]/95 border-[#121212] text-[#121212]",
    navActive: "bg-[#0d25b8] text-[#e8ff52]",
    navAccentBtn: "border-[#121212] bg-[#e8ff52] text-[#121212] hover:bg-[#ff1e6e] hover:text-white hover:border-[#ff1e6e]",
  },
  "origami-museum": {
    slug: "origami-museum",
    romanIndex: "LXXVI",
    sourceTag: {
      fa: "معماری تاخوردهٔ کاغذی · پنل سه‌بعدی CSS و خرمالویی",
      en: "Folded Paper Architecture · Live 3D CSS Origami",
      ar: "عمارة الأوريغامي الورقية · طي ثلاثي الأبعاد حي",
    },
    brand: { fa: "پاویون کامی", en: "KAMI Pavilion", ar: "جناح كامي" },
    discipline: {
      fa: "موزهٔ معماری اوریگامی · تاشدن زندهٔ سه‌بعدی",
      en: "Origami Architecture Museum · 3D Fold Inspector",
      ar: "متحف عمارة الأوريغامي · مستكشف الطي ثلاثي الأبعاد",
    },
    title: {
      fa: "موزهٔ سازه‌های کاغذی با بروشور معماری سه‌بعدی که با اسلایدر زنده تا و باز می‌شود",
      en: "Daylight cotton-paper architecture museum with live 3D CSS folding pavilion",
      ar: "متحف العمارة الورقية مع مجسّم ثلاثي الأبعاد يُطوى ويُفتح حياً بالتحكّم",
    },
    summary: {
      fa: "روی بوم پنبهٔ سفیدنشده (#FBF9F4) با خطوط تاشدن معماری و اکسنت سرخ خرمالویی (#E84A27)؛ بروشور سه‌تایی CSS سه‌بعدی که با زاویهٔ تاشدن، پرسپکتیو و سایهٔ خط تا زنده تغییر شکل می‌دهد.",
      en: "Unbleached cotton paper (#FBF9F4) and persimmon architectural pin (#E84A27) framing an interactive 3D perspective tri-fold origami structure that physically creases and unfolds in real time.",
      ar: "ورق قطن غير مبيّض ولمسة أحمر كاكي مع بنية أوريغامي ثلاثية الأبعاد تُطوى وتنفتح بسلاسة فورية.",
    },
    craftNote: {
      fa: "تاشدن زندهٔ سه‌بعدی CSS · پالت پنبه و خرمالویی",
      en: "Interactive 3D CSS crease engine · Cotton & Persimmon",
      ar: "محرّك طي CSS ثلاثي الأبعاد · قطن وأحمر كاكي",
    },
    paletteAccent: "#e84a27",
    paletteBg: "#fbf9f4",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#fbf9f4]/94 border-[#232325]/15 text-[#232325]",
    navActive: "bg-[#232325] text-[#fbf9f4]",
    navAccentBtn: "border-[#e84a27] bg-[#e84a27] text-white hover:bg-[#232325] hover:border-[#232325]",
  },
  "arcade-retro": {
    slug: "arcade-retro",
    romanIndex: "LXXVII",
    sourceTag: {
      fa: "کنسول دستی رترو · نقاشی پیکسلی ۱۶×۱۶ و صدای چیپ‌تون",
      en: "Retro Handheld OS · Playable 16×16 Pixel & Chiptune",
      ar: "جهاز ألعاب ريترو · رسم بكسل ١٦×١٦ وصوت 8-Bit",
    },
    brand: { fa: "پیکسل‌کرفت او‌اس", en: "PixelCraft OS", ar: "بيكسل كرافت" },
    discipline: {
      fa: "کنسول کارتریج دستی · بوم پیکسلی تعاملی و Web Audio",
      en: "Collectible Handheld Computer · Live Pixel Canvas",
      ar: "حاسوب محمول كلاسيكي · لوحة بكسل وصوت حي",
    },
    title: {
      fa: "سیستم‌عامل کنسول دستی دهه ۹۰ با ادیتور زندهٔ پیکسل ۱۶×۱۶، فیلتر LCD و صدای ۸ بیتی",
      en: "Atomic-purple retro handheld OS with live 16×16 sprite painter & 8-bit synth",
      ar: "واجهة جهاز محمول كلاسيكي مع رسّام بكسل حي ١٦×١٦ وفلتر LCD وصوت 8-Bit",
    },
    summary: {
      fa: "بدنهٔ پلاستیک کرم رترو (#EAE5D9)، بنفش شفاف (#6E2CF2)، نارنجی تانجرین و صفحهٔ LCD زیتونی؛ کاربر می‌تواند مستقیماً روی بوم ۱۶×۱۶ پیکسل بکشد، حالت CRT/LCD عوض کند و نت‌های چیپ‌تون بنوازد.",
      en: "Warm molded cream plastic (#EAE5D9), translucent berry purple (#6E2CF2), and glowing olive dot-matrix LCD housing a playable 16×16 pixel sprite painter, preset cartridges, and Web Audio 8-bit chiptune.",
      ar: "تصميم صناعي كلاسيكي بالبلاستيك الكريمي والبنفسجي الشفاف وشاشة LCD زيتونية مع رسّام بكسل تفاعلي ونغمات 8-Bit.",
    },
    craftNote: {
      fa: "ادیتور زندهٔ پیکسل ۱۶×۱۶ · صدای ۸ بیتی · فیلتر CRT/LCD",
      en: "Playable 16×16 pixel painter · Web Audio 8-bit · CRT/LCD",
      ar: "رسّام بكسل تفاعلي ١٦×١٦ · صوت 8-Bit · تبديل CRT/LCD",
    },
    paletteAccent: "#6e2cf2",
    paletteBg: "#eae5d9",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#eae5d9]/95 border-[#1e1b24]/25 text-[#1e1b24]",
    navActive: "bg-[#6e2cf2] text-white",
    navAccentBtn: "border-[#ff6b1a] bg-[#ff6b1a] text-white hover:bg-[#1e1b24] hover:border-[#1e1b24]",
  },
  "botanical-atlas": {
    slug: "botanical-atlas",
    romanIndex: "LXXVIII",
    sourceTag: {
      fa: "اطلس گیاه‌شناسی ۱۸۸۹ · کتاب دوصفحه‌ای و کشوی نمونه",
      en: "1889 Naturalist Herbarium · Open Book Spread",
      ar: "أطلس نباتات ١٨٨٩ · كتاب مفتوح ودرج العينات",
    },
    brand: { fa: "هرباریوم ۱۸۸۹", en: "Herbarium 1889", ar: "هيرباريوم ١٨٨٩" },
    discipline: {
      fa: "آرشیو علمی گیاهان فشرده · کشوی تعاملی گونه‌ها",
      en: "Botanical Field Atlas · Interactive Specimen Drawer",
      ar: "أطلس نباتي ميداني · درج عينات تفاعلي",
    },
    title: {
      fa: "کتاب باز دوصفحه‌ای گیاه‌شناسی قرن نوزدهم با شیرازهٔ میانی و پین‌های تشریح نمونه",
      en: "Open two-page 1889 naturalist folio with center spine, pins & flora drawer",
      ar: "كتاب نباتات مفتوح من صفحتين بعمود وسطي ودبابيس تشريح ودرج عينات",
    },
    summary: {
      fa: "طراحی دقیق شبیه به کتاب کلکسیونی باز روی کاغذ پوستی کهنه (#F2EAD7)، سبز جنگلی (#1F4037) و زعفرانی؛ دارای خط عطف کتاب، پین‌های کلیک‌پذیر روی پلیت‌های گیاه‌شناسی و کشوی انتخاب ۴ گونهٔ نادر.",
      en: "Constructed as an open collector's book spread on aged vellum (#F2EAD7) and forest ink (#1F4037) with a real spine shadow, clickable anatomical specimen pins, and a 4-species herbarium drawer.",
      ar: "مصمم ككتاب مفتوح على ورق برشمان عتيق وأخضر غابي مع ظل عمود الكتاب ودبابيس تفاعلية ودرج لـ٤ فصائل نادرة.",
    },
    craftNote: {
      fa: "چیدمان کتاب باز دوصفحه‌ای · پین‌های نمونه · کاغذ پوستی",
      en: "Double-page book spread · Specimen pins · Aged vellum",
      ar: "تخطيط كتاب مفتوح · دبابيس علمية · ورق برشمان",
    },
    paletteAccent: "#1f4037",
    paletteBg: "#f2ead7",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#f2ead7]/95 border-[#2e241c]/22 text-[#2e241c]",
    navActive: "bg-[#1f4037] text-[#f2ead7]",
    navAccentBtn: "border-[#c88a2b] bg-[#c88a2b] text-[#1c1610] hover:bg-[#1f4037] hover:text-[#f2ead7] hover:border-[#1f4037]",
  },
  "bauhaus-studio": {
    slug: "bauhaus-studio",
    romanIndex: "LXXIX",
    sourceTag: {
      fa: "کانستراکتیویسم باوهاوس · گرید ۳ پیکسلی و سازندهٔ SVG",
      en: "Weimar Bauhaus Constructivism · Live SVG Composer",
      ar: "بنائية باوهاوس · شبكة هندسية ومصمّم SVG حي",
    },
    brand: { fa: "وایمار فرم ۲۶", en: "Weimar Form 26", ar: "فايمار فورم ٢٦" },
    discipline: {
      fa: "آتلیهٔ هندسهٔ باوهاوس · ترکیب‌بندی زندهٔ دایره و مثلث",
      en: "Geometric Design School · Interactive Composition Engine",
      ar: "مدرسة باوهاوس الهندسية · محرّك تكوين تفاعلي",
    },
    title: {
      fa: "اتاقک‌های نامتقارن باوهاوس با رنگ‌های اصلی سرخ، زرد و آبی و مولد زندهٔ پوستر SVG",
      en: "Thick-ruled asymmetric Bauhaus chambers with live interactive geometric composer",
      ar: "غرف باوهاوس غير متماثلة بالألوان الأساسية مع مولّد ملصقات هندسية SVG حي",
    },
    summary: {
      fa: "کل صفحه به اتاقک‌های هندسی با خط مشکی ۳ پیکسلی و رنگ‌های خالص سرخ (#D92B2B)، زرد (#F2B705) و آبی (#1647A6) تقسیم شده؛ موتور زندهٔ ترکیب‌بندی SVG با کنترل زاویه، مقیاس و چیدمان اشکال.",
      en: "A strict 3px-ruled architectural Mondrian/Kandinsky chamber grid in ivory (#F5F2EB), primary red (#D92B2B), yellow (#F2B705), and blue (#1647A6), anchored by a live parametric SVG Bauhaus poster engine.",
      ar: "شبكة غرف هندسية بحدود سوداء سميكة وألوان باوهاوس الأساسية مع محرّك بارامتري حي لتوليد ملصقات SVG.",
    },
    craftNote: {
      fa: "گرید اتاقکی ۳ پیکسلی · مولد زندهٔ پوستر باوهاوس SVG",
      en: "3px Bauhaus chamber grid · Live parametric SVG composer",
      ar: "شبكة غرف ٣ بكسل · مولّد ملصقات باوهاوس SVG حي",
    },
    paletteAccent: "#d92b2b",
    paletteBg: "#f5f2eb",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#f5f2eb]/96 border-[#121212] text-[#121212]",
    navActive: "bg-[#121212] text-[#f2b705]",
    navAccentBtn: "border-[#121212] bg-[#d92b2b] text-white hover:bg-[#1647a6] hover:border-[#1647a6]",
  },
  "neon-ramen": {
    slug: "neon-ramen",
    romanIndex: "LXXX",
    sourceTag: {
      fa: "کوچهٔ نئون توکیو · سازندهٔ کاسهٔ رامن و بلیت چاپی",
      en: "Tokyo Midnight Yokocho · Ramen Builder & Ticket",
      ar: "زقاق طوكيو النيوني · منسّق الرامن وتذكرة الطلب",
    },
    brand: { fa: "یوکوچو نایت", en: "Yokocho Night", ar: "يوكوتشو نايت" },
    discipline: {
      fa: "آشپزخانهٔ شبانهٔ توکیو · بلیت سفارش و عطر اومامی",
      en: "Midnight Neon Izakaya · Live Bowl Customizer",
      ar: "مطبخ رامن ليلي · تخصيص الطبق ومقياس الأومامي",
    },
    title: {
      fa: "کوچهٔ بارانی و تابلوهای نئون توکیو با سازندهٔ زندهٔ کاسهٔ رامن و قبض چاپی دستگاه بلیت",
      en: "Rain-slicked Tokyo neon alley with interactive ramen customizer & vending ticket",
      ar: "زقاق طوكيو النيوني الماطر مع مصمّم وعاء الرامن وتذكرة الطلب الكلاسيكية",
    },
    summary: {
      fa: "نور نئون صورتی ساکورا (#FF2E88)، فانوس کهربایی (#FFB800) و فیروزه‌ای روی شب نیلی توکیو؛ انتخابگر زندهٔ غلظت عصاره، بافت نودل، تندی و مخلفات که رسید کاغذی دستگاه بلیت ژاپنی را آنی چاپ می‌کند.",
      en: "Electric sakura pink (#FF2E88), lantern amber (#FFB800), and cyan signage in midnight indigo—paired with a live broth, noodle, spice & topping customizer that updates an authentic Japanese shokken meal ticket.",
      ar: "لافتات نيون وردية وكهرمانية وسماوية في ليل طوكيو مع تخصيص حي للمرق والنودلز والتوابل وتحديث فوري لتذكرة الطلب.",
    },
    craftNote: {
      fa: "تابلوهای نئون عمودی · سازندهٔ رامن و رسید بلیت ژاپنی",
      en: "Neon vertical signage · Live bowl builder & meal ticket",
      ar: "لافتات نيون عمودية · مصمّم الرامن وتذكرة يابانية",
    },
    paletteAccent: "#ff2e88",
    paletteBg: "#0b0a12",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#0b0a12]/88 border-[#ff2e88]/30 text-[#faf6ff]",
    navActive: "bg-[#ff2e88] text-[#0b0a12]",
    navAccentBtn: "border-[#ffb800] bg-[#ffb800] text-[#0b0a12] hover:bg-[#00f0ff] hover:border-[#00f0ff]",
  },
  "desert-cinema": {
    slug: "desert-cinema",
    romanIndex: "LXXXI",
    sourceTag: {
      fa: "رصدخانهٔ کویر · نورگیر دایره‌ای و ساعت زندهٔ خورشید",
      en: "Kavir Solar Observatory · Live 24h Sky Scrubber",
      ar: "مرصد الصحراء · فتحة قبة دائرية وساعة الشمس",
    },
    brand: { fa: "رصدخانهٔ کویر", en: "Kavir Observatory", ar: "مرصد كوير" },
    discipline: {
      fa: "معماری خشت مدرن و نجوم · تغییر زندهٔ آسمان ۲۴ ساعته",
      en: "Adobe Desert Astronomy · Real-Time Solar Dial",
      ar: "عمارة طينية وفلك صحراوي · تحوّل السماء ٢٤ ساعة",
    },
    title: {
      fa: "نورگیر دایره‌ای معماری کویر با اسلایدر زندهٔ ۲۴ ساعته که آسمان کل صفحه را تغییر می‌دهد",
      en: "Modernist desert oculus whose live 24-hour solar dial transforms the entire sky",
      ar: "قبة صحراوية دائرية يحوّل شريطها الشمسي سماء الصفحة كاملة بين الفجر والمجرة",
    },
    summary: {
      fa: "ترکیب معماری کاهگل گرم (#E7D5BC)، اخرایی (#A44A28) و آسمان پرستارهٔ نیمه‌شب (#131B2E)؛ با کشیدن ساعت خورشیدی از طلوع تا کهکشان راه شیری، طیف آسمان، زاویهٔ سایه، ستارگان و دمای کویر زنده عوض می‌شود.",
      en: "Iranian-modernist rammed-earth geometry centered on a circular sky oculus—scrubbing the 24-hour solar dial smoothly shifts the entire page from golden dawn to high zenith, saffron dusk, and starlit Milky Way.",
      ar: "عمارة طينية حديثة تتوسطها فتحة سماوية دائرية يبدّل مؤشّرها الشمسي ألوان السماء والنجوم ودرجة الحرارة لحظياً.",
    },
    craftNote: {
      fa: "تغییر زندهٔ تم روز تا شب کهکشان · نورگیر دایره‌ای",
      en: "Live 24h Dawn→Milky Way theme morph · Circular oculus",
      ar: "تحوّل حي للسمة من الفجر إلى المجرة · قبة دائرية",
    },
    paletteAccent: "#d48c46",
    paletteBg: "#131b2e",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#131b2e]/78 border-[#e7d5bc]/22 text-[#f6eee2]",
    navActive: "bg-[#d48c46] text-[#131b2e]",
    navAccentBtn: "border-[#e7d5bc]/50 bg-[#a44a28] text-[#fbf6ef] hover:bg-[#d48c46] hover:text-[#131b2e]",
  },
  "ceramic-wheel": {
    slug: "ceramic-wheel",
    romanIndex: "LXXXII",
    sourceTag: {
      fa: "کارگاه سفال و کوره · چرخ سفالگری زنده SVG و ۵ لعاب",
      en: "Stoneware Pottery Atelier · Live SVG Vessel Lathe",
      ar: "ورشة خزف وفرن · عجلة فخّار SVG حيّة و٥ طلاءات",
    },
    brand: { fa: "کارگاه گِل و کوره", en: "Clay & Kiln", ar: "طين وفرن" },
    discipline: {
      fa: "سفالگری دست‌ساز و شیمی لعاب · فرم‌دهی زندهٔ ظرف",
      en: "Artisanal Ceramics · Parametric Vessel Shaper",
      ar: "خزف يدوي وكيمياء التزجيج · تشكيل آنية حي",
    },
    title: {
      fa: "آتلیهٔ سفالگری با چرخ فرم‌دهی زندهٔ ظرف (SVG) و انتخاب ۵ لعاب واقعی کورهٔ ۱۲۴۰ درجه",
      en: "Tactile stoneware studio with live interactive SVG pottery lathe & 5 kiln glazes",
      ar: "أتيليه خزف حسّي مع مخرطة فخّار SVG تفاعلية و٥ طلاءات فرن حقيقية",
    },
    summary: {
      fa: "بافت گرم خاک خام (#EDE6DC)، سفال پخته (#B85D3B) و لعاب سلادون (#6F8F7B)؛ کاربر با ۳ اسلایدر دهانه، شکم و گردن، فرم ظرف سرامیکی را زنده می‌تراشد و ۵ لعاب کوره با دمای پخت واقعی را تست می‌کند.",
      en: "Warm raw stoneware clay (#EDE6DC), bisque terracotta (#B85D3B), and celadon glaze (#6F8F7B) featuring a real-time parametric SVG ceramic vessel lathe and 5 firing glazes with kiln temperature telemetry.",
      ar: "لوحة الطين الخام والفخّار والسيلادون مع مخرطة SVG حيّة لنحت شكل الإناء واختبار ٥ طلاءات حرارية بدرجة الفرن.",
    },
    craftNote: {
      fa: "چرخ سفالگری پارامتریک SVG · ۵ لعاب کوره · پالت خاک خام",
      en: "Live SVG ceramic vessel lathe · 5 kiln glazes · Raw clay",
      ar: "مخرطة فخّار SVG تفاعلية · ٥ طلاءات فرن · ألوان طينية",
    },
    paletteAccent: "#6f8f7b",
    paletteBg: "#ede6dc",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#ede6dc]/94 border-[#262320]/16 text-[#262320]",
    navActive: "bg-[#262320] text-[#ede6dc]",
    navAccentBtn: "border-[#b85d3b] bg-[#b85d3b] text-white hover:bg-[#6f8f7b] hover:border-[#6f8f7b]",
  },
  "submarine-abyss": {
    slug: "submarine-abyss",
    romanIndex: "LXXXIII",
    sourceTag: {
      fa: "زیردریایی ژرفای ۱۱ کیلومتر · دریچه تیتانیوم و سونار عمق",
      en: "Hadal 11,000m Bathyscaphe · Live Depth Dive HUD",
      ar: "غوّاصة الأعماق ١١ كم · كوّة تيتانيوم ومؤشر ضغط حي",
    },
    brand: { fa: "هادال ۱۱۰۰۰", en: "Hadal 11,000", ar: "هادال ١١٠٠٠" },
    discipline: {
      fa: "اکتشاف درازگودال ماریانا · شبیه‌ساز غوص و فشار بار",
      en: "Deep-Sea Trench Exploration · Hydrostatic Dive Sim",
      ar: "استكشاف خندق ماريانا · محاكي الغوص والضغط المائي",
    },
    title: {
      fa: "دریچهٔ تیتانیومی زیردریایی با اسلایدر غوص از سطح اقیانوس تا عمق ۱۰٬۹۲۸ متری ماریانا",
      en: "Titanium submersible porthole HUD with live 0m→10,928m Mariana Trench dive sim",
      ar: "كوّة غواصة تيتانيوم مع محاكي غوص حي من السطح حتى عمق ١٠٬٩٢٨ متر في ماريانا",
    },
    summary: {
      fa: "تاریکی عمیق اقیانوس (#030A14) با درخشش بیولومینسانس فیروزه‌ای (#00F5D4) و هشدار کهربایی؛ کشیدن عمق غوص به‌صورت زنده فشار بار (تا ۱٬۰۸۶ بار)، نور آب، موج سونار و جانداران کشف‌شده را تغییر می‌دهد.",
      en: "Abyssal trench ink (#030A14), bioluminescent cyan (#00F5D4), and sonar amber inside a circular titanium viewport—scrubbing depth from 0m to 10,928m updates bar pressure, ocean hue, sonar ping & species log.",
      ar: "أعماق المحيط المظلمة بوهج سيان حيوي وكهرمان السونار؛ تحريك العمق يحدّث الضغط المائي واللون وسجل الكائنات العميقة.",
    },
    craftNote: {
      fa: "دریچهٔ دایره‌ای زیردریایی · غوص زنده تا ۱۰٬۹۲۸ متر",
      en: "Submersible porthole HUD · Live 0–10,928m dive gauge",
      ar: "كوّة غواصة تفاعلية · شريط غوص حي حتى ١٠٬٩٢٨ متر",
    },
    paletteAccent: "#00f5d4",
    paletteBg: "#030a14",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#030a14]/86 border-[#00f5d4]/25 text-[#e8fbf8]",
    navActive: "bg-[#00f5d4] text-[#030a14]",
    navAccentBtn: "border-[#ff9f1c] bg-[#ff9f1c] text-[#030a14] hover:bg-[#00f5d4] hover:border-[#00f5d4]",
  },
  "brutalist-arch": {
    slug: "brutalist-arch",
    romanIndex: "LXXXIV",
    sourceTag: {
      fa: "بتن خام و نقشهٔ CAD · سوئیچ زندهٔ «بتن ↔ بلوپرینت»",
      en: "Beton Brut & CAD Sheet · Live Photo↔Blueprint Flip",
      ar: "خرسانة خام ومخطّط CAD · تبديل حي بين الواقع والأزرق",
    },
    brand: { fa: "بتن بروت ۰۹", en: "Beton Brut 09", ar: "بيتون بروت ٠٩" },
    discipline: {
      fa: "معماری بروتالیست سوئیسی · خط‌کش مختصات ماوس و X-Ray",
      en: "Swiss Concrete Engineering · Live Blueprint X-Ray",
      ar: "هندسة الخرسانة السويسرية · أشعة بلوبرینت حية",
    },
    title: {
      fa: "میز نقشه‌کشی معماری با خط‌کش میلی‌متری زندهٔ نشانگر و کلید تبدیل کل صفحه به بلوپرینت",
      en: "Exposed architectural CAD board with live cursor millimeter crosshairs & Blueprint flip",
      ar: "لوحة رسم هندسي بمؤشّر إحداثيات حي ومفتاح تحويل الصفحة كاملة إلى مخطّط أزرق",
    },
    summary: {
      fa: "با یک کلیک کل صفحه بین حالت «عکاسی بتن خام (#D6D8D5)» و «نقشهٔ فنی بلوپرینت آبی (#0E3B8C)» با اکسنت نارنجی کارگاهی (#FF4D00) تغییر می‌کند؛ همراه با خط‌کش مختصات زندهٔ ماوس و محاسبه‌گر طرهٔ بتنی.",
      en: "A precision drafting board with live cursor millimeter coordinate crosshairs, structural cantilever span calculator, and a 1-click global switch flipping raw concrete photography (#D6D8D5) into technical cyanotype CAD blueprint (#0E3B8C).",
      ar: "لوحة رسم معماري بإحداثيات ملليمترية تتبع المؤشر ومفتاح واحد يبدّل الصفحة بين صور الخرسانة والمخطّط الهندسي الأزرق.",
    },
    craftNote: {
      fa: "سوئیچ کل صفحه «بتن ↔ بلوپرینت» · مختصات زندهٔ ماوس",
      en: "Global Concrete↔Blueprint flip · Live CAD crosshairs",
      ar: "تبديل شامل للخرسانة والبلوبرینت · إحداثيات حية",
    },
    paletteAccent: "#ff4d00",
    paletteBg: "#d6d8d5",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#d6d8d5]/94 border-[#1a1d21]/25 text-[#1a1d21]",
    navActive: "bg-[#0e3b8c] text-white",
    navAccentBtn: "border-[#ff4d00] bg-[#ff4d00] text-white hover:bg-[#0e3b8c] hover:border-[#0e3b8c]",
  },
};

export const EXPERIMENTAL_SLUGS: ExperimentalSlug[] = [
  "kinetic-zine",
  "origami-museum",
  "arcade-retro",
  "botanical-atlas",
  "bauhaus-studio",
  "neon-ramen",
  "desert-cinema",
  "ceramic-wheel",
  "submarine-abyss",
  "brutalist-arch",
];
