import type { Locale } from "./types";

export type FlightModeId = "anchor" | "displacement" | "foil";
export type HullFinishId = "obsidian" | "titanium" | "aegean";

export interface NereidDictionary {
  brand: string;
  modelCode: string;
  chapters: { id: string; label: string }[];
  hero: {
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    telemetryBar: { label: string; value: string }[];
  };
  hud: {
    modeLabel: string;
    hullLabel: string;
    modes: Record<FlightModeId, { label: string; speed: string; elevation: string }>;
    hulls: Record<HullFinishId, string>;
  };
  hydrofoil: {
    heading: string;
    body: string;
    points: { title: string; detail: string; metric: string }[];
  };
  propulsion: {
    heading: string;
    body: string;
    calculatorTitle: string;
    speedLabel: string;
    knotsUnit: string;
    rangeLabel: string;
    nmUnit: string;
    consumptionLabel: string;
    kwUnit: string;
    noiseLabel: string;
    dbUnit: string;
    foilActiveNote: string;
    displacementNote: string;
  };
  sanctuary: {
    heading: string;
    body: string;
    finishes: Record<HullFinishId, { name: string; coat: string; cabin: string }>;
  };
  trial: {
    heading: string;
    body: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    marinaLabel: string;
    marinas: string[];
    submit: string;
    confirmedTitle: string;
    confirmedBody: string;
    resetAction: string;
    validationError: string;
  };
}

