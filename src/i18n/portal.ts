import type { Locale } from "./types";

export interface PortalWorldCard {
  slug: "qasr" | "nereid" | "soraia" | "aurum" | "kineta" | "verdant";
  volume: 1 | 2;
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
    heroTitle: "شش جهانِ سینماتیک از نور، آب، بلور، صدا، باد و برگ",
    heroSubtitle:
      "مجموعهٔ شش لندینگ پیج سه‌بعدی با رندر زندهٔ WebGL، شیدرهای اختصاصی GLSL و روایت کامل به سه زبان فارسی، انگلیسی و عربی.",
    volumeOneTitle: "مجموعهٔ نخست · نور، دریا و کیمیاگری",
    volumeTwoTitle: "مجموعهٔ دوم · صدا، باد و زیست‌کره",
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
    heroTitle: "Six worlds sculpted in stone, ocean, crystal, sound, wind, and leaf",
    heroSubtitle:
      "A curated six-piece collection of real-time WebGL landing pages with custom GLSL shaders, interactive physical materials, and native Persian, English, and Arabic editions.",
    volumeOneTitle: "Volume I · Light, Ocean & Alchemy",
    volumeTwoTitle: "Volume II · Sound, Wind & Biosphere",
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
    heroTitle: "ستة عوالم منحوتة من الضوء والماء والبلور والصوت والريح والورق",
    heroSubtitle:
      "مجموعة من ست صفحات هبوط سينمائية بتصيير حي عبر WebGL ومظللات GLSL مخصصة وصياغة أصيلة باللغات العربية والفارسية والإنجليزية.",
    volumeOneTitle: "المجموعة الأولى · الضوء والبحر والكيمياء",
    volumeTwoTitle: "المجموعة الثانية · الصوت والريح والمحيط الحيوي",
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
    ],
    colophonLeft: "تصيير Three.js حيّ ومظللات GLSL وخامات إجرائية كاملة",
    colophonRight: "خطوط أصيلة للغة العربية والفارسية والإنجليزية باتجاه طبيعي",
    reduceMotionNote: "الحركة الهادئة مفعّلة وفق تفضيلات النظام",
  },
};
