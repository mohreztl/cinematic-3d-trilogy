import type { Locale } from "./types";

export type ShieldModeId = "open" | "cutaway" | "sealed";
export type CryoStageId = "room" | "helium" | "mixing";

export interface MonolithDictionary {
  brand: string;
  modelCode: string;
  chapters: { id: string; label: string }[];
  hero: {
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    specs: { label: string; value: string }[];
  };
  hud: {
    shieldLabel: string;
    stageLabel: string;
    shields: Record<ShieldModeId, string>;
    stages: Record<CryoStageId, string>;
  };
  stages: {
    heading: string;
    body: string;
    tiers: { stage: string; temp: string; detail: string }[];
  };
  wiring: {
    heading: string;
    body: string;
    stageCards: Record<CryoStageId, { title: string; temp: string; noise: string; note: string }>;
  };
  processor: {
    heading: string;
    body: string;
    specs: { label: string; value: string }[];
  };
  deploy: {
    heading: string;
    body: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    labLabel: string;
    labs: string[];
    submit: string;
    confirmedTitle: string;
    confirmedBody: string;
    resetAction: string;
    validationError: string;
  };
}

export const MONOLITH_CONTENT: Record<Locale, MonolithDictionary> = {
  fa: {
    brand: "مونولیت کرایو",
    modelCode: "MONOLITH DILUTION-15MK",
    chapters: [
      { id: "monolith-hero", label: "لوستر برودتی" },
      { id: "monolith-tiers", label: "پنج طبقه طلایی" },
      { id: "monolith-wiring", label: "کابل‌های RF کواکسیال" },
      { id: "monolith-core", label: "هسته ۱۵ میلی‌کلوین" },
      { id: "monolith-deploy", label: "استقرار آزمایشگاه" },
    ],
    hero: {
      headline: "پانزده میلی‌کلوین؛ سردتر از خلأِ میان‌ستاره‌ای در قالبِ طلای ۲۴ عیار",
      lead: "مونولیت ۱۵mK یک یخچال رقیق‌سازی برودتی با پنج صفحهٔ مس بدون اکسیژنِ آبکاری‌شده با طلا، ۳۶ خط مایکروویو کواکسیال و محفظهٔ اختلاط ابررسانا برای پردازنده‌های کوانتومی هزارکیوبیتی است.",
      primaryCta: "درخواست استقرار آزمایشگاهی",
      secondaryCta: "بستن سپر خلأ تیتانیومی",
      specs: [
        { label: "دمای پایه", value: "15 mK" },
        { label: "طبقات حرارتی", value: "۵ صفحه OFHC" },
        { label: "خطوط کواکسیال RF", value: "۳۶۰ خط" },
        { label: "توان سرمایش", value: "850 µW" },
      ],
    },
    hud: {
      shieldLabel: "سپر خلأ",
      stageLabel: "پالس حرارتی",
      shields: {
        open: "لوستر باز",
        cutaway: "برش سپر",
        sealed: "خلأ بسته",
      },
      stages: {
        room: "۳۰۰ کلوین",
        helium: "۴ کلوین",
        mixing: "۱۵ میلی‌کلوین",
      },
    },
    stages: {
      heading: "پنج صفحهٔ مسِ طلااندود برای کاهش پلکانی دما تا نزدیکی صفر مطلق",
      body: "هر طبقه با ستون‌های فولادی کم‌رسانا از طبقهٔ بالایی ایزوله شده و با آبکاری طلای خالص از تشعشع فروسرخ محافظت می‌شود تا دمای اتاق در پایین‌ترین صفحه به ۰٫۰۱۵ کلوین سقوط کند.",
      tiers: [
        { stage: "طبقه ۵۰K — ۴K", temp: "4.0 K", detail: "سرمایش پالس‌تیوب هلیوم مایع و تضعیف نخستین موج‌های حرارتی." },
        { stage: "طبقه Still", temp: "800 mK", detail: "تقطیر ایزوتوپ هلیوم-۳ در چرخهٔ بستهٔ بدون اتلاف." },
        { stage: "محفظهٔ اختلاط", temp: "15 mK", detail: "پناهگاه ابررسانای پردازنده با شیلد مغناطیسی دوجداره." },
      ],
    },
    wiring: {
      heading: "کابل‌های کواکسیال مایکروویو و کنترل زندهٔ پالس حرارتی",
      body: "دمای عملیاتی را روی کنترل‌ها تغییر دهید تا انتقال پالس سیگنال از طلای گرم بالای لوستر تا هستهٔ آبی ابررسانا در پایین زنده نمایش داده شود.",
      stageCards: {
        room: {
          title: "فلنج ورودی دمای اتاق (300 K)",
          temp: "300 K",
          noise: "Thermal Baseline",
          note: "ورودی کانکتورهای هرمتیک SMA و حسگرهای لرزش‌سنج بالای کرایواستات.",
        },
        helium: {
          title: "طبقهٔ هلیوم مایع (4 K)",
          temp: "4.0 K",
          noise: "−20 dB Atten.",
          note: "تضعیف‌کننده‌های برنجی و تقویت‌کننده‌های کم‌نویز HEMT در میانهٔ لوستر.",
        },
        mixing: {
          title: "محفظهٔ اختلاط کوانتومی (15 mK)",
          temp: "0.015 K",
          noise: "−60 dB Quiet",
          note: "دویست برابر سردتر از فضای کیهانی برای حفظ همدوسی کیوبیت‌های ابررسانا.",
        },
      },
    },
    processor: {
      heading: "شیلد خلأ تیتانیومیِ جداشونده با دسترسی ۳۶۰ درجه",
      body: "با یک کلیک سپر استوانه‌ای خلأ را روی لوستر طلایی بالا و پایین ببرید تا چیدمان مبدل‌های حرارتی و هستهٔ یاقوتی پایین کاملاً بررسی شود.",
      specs: [
        { label: "جنس صفحات حرارتی", value: "OFHC Copper + Au" },
        { label: "سپر مغناطیسی", value: "Cryoperm 10" },
        { label: "زمان رسیدن به ۱۵mK", value: "۱۸ ساعت" },
        { label: "ارتعاش پایه", value: "< 12 nm" },
      ],
    },
    deploy: {
      heading: "سفارش طراحی کرایواستات اختصاصی برای مرکز پژوهش",
      body: "پیکربندی تعداد خطوط RF، فیلترهای فروسرخ و فضای آزمایشی محفظهٔ اختلاط دقیقاً بر اساس نقشهٔ چیپ شما انجام می‌شود.",
      nameLabel: "نام و سمت پژوهشی",
      namePlaceholder: "مثلاً: دکتر سارا فرهادی",
      emailLabel: "ایمیل دانشگاهی یا سازمانی",
      emailPlaceholder: "cryo@quantum-lab.org",
      labLabel: "پیکربندی پیشنهادی",
      labs: ["سیستم ۱۰۰ کیوبیتی (۱۸۰ خط RF)", "سیستم ۵۰۰ کیوبیتی (۳۶۰ خط RF)", "پلتفرم مدولار ۱٬۰۰۰+ کیوبیت"],
      submit: "درخواست مشخصات فنی و قیمت",
      confirmedTitle: "درخواست مهندسی کرایواستات ثبت شد",
      confirmedBody:
        "مهندس برودت مونولیت ظرف ۲۴ ساعت نقشهٔ حرارتی و زمان تحویل کارگاهی را ارسال می‌کند.",
      resetAction: "تغییر پیکربندی",
      validationError: "لطفاً نام و ایمیل معتبر خود را وارد کنید.",
    },
  },
  en: {
    brand: "Monolith Cryo",
    modelCode: "MONOLITH DILUTION-15MK",
    chapters: [
      { id: "monolith-hero", label: "Chandelier" },
      { id: "monolith-tiers", label: "Gold Stages" },
      { id: "monolith-wiring", label: "RF Coax Loom" },
      { id: "monolith-core", label: "15 mK Core" },
      { id: "monolith-deploy", label: "Lab Deploy" },
    ],
    hero: {
      headline: "Fifteen millikelvin—colder than interstellar space, clad in 24k gold",
      lead: "The Monolith 15mK dilution refrigerator unites five gold-plated oxygen-free copper stages, 360 semi-rigid coaxial RF lines, and a sapphire mixing chamber built for thousand-qubit superconducting processors.",
      primaryCta: "Request lab specification",
      secondaryCta: "Engage titanium vacuum shield",
      specs: [
        { label: "Base temperature", value: "15 mK" },
        { label: "Thermal stages", value: "5 OFHC gold" },
        { label: "Coax microwave", value: "360 lines" },
        { label: "Cooling power", value: "850 µW" },
      ],
    },
    hud: {
      shieldLabel: "Vacuum can",
      stageLabel: "Thermal stage",
      shields: {
        open: "Open Chandelier",
        cutaway: "Half Shield",
        sealed: "Vacuum Sealed",
      },
      stages: {
        room: "300 K Room",
        helium: "4 K Helium",
        mixing: "15 mK Mixing",
      },
    },
    stages: {
      heading: "Five gold-plated copper plates stepping heat down to near absolute zero",
      body: "Low-conductivity alloy struts mechanically isolate every gold-flashed flange while infrared baffles block room radiation, dropping 300 K down to 0.015 K at the lower mixing plate.",
      tiers: [
        { stage: "50 K → 4 K Flange", temp: "4.0 K", detail: "Closed-cycle pulse-tube cryo-cooler anchoring primary thermal attenuation." },
        { stage: "Still Plate", temp: "800 mK", detail: "Helium-3 isotope distillation loop maintaining continuous sub-kelvin flow." },
        { stage: "Mixing Chamber", temp: "15 mK", detail: "Double-walled magnetic sanctuary shielding the superconducting processor." },
      ],
    },
    wiring: {
      heading: "Semi-rigid microwave looms & live thermal gradient inspection",
      body: "Switch active thermal stages below to observe signal attenuation from the warm 300 K upper flange down to the incandescent sapphire-blue 15 mK mixing core.",
      stageCards: {
        room: {
          title: "Room-Temperature Top Flange (300 K)",
          temp: "300 K",
          noise: "Thermal Baseline",
          note: "Hermetic SMA feedthroughs and active piezo vibration dampeners.",
        },
        helium: {
          title: "Liquid Helium Stage (4 K)",
          temp: "4.0 K",
          noise: "-20 dB Atten.",
          note: "Cryogenic brass attenuators and low-noise HEMT microwave amplifiers.",
        },
        mixing: {
          title: "Mixing Chamber Sanctuary (15 mK)",
          temp: "0.015 K",
          noise: "-60 dB Quiet",
          note: "Two hundred times colder than deep space to protect qubit coherence.",
        },
      },
    },
    processor: {
      heading: "Retractable brushed-titanium vacuum shield with 360° service access",
      body: "Toggle the outer vacuum cryostat shield live to inspect the gold coaxial loops, brass attenuator barrels, and sapphire mixing chamber suspended underneath.",
      specs: [
        { label: "Plate metallurgy", value: "OFHC Copper + Au" },
        { label: "Magnetic shield", value: "Cryoperm 10" },
        { label: "Cooldown time", value: "18 hours" },
        { label: "Stage vibration", value: "< 12 nm" },
      ],
    },
    deploy: {
      heading: "Configure a dilution cryostat for your quantum laboratory",
      body: "RF line density, infrared filtering, and sample space volume are tailored to your exact superconducting processor architecture.",
      nameLabel: "Name & lab role",
      namePlaceholder: "e.g. Dr. Martin Lind",
      emailLabel: "Institutional email",
      emailPlaceholder: "cryo@quantum-lab.org",
      labLabel: "System class",
      labs: ["100-Qubit Platform (180 RF Lines)", "500-Qubit Flagship (360 RF Lines)", "1,000+ Qubit Modular Cryostat"],
      submit: "Request thermal dossier",
      confirmedTitle: "Cryogenic engineering inquiry logged",
      confirmedBody:
        "Our lead cryogenics architect will reply within 24 hours with a thermal load budget and delivery schedule.",
      resetAction: "Adjust configuration",
      validationError: "Please enter your name and a valid institutional email.",
    },
  },
  ar: {
    brand: "مونوليث كرايو",
    modelCode: "MONOLITH DILUTION-15MK",
    chapters: [
      { id: "monolith-hero", label: "الثريا التبريدية" },
      { id: "monolith-tiers", label: "الطبقات الذهبية" },
      { id: "monolith-wiring", label: "خطوط التردد RF" },
      { id: "monolith-core", label: "نواة 15 مللي كلفن" },
      { id: "monolith-deploy", label: "تجهيز المختبر" },
    ],
    hero: {
      headline: "خمسة عشر مللي كلفن؛ أبرد من الفضاء السحيق في ثوب من الذهب",
      lead: "يضم مبرّد التخفيف مونوليث 15mK خمس طبقات من النحاس المطلي بالذهب عيار 24 و360 خط ميكروويف محوري وغرفة مزج فائقة التوصيل لمعالجات الكوانتم الحديثة.",
      primaryCta: "اطلب مواصفات المختبر",
      secondaryCta: "أغلق درع الفراغ التيتانيومي",
      specs: [
        { label: "الحرارة الأساسية", value: "15 mK" },
        { label: "الطبقات الحرارية", value: "5 ألواح ذهب" },
        { label: "خطوط RF المحورية", value: "360 خطاً" },
        { label: "قدرة التبريد", value: "850 µW" },
      ],
    },
    hud: {
      shieldLabel: "درع الفراغ",
      stageLabel: "المرحلة الحرارية",
      shields: {
        open: "ثريا مكشوفة",
        cutaway: "مقطع الدرع",
        sealed: "فراغ مغلق",
      },
      stages: {
        room: "300 كلفن",
        helium: "4 كلفن",
        mixing: "15 مللي كلفن",
      },
    },
    stages: {
      heading: "خمسة ألواح نحاس مذهّبة تخفض الحرارة تدريجياً نحو الصفر المطلق",
      body: "تعزل الدعامات منخفضة التوصيل كل طبقة عن الأخرى بينما يمنع الطلاء الذهبي الإشعاع الحراري، فتهبط الحرارة من 300 كلفن إلى 0.015 كلفن عند النواة السفلية.",
      tiers: [
        { stage: "طبقة 50K ← 4K", temp: "4.0 K", detail: "تبريد هليوم مغلق الدورة لتخميد الموجات الحرارية الأولى." },
        { stage: "طبقة Still", temp: "800 mK", detail: "تقطير نظير الهليوم-3 في دورة مغلقة عالية الكفاءة." },
        { stage: "غرفة المزج", temp: "15 mK", detail: "ملاذ فائق التوصيل محمي بدرع مغناطيسي مزدوج للمعالج." },
      ],
    },
    wiring: {
      heading: "حزم الكابلات المحورية ومراقبة التدرج الحراري الحي",
      body: "بدّل المراحل الحرارية لمشاهدة تحوّل تدفّق الإشارة من الذهب الدافئ في الأعلى إلى الوهج الياقوتي الفائق التوصيل في القاعدة.",
      stageCards: {
        room: {
          title: "الشفة العلوية لحرارة الغرفة (300 K)",
          temp: "300 K",
          noise: "خط الأساس الحراري",
          note: "موصلات SMA محكمة الإغلاق ومخمّدات اهتزاز نشطة.",
        },
        helium: {
          title: "مرحلة الهليوم السائل (4 K)",
          temp: "4.0 K",
          noise: "-20 dB تخميد",
          note: "مخمّدات نحاسية ومضخّمات ميكروويف فائقة الهدوء.",
        },
        mixing: {
          title: "غرفة المزج الكوانتية (15 mK)",
          temp: "0.015 K",
          noise: "-60 dB سكون",
          note: "أبرد بمائتي مرة من الفضاء الخارجي لحماية تماسك الكيوبت.",
        },
      },
    },
    processor: {
      heading: "درع فراغ تيتانيومي قابل للرفع مع وصول صيانة 360 درجة",
      body: "تحكّم بدرع الفراغ الخارجي مباشرة لمعاينة الكابلات الذهبية ومخمّدات التردد ونواة الياقوت السفلية.",
      specs: [
        { label: "معدن الألواح", value: "OFHC Copper + Au" },
        { label: "الدرع المغناطيسي", value: "Cryoperm 10" },
        { label: "زمن التبريد الكامل", value: "18 ساعة" },
        { label: "اهتزاز القاعدة", value: "< 12 nm" },
      ],
    },
    deploy: {
      heading: "صمّم منظومة تبريد مخصصة لمختبرك البحثي",
      body: "تُخصّص كثافة خطوط الميكروويف وفلاتر الأشعة وحجم غرفة العيّنة وفق معمارية معالجك بدقة.",
      nameLabel: "الاسم والصفة البحثية",
      namePlaceholder: "مثال: د. طلال المنصور",
      emailLabel: "البريد المؤسسي",
      emailPlaceholder: "cryo@quantum-lab.org",
      labLabel: "فئة المنظومة",
      labs: ["منصة 100 كيوبت (180 خط RF)", "منصة 500 كيوبت (360 خط RF)", "منظومة معيارية +1,000 كيوبت"],
      submit: "طلب الملف الحراري والفني",
      confirmedTitle: "تم تسجيل طلب المنظومة التبريدية",
      confirmedBody:
        "سيتواصل معك مهندس التبريد الفائق خلال 24 ساعة مع ميزانية الحمل الحراري وجدول التصنيع.",
      resetAction: "تعديل المواصفات",
      validationError: "يرجى إدخال الاسم وبريد مؤسسي صحيح.",
    },
  },
};
