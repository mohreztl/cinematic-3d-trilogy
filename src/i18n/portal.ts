import type { Locale } from "./types";

export interface PortalWorldCard {
  slug:
    | "qasr"
    | "nereid"
    | "soraia"
    | "aurum"
    | "kineta"
    | "verdant"
    | "valdoro"
    | "kaze"
    | "celestia";
  volume: 1 | 2 | 3;
  romanIndex: string;
  brand: string;
  discipline: string;
  title: string;
  summary: string;
  craftNote: string;
  cta: string;
  paletteAccent: string;
  paletteBg: string;
}

export interface PortalDictionary {
  metaTitle: string;
  metaDescription: string;
  studioName: string;
  backToGallery: string;
  interactiveHint: string;
  scrollHint: string;
  heroTitle: string;
  heroSubtitle: string;
  volumeOneTitle: string;
  volumeTwoTitle: string;
  volumeThreeTitle: string;
  worlds: PortalWorldCard[];
  colophonLeft: string;
  colophonRight: string;
  reduceMotionNote: string;
}

export const PORTAL_CONTENT: Record<Locale, PortalDictionary> = {
  fa: {
    metaTitle: "سه‌گانهٔ سینماتیک سه‌بعدی | قصرِ نور · نِرِئید · ثریا",
    metaDescription:
      "سه تجربهٔ وب سه‌بعدی سینماتیک و سه‌زبانه در معماری نور، مهندسی دریایی الکتریکی و عطرسازی هنری.",
    studioName: "آتلیه سه‌گانه",
    backToGallery: "بازگشت به گالری",
    interactiveHint: "نشانگر را حرکت دهید یا اسکرول کنید",
    scrollHint: "برای حرکت دوربین اسکرول کنید",
    heroTitle: "نُه جهانِ سه‌بعدیِ سینماتیک — از معماری و اقیانوس تا مهندسی واقع‌گرایانه",
    heroSubtitle:
      "مجموعهٔ نُه لندینگ پیج پرمیوم با رندر زندهٔ WebGL، نورپردازی استودیویی سافت‌باکس، مدل‌های دقیق مکانیکی و روایت کامل به سه زبان فارسی، انگلیسی و عربی.",
    volumeOneTitle: "مجموعهٔ نخست · نور، دریا و کیمیاگری",
    volumeTwoTitle: "مجموعهٔ دوم · صدا، باد و زیست‌کره",
    volumeThreeTitle: "مجموعهٔ سوم (جدید) · رندر استودیویی واقع‌گرایانه و CAD مکانیکی",
    worlds: [
      {
        slug: "qasr",
        volume: 1,
        romanIndex: "I",
        brand: "قصرِ نور",
        discipline: "معماری سنگ و نور",
        title: "پاویون کویریِ مقرنس و حوض آینه",
        summary:
          "گنبد پارامتریک از سنگ تراورتن صیقلی با بازی زندهٔ زاویهٔ خورشید، شکست نور روی آب و تغییر آنی متریال سنگ.",
        craftNote: "شیدر کاستیک آب · پرتو خورشید زنده · کنترل ساعت روز",
        cta: "ورود به قصرِ نور",
        paletteAccent: "#D4A15A",
        paletteBg: "#1A140F",
      },
      {
        slug: "nereid",
        volume: 1,
        romanIndex: "II",
        brand: "نِرِئید",
        discipline: "مهندسی دریایی الکتریکی",
        title: "شناور هیدروفویل کربنیِ بی‌صدا",
        summary:
          "پروانهٔ الکتریکی بدون آلایندگی بر فراز امواج شبیه‌سازی‌شدهٔ گِرستنر؛ با سوئیچ زندهٔ حالت پرواز روی بال‌های زیرآبی.",
        craftNote: "شیدر امواج اقیانوس · پرواز هیدروفویل زنده · محاسبه‌گر بُرد",
        cta: "ورود به نِرِئید",
        paletteAccent: "#38D9C0",
        paletteBg: "#06101C",
      },
      {
        slug: "soraia",
        volume: 1,
        romanIndex: "III",
        brand: "ثریا آتلیه",
        discipline: "عطرسازی هنری و کیمیاگری گیاهی",
        title: "شیشهٔ کریستالیِ زعفران، رز و کُندر",
        summary:
          "فلاکون تراش‌خورده با شکست نور واقعی، باز شدن درپوش همگام با اسکرول، تغییر زندهٔ سه عصاره و حکاکی اختصاصی.",
        craftNote: "کریستال فیزیکی · مایع متحرک GLSL · حکاکی زندهٔ پلاک",
        cta: "ورود به ثریا آتلیه",
        paletteAccent: "#E39A3B",
        paletteBg: "#130B12",
      },
      {
        slug: "aurum",
        volume: 2,
        romanIndex: "IV",
        brand: "اوروم آکوستیکا",
        discipline: "صدای مرجع آنالوگ و لامپی",
        title: "صفحه‌گردان برنجیِ شناور و لامپ ۳۰۰B",
        summary:
          "پلاتر برنجی هجده‌کیلویی با بازوی کربنی متحرک، دو لامپ فروزان کلاس A، حلقه‌های هارمونیک زنده و سنتز صدای محیطی.",
        craftNote: "بازوی متحرک · لامپ ۳۰۰B فروزان · سنتز صدای Web Audio",
        cta: "ورود به اوروم آکوستیکا",
        paletteAccent: "#E0B46A",
        paletteBg: "#14110E",
      },
      {
        slug: "kineta",
        volume: 2,
        romanIndex: "V",
        brand: "کینتا ایوو",
        discipline: "هایپر-جی‌تی الکتریکی و آیرودینامیک",
        title: "کوپه کربنی در تونل باد زنده",
        summary:
          "خودروی الکتریکی ۱٬۲۸۰ اسبی با بال عقب فعال، چرخ‌های توربینی، خطوط زندهٔ جریان هوا و پیکربندی آنی رنگ سرامیکی.",
        craftNote: "خطوط تونل باد GLSL · اسپویلر فعال · شبیه‌ساز داون‌فورس",
        cta: "ورود به کینتا ایوو",
        paletteAccent: "#FF453A",
        paletteBg: "#0D1016",
      },
      {
        slug: "verdant",
        volume: 2,
        romanIndex: "VI",
        brand: "وردانت بایوم",
        discipline: "معماری زنده و باغ شیشه‌ای",
        title: "زیست‌کرهٔ ژئودزیک مس و بلور",
        summary:
          "گنبد شیشه‌ای بدون ستون با درختان سه‌بعدیِ مواج، سه ریزارقلیم زنده، چرخهٔ شبنم و گرده‌های زیست‌تاب معلق.",
        craftNote: "گنبد ژئودزیک مس · سه ریزارقلیم زنده · مه زیست‌تاب",
        cta: "ورود به وردانت بایوم",
        paletteAccent: "#43D18E",
        paletteBg: "#081713",
      },
      {
        slug: "valdoro",
        volume: 3,
        romanIndex: "VII",
        brand: "والدورو",
        discipline: "اسپرسوساز اهرمی پرچمدار",
        title: "هدگروپ E61 کروم آینه‌ای، گیج زنده و کرما",
        summary:
          "مدل صنعتی چندقطعه با اهرم فنری متحرک، عقربهٔ زندهٔ فشار ۹ بار، پرتافیلتر گردویی و ریزش واقعی اسپرسو درون لیوان دوجداره.",
        craftNote: "استودیو کروم HDRI · گیج فشار متحرک · ریزش کرما و بخار",
        cta: "ورود به والدورو",
        paletteAccent: "#D99F54",
        paletteBg: "#0D0B0A",
      },
      {
        slug: "kaze",
        volume: 3,
        romanIndex: "VIII",
        brand: "کازه آئرو",
        discipline: "پیشرانه توربوفن مافوق‌صوت",
        title: "۲۴ پرهٔ تیتانیوم، برش هسته و نازل متغیر",
        summary:
          "موتور جت توربوفن با پره‌های تاب‌خوردهٔ تیتانیوم، بازشدن زندهٔ پوستهٔ برش‌خورده، ۱۸ پتال نازل متحرک و شعلهٔ شوک الماسی.",
        craftNote: "برش مهندسی زنده · ۲۴ پره تیتانیوم · اگزوز پلاسما GLSL",
        cta: "ورود به کازه آئرو",
        paletteAccent: "#4DA6FF",
        paletteBg: "#080B10",
      },
      {
        slug: "celestia",
        volume: 3,
        romanIndex: "IX",
        brand: "سِلِستیا اسطرلاب",
        discipline: "افلاک‌نمای مکانیکی و ذات‌الحلق",
        title: "۵ حلقهٔ منقوش برنج و چرخ‌دنده‌های درگیر",
        summary:
          "کرهٔ ذات‌الحلق نجومی با الهام از رصدخانهٔ مراغه؛ حلقه‌های درجه‌بندی‌شده، چرخ‌دنده‌های دنده‌تراش‌شدهٔ درگیر و سیارات لاجوردی.",
        craftNote: "چرخ‌دندهٔ واقعی CAD · حلقه‌های منقوش · هم‌ترازی اعتدال",
        cta: "ورود به سِلِستیا",
        paletteAccent: "#DFB262",
        paletteBg: "#070912",
      },
    ],
    colophonLeft: "رندر زندهٔ Three.js · بدون وابستگی به دارایی خارجی",
    colophonRight: "طراحی‌شده برای فارسی، انگلیسی و عربی با جهت‌دهی بومی",
    reduceMotionNote: "حرکت آرام بر اساس تنظیمات سیستم فعال است",
  },
  en: {
    metaTitle: "Cinematic 3D Trilogy | Qasr Al-Noor · Nereid · Soraia",
    metaDescription:
      "Three trilingual real-time 3D WebGL landing experiences across monolithic architecture, electric hydrofoil vessels, and haute parfumerie.",
    studioName: "Atelier Trois",
    backToGallery: "All Worlds",
    interactiveHint: "Move cursor or scroll to direct the camera",
    scrollHint: "Scroll to glide through chapters",
    heroTitle: "Nine cinematic 3D worlds — from desert monoliths to studio-grade mechanical CAD",
    heroSubtitle:
      "A curated nine-piece collection of real-time WebGL landing pages with softbox photo-studio HDRI lighting, articulated mechanical assemblies, and native Persian, English, and Arabic editions.",
    volumeOneTitle: "Volume I · Light, Ocean & Alchemy",
    volumeTwoTitle: "Volume II · Sound, Wind & Biosphere",
    volumeThreeTitle: "Volume III (New) · Studio Photorealism & Precision Mechanical CAD",
    worlds: [
      {
        slug: "qasr",
        volume: 1,
        romanIndex: "I",
        brand: "Qasr Al-Noor",
        discipline: "Architectural Light & Monolith",
        title: "Parametric Muqarnas Pavilion & Mirror Basin",
        summary:
          "A vaulted travertine desert sanctuary with live solar-angle choreography, real-time water caustics, and interactive stone finishes.",
        craftNote: "GLSL water caustics · Live sun altitude · Material study",
        cta: "Enter Qasr Al-Noor",
        paletteAccent: "#D4A15A",
        paletteBg: "#1A140F",
      },
      {
        slug: "nereid",
        volume: 1,
        romanIndex: "II",
        brand: "Nereid Yachts",
        discipline: "Electric Hydrofoil Marine",
        title: "Zero-Emission Carbon Hydrofoil Tender",
        summary:
          "A silent electric super-tender gliding above procedural Gerstner swells, with live foil-flight actuation and hull finish tuning.",
        craftNote: "Gerstner wave shader · Live foil flight · Range telemetry",
        cta: "Enter Nereid",
        paletteAccent: "#38D9C0",
        paletteBg: "#06101C",
      },
      {
        slug: "soraia",
        volume: 1,
        romanIndex: "III",
        brand: "Soraia Atelier",
        discipline: "Haute Parfumerie & Botanical Alchemy",
        title: "Crystal Flacon of Saffron, Rose & Frankincense",
        summary:
          "Physical refractive glass, scroll-choreographed magnetic uncapping, swirling liquid shader, and live monogram plaque engraving.",
        craftNote: "Physical crystal · Liquid GLSL serum · Live engraving",
        cta: "Enter Soraia Atelier",
        paletteAccent: "#E39A3B",
        paletteBg: "#130B12",
      },
      {
        slug: "aurum",
        volume: 2,
        romanIndex: "IV",
        brand: "Aurum Acoustica",
        discipline: "Reference Analog Audio & Valves",
        title: "Magnetic-Float Brass Turntable & 300B Triodes",
        summary:
          "An 18.4 kg machined brass platter with articulated carbon tonearm, glowing Class-A vacuum tubes, harmonic wave rings, and optional Web Audio synthesis.",
        craftNote: "Articulated tonearm · Glowing 300B valves · Web Audio synth",
        cta: "Enter Aurum Acoustica",
        paletteAccent: "#E0B46A",
        paletteBg: "#14110E",
      },
      {
        slug: "kineta",
        volume: 2,
        romanIndex: "V",
        brand: "Kineta Evo",
        discipline: "Electric Hyper-GT & Active Aero",
        title: "Carbon Coupe in a Live Wind Tunnel",
        summary:
          "A 1,280 hp tri-motor electric coupe with animated GLSL laminar airflow ribbons, active rear wing actuation, and ceramic paint tuning.",
        craftNote: "GLSL wind streamlines · Active rear wing · Downforce sim",
        cta: "Enter Kineta Evo",
        paletteAccent: "#FF453A",
        paletteBg: "#0D1016",
      },
      {
        slug: "verdant",
        volume: 2,
        romanIndex: "VI",
        brand: "Verdant Biome",
        discipline: "Living Glasshouse Architecture",
        title: "Geodesic Copper & Crystal Biosphere",
        summary:
          "A column-free geodesic glass conservatory sheltering swaying procedural canopy foliage, three live microclimates, and bioluminescent dew mist.",
        craftNote: "Copper geodesic dome · Live microclimates · Biolume pollen",
        cta: "Enter Verdant Biome",
        paletteAccent: "#43D18E",
        paletteBg: "#081713",
      },
      {
        slug: "valdoro",
        volume: 3,
        romanIndex: "VII",
        brand: "Caffè Valdoro",
        discipline: "Flagship Lever Espresso Machine",
        title: "Mirror Chrome E61 Group, Live Gauges & Crema",
        summary:
          "Multi-part industrial CAD espresso flagship with articulated spring lever, sweeping 9-bar analog manometers, walnut portafilter, and live pouring espresso & steam.",
        craftNote: "Softbox chrome HDRI · Live pressure needles · Pouring crema",
        cta: "Enter Caffè Valdoro",
        paletteAccent: "#D99F54",
        paletteBg: "#0D0B0A",
      },
      {
        slug: "kaze",
        volume: 3,
        romanIndex: "VIII",
        brand: "Kaze Aero",
        discipline: "Supersonic Titanium Turbofan",
        title: "24 Twisted Blades, Live Cutaway & Variable Nozzle",
        summary:
          "High-bypass titanium jet engine with 24 swept fan blades, retracting cutaway carbon nacelle, braided core manifolds, 18 pivoting petals, and shock-diamond exhaust.",
        craftNote: "Live cutaway cowling · 24 titanium blades · Mach exhaust shader",
        cta: "Enter Kaze Aero",
        paletteAccent: "#4DA6FF",
        paletteBg: "#080B10",
      },
      {
        slug: "celestia",
        volume: 3,
        romanIndex: "IX",
        brand: "Celestia Armillary",
        discipline: "Grand Mechanical Orrery & Astrolabe",
        title: "5 Engraved Brass Rings & Meshing Spur Gears",
        summary:
          "Observatory-grade mechanical armillary inspired by Maragheh and Swiss grand horology—featuring deep-engraved degree rings, skeletonized meshing gears, and mineral planets.",
        craftNote: "Involute CAD gear train · Engraved degree scales · Equinox align",
        cta: "Enter Celestia",
        paletteAccent: "#DFB262",
        paletteBg: "#070912",
      },
    ],
    colophonLeft: "Real-time Three.js & custom GLSL · Procedural PBR materials",
    colophonRight: "Native RTL & LTR typography across Persian, English, and Arabic",
    reduceMotionNote: "Calm camera motion active per system preference",
  },
  ar: {
    metaTitle: "الثلاثية السينمائية ثلاثية الأبعاد | قصر النور · نيريد · ثريا",
    metaDescription:
      "ثلاث تجارب ويب سينمائية ثلاثية الأبعاد بثلاث لغات في عمارة الضوء واليخوت الكهربائية المجنّحة والعطور الفاخرة.",
    studioName: "أتيليه الثلاثية",
    backToGallery: "العودة للمعرض",
    interactiveHint: "حرّك المؤشر أو مرّر لتوجيه الكاميرا",
    scrollHint: "مرّر للتنقل بين المشاهد",
    heroTitle: "تسعة عوالم سينمائية ثلاثية الأبعاد — من العمارة إلى الهندسة الميكانيكية الواقعية",
    heroSubtitle:
      "مجموعة من تسع صفحات هبوط فاخرة بتصيير WebGL حي وإضاءة استوديو احترافية ونماذج ميكانيكية دقيقة بثلاث لغات: العربية والفارسية والإنجليزية.",
    volumeOneTitle: "المجموعة الأولى · الضوء والبحر والكيمياء",
    volumeTwoTitle: "المجموعة الثانية · الصوت والريح والمحيط الحيوي",
    volumeThreeTitle: "المجموعة الثالثة (جديد) · الواقعية الاستوديوية والهندسة الميكانيكية الدقيقة",
    worlds: [
      {
        slug: "qasr",
        volume: 1,
        romanIndex: "I",
        brand: "قصر النور",
        discipline: "عمارة الحجر والضوء",
        title: "جناح المقرنصات البارامتري وحوض المرآة",
        summary:
          "قبة صحراوية من حجر الترافرتين المصقول مع تحكم حي بزاوية الشمس وانعكاسات الماء وتبديل فوري للخامات الحجرية.",
        craftNote: "مظلّل انكسار الماء · زاوية شمس حية · دراسة الخامات",
        cta: "ادخل قصر النور",
        paletteAccent: "#D4A15A",
        paletteBg: "#1A140F",
      },
      {
        slug: "nereid",
        volume: 1,
        romanIndex: "II",
        brand: "نيريد",
        discipline: "هندسة اليخوت الكهربائية",
        title: "قارب هيدروفويل كربوني صامت",
        summary:
          "إبحار كهربائي خالٍ من الانبعاثات فوق أمواج محيطية حيّة، مع تبديل فوري لوضع التحليق فوق الأجنحة المائية.",
        craftNote: "مظلّل أمواج المحيط · تحليق مائي حي · حاسبة المدى",
        cta: "ادخل نيريد",
        paletteAccent: "#38D9C0",
        paletteBg: "#06101C",
      },
      {
        slug: "soraia",
        volume: 1,
        romanIndex: "III",
        brand: "ثريا أتيليه",
        discipline: "العطور الرفيعة وكيمياء النبات",
        title: "قارورة الكريستال للزعفران والورد واللبان",
        summary:
          "زجاج كريستالي بانكسار ضوئي فيزيائي، ورفع الغطاء المغناطيسي مع التمرير، وتبديل حي لثلاث خلاصات مع نقش شخصي.",
        craftNote: "كريستال فيزيائي · سائل حي GLSL · نقش فوري للوحة",
        cta: "ادخل ثريا أتيليه",
        paletteAccent: "#E39A3B",
        paletteBg: "#130B12",
      },
      {
        slug: "aurum",
        volume: 2,
        romanIndex: "IV",
        brand: "أوروم أكوستيكا",
        discipline: "الصوت التماثلي المرجعي والصمامات",
        title: "مشغّل أسطوانات نحاسي معلق وصمامات 300B",
        summary:
          "قرص نحاسي بوزن 18.4 كغ مع ذراع كربونية متحركة، صمامات متوهّجة من الفئة A، موجات هارمونية حية وتوليف صوتي اختياري.",
        craftNote: "ذراع كربونية حية · صمامات 300B · توليف Web Audio",
        cta: "ادخل أوروم أكوستيكا",
        paletteAccent: "#E0B46A",
        paletteBg: "#14110E",
      },
      {
        slug: "kineta",
        volume: 2,
        romanIndex: "V",
        brand: "كينيتا إيفو",
        discipline: "هايبر-جي تي كهربائية ونفق رياح",
        title: "كوبيه كربونية في نفق رياح حي",
        summary:
          "سيارة كهربائية بقوة 1,280 حصاناً مع خطوط تدفق هواء GLSL حية وجناح خلفي نشط وتبديل فوري لطلاء السيراميك.",
        craftNote: "خطوط نفق الرياح · جناح خلفي نشط · محاكي القوة السفلية",
        cta: "ادخل كينيتا إيفو",
        paletteAccent: "#FF453A",
        paletteBg: "#0D1016",
      },
      {
        slug: "verdant",
        volume: 2,
        romanIndex: "VI",
        brand: "فيردانت بايوم",
        discipline: "العمارة النباتية الحية",
        title: "محيط حيوي جيوديسي من النحاس والبلور",
        summary:
          "قبة زجاجية حرة الامتداد تحتضن شجرة حيوية متمايلة، ثلاثة مناخات مصغّرة حية وضباب ندى متوهّج.",
        craftNote: "قبة نحاسية جيوديسية · مناخات حية · ضباب مضيء",
        cta: "ادخل فيردانت بايوم",
        paletteAccent: "#43D18E",
        paletteBg: "#081713",
      },
      {
        slug: "valdoro",
        volume: 3,
        romanIndex: "VII",
        brand: "فالدورو",
        discipline: "آلة إسبريسو فاخرة بذراع",
        title: "كروم مرآتي E61 وعدّادات ضغط حيّة وتدفّق كريما",
        summary:
          "نموذج صناعي متعدد القطع بذراع ميكانيكية متحركة، عدّادات 9 بار حيّة، مقبض جوز إيطالي وتدفّق إسبريسو حقيقي داخل كوب بلوري.",
        craftNote: "إضاءة استوديو HDRI · عدّادات ضغط حيّة · تدفّق كريما وبخار",
        cta: "ادخل فالدورو",
        paletteAccent: "#D99F54",
        paletteBg: "#0D0B0A",
      },
      {
        slug: "kaze",
        volume: 3,
        romanIndex: "VIII",
        brand: "كازي أيرو",
        discipline: "محرك توربوفن فوق صوتي",
        title: "24 شفرة تيتانيوم ومقطع هندسي حي وفوهة متغيرة",
        summary:
          "محرك نفاث من التيتانيوم بـ 24 شفرة ملتوية، غلاف كربوني يفتح كمقطع هندسي حي، 18 بتلة فوهة متحركة ولهب صدمات ماسي.",
        craftNote: "مقطع هندسي حي · 24 شفرة تيتانيوم · لهب بلازما GLSL",
        cta: "ادخل كازي أيرو",
        paletteAccent: "#4DA6FF",
        paletteBg: "#080B10",
      },
      {
        slug: "celestia",
        volume: 3,
        romanIndex: "IX",
        brand: "سيليستيا الإسطرلاب",
        discipline: "مجسّم أفلاك ميكانيكي وذات الحلق",
        title: "5 حلقات نحاس منقوشة وتروس فلكية متشابكة",
        summary:
          "كرة ذات حلق ميكانيكية مستوحاة من مرصد مراغة والساعات المعقّدة؛ حلقات مدرّجة وتروس مفرّغة متشابكة وكواكب من اللازورد.",
        craftNote: "تروس CAD حقيقية · حلقات منقوشة · اصطفاف الاعتدال",
        cta: "ادخل سيليستيا",
        paletteAccent: "#DFB262",
        paletteBg: "#070912",
      },
    ],
    colophonLeft: "تصيير Three.js حيّ ومظللات GLSL وخامات إجرائية كاملة",
    colophonRight: "خطوط أصيلة للغة العربية والفارسية والإنجليزية باتجاه طبيعي",
    reduceMotionNote: "الحركة الهادئة مفعّلة وفق تفضيلات النظام",
  },
};
