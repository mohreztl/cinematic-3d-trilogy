import type { Locale } from "./types";

export type ScentId = "saffron" | "rose" | "frankincense";

export interface ScentProfile {
  id: ScentId;
  code: string;
  name: string;
  latinName: string;
  origin: string;
  description: string;
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
  longevity: string;
  sillage: string;
  price: string;
  liquidHex: string;
  glowHex: string;
  accentHex: string;
}

export interface SoraiaDictionary {
  brand: string;
  chapters: { id: string; label: string }[];
  hero: {
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    editionBadge: string;
  };
  hud: {
    scentLabel: string;
    capLabel: string;
    capClosed: string;
    capOpen: string;
  };
  uncapping: {
    heading: string;
    body: string;
    pillars: { label: string; value: string; note: string }[];
  };
  extraits: {
    heading: string;
    lead: string;
    topLabel: string;
    heartLabel: string;
    baseLabel: string;
    longevityLabel: string;
    sillageLabel: string;
    selectCta: string;
    selectedCta: string;
    items: Record<ScentId, ScentProfile>;
  };
  alchemy: {
    heading: string;
    steps: { index: string; title: string; duration: string; detail: string }[];
  };
  engraving: {
    heading: string;
    body: string;
    monogramLabel: string;
    monogramPlaceholder: string;
    monogramHelper: string;
    emailLabel: string;
    emailPlaceholder: string;
    submit: string;
    confirmedTitle: string;
    confirmedBody: string;
    resetAction: string;
    validationError: string;
  };
}

