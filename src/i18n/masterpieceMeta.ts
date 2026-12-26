export type MasterpieceSlug =
  | "darband-estates"
  | "vitesse-gt"
  | "safran-maison"
  | "calibre-geneve"
  | "aero-horizon"
  | "atelier-kinetik"
  | "oud-alchemie"
  | "forma-furniture"
  | "lumen-cinema"
  | "meridian-hotel";

export interface MasterpieceMetaEntry {
  slug: MasterpieceSlug;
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

export const MASTERPIECE_EDITIONS: Record<MasterpieceSlug, MasterpieceMetaEntry> = {
  "darband-estates": {
    slug: "darband-estates",
    romanIndex: "LV",
    sourceTag: {
      fa: "املاک و معماری فوق‌لوکس · Awwwards Architecture",
      en: "Ultra-Luxury Real Estate · Awwwards Architecture",
      ar: "عقارات وعمارة فائقة الفخامة · Awwwards",
    },
    brand: { fa: "رزیدنس دربند", en: "Darband Residences", ar: "دربند ريزيدنس" },
    discipline: {
      fa: "عمارت خصوصی کوهستانی · اسلایدر روز و شب",
      en: "Private Mountain Villas · Day/Dusk Slider",
      ar: "فلل جبلية خاصة · شريط النهار والغسق",
    },
    title: {
      fa: "عمارت‌های تراورتن معلق با اسلایدر زندهٔ روز و شب و انتخابگر پلان طبقات",
      en: "Cantilevered travertine estates with interactive Day/Dusk clip-path slider",
      ar: "فلل ترافرتين معلّقة مع شريط مقارنة حي بين النهار والغسق",
    },
    summary: {
      fa: "لندینگ پیج املاک فوق‌لوکس با عکاسی معماری اختصاصی، اسلایدر مقایسه‌ای زندهٔ نور روز و گرگ‌ومیش استخر بی‌نهایت، مشخصات سه طبقهٔ عمارت و رزرو بازدید خصوصی.",
      en: "Architectural Digest-grade real estate flagship featuring a tactile clip-path Day-to-Dusk lighting comparison slider, elevation floor breakdowns, and private viewing concierge.",
      ar: "صفحة عقارات فاخرة بشريط سحب حي للمقارنة بين إضاءة النهار والغسق فوق المسبح اللانهائي وتفاصيل الطوابق وحجز الزيارة الخاصة.",
    },
    craftNote: {
      fa: "اسلایدر زندهٔ روز/شب · ۳ عکس معماری اختصاصی · GSAP",
      en: "Live Day/Dusk drag slider · 3 Architecture plates · GSAP",
      ar: "شريط مقارنة نهار/غسق · ٣ لوحات معمارية · GSAP",
    },
    paletteAccent: "#c8a472",
    paletteBg: "#11100e",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#11100e]/82 border-[#c8a472]/26 text-[#f6f1e8]",
    navActive: "bg-[#c8a472] text-[#11100e]",
    navAccentBtn: "border-[#c8a472]/50 text-[#f6f1e8] hover:bg-[#c8a472] hover:text-[#11100e]",
  },
  "vitesse-gt": {
    slug: "vitesse-gt",
    romanIndex: "LVI",
    sourceTag: {
      fa: "لانچ ابرخودروی برقی · Awwwards Automotive",
      en: "Electric Hypercar Launch · Awwwards Automotive",
      ar: "إطلاق هايبركار كهربائية · Awwwards",
    },
    brand: { fa: "ویتس اتومبیلی", en: "Vitesse Automobili", ar: "فيتيس أوتوموبيلي" },
    discipline: {
      fa: "ابرخودروی ۱٬۸۵۰ اسبی · کاکپیت Strada / Corsa",
      en: "1,850 HP Electric Hypercar · Telemetry Modes",
      ar: "هايبركار 1,850 حصان · أوضاع القيادة الحية",
    },
    title: {
      fa: "لانچ سینمایی ابرخودرو با تغییر زندهٔ حالت رانندگی، تله‌متری و گالری آیرودینامیک",
      en: "Monochrome-crimson hypercar premiere with live Strada/Sport/Corsa cockpit",
      ar: "إطلاق سينمائي لسيارة خارقة مع تبديل حي لأوضاع القيادة والتليمترية",
    },
    summary: {
      fa: "طراحی سطح پورشه و ریماک با ۳ رندر استودیویی کربن و نور قرمز، کلید تغییر زندهٔ حالت Strada / Sport / Corsa که داون‌فورس و منحنی شتاب را آنی به‌روزرسانی می‌کند.",
      en: "Studio obsidian-carbon automotive premiere powered by live Strada/Sport/Corsa drive mode telemetry, dynamic downforce gauge, forged carbon cockpit plates, and build allocation desk.",
      ar: "عرض سيارات فاخر بـ٣ لوحات كربون استوديوية ومبدّل حي لأوضاع Strada/Sport/Corsa يحدّث القوة السفلية والتسارع فورياً.",
    },
    craftNote: {
      fa: "۳ حالت رانندگی زنده · ۳ رندر CGI خودرو · نمودار گشتاور",
      en: "3 Live drive modes · 3 Hypercar studio plates · Torque curve",
      ar: "٣ أوضاع قيادة حية · ٣ رندرات CGI · منحنى العزم",
    },
    paletteAccent: "#e11d48",
    paletteBg: "#07080a",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#090a0d]/84 border-[#e11d48]/32 text-[#f8fafc]",
    navActive: "bg-[#e11d48] text-white",
    navAccentBtn: "border-[#e11d48]/55 text-[#ffe4e6] hover:bg-[#e11d48] hover:text-white",
  },
  "safran-maison": {
    slug: "safran-maison",
    romanIndex: "LVII",
    sourceTag: {
      fa: "رستوران ۳ ستاره میشلن · Gastronomy Editorial",
      en: "3-Star Michelin Dining · Gastronomy Editorial",
      ar: "مطعم ٣ نجوم ميشلان · فنون الطهي",
    },
    brand: { fa: "سفران مِزون", en: "Safran Maison", ar: "سافران ميزون" },
    discipline: {
      fa: "آشپزی تئاترال و میز سرآشپز · منوی ۷ وعده‌ای",
      en: "Haute Gastronomy · 7-Course Tasting Menu",
      ar: "طهي فاخر · قائمة تذوّق من ٧ أطباق",
    },
    title: {
      fa: "گالری تاریک میشلن با منوی تعاملی ۷ وعده، تصویر غذاها و رزرو میز سرآشپز",
      en: "Chiaroscuro Michelin dining room with interactive 7-course tasting menu",
      ar: "قاعة طعام ميشلان داكنة مع قائمة تذوق تفاعلية وحجز طاولة الشيف",
    },
    summary: {
      fa: "الهام‌گرفته از Noma و Frantzén؛ فضای شمع‌افروختهٔ بلوط سوخته، انتخابگر زندهٔ وعده‌های منو با نمایش تصویر بشقاب و یادداشت طعم، و فرم رزرو صندلی‌های میز سرآشپز.",
      en: "Moody charred-oak culinary flagship where each selected tasting course shifts studio dish photography, terroir sourcing, sommelier notes, and an instant 12-seat counter reservation.",
      ar: "تجربة طهي فاخرة مستوحاة من Noma مع تبديل صور الأطباق وملاحظات المذاق لكل وجبة وحجز فوري لطاولة الشيف.",
    },
    craftNote: {
      fa: "منوی تعاملی ۷ وعده · عکاسی میشلن · رزرو میز سرآشپز",
      en: "Interactive 7-course menu · Michelin plates · Counter booking",
      ar: "قائمة تذوق تفاعلية · تصوير طهي فاخر · حجز فوري",
    },
    paletteAccent: "#d99b38",
    paletteBg: "#0f0c0a",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#120e0b]/84 border-[#d99b38]/28 text-[#f7efe4]",
    navActive: "bg-[#d99b38] text-[#120e0b]",
    navAccentBtn: "border-[#d99b38]/50 text-[#f7efe4] hover:bg-[#d99b38] hover:text-[#120e0b]",
  },
  "calibre-geneve": {
    slug: "calibre-geneve",
    romanIndex: "LVIII",
    sourceTag: {
      fa: "ساعت‌سازی سوئیسی · Haute Horlogerie",
      en: "Swiss Haute Horlogerie · Macro Loupe",
      ar: "ساعات سويسرية فاخرة · عدسة مكبّرة حية",
    },
    brand: { fa: "کالیبر ژنو", en: "Calibre Genève", ar: "كاليبر جنيف" },
    discipline: {
      fa: "توربیون اسکلتون · ذره‌بین اپتیکال ۲.۴× زنده",
      en: "Tourbillon Calibre · Live 2.4× Optical Loupe",
      ar: "توربيون ميكانيكي · عدسة فحص بصرية 2.4×",
    },
    title: {
      fa: "بررسی ماکرو موتور توربیون رزگلد با ذره‌بین شیشه‌ای تعقیب‌گر نشانگر",
      en: "Openworked rose-gold tourbillon inspected via live 2.4× optical glass loupe",
      ar: "فحص حركة التوربيون الذهبية عبر عدسة زجاجية مكبّرة تتبع المؤشر",
    },
    summary: {
      fa: "لندینگ ساعت‌سازی در سطح Audemars Piguet و FP Journe؛ حرکت ماوس روی کالیبر، یک ذره‌بین اپتیکال واقعی ۲.۴ برابر را روی چرخ‌دنده‌ها و پل‌های رزگلد باز می‌کند.",
      en: "Museum-grade Geneva horology presentation featuring a real cursor-tracking 2.4× optical glass magnifier over an openworked rose-gold tourbillon plate and interactive complication selector.",
      ar: "عرض ساعات سويسري فاخر يتيح فحص التروس والجسور الذهبية بعدسة مكبّرة حقيقية 2.4× مع مستكشف التعقيدات الميكانيكية.",
    },
    craftNote: {
      fa: "ذره‌بین اپتیکال ۲.۴× زنده · عکاسی ماکرو توربیون · ۴ پیچیدگی",
      en: "Live 2.4× cursor loupe · Macro tourbillon · 4 complications",
      ar: "عدسة مكبّرة 2.4× حية · تصوير ماكرو · ٤ تعقيدات",
    },
    paletteAccent: "#d49b6a",
    paletteBg: "#0a0a0c",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#0b0b0e]/85 border-[#d49b6a]/28 text-[#f5efe8]",
    navActive: "bg-[#d49b6a] text-[#0a0a0c]",
    navAccentBtn: "border-[#d49b6a]/50 text-[#f5efe8] hover:bg-[#d49b6a] hover:text-[#0a0a0c]",
  },
  "aero-horizon": {
    slug: "aero-horizon",
    romanIndex: "LIX",
    sourceTag: {
      fa: "هوانوردی خصوصی · Ultra-Long-Range Jet",
      en: "Private Aviation · Ultra-Long-Range Charter",
      ar: "الطيران الخاص · رحلات بعيدة المدى",
    },
    brand: { fa: "آئرو هورایزن", en: "Aero Horizon", ar: "آيرو هورايزن" },
    discipline: {
      fa: "جت شخصی فرابرد · نقشهٔ مسیر و کابین",
      en: "Private Jet Fleet · Live Flight Range Map",
      ar: "أسطول طائرات خاصة · خريطة المسارات والكابينة",
    },
    title: {
      fa: "پرواز بدون توقف روی باند گرگ‌ومیش با محاسبه‌گر مسیر ماخ و انتخابگر کابین",
      en: "Twilight tarmac aviation flagship with live Mach route arc & cabin zones",
      ar: "طيران خاص مع خريطة مسارات حيّة بسرعة ماخ واستعراض مناطق الكابينة",
    },
    summary: {
      fa: "الهام‌گرفته از VistaJet و Gulfstream؛ نقشهٔ تعاملی مسیر پرواز (تهران ↔ دبی، زوریخ، لندن، توکیو) با محاسبهٔ زمان پرواز و ماخ، به همراه گالری کابین ترمه و سنگ تراورتن.",
      en: "Gulfstream-caliber private aviation flagship with an interactive SVG flight-arc calculator (Tehran/Dubai to Zurich, London, Tokyo), Mach speed telemetry, and bespoke cashmere cabin views.",
      ar: "منصة طيران خاص بخريطة قوس طيران تفاعلية لحساب المدة والسرعة بين المدن العالمية ومعرض كابينة الكشمير والترافرتين.",
    },
    craftNote: {
      fa: "نقشهٔ پرواز SVG تعاملی · ۳ تصویر هوانوردی · انتخابگر کابین",
      en: "Interactive SVG flight map · 3 Aviation plates · Cabin switcher",
      ar: "خريطة طيران SVG حية · ٣ لوحات طيران · تبديل الكابينة",
    },
    paletteAccent: "#d4b07c",
    paletteBg: "#0a0f18",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#0b111d]/84 border-[#d4b07c]/26 text-[#f2f5fa]",
    navActive: "bg-[#d4b07c] text-[#0a0f18]",
    navAccentBtn: "border-[#d4b07c]/48 text-[#f2f5fa] hover:bg-[#d4b07c] hover:text-[#0a0f18]",
  },
  "atelier-kinetik": {
    slug: "atelier-kinetik",
    romanIndex: "LX",
    sourceTag: {
      fa: "سخت‌افزار هوشمند AI · Apple / Teenage Eng.",
      en: "AI Spatial Hardware · Industrial Design",
      ar: "عتاد ذكاء اصطناعي مكاني · تصميم صناعي",
    },
    brand: { fa: "کینتیک ۰۱", en: "Kinetik 01", ar: "كينيتك 01" },
    discipline: {
      fa: "سخت‌افزار فضایی تیتانیوم · بازرس لایه‌های فنی",
      en: "Titanium AI Wearable · Technical Layer Pins",
      ar: "جهاز ذكاء اصطناعي تيتانيوم · فحص الطبقات التقنية",
    },
    title: {
      fa: "سخت‌افزار فضایی تیتانیوم با بازرس تعاملی لایه‌ها، پین‌های فنی و بنچمارک زنده",
      en: "Industrial titanium AI device with interactive callout pin layer inspector",
      ar: "جهاز تيتانيوم ذكي مع مستكشف طبقات تقنية ودبابيس مواصفات حيّة",
    },
    summary: {
      fa: "ترکیب دقت اپل و Teenage Engineering روی بوم روشن آلومینیومی و برش سیاه سیلیکون؛ بازرس تعاملی ۴ لایه (بدنه، اپتیک، تراشه عصبی، آکوستیک) با پین‌های مهندسی کلیک‌پذیر.",
      en: "Precision industrial hardware showcase blending daylight anodized aluminum with deep obsidian silicon sections, interactive 4-layer engineering callout pins, and neural benchmark switcher.",
      ar: "عرض تصميم صناعي دقيق يجمع الألمنيوم الفاتح مع الأسود السيليكوني ومستكشف تفاعلي لـ٤ طبقات هندسية ومؤشرات أداء.",
    },
    craftNote: {
      fa: "پین‌های مهندسی تعاملی · ۳ رندر سخت‌افزار · بنچمارک زنده",
      en: "Interactive engineering pins · 3 Hardware renders · Benchmarks",
      ar: "دبابيس هندسية تفاعلية · ٣ رندرات عتاد · مؤشرات أداء",
    },
    paletteAccent: "#ff4d00",
    paletteBg: "#f2f2ef",
    isLight: true,
    typography: "tech",
    navSurface: "bg-[#f2f2ef]/90 border-[#141413]/16 text-[#141413]",
    navActive: "bg-[#ff4d00] text-white",
    navAccentBtn: "border-[#141413] bg-[#141413] text-white hover:bg-[#ff4d00] hover:border-[#ff4d00]",
  },
  "oud-alchemie": {
    slug: "oud-alchemie",
    romanIndex: "LXI",
    sourceTag: {
      fa: "عطرسازی نیش پاریسی · Byredo / Le Labo",
      en: "Haute Parfumerie Extrait · Olfactory Mixer",
      ar: "عطور نيش فاخرة · خلاط الهرم العطري",
    },
    brand: { fa: "عود آلشیمی", en: "Oud Alchemie", ar: "عود ألكيمي" },
    discipline: {
      fa: "عصارهٔ خالص عود و زعفران · هرم بویایی تعاملی",
      en: "Extrait de Parfum · Live Olfactory Mixer",
      ar: "إكستريت عطر · مختبر النوتات والحفر الشخصي",
    },
    title: {
      fa: "آتلیهٔ عطر دست‌ساز با میکس زندهٔ نت‌های زعفران و عود و حکاکی اختصاصی شیشه",
      en: "Artisanal perfume house with live olfactory pyramid mixer & bottle monogram",
      ar: "دار عطور حرفية مع مزج حي لنوتات الزعفران والعود ونقش شخصي للزجاجة",
    },
    summary: {
      fa: "عکاسی دراماتیک شیشهٔ عطر کهربایی و بخار رزین؛ تنظیم‌گر زندهٔ نسبت نت‌های آغازین، میانی و پایه که رنگ اتمسفر، ماندگاری و برچسب شخصی روی شیشه را در لحظه تغییر می‌دهد.",
      en: "Smoked-amber perfumery atelier where live Top/Heart/Base note sliders recalibrate fragrance longevity, sillage projection, atmospheric lighting, and custom monogrammed bottle label.",
      ar: "أتيليه عطور عنبرية مدخّنة يتيح تعديل نسب النوتات العطرية لحساب الثبات والفوحان وكتابة اسمك مباشرة على ملصق الزجاجة.",
    },
    craftNote: {
      fa: "میکسر زندهٔ هرم بویایی · حکاکی زندهٔ برچسب · ۳ اثر عکاسی",
      en: "Live olfactory mixer · Custom label engraver · 3 Studio plates",
      ar: "مزج الهرم العطري الحي · نقش الملصق · ٣ صور استوديوية",
    },
    paletteAccent: "#c9873d",
    paletteBg: "#120c09",
    isLight: false,
    typography: "editorial",
    navSurface: "bg-[#150e0a]/84 border-[#c9873d]/28 text-[#f7efe6]",
    navActive: "bg-[#c9873d] text-[#120c09]",
    navAccentBtn: "border-[#c9873d]/50 text-[#f7efe6] hover:bg-[#c9873d] hover:text-[#120c09]",
  },
  "forma-furniture": {
    slug: "forma-furniture",
    romanIndex: "LXII",
    sourceTag: {
      fa: "گالری مبلمان کلکسیونی · Minotti / B&B Italia",
      en: "Collectible Italian Design · Material Studio",
      ar: "معرض أثاث إيطالي نحتي · استوديو الخامات",
    },
    brand: { fa: "استودیو فُرما", en: "Studio Forma", ar: "استوديو فورما" },
    discipline: {
      fa: "مبلمان معماری کلکسیونی · پیکربندی متریال",
      en: "Collectible Furniture · Swatch Configurator",
      ar: "أثاث معماري للتحصيل · مبدّل الخامات",
    },
    title: {
      fa: "گالری روشن میلانی با انتخابگر زندهٔ سنگ تراورتن، بلوط دودی، بوکله و برنز",
      en: "Milanese gallery whitespace with live travertine, oak, bouclé & bronze specs",
      ar: "معرض ميلاني نهاري بمبدّل حي لخامات الترافرتين والبلوط والبرونز",
    },
    summary: {
      fa: "زیبایی‌شناسی گالری‌های میلان روی بوم گچ گرم با تایپوگرافی معماری غول‌پیکر، ۳ اثر عکاسی مبلمان مجسمه‌وار و انتخابگر زندهٔ متریال با محاسبهٔ زمان تحویل و ابعاد.",
      en: "Warm gallery plaster aesthetic echoing Milan Salone showrooms: monolithic serif display type, 3 sculptural furniture plates, and interactive material/finish configurator updating lead time & quote.",
      ar: "جماليات معارض ميلان بمساحات بيضاء دافئة و٣ لوحات أثاث نحتي ومبدّل خامات يحدّث السعر ومدة التصنيع فورياً.",
    },
    craftNote: {
      fa: "پیکربندی ۴ متریال زنده · ۳ عکس گالری میلان · برگهٔ ابعاد",
      en: "4 Live material swatches · 3 Milan gallery plates · Spec sheet",
      ar: "٤ خامات حية · ٣ صور معرض ميلان · جدول أبعاد",
    },
    paletteAccent: "#8c6244",
    paletteBg: "#f6f3ee",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#f6f3ee]/92 border-[#1f1b18]/16 text-[#1f1b18]",
    navActive: "bg-[#1f1b18] text-[#f6f3ee]",
    navAccentBtn: "border-[#1f1b18]/30 bg-[#1f1b18] text-[#f6f3ee] hover:bg-[#8c6244] hover:border-[#8c6244]",
  },
  "lumen-cinema": {
    slug: "lumen-cinema",
    romanIndex: "LXIII",
    sourceTag: {
      fa: "استودیو سینما و کالِرگرید · A24 / Division",
      en: "Boutique Film House · A24 / Division",
      ar: "بيت إنتاج سينمائي · A24 وDivision",
    },
    brand: { fa: "لومن فیلم", en: "Lumen Film", ar: "لومن فيلم" },
    discipline: {
      fa: "فیلم‌سازی آنامورفیک · LUT و ویزور ۳۵ میلی‌متری",
      en: "Anamorphic Cinema · Live 35mm LUT Scrubber",
      ar: "سينما أنامورفيك · مبدّل ألوان 35مم حي",
    },
    title: {
      fa: "خانهٔ سینما با تغییر زندهٔ پروفایل رنگ ۳۵میلی‌متری (Kodak LUT) و کادر ویزور",
      en: "A24-inspired film house with live 35mm color-grade LUT switcher & viewfinder",
      ar: "استوديو أفلام بمبدّل ألوان سينمائي 35مم حي وإطار كاميرا تفاعلي",
    },
    summary: {
      fa: "لندینگ خانهٔ تولید فیلم با کادرهای آنامورفیک ۲.۳۹:۱، سوئیچ زندهٔ گرید رنگ (Kodak 2383 / Bleach Bypass / Monochrome Noir / Tungsten) روی فریم‌های اختصاصی و فهرست کارگردانان.",
      en: "Anamorphic 2.39:1 production house featuring live CSS optical color-grading LUT switching (Kodak 2383, Bleach Bypass, Noir, Tungsten) over bespoke cinema stills plus director roster.",
      ar: "موقع إنتاج سينمائي بنسبة 2.39:1 يتيح التبديل الحي بين أنماط التلوين السينمائي (Kodak / Noir) فوق لقطات مخصصة وقائمة المخرجين.",
    },
    craftNote: {
      fa: "۴ پروفایل زنده LUT · کادر ویزور ۲.۳۹:۱ · ۳ فریم آنامورفیک",
      en: "4 Live film LUT grades · 2.39:1 viewfinder · 3 Cinema stills",
      ar: "٤ أنماط تلوين LUT · إطار 2.39:1 · ٣ لقطات سينمائية",
    },
    paletteAccent: "#f59e0b",
    paletteBg: "#070708",
    isLight: false,
    typography: "tech",
    navSurface: "bg-[#08080a]/86 border-[#f59e0b]/28 text-[#f4f3ef]",
    navActive: "bg-[#f59e0b] text-[#070708]",
    navAccentBtn: "border-[#f59e0b]/50 text-[#fef3c7] hover:bg-[#f59e0b] hover:text-[#070708]",
  },
  "meridian-hotel": {
    slug: "meridian-hotel",
    romanIndex: "LXIV",
    sourceTag: {
      fa: "ریزورت صخره‌ای و اسپا · Aman / Six Senses",
      en: "Cliffside Sanctuary & Spa · Aman Hospitality",
      ar: "منتجع جرفي وسبا حراري · Aman",
    },
    brand: { fa: "مِریدیَن سنچوری", en: "Meridian Sanctuary", ar: "ميريديان سانكتشوري" },
    discipline: {
      fa: "هتل معماری صخره‌ای · سازندهٔ اقامت و اسپا",
      en: "Architectural Cliff Resort · Stay Builder",
      ar: "منتجع معماري ساحلي · منشئ الإقامة والسبا",
    },
    title: {
      fa: "پناهگاه صخره‌ای و چشمهٔ آب‌گرم با انتخابگر زندهٔ سوئیت و برنامهٔ آرامش",
      en: "Serene cliffside thermal sanctuary with live suite selector & stay calculator",
      ar: "ملاذ جرفي وحمامات حرارية مع مختار أجنحة حي وحاسبة إقامة",
    },
    summary: {
      fa: "الهام‌گرفته از Aman Resorts؛ ترکیب سنگ آهک ساحلی، استخر سنگی غار حرارتی و اقیانوس مه‌آلود، همراه با انتخابگر ۳ سوئیت معماری و محاسبه‌گر زندهٔ اقامت و برنامهٔ اسپا.",
      en: "Aman-inspired hospitality sanctuary uniting coastal limestone cliffs, candlelit thermal rock pools, and an interactive 3-suite stay calculator with curated dawn-to-dusk rituals.",
      ar: "منتجع هادئ مستوحى من Aman يجمع الحجر الجيري الساحلي والمسابح الحرارية مع حاسبة إقامة حيّة وبرنامج استجمام يومي.",
    },
    craftNote: {
      fa: "انتخابگر ۳ سوئیت معماری · محاسبه‌گر زندهٔ اقامت · ۳ عکس ریزورت",
      en: "3 Architectural suites · Live stay calculator · 3 Resort plates",
      ar: "٣ أجنحة معمارية · حاسبة إقامة حية · ٣ لوحات منتجع",
    },
    paletteAccent: "#9a7b5c",
    paletteBg: "#f3efe8",
    isLight: true,
    typography: "editorial",
    navSurface: "bg-[#f3efe8]/90 border-[#24201c]/16 text-[#24201c]",
    navActive: "bg-[#24201c] text-[#f3efe8]",
    navAccentBtn: "border-[#24201c]/30 bg-[#24201c] text-[#f3efe8] hover:bg-[#9a7b5c] hover:border-[#9a7b5c]",
  },
};

export const MASTERPIECE_SLUGS: MasterpieceSlug[] = [
  "darband-estates",
  "vitesse-gt",
  "safran-maison",
  "calibre-geneve",
  "aero-horizon",
  "atelier-kinetik",
  "oud-alchemie",
  "forma-furniture",
  "lumen-cinema",
  "meridian-hotel",
];
