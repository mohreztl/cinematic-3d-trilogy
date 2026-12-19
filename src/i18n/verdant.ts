import type { Locale } from "./types";

export type BiomeClimateId = "mist" | "canopy" | "nocturne";
export type ShellModeId = "crystal" | "lattice";

export interface VerdantDictionary {
  brand: string;
  codeName: string;
  chapters: { id: string; label: string }[];
  hero: {
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    badge: string;
  };
  hud: {
    climateLabel: string;
    shellLabel: string;
    climates: Record<BiomeClimateId, string>;
    shells: Record<ShellModeId, string>;
  };
  architecture: {
    heading: string;
    body: string;
    specs: { label: string; value: string }[];
  };
  microclimate: {
    heading: string;
    body: string;
    presets: Record<
      BiomeClimateId,
      { title: string; humidity: string; temp: string; note: string }
    >;
  };
  ecology: {
    heading: string;
    body: string;
    metrics: { label: string; value: string; detail: string }[];
  };
  commission: {
    heading: string;
    body: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    scaleLabel: string;
    scales: string[];
    submit: string;
    confirmedTitle: string;
    confirmedBody: string;
    resetAction: string;
    validationError: string;
  };
}

export const VERDANT_CONTENT: Record<Locale, VerdantDictionary> = {
  fa: {
    brand: "وردانت بایوم",
    codeName: "BIOSPHERE CHAHARBAGH-IV",
    chapters: [
      { id: "verdant-hero", label: "زیست‌کره" },
      { id: "verdant-arch", label: "گنبد مس و شیشه" },
      { id: "verdant-climate", label: "ریزارقلیم زنده" },
      { id: "verdant-eco", label: "چرخۀ آب و هوا" },
      { id: "verdant-order", label: "طراحی باغ شیشه‌ای" },
    ],
    hero: {
      headline: "باغِ معلقِ چهارفصل در پناه بلور و مس",
      lead: "وردانت بایوم کنسرواتوارهای ژئودزیک تمام‌شیشه‌ای و باغ‌های زیست‌احیاگر را با الهام از هندسهٔ چهارباغ ایرانی طراحی می‌کند؛ پناهگاه‌هایی با رطوبت هوشمند، تقطیر شبنم و سایبان زندهٔ درختان نادر.",
      primaryCta: "سفارش طراحی زیست‌کره",
      secondaryCta: "بررسی سازهٔ ژئودزیک",
      badge: "زیست‌اقلیم خودتنظیم · تصفیهٔ هوای ۱۰۰٪ گیاهی",
    },
    hud: {
      climateLabel: "ریزارقلیم",
      shellLabel: "پوسته گنبد",
      climates: {
        mist: "مه بامدادی",
        canopy: "تاج استوایی",
        nocturne: "شبِ زیست‌تاب",
      },
      shells: {
        crystal: "شیشه و مس",
        lattice: "شبکهٔ مس باز",
      },
    },
    architecture: {
      heading: "سازهٔ مسِ اکسیدشده با شیشه‌های کم‌آهنِ فیلترکنندهٔ اشعه",
      body: "شبکهٔ ژئودزیک بدون ستون میانی بار باد و باران را در هشتاد مثلث مسی توزیع می‌کند؛ در حالی که جوی‌های پلکانی پیرامون درخت مرکزی، آب باران و شبنم را در چرخهٔ بسته می‌گردانند.",
      specs: [
        { label: "دهانهٔ بدون ستون", value: "۲۲ متر" },
        { label: "بازیافت آب شبنم", value: "۹۴٪" },
        { label: "تنوع گونه‌های گیاهی", value: "۱۴۰ گونه" },
        { label: "نور مؤثر فتوسنتز", value: "۸۶٪" },
      ],
    },
    microclimate: {
      heading: "سه ریزارقلیم زنده — فضای درون گنبد را تغییر دهید",
      body: "هر حالت رطوبت، دمای ریشه و طیف نور گنبد سه‌بعدی را فوراً تنظیم می‌کند تا شرایط رشد گیاهان کمیاب در هر فصل و اقلیمی پایدار بماند.",
      presets: {
        mist: {
          title: "مه بامدادی خزری",
          humidity: "۷۲٪ رطوبت",
          temp: "۱۹°C",
          note: "مه ریزقطرهٔ خنک با نور زرین صبحگاهی برای سرخس‌ها و خزه‌های سایه‌دوست.",
        },
        canopy: {
          title: "تاج مرطوب استوایی",
          humidity: "۸۸٪ رطوبت",
          temp: "۲۵°C",
          note: "آفتاب غنی و گردش هوای گرم برای ارکیده‌ها و گونه‌های برگ‌پهن.",
        },
        nocturne: {
          title: "آرامش شبانهٔ زیست‌تاب",
          humidity: "۶۴٪ رطوبت",
          temp: "۱۶°C",
          note: "خنک‌سازی شبانه همراه با درخشش نرم گرده‌های زمردی و نورپردازی کم‌مصرف.",
        },
      },
    },
    ecology: {
      heading: "بنایی که نفس می‌کشد و بیشتر از مصرفش احیا می‌کند",
      body: "سنسورهای رطوبت خاک و تبخیر برگ، دریچه‌های سقفی را بی‌صدا باز و بسته می‌کنند تا زیست‌کره بدون کولر گازی در گرمای تابستان خنک بماند.",
      metrics: [
        {
          label: "جذب سالانهٔ کربن",
          value: "۴٫۸ تن",
          detail: "بایومس متراکم چندطبقه با بستر خاک زنده و میکوریزا.",
        },
        {
          label: "تولید اکسیژن روزانه",
          value: "معادل ۳۲ نفر",
          detail: "تهویهٔ زیستی پیوسته برای خانه‌ها و فضاهای فرهنگی متصل.",
        },
        {
          label: "عمر سازهٔ مس و شیشه",
          value: "۶۰+ سال",
          detail: "اتصالات پیچ‌ومهره‌ای ضدخوردگی بدون نیاز به رنگ‌آمیزی.",
        },
      ],
    },
    commission: {
      heading: "طراحی باغ شیشه‌ای اختصاصی برای ملک یا مجموعه شما",
      body: "تیم مهندسان گیاه‌شناسی و معماران وردانت از اقلیم‌سنجی زمین تا کاشت اولین درخت کهنسال همراه شما هستند.",
      nameLabel: "نام و نام خانوادگی",
      namePlaceholder: "مثلاً: نیلوفر بهرامی",
      emailLabel: "پست الکترونیک",
      emailPlaceholder: "botanical@domain.com",
      scaleLabel: "مقیاس زیست‌کره",
      scales: ["باغ شیشه‌ای ویلایی (۱۲۰ م²)", "پاویون هتلی و اسپا (۴۵۰ م²)", "کنسرواتوار عمومی و موزه (+۱٬۲۰۰ م²)"],
      submit: "درخواست طرح مفهومی و اقلیم‌سنجی",
      confirmedTitle: "درخواست مطالعهٔ اقلیمی ثبت شد",
      confirmedBody:
        "معمار ارشد زیست‌کره ظرف ۴۸ ساعت با فهرست گونه‌های سازگار و برآورد فنی با شما تماس می‌گیرد.",
      resetAction: "ثبت پروژهٔ دیگر",
      validationError: "لطفاً نام و ایمیل معتبر خود را وارد کنید.",
    },
  },
  en: {
    brand: "Verdant Biome",
    codeName: "BIOSPHERE CHAHARBAGH-IV",
    chapters: [
      { id: "verdant-hero", label: "Biosphere" },
      { id: "verdant-arch", label: "Copper Dome" },
      { id: "verdant-climate", label: "Microclimate" },
      { id: "verdant-eco", label: "Living Cycle" },
      { id: "verdant-order", label: "Commission" },
    ],
    hero: {
      headline: "A four-season hanging sanctuary held in copper and glass",
      lead: "Verdant Biome engineers column-free geodesic glass conservatories inspired by classical Persian garden hydrology—combining passive dew harvesting, living mist, and rare botanical canopies.",
      primaryCta: "Commission a conservatory",
      secondaryCta: "Inspect geodesic shell",
      badge: "Self-regulating microclimate · Closed-loop dew hydrology",
    },
    hud: {
      climateLabel: "Microclimate",
      shellLabel: "Dome shell",
      climates: {
        mist: "Morning Mist",
        canopy: "Tropical Canopy",
        nocturne: "Nocturnal Biolume",
      },
      shells: {
        crystal: "Crystal & Copper",
        lattice: "Open Lattice",
      },
    },
    architecture: {
      heading: "Weathered copper ribs cradling spectral-tuned glass",
      body: "Eighty precision triangular facets distribute wind and thermal loads without a single interior column, while terraced stone channels circulate harvested dew around the central canopy.",
      specs: [
        { label: "Clear span", value: "22 m" },
        { label: "Dew recovery", value: "94%" },
        { label: "Botanical taxa", value: "140 species" },
        { label: "PAR light transmission", value: "86%" },
      ],
    },
    microclimate: {
      heading: "Three living microclimates — transform the biosphere live",
      body: "Switch atmospheric regimes to observe live changes in glass luminance, mist density, and suspended bioluminescent pollen inside the 3D dome.",
      presets: {
        mist: {
          title: "Caspian Morning Mist",
          humidity: "72% RH",
          temp: "19°C",
          note: "Fine micron fog and pale golden daylight calibrated for mossy ferns and bryophytes.",
        },
        canopy: {
          title: "Humid Equatorial Canopy",
          humidity: "88% RH",
          temp: "25°C",
          note: "Vibrant zenith sunlight and buoyant convection for rare orchids and broadleaves.",
        },
        nocturne: {
          title: "Nocturnal Biolume Rest",
          humidity: "64% RH",
          temp: "16°C",
          note: "Nighttime evaporative cooling paired with soft emerald dew luminescence.",
        },
      },
    },
    ecology: {
      heading: "Architecture that breathes and regenerates its site",
      body: "Root-zone moisture probes and leaf-transpiration sensors open crown louvers silently, sustaining lush interiors in arid regions without mechanical chillers.",
      metrics: [
        {
          label: "Annual carbon draw",
          value: "4.8 tonnes",
          detail: "Multi-story biomass anchored in living mycorrhizal soil beds.",
        },
        {
          label: "Daily oxygen output",
          value: "32 occupants",
          detail: "Continuous botanical air renewal for adjacent residences or galleries.",
        },
        {
          label: "Structural service life",
          value: "60+ years",
          detail: "Marine-grade copper-bronze joints requiring zero synthetic coatings.",
        },
      ],
    },
    commission: {
      heading: "Design a private botanical biosphere for your site",
      body: "Our botanists and structural architects oversee every phase from local solar-humidity modeling to specimen tree acclimatization.",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Astrid Lindqvist",
      emailLabel: "Email address",
      emailPlaceholder: "botanical@domain.com",
      scaleLabel: "Conservatory scale",
      scales: ["Private Residence Glasshouse (120 m²)", "Hospitality & Spa Sanctuary (450 m²)", "Civic Botanical Dome (1,200+ m²)"],
      submit: "Request climatic feasibility study",
      confirmedTitle: "Climatic feasibility request received",
      confirmedBody:
        "Our lead ecological architect will reply within 48 hours with a preliminary species palette and structural brief.",
      resetAction: "Submit another site",
      validationError: "Please enter your name and a valid email address.",
    },
  },
  ar: {
    brand: "فيردانت بايوم",
    codeName: "BIOSPHERE CHAHARBAGH-IV",
    chapters: [
      { id: "verdant-hero", label: "المحيط الحيوي" },
      { id: "verdant-arch", label: "قبة النحاس والزجاج" },
      { id: "verdant-climate", label: "المناخ المصغّر" },
      { id: "verdant-eco", label: "الدورة الحية" },
      { id: "verdant-order", label: "تصميم الحديقة" },
    ],
    hero: {
      headline: "حديقة معلّقة للفصول الأربعة في حضن النحاس والزجاج",
      lead: "تصمّم فيردانت بايوم قباباً نباتية جيوديسية مستوحاة من هندسة الحدائق المائية الكلاسيكية؛ ملاذات حية ذاتية التنظيم تجمع حصاد الندى والضباب الطبيعي وظلال الأشجار النادرة.",
      primaryCta: "اطلب تصميم محمية زجاجية",
      secondaryCta: "استكشف القبة الجيوديسية",
      badge: "مناخ مصغّر ذاتي التنظيم · دورة ماء مغلقة",
    },
    hud: {
      climateLabel: "المناخ الحي",
      shellLabel: "غلاف القبة",
      climates: {
        mist: "ضباب الفجر",
        canopy: "ظلال استوائية",
        nocturne: "سكون ليلي مضيء",
      },
      shells: {
        crystal: "زجاج ونحاس",
        lattice: "هيكل نحاسي مفتوح",
      },
    },
    architecture: {
      heading: "أضلاع نحاسية معتّقة تحتضن زجاجاً انتقائياً للضوء",
      body: "يوزّع ثمانون مثلثاً هندسياً الأحمال دون أي عمود داخلي، بينما تدور قنوات الماء المدرّجة حول الشجرة المركزية لإعادة تدوير الندى والرطوبة باستمرار.",
      specs: [
        { label: "الامتداد الحر", value: "22 م" },
        { label: "استرداد ماء الندى", value: "94%" },
        { label: "تنوع النباتات", value: "140 نوعاً" },
        { label: "نفاذية ضوء النمو", value: "86%" },
      ],
    },
    microclimate: {
      heading: "ثلاثة مناخات حية — بدّل أجواء القبة مباشرة",
      body: "اختر أي نظام مناخي لتتبدّل إضاءة القبة الزجاجية وكثافة الضباب وجزيئات اللقاح المتوهّجة داخل النموذج ثلاثي الأبعاد فوراً.",
      presets: {
        mist: {
          title: "ضباب الفجر الرطب",
          humidity: "72% رطوبة",
          temp: "19°C",
          note: "رذاذ لطيف ونور صباحي ذهبي مثالي للسرخسيات والطحالب الظليلة.",
        },
        canopy: {
          title: "الظل الاستوائي الدافئ",
          humidity: "88% رطوبة",
          temp: "25°C",
          note: "شمس غنية وتدفق هواء دافئ للأوركيد والنباتات عريضة الأوراق.",
        },
        nocturne: {
          title: "السكون الليلي المتوهّج",
          humidity: "64% رطوبة",
          temp: "16°C",
          note: "تبريد تبخيري ليلي مع بريق زمردي هادئ للندى والغبار النباتي.",
        },
      },
    },
    ecology: {
      heading: "عمارة تتنفّس وتُحيي البيئة المحيطة بها",
      body: "تفتح مستشعرات رطوبة التربة فتحات السقف بصمت تام لتحافظ على انتعاش الداخل في الأقاليم الجافة دون تبريد ميكانيكي.",
      metrics: [
        {
          label: "امتصاص الكربون السنوي",
          value: "4.8 طن",
          detail: "كتلة نباتية متعددة الطبقات فوق تربة حية متجددة.",
        },
        {
          label: "إنتاج الأكسجين اليومي",
          value: "يكفي 32 شخصاً",
          detail: "تجدد مستمر لهواء المساحات السكنية والثقافية المجاورة.",
        },
        {
          label: "العمر الإنشائي",
          value: "+60 عاماً",
          detail: "وصلات برونزية ونحاسية مقاومة للتآكل دون طلاء صناعي.",
        },
      ],
    },
    commission: {
      heading: "صمّم حديقتك الزجاجية الخاصة لموقعك",
      body: "يتولى مهندسو النبات والعمارة في فيردانت جميع المراحل من دراسة المناخ المحلي حتى زراعة الأشجار المعمرة.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: ريم الشامسي",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "botanical@domain.com",
      scaleLabel: "حجم المحمية",
      scales: ["حديقة زجاجية لفيلا خاصة (120 م²)", "جناح منتجع وسبا (450 م²)", "قبة نباتية ثقافية (+1,200 م²)"],
      submit: "اطلب دراسة الجدوى المناخية",
      confirmedTitle: "تم استلام طلب الدراسة المناخية",
      confirmedBody:
        "سيتواصل معك كبير المعماريين البيئيين خلال 48 ساعة مع قائمة الأنواع المقترحة والملخص الهندسي.",
      resetAction: "إرسال موقع آخر",
      validationError: "يرجى إدخال الاسم وبريد إلكتروني صحيح.",
    },
  },
};