export const SORAIA_CONTENT: Record<Locale, SoraiaDictionary> = {
  fa: {
    brand: "ثریا آتلیه",
    chapters: [
      { id: "soraia-hero", label: "بلور و عطر" },
      { id: "soraia-uncap", label: "گشودن درپوش" },
      { id: "soraia-extraits", label: "سه عصاره" },
      { id: "soraia-alchemy", label: "تقطیر و کهنه‌سازی" },
      { id: "soraia-engrave", label: "حکاکی اختصاصی" },
    ],
    hero: {
      headline: "کیمیاگریِ زعفران، گلِ شب و صمغِ کهن",
      lead: "خانهٔ عطرسازی ثریا عصاره‌های خالص ۳۸ درصد را طی چهارده ماه در خمره‌های شیشه‌ای تیره می‌پروراند و در فلاکون‌های کریستالی دست‌تراش با درپوش مغناطیسی برنجی عرضه می‌کند.",
      primaryCta: "حکاکی و سفارش فلاکون",
      secondaryCta: "کشف سه عصارهٔ اصلی",
      editionBadge: "تولید شماره‌گذاری‌شده · ۳۸٪ اکستریت دُ پارفوم",
    },
    hud: {
      scentLabel: "عصارهٔ فعال",
      capLabel: "درپوش مغناطیسی",
      capClosed: "بسته",
      capOpen: "گشوده",
    },
    uncapping: {
      heading: "شیشه‌ای که نور را در مایع کهربایی حبس می‌کند",
      body: "با اسکرول، درپوش سنگین برنجی از روی گردن تراش‌خورده بلند می‌شود و بخار طلایی عصاره آزاد می‌گردد. هر فلاکون از ۴۲۰ گرم کریستال بدون سرب ریخته‌گری و با دست صیقل داده شده است.",
      pillars: [
        { label: "غلظت اسانس طبیعی", value: "۳۸٪", note: "اکستریت خالص با ماندگاری بالای ۱۴ ساعت" },
        { label: "دورهٔ مَسِراسیون", value: "۱۴ ماه", note: "استراحت سرد برای پیوند مولکولی عود و زعفران" },
        { label: "وزن کریستال خالی", value: "۴۲۰ گرم", note: "تراش هشت‌وجهی با ضریب شکست ۱٫۵۲" },
      ],
    },
    extraits: {
      heading: "سه عصارهٔ امضا — رنگ و نور شیشه را زنده تغییر دهید",
      lead: "با انتخاب هر عصاره، مایع درون فلاکون سه‌بعدی، نورپردازی و هرم بویایی در لحظه دگرگون می‌شود.",
      topLabel: "نت آغازین",
      heartLabel: "نت میانی",
      baseLabel: "نت پایه",
      longevityLabel: "ماندگاری",
      sillageLabel: "پخش بو",
      selectCta: "انتخاب این عصاره",
      selectedCta: "عصارهٔ انتخاب‌شده",
      items: {
        saffron: {
          id: "saffron",
          code: "N°01",
          name: "زعفران خراسان و عود دودی",
          latinName: "SAFRAN DE KHORASAN",
          origin: "قاینات · دود چوب آگار کهنه",
          description:
            "کلاله‌های سرخ برداشت سحرگاهی قاینات که در آغوش عود دودی و کهربای گرم، رایحه‌ای مخملی و باشکوه می‌سازند.",
          topNotes: "زعفران سرگل، هل سبز، پوست نارنج تلخ",
          heartNotes: "چرم جیر دودی، گل لادن، صمغ مُرّ",
          baseNotes: "عود کهنه، کهربای خام، چوب صندل میسور",
          longevity: "۱۶ ساعت",
          sillage: "عمیق و ماندگار",
          price: "۳۹۰ یورو · ۱۰۰ میلی‌لیتر",
          liquidHex: "#D9821E",
          glowHex: "#FFBA59",
          accentHex: "#E39A3B",
        },
        rose: {
          id: "rose",
          code: "N°02",
          name: "رز نیمه‌شب کاشان",
          latinName: "ROSE DE MINUIT",
          origin: "قمصر کاشان · تقطیر مسی سحرگاهی",
          description:
            "گلبرگ‌های خنک رز محمدی که پیش از طلوع چیده شده و با فلفل صورتی، چوب سدر و مشکِ ابریشمی گره خورده‌اند.",
          topNotes: "ترنج کالابریا، فلفل صورتی، غنچهٔ رز تازه",
          heartNotes: "عصارهٔ رز محمدی کاشان، شمعدانی عطری، زعفران ملایم",
          baseNotes: "نعناع هندی تصفیه‌شده، چوب سدر اطلس، عنبر سفید",
          longevity: "۱۴ ساعت",
          sillage: "مخملی و فراگیر",
          price: "۳۶۰ یورو · ۱۰۰ میلی‌لیتر",
          liquidHex: "#B5384B",
          glowHex: "#FF7D8E",
          accentHex: "#D8737F",
        },
        frankincense: {
          id: "frankincense",
          code: "N°03",
          name: "کُندر مقدس ظفار",
          latinName: "ENCENS SACRÉ DU DHOFAR",
          origin: "کوه‌های ظفار عُمان · صمغ حُجَری سبز",
          description:
            "شفاف‌ترین اشک‌های صمغ کندر حُجری در کنار زنبق پودری و چوب سدر سپید؛ رایحه‌ای خنک، روحانی و بلورین.",
          topNotes: "کُندر سبز ظفار، لیمو ترش وحشی، سرو کوهی",
          heartNotes: "کرهٔ ریشهٔ زنبق، چای سفید، صمغ اِلِمی",
          baseNotes: "چوب سدر سپید، خس‌خس هائیتی، مشک معدنی",
          longevity: "۱۳ ساعت",
          sillage: "شفاف و معماری‌شده",
          price: "۳۷۵ یورو · ۱۰۰ میلی‌لیتر",
          liquidHex: "#BFA97E",
          glowHex: "#F5E7C4",
          accentHex: "#DFC99B",
        },
      },
    },
    alchemy: {
      heading: "از مزرعه تا پلمب مومی؛ چهار فصلِ صبر",
      steps: [
        {
          index: "۰۱",
          title: "برداشت پیش از طلوع",
          duration: "ساعت ۴ تا ۶ صبح",
          detail: "گلبرگ‌های رز و کلاله‌های زعفران پیش از تابش مستقیم آفتاب برای حفظ روغن‌های فرار جمع‌آوری می‌شوند.",
        },
        {
          index: "۰۲",
          title: "تقطیر آهسته در دیگ مسی",
          duration: "۷۲ ساعت",
          detail: "استخراج بخار کم‌فشار در ظرف‌های مسِ قلع‌اندود که لطافت نت‌های میانی را حفظ می‌کند.",
        },
        {
          index: "۰۳",
          title: "کهنه‌سازی در تاریکی",
          duration: "۱۴ ماه",
          detail: "عصاره بدون فیلتراسیون شیمیایی در دمای ثابت ۱۱ درجه می‌ماند تا تندی الکل کاملاً محو شود.",
        },
        {
          index: "۰۴",
          title: "پُرکردن دستی و حکاکی پلاک",
          duration: "سفارش فردی",
          detail: "هر شیشه شماره‌گذاری شده و با حروف اختصاصی سفارش‌دهنده روی پلاک برنجی حکاکی می‌شود.",
        },
      ],
    },
    engraving: {
      heading: "پلاک فلاکون خود را زنده حکاکی کنید",
      body: "نام یا حروف اختصاصی خود را بنویسید تا فوراً روی پلاک شیشهٔ سه‌بعدی حک شود، سپس درخواست دریافت نسخهٔ شماره‌گذاری‌شده یا جعبهٔ نمونه را ثبت کنید.",
      monogramLabel: "متن حکاکی روی پلاک (حداکثر ۱۴ کاراکتر)",
      monogramPlaceholder: "مثلاً: S. NOURI یا سارا",
      monogramHelper: "روی مدل سه‌بعدی فلاکون در لحظه به‌روزرسانی می‌شود.",
      emailLabel: "پست الکترونیک برای هماهنگی ارسال",
      emailPlaceholder: "collector@domain.com",
      submit: "رزرو فلاکون حکاکی‌شده",
      confirmedTitle: "رزرو فلاکون اختصاصی ثبت شد",
      confirmedBody:
        "آتلیه ثریا پیش‌نمایش نهایی حکاکی و زمان ارسال دست‌ساز را ظرف ۲۴ ساعت به ایمیل شما می‌فرستد.",
      resetAction: "ویرایش متن حکاکی",
      validationError: "لطفاً ایمیل معتبر خود را وارد کنید.",
    },
  },
  en: {
    brand: "Soraia Atelier",
    chapters: [
      { id: "soraia-hero", label: "Flacon" },
      { id: "soraia-uncap", label: "Uncapping" },
      { id: "soraia-extraits", label: "Three Extraits" },
      { id: "soraia-alchemy", label: "Distillation" },
      { id: "soraia-engrave", label: "Engraving" },
    ],
    hero: {
      headline: "Botanical alchemy of saffron, night rose, and sacred resin",
      lead: "Maison Soraia macerates 38% pure botanical extraits for fourteen months in darkened glass amphorae before hand-pouring each batch into faceted lead-free crystal flacons.",
      primaryCta: "Engrave your flacon",
      secondaryCta: "Explore the three extraits",
      editionBadge: "Numbered Edition · 38% Extrait de Parfum",
    },
    hud: {
      scentLabel: "Active extrait",
      capLabel: "Magnetic cap",
      capClosed: "Sealed",
      capOpen: "Uncapped",
    },
    uncapping: {
      heading: "Crystal engineered to suspend amber light",
      body: "Scroll to lift the milled-brass magnetic cap off the faceted collar as golden fragrance mist unfurls. Each flacon is cast from 420 grams of optical crystal and hand-polished.",
      pillars: [
        { label: "Botanical concentration", value: "38%", note: "Pure extrait enduring past 14 hours on skin" },
        { label: "Cold maceration", value: "14 months", note: "Unrushed marriage of resin, spice, and floral oil" },
        { label: "Crystal mass", value: "420 g", note: "Eight-facet cut with 1.52 refractive index" },
      ],
    },
    extraits: {
      heading: "Three signature extraits — morph the live 3D flacon",
      lead: "Select any composition to shift the liquid shader hue, lighting rig, and olfactory pyramid in real time.",
      topLabel: "Top notes",
      heartLabel: "Heart notes",
      baseLabel: "Base notes",
      longevityLabel: "Longevity",
      sillageLabel: "Sillage",
      selectCta: "Select extrait",
      selectedCta: "Active in flacon",
      items: {
        saffron: {
          id: "saffron",
          code: "N°01",
          name: "Khorasan Saffron & Smoked Oud",
          latinName: "SAFRAN DE KHORASAN",
          origin: "Qaenat Harvest · Aged Agarwood",
          description:
            "Crimson stigmas picked before sunrise, steeped over smoldering agarwood and raw ambergris for a luminous, velvety trail.",
          topNotes: "Red saffron threads, green cardamom, bitter orange peel",
          heartNotes: "Smoked suede, cistus labdanum, myrrh tears",
          baseNotes: "Aged agarwood, raw amber, Mysore sandalwood",
          longevity: "16 hours",
          sillage: "Deep & enveloping",
          price: "€390 · 100 ml",
          liquidHex: "#D9821E",
          glowHex: "#FFBA59",
          accentHex: "#E39A3B",
        },
        rose: {
          id: "rose",
          code: "N°02",
          name: "Kashan Midnight Rose",
          latinName: "ROSE DE MINUIT",
          origin: "Qamsar, Kashan · Copper Alembic",
          description:
            "Dew-chilled Damask rose petals distilled at dawn and woven through pink peppercorn, Atlas cedar, and quiet skin musk.",
          topNotes: "Calabrian bergamot, pink pepper, chilled rosebud",
          heartNotes: "Kashan Rosa Damascena absolute, geranium, soft saffron",
          baseNotes: "Fractionated patchouli, Atlas cedar, white amber",
          longevity: "14 hours",
          sillage: "Velvet & intimate",
          price: "€360 · 100 ml",
          liquidHex: "#B5384B",
          glowHex: "#FF7D8E",
          accentHex: "#D8737F",
        },
        frankincense: {
          id: "frankincense",
          code: "N°03",
          name: "Dhofar Sacred Frankincense",
          latinName: "ENCENS SACRÉ DU DHOFAR",
          origin: "Dhofar Mountains, Oman · Royal Hojari",
          description:
            "Translucent green Hojari resin tears paired with Florentine orris butter and pale cedar — cool, architectural, and crystalline.",
          topNotes: "Royal green Hojari frankincense, wild lime, juniper",
          heartNotes: "Iris pallida butter, silver needle tea, elemi resin",
          baseNotes: "White cedarwood, Haitian vetiver, mineral musk",
          longevity: "13 hours",
          sillage: "Crisp & luminous",
          price: "€375 · 100 ml",
          liquidHex: "#BFA97E",
          glowHex: "#F5E7C4",
          accentHex: "#DFC99B",
        },
      },
    },
    alchemy: {
      heading: "Four unhurried seasons from harvest to wax seal",
      steps: [
        {
          index: "01",
          title: "Pre-dawn botanical harvest",
          duration: "04:00 – 06:00",
          detail: "Petals and saffron stigmas are gathered before morning heat dissipates their volatile aromatics.",
        },
        {
          index: "02",
          title: "Low-pressure copper distillation",
          duration: "72 hours",
          detail: "Slow steam extraction in tin-lined copper stills preserves delicate floral heart notes.",
        },
        {
          index: "03",
          title: "Cellar maceration in darkness",
          duration: "14 months",
          detail: "Unfiltered aging at 11°C rounds every sharp edge into a single cohesive accord.",
        },
        {
          index: "04",
          title: "Hand-pouring & plaque engraving",
          duration: "Made to order",
          detail: "Each numbered crystal flacon is sealed and engraved on its front plaque with your chosen monogram.",
        },
      ],
    },
    engraving: {
      heading: "Engrave your flacon plaque live",
      body: "Enter initials or a short dedication below — watch it etch directly onto the 3D crystal flacon plaque before reserving your numbered bottle.",
      monogramLabel: "Plaque engraving (up to 14 characters)",
      monogramPlaceholder: "e.g. A. DARVISH",
      monogramHelper: "Updates the live 3D flacon plaque immediately.",
      emailLabel: "Collector email",
      emailPlaceholder: "collector@domain.com",
      submit: "Reserve engraved flacon",
      confirmedTitle: "Bespoke flacon reservation received",
      confirmedBody:
        "Maison Soraia will send your engraved proof and atelier dispatch date within 24 hours.",
      resetAction: "Edit engraving text",
      validationError: "Please enter a valid email address.",
    },
  },
  ar: {
    brand: "ثريا أتيليه",
    chapters: [
      { id: "soraia-hero", label: "القارورة" },
      { id: "soraia-uncap", label: "رفع الغطاء" },
      { id: "soraia-extraits", label: "الخلاصات الثلاث" },
      { id: "soraia-alchemy", label: "التقطير والتعتيق" },
      { id: "soraia-engrave", label: "النقش الخاص" },
    ],
    hero: {
      headline: "كيمياء الزعفران وورد الليل واللبان المقدّس",
      lead: "تعتّق دار ثريا خلاصاتها النقية بتركيز 38% لمدة أربعة عشر شهراً في أوانٍ زجاجية داكنة، قبل تعبئتها يدوياً في قوارير كريستال مصقولة بغطاء نحاسي مغناطيسي.",
      primaryCta: "انقش قارورتك الخاصة",
      secondaryCta: "استكشف الخلاصات الثلاث",
      editionBadge: "إصدار مرقّم · خلاصة عطر 38%",
    },
    hud: {
      scentLabel: "الخلاصة النشطة",
      capLabel: "الغطاء المغناطيسي",
      capClosed: "مغلق",
      capOpen: "مفتوح",
    },
    uncapping: {
      heading: "كريستال صيغ ليحتضن الضوء العنبري",
      body: "عند التمرير يرتفع الغطاء النحاسي المغناطيسي عن عنق القارورة ليتصاعد عبير ذهبي حيّ. تُصبّ كل قارورة من 420 غراماً من الكريستال البصري وتُصقل يدوياً.",
      pillars: [
        { label: "تركيز الزيوت الطبيعية", value: "38%", note: "خلاصة نقية تدوم أكثر من 14 ساعة" },
        { label: "فترة التعتيق البارد", value: "14 شهراً", note: "تمازج هادئ بين الراتنج والزهور والعود" },
        { label: "وزن الكريستال", value: "420 غ", note: "قطع ثماني الأوجه بمعامل انكسار 1.52" },
      ],
    },
    extraits: {
      heading: "ثلاث خلاصات مميزة — بدّل لون العطر والإضاءة مباشرة",
      lead: "اختر أي تركيبة ليتغيّر سائل القارورة ثلاثية الأبعاد وإضاءة المشهد والهرم العطري فوراً.",
      topLabel: "المقدمة العطرية",
      heartLabel: "قلب العطر",
      baseLabel: "قاعدة العطر",
      longevityLabel: "الثبات",
      sillageLabel: "الفوحان",
      selectCta: "اختر هذه الخلاصة",
      selectedCta: "مفعّلة في القارورة",
      items: {
        saffron: {
          id: "saffron",
          code: "N°01",
          name: "زعفران خراسان والعود المدخّن",
          latinName: "SAFRAN DE KHORASAN",
          origin: "حصاد قاينات · عود معتّق",
          description:
            "خيوط زعفران قرمزية تُقطف قبل الشروق وتمتزج بالعود المدخّن والعنبر الخام لتمنح أثراً مخملياً مهيباً.",
          topNotes: "زعفران أحمر فاخر، هيل أخضر، قشر النارنج",
          heartNotes: "جلد مدخّن، عنبر اللابدانوم، دموع المرّ",
          baseNotes: "عود معتّق، عنبر خام، خشب الصندل",
          longevity: "16 ساعة",
          sillage: "عميق ومهيب",
          price: "390 يورو · 100 مل",
          liquidHex: "#D9821E",
          glowHex: "#FFBA59",
          accentHex: "#E39A3B",
        },
        rose: {
          id: "rose",
          code: "N°02",
          name: "ورد كاشان الليلي",
          latinName: "ROSE DE MINUIT",
          origin: "قمصر كاشان · إنبيق نحاسي فجراً",
          description:
            "بتلات الورد المحمّدي الندية المقطّرة عند الفجر، منسوجة مع الفلفل الوردي وأرز الأطلس والمسك الحريري.",
          topNotes: "برغموت كالابريا، فلفل وردي، براعم ورد ندية",
          heartNotes: "خلاصة ورد كاشان الدمشقي، إبرة الراعي، لمسة زعفران",
          baseNotes: "باتشولي نقي، أرز الأطلس، عنبر أبيض",
          longevity: "14 ساعة",
          sillage: "مخملي وحميمي",
          price: "360 يورو · 100 مل",
          liquidHex: "#B5384B",
          glowHex: "#FF7D8E",
          accentHex: "#D8737F",
        },
        frankincense: {
          id: "frankincense",
          code: "N°03",
          name: "لبان ظفار المقدّس",
          latinName: "ENCENS SACRÉ DU DHOFAR",
          origin: "جبال ظفار، عُمان · لبان حوجري ملكي",
          description:
            "أنقى دموع اللبان الحوجري الأخضر مع زبدة السوسن وخشب الأرز الأبيض؛ عطر بارد، روحاني ونقي كالبلور.",
          topNotes: "لبان حوجري أخضر، ليمون بري، عرعر جبلي",
          heartNotes: "زبدة جذور السوسن، شاي أبيض، صمغ الإيليمي",
          baseNotes: "أرز أبيض، نجيل الهند، مسك معدني",
          longevity: "13 ساعة",
          sillage: "نقي ومشرق",
          price: "375 يورو · 100 مل",
          liquidHex: "#BFA97E",
          glowHex: "#F5E7C4",
          accentHex: "#DFC99B",
        },
      },
    },
    alchemy: {
      heading: "أربعة فصول من الصبر حتى الختم الشمعي",
      steps: [
        {
          index: "01",
          title: "الحصاد قبل الشروق",
          duration: "04:00 – 06:00",
          detail: "تُجمع البتلات وخيوط الزعفران قبل حرارة الصباح لحفظ أرقّ الزيوت الطيّارة.",
        },
        {
          index: "02",
          title: "التقطير البطيء في النحاس",
          duration: "72 ساعة",
          detail: "استخلاص بالبخار المنخفض داخل قدور نحاسية مبطّنة بالقصدير يحفظ نعومة قلب العطر.",
        },
        {
          index: "03",
          title: "التعتيق في العتمة الباردة",
          duration: "14 شهراً",
          detail: "يرقد العطر دون ترشيح كيميائي في حرارة 11 درجة مئوية حتى تتجانس كل النوتات.",
        },
        {
          index: "04",
          title: "التعبئة اليدوية ونقش اللوحة",
          duration: "حسب الطلب",
          detail: "تُرقّم كل قارورة وتُنقش بالأحرف المختارة على اللوحة الأمامية قبل تسليمها.",
        },
      ],
    },
    engraving: {
      heading: "انقش لوحة قارورتك مباشرة",
      body: "اكتب الأحرف الأولى أو إهداءً قصيراً لترى النقش يظهر فوراً على لوحة القارورة ثلاثية الأبعاد قبل حجز إصدارك المرقّم.",
      monogramLabel: "نص النقش على اللوحة (حتى 14 حرفاً)",
      monogramPlaceholder: "مثال: N. AL-HARTHI أو نورة",
      monogramHelper: "يُحدّث لوحة القارورة ثلاثية الأبعاد فوراً.",
      emailLabel: "البريد الإلكتروني للتواصل",
      emailPlaceholder: "collector@domain.com",
      submit: "حجز القارورة المنقوشة",
      confirmedTitle: "تم تسجيل حجز القارورة الخاصة",
      confirmedBody:
        "سترسل دار ثريا معاينة النقش النهائية وموعد الشحن اليدوي إلى بريدك خلال 24 ساعة.",
      resetAction: "تعديل نص النقش",
      validationError: "يرجى إدخال بريد إلكتروني صالح.",
    },
  },
};