export const NEREID_CONTENT: Record<Locale, NereidDictionary> = {
  fa: {
    brand: "نِرِئید",
    modelCode: "NEREID HF-42",
    chapters: [
      { id: "nereid-hero", label: "شناور" },
      { id: "nereid-foil", label: "پرواز هیدروفویل" },
      { id: "nereid-range", label: "بُرد و سکوت" },
      { id: "nereid-deck", label: "عرشه و بدنه" },
      { id: "nereid-trial", label: "آزمایش دریایی" },
    ],
    hero: {
      headline: "پرواز بی‌صدا بر فراز موج‌های خلیج",
      lead: "نِرِئید HF-42 یک سوپرتندر تمام‌الکتریکی از فیبر کربن است که در سرعت ۱۸ گره از سطح آب جدا می‌شود و با کاهش ۷۸ درصدی مقاومت هیدرودینامیکی، بدون لرزش و بدون دود حرکت می‌کند.",
      primaryCta: "رزرو آزمایش دریایی",
      secondaryCta: "بررسی بال‌های زیرآبی",
      telemetryBar: [
        { label: "سرعت کروز فویل", value: "۳۸ گره" },
        { label: "بُرد دریایی", value: "۹۵ مایل" },
        { label: "ظرفیت باتری", value: "۴۲۰ kWh" },
        { label: "طول بدنه", value: "۱۲٫۸ متر" },
      ],
    },
    hud: {
      modeLabel: "وضعیت پیمایش",
      hullLabel: "پوشش بدنه",
      modes: {
        anchor: { label: "لنگر آرام", speed: "۰ گره", elevation: "۰٫۰ متر" },
        displacement: { label: "پیمایش سطحی", speed: "۱۴ گره", elevation: "۰٫۰ متر" },
        foil: { label: "پرواز فویل", speed: "۳۸ گره", elevation: "+۱٫۱ متر" },
      },
      hulls: {
        obsidian: "کربن ابسیدین",
        titanium: "تیتانیوم قطبی",
        aegean: "سرمه‌ای اژه",
      },
    },
    hydrofoil: {
      heading: "بال‌های کربنی فعال با کنترل ارتفاع ۴۰۰ هرتز",
      body: "سنسورهای لیزری ارتفاع موج را پیش از رسیدن سینهٔ شناور می‌خوانند و زاویهٔ بال‌های کربنی T-شکل را چهارصد بار در ثانیه تنظیم می‌کنند تا عرشه حتی در موج ۱٫۸ متری، صاف و پایدار بماند.",
      points: [
        {
          title: "جدایش کامل از تلاطم سطحی",
          detail: "ارتفاع ۱٫۱ متری از سطح آب، ضربهٔ موج به بدنه را حذف می‌کند.",
          metric: "−۷۸٪ پسار آب",
        },
        {
          title: "جمع‌شوندگی خودکار برای لنگرگاه کم‌عمق",
          detail: "بال‌ها هنگام ورود به اسکله در بدنه جمع می‌شوند و آبخور به ۷۵ سانتی‌متر می‌رسد.",
          metric: "۰٫۷۵ متر آبخور",
        },
        {
          title: "پیشرانهٔ دوگانهٔ مغناطیس دائم",
          detail: "دو موتور مستقیمِ غوطه‌ور درون پایلون عقب بدون گیربکس و بدون لرزش.",
          metric: "۲ × ۲۴۰ kW",
        },
      ],
    },
    propulsion: {
      heading: "مهندسی بُرد در سرعت واقعی دریا",
      body: "اسلایدر سرعت را جابه‌جا کنید تا نقطهٔ آغاز پرواز روی فویل، افت مصرف انرژی و بُرد واقعی شناور را در لحظه ببینید.",
      calculatorTitle: "شبیه‌ساز بُرد و مصرف لحظه‌ای",
      speedLabel: "سرعت هدف",
      knotsUnit: "گره دریایی",
      rangeLabel: "بُرد تخمینی",
      nmUnit: "مایل دریایی",
      consumptionLabel: "توان مصرفی",
      kwUnit: "کیلووات",
      noiseLabel: "صدای کابین",
      dbUnit: "دسی‌بل",
      foilActiveNote: "هیدروفویل فعال: بدنه از آب جدا شده و مصرف انرژی به حداقل رسیده است.",
      displacementNote: "حالت جابه‌جایی سطحی: با عبور از ۱۸ گره، پرواز هیدروفویل آغاز می‌شود.",
    },
    sanctuary: {
      heading: "شیشهٔ پانوراما، ساج برمه‌ای و رنگ‌های سفارشی",
      body: "کابین با شیشهٔ لمینیت ضدبازتاب و عرشهٔ چوب ساج طبیعی، پیوند بی‌مرزی با افق دریا می‌سازد. پوشش بدنهٔ سه‌بعدی را زنده تغییر دهید.",
      finishes: {
        obsidian: {
          name: "کربن ابسیدین مات با لاک شفاف دریایی",
          coat: "پخت اتوکلاو کربن پیش‌آغشته",
          cabin: "چرم خاکستری دودی و تیتانیوم برس‌خورده",
        },
        titanium: {
          name: "نقرهٔ تیتانیومیِ متالیک با خط آب فیروزه‌ای",
          coat: "پنج لایه پوشش سرامیک مقاوم به نمک",
          cabin: "ساج گرم برمه‌ای و پارچهٔ کتان عاجی",
        },
        aegean: {
          name: "لاجوردی عمیق اژه با قاب شیشهٔ برنزی",
          coat: "رنگ دریایی دو جزئی با براقیت آینه‌ای",
          cabin: "نوبوک شنی و جزئیات برنجی دریایی",
        },
      },
    },
    trial: {
      heading: "رزرو آزمایش دریایی خصوصی",
      body: "شناور نمایشی نِرِئید HF-42 برای تجربهٔ مستقیم پرواز روی هیدروفویل در بندرهای منتخب آماده است.",
      nameLabel: "نام و نام خانوادگی",
      namePlaceholder: "مثلاً: سهراب کیانی",
      emailLabel: "پست الکترونیک",
      emailPlaceholder: "captain@domain.com",
      marinaLabel: "مارینای منتخب",
      marinas: ["مارینای دبی هاربر", "جزیره کیش — بندرگاه اختصاصی", "جده — مارینای دریای سرخ", "موج مسقط", "موناکو — پورت هرکول"],
      submit: "ثبت رزرو آزمایش دریایی",
      confirmedTitle: "درخواست آزمایش دریایی ثبت شد",
      confirmedBody:
        "مدیر عملیات دریایی نِرِئید برای هماهنگی روز مناسب و شرایط جوی اسکله با شما تماس می‌گیرد.",
      resetAction: "رزرو اسکلهٔ دیگر",
      validationError: "لطفاً نام و ایمیل معتبر خود را وارد کنید.",
    },
  },
  en: {
    brand: "Nereid",
    modelCode: "NEREID HF-42",
    chapters: [
      { id: "nereid-hero", label: "Vessel" },
      { id: "nereid-foil", label: "Hydrofoil Flight" },
      { id: "nereid-range", label: "Range & Silence" },
      { id: "nereid-deck", label: "Deck & Finish" },
      { id: "nereid-trial", label: "Sea Trial" },
    ],
    hero: {
      headline: "Silent flight above open coastal swells",
      lead: "The Nereid HF-42 is an all-electric pre-preg carbon super-tender that rises onto submerged wings at 18 knots, cutting hydrodynamic drag by 78% with zero exhaust and zero wake slap.",
      primaryCta: "Book private sea trial",
      secondaryCta: "Inspect carbon foils",
      telemetryBar: [
        { label: "Foil cruise", value: "38 kt" },
        { label: "Electric range", value: "95 NM" },
        { label: "Battery bank", value: "420 kWh" },
        { label: "Length overall", value: "12.8 m" },
      ],
    },
    hud: {
      modeLabel: "Flight mode",
      hullLabel: "Hull coat",
      modes: {
        anchor: { label: "Silent Anchor", speed: "0 kt", elevation: "0.0 m" },
        displacement: { label: "Hull Cruise", speed: "14 kt", elevation: "0.0 m" },
        foil: { label: "Foil Flight", speed: "38 kt", elevation: "+1.1 m" },
      },
      hulls: {
        obsidian: "Obsidian Carbon",
        titanium: "Arctic Titanium",
        aegean: "Deep Aegean",
      },
    },
    hydrofoil: {
      heading: "Active carbon wings stabilized at 400 Hz",
      body: "Bow-mounted ultrasonic sensors read incoming wave height ahead of the stem and adjust submerged T-foil flaps four hundred times per second, holding the salon glass flat across 1.8 m chop.",
      points: [
        {
          title: "Decoupled from surface chop",
          detail: "Riding 1.1 meters clear of the sea eliminates hull slamming and spray.",
          metric: "-78% drag",
        },
        {
          title: "Retractable shallow-bay architecture",
          detail: "Foils fold flush into the hull cavity for 75 cm marina draft.",
          metric: "0.75 m draft",
        },
        {
          title: "Twin direct-drive submerged pods",
          detail: "Gearless permanent-magnet thrusters deliver whisper-quiet torque.",
          metric: "2 × 240 kW",
        },
      ],
    },
    propulsion: {
      heading: "Real-world nautical range telemetry",
      body: "Slide the target cruising speed to observe the 18-knot foil liftoff threshold, instant power draw drop, and range envelope.",
      calculatorTitle: "Interactive range & power simulator",
      speedLabel: "Target speed",
      knotsUnit: "kt",
      rangeLabel: "Estimated range",
      nmUnit: "NM",
      consumptionLabel: "Power draw",
      kwUnit: "kW",
      noiseLabel: "Salon acoustic level",
      dbUnit: "dBA",
      foilActiveNote: "Hydrofoil lift engaged: hull cleared of water drag for peak efficiency.",
      displacementNote: "Displacement mode: pass 18 knots to trigger active hydrofoil flight.",
    },
    sanctuary: {
      heading: "Panoramic glass salon, Burmese teak, bespoke hulls",
      body: "Low-iron laminated glass wraps a teak-decked aft lounge built for coastal passages. Switch hull coats below to preview live clearcoat reflectance on the 3D tender.",
      finishes: {
        obsidian: {
          name: "Satin Obsidian Carbon with Marine Clearcoat",
          coat: "Autoclave cured twill weave",
          cabin: "Smoked slate leather & brushed titanium",
        },
        titanium: {
          name: "Arctic Titanium Metallic with Seafoam Bootstripe",
          coat: "Five-stage salt-resistant ceramic coat",
          cabin: "Warm Burmese teak & bone marine linen",
        },
        aegean: {
          name: "Deep Aegean Navy with Bronze Mullions",
          coat: "Mirror-gloss two-part marine lacquer",
          cabin: "Sand nubuck & satin marine brass",
        },
      },
    },
    trial: {
      heading: "Schedule a private sea trial",
      body: "Demonstration hulls of the Nereid HF-42 are berthed year-round for private captain-led foil trials.",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Henrik Lindholm",
      emailLabel: "Email address",
      emailPlaceholder: "captain@domain.com",
      marinaLabel: "Preferred marina",
      marinas: ["Dubai Harbour", "Jeddah Red Sea Marina", "Al Mouj Muscat", "Port Hercule, Monaco", "Kish Island Marina"],
      submit: "Reserve private sea trial",
      confirmedTitle: "Sea trial request logged",
      confirmedBody:
        "Our fleet captain will reach out within 24 hours with tidal windows and berth departure details.",
      resetAction: "Choose another marina",
      validationError: "Please enter your name and a valid email address.",
    },
  },
  ar: {
    brand: "نيريد",
    modelCode: "NEREID HF-42",
    chapters: [
      { id: "nereid-hero", label: "اليخت" },
      { id: "nereid-foil", label: "التحليق المائي" },
      { id: "nereid-range", label: "المدى والهدوء" },
      { id: "nereid-deck", label: "السطح والهيكل" },
      { id: "nereid-trial", label: "تجربة الإبحار" },
    ],
    hero: {
      headline: "تحليق صامت فوق أمواج البحر المفتوح",
      lead: "نيريد HF-42 يخت مساعد كهربائي بالكامل من ألياف الكربون يرتفع على أجنحة مائية مغمورة عند سرعة 18 عقدة، ليخفض المقاومة المائية بنسبة 78% دون ضجيج أو انبعاثات.",
      primaryCta: "احجز تجربة إبحار خاصة",
      secondaryCta: "استكشف الأجنحة الكربونية",
      telemetryBar: [
        { label: "سرعة التحليق", value: "38 عقدة" },
        { label: "المدى الكهربائي", value: "95 ميلاً" },
        { label: "سعة البطارية", value: "420 kWh" },
        { label: "الطول الكلي", value: "12.8 م" },
      ],
    },
    hud: {
      modeLabel: "وضع الإبحار",
      hullLabel: "طلاء الهيكل",
      modes: {
        anchor: { label: "رسوّ هادئ", speed: "0 عقدة", elevation: "0.0 م" },
        displacement: { label: "إبحار سطحي", speed: "14 عقدة", elevation: "0.0 م" },
        foil: { label: "تحليق مائي", speed: "38 عقدة", elevation: "+1.1 م" },
      },
      hulls: {
        obsidian: "كربون أوبسيديان",
        titanium: "تيتانيوم قطبي",
        aegean: "أزرق إيجة العميق",
      },
    },
    hydrofoil: {
      heading: "أجنحة كربونية نشطة بتثبيت 400 هرتز",
      body: "تقرأ مستشعرات الموجات ارتفاع البحر أمام مقدمة اليخت وتعدّل زوايا الأجنحة المغمورة أربعمائة مرة في الثانية، لتبقى المقصورة الزجاجية ثابتة حتى في أمواج بارتفاع 1.8 متر.",
      points: [
        {
          title: "انفصال كامل عن اضطراب السطح",
          detail: "الارتفاع بمقدار 1.1 متر فوق الماء يلغي ارتطام الموج بالهيكل.",
          metric: "-78% مقاومة",
        },
        {
          title: "أجنحة قابلة للطي للمراسي الضحلة",
          detail: "تُطوى الأجنحة داخل الهيكل عند دخول المرسى لغاطس لا يتجاوز 75 سم.",
          metric: "غاطس 0.75 م",
        },
        {
          title: "دفع كهربائي مزدوج مغمور",
          detail: "محركان بمغناطيس دائم دون تروس لتحقيق عزم فوري بهدوء تام.",
          metric: "2 × 240 kW",
        },
      ],
    },
    propulsion: {
      heading: "حاسبة المدى البحري واستهلاك الطاقة",
      body: "حرّك شريط السرعة لملاحظة عتبة الإقلاع المائي عند 18 عقدة وانخفاض استهلاك الطاقة وزيادة المدى.",
      calculatorTitle: "محاكي المدى والأداء الحي",
      speedLabel: "السرعة المستهدفة",
      knotsUnit: "عقدة",
      rangeLabel: "المدى التقديري",
      nmUnit: "ميل بحري",
      consumptionLabel: "القدرة المستهلكة",
      kwUnit: "كيلوواط",
      noiseLabel: "ضجيج المقصورة",
      dbUnit: "ديسيبل",
      foilActiveNote: "التحليق المائي نشط: الهيكل مرتفع فوق الماء بأعلى كفاءة كهربائية.",
      displacementNote: "الإبحار السطحي: تجاوز 18 عقدة لتفعيل التحليق فوق الأجنحة المائية.",
    },
    sanctuary: {
      heading: "زجاج بانورامي وخشب الساج البورمي وطلاء مخصص",
      body: "يحيط الزجاج منخفض الانعكاس بصالون خلفي مفروش بخشب الساج الطبيعي. بدّل طلاء الهيكل لمعاينة اللمعان البحري على النموذج ثلاثي الأبعاد.",
      finishes: {
        obsidian: {
          name: "كربون أوبسيديان مطفي مع طبقة حماية بحرية",
          coat: "نسيج كربون معالج بالأوتوكلاف",
          cabin: "جلد أردوازي داكن وتيتانيوم مصقول",
        },
        titanium: {
          name: "تيتانيوم معدني قطبي مع خط ماء فيروزي",
          coat: "خمس طبقات سيراميك مقاومة للملوحة",
          cabin: "خشب ساج دافئ وكتّان بحري عاجي",
        },
        aegean: {
          name: "أزرق إيجة العميق مع إطارات برونزية",
          coat: "طلاء بحري ثنائي بلمعان مرآتي",
          cabin: "جلد رملي ناعم وتفاصيل نحاسية بحرية",
        },
      },
    },
    trial: {
      heading: "احجز تجربة إبحار خاصة",
      body: "تتوفر قوارب نيريد HF-42 التجريبية على مدار العام لتجربة التحليق المائي برفقة قبطاننا المختص.",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: فيصل القحطاني",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "captain@domain.com",
      marinaLabel: "المرسى المفضّل",
      marinas: ["دبي هاربر", "مرسى البحر الأحمر — جدة", "الموج مسقط", "بورت هيركول — موناكو", "مرسى جزيرة كيش"],
      submit: "تأكيد حجز تجربة الإبحار",
      confirmedTitle: "تم تسجيل طلب تجربة الإبحار",
      confirmedBody:
        "سيتواصل معك قبطان الأسطول خلال 24 ساعة لتحديد الموعد الأمثل وحالة البحر في المرسى المختار.",
      resetAction: "اختيار مرسى آخر",
      validationError: "يرجى إدخال الاسم وبريد إلكتروني صالح.",
    },
  },
};
