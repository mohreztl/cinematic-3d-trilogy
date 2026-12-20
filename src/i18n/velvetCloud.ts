import type { Locale } from "./types";

export type MoodPrismId = "dusk" | "ultraviolet" | "rosequartz";

export interface VelvetCloudDictionary {
  brand: string;
  tagline: string;
  hero: {
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
  };
  moodLabel: string;
  moods: Record<MoodPrismId, string>;
  studio: {
    heading: string;
    body: string;
    promptLabel: string;
    lensLabel: string;
    fpsLabel: string;
    codecLabel: string;
    presets: Record<
      MoodPrismId,
      { title: string; prompt: string; lens: string; fps: string; codec: string }
    >;
  };
  capabilitiesHeading: string;
  capabilities: { title: string; badge: string; body: string }[];
  access: {
    heading: string;
    body: string;
    placeholder: string;
    submit: string;
    confirmed: string;
    validationError: string;
  };
}

export const VELVET_CLOUD_CONTENT: Record<Locale, VelvetCloudDictionary> = {
  fa: {
    brand: "ولوت کلاود",
    tagline: "استودیوی سینمای عصبی · شیشهٔ دوطیفی غروب",
    hero: {
      headline: "کارگردانیِ نور، لنز و حرکت در یک استودیوی شیشه‌ایِ زنده",
      lead: "ولوت کلاود موتور تولید صحنه‌های سینمایی هوش مصنوعی با کنترل فیزیکی دوربین، نورپردازی حجمی و رندر ۴K است؛ پیچیده‌شده در یک رابط شیشه‌مورفیسمِ دوطیفیِ گرم و درخشان.",
      primaryCta: "دریافت دسترسی استودیو",
      secondaryCta: "تغییر طیف نور صحنه",
    },
    moodLabel: "طیف شیشهٔ دوطیفی",
    moods: {
      dusk: "غروب طلایی",
      ultraviolet: "فرابنفش مخملی",
      rosequartz: "کوارتز رز",
    },
    studio: {
      heading: "میز کارگردانی زنده — طیف نور و لنز صحنه را عوض کنید",
      body: "انتخاب هر حالت نه‌تنها پارامترهای لنز و نور استودیو را تغییر می‌دهد، بلکه شیدر سه‌بعدی دوطیفی پشت شیشه‌ها را نیز در لحظه دگرگون می‌کند.",
      promptLabel: "دستور صحنهٔ فعال",
      lensLabel: "لنز سینمایی",
      fpsLabel: "نرخ فریم",
      codecLabel: "خروجی رنگ",
      presets: {
        dusk: {
          title: "باران معماری در ساعت طلایی",
          prompt: "حرکت آرام دالی روی حیاط بازالتی باران‌خورده، بازتاب نور کهربایی از شیشه‌های قدی، مه کم‌ارتفاع",
          lens: "35mm Anamorphic · T1.8",
          fps: "24 fps · 180°",
          codec: "ACEScg 16-bit EXR",
        },
        ultraviolet: {
          title: "افق نئون و شیشهٔ دوطیفی شب",
          prompt: "نمای نزدیک آهسته از منشور شیشه‌ای چرخان در استودیوی تاریک با هالهٔ بنفش و فیروزه‌ای",
          lens: "50mm Master Prime · T1.4",
          fps: "48 fps · 172.8°",
          codec: "ProRes 4444 XQ",
        },
        rosequartz: {
          title: "طلوع سراب کویری بر بلور رز",
          prompt: "پن افقی بر فراز تپه‌های شنی نرم زیر آسمان رز-طلایی با ذرات معلق آفتاب",
          lens: "85mm Portrait · T2.0",
          fps: "24 fps · 180°",
          codec: "REDWideGamutRGB",
        },
      },
    },
    capabilitiesHeading: "کنترل کارگردان، نه تصادفِ الگوریتم",
    capabilities: [
      {
        title: "قفل پیوستگی شخصیت و نور",
        badge: "Scene Lock",
        body: "هویت بصری سوژه و دمای نور بین پلان‌های متوالی بدون پرش رنگی حفظ می‌شود.",
      },
      {
        title: "مسیر دوربین سه‌بعدی قابل ویرایش",
        badge: "6-DOF Path",
        body: "حرکت دالی، کرین و فوکوس‌پول را دقیقاً مانند نرم‌افزارهای سه‌بعدی روی تایم‌لاین تنظیم کنید.",
      },
      {
        title: "خروجی لایه‌باز عمق و Z-Pass",
        badge: "Multi-Pass EXR",
        body: "دریافت هم‌زمان لایهٔ رنگ، نقشهٔ عمق و ماسک سوژه برای کامپوزیت مستقیم در Nuke و After Effects.",
      },
    ],
    access: {
      heading: "درخواست دسترسی بتای خصوصی ولوت کلاود",
      body: "هر هفته برای کارگردانان، استودیوهای موشن و تیم‌های خلاق ظرفیت جدید باز می‌شود.",
      placeholder: "director@filmhouse.studio",
      submit: "ثبت درخواست استودیو",
      confirmed: "درخواست شما برای دسترسی استودیوی ولوت کلاود ثبت شد.",
      validationError: "لطفاً یک ایمیل معتبر وارد کنید.",
    },
  },
  en: {
    brand: "Velvet Cloud",
    tagline: "Neural Cinema Studio · Dichroic Sunset Glass",
    hero: {
      headline: "Direct light, optics, and camera motion inside living dichroic glass",
      lead: "Velvet Cloud is a neural cinema engine pairing physically accurate camera splines, volumetric relighting, and 16-bit EXR output inside a warm translucent glassmorphism studio.",
      primaryCta: "Request studio access",
      secondaryCta: "Shift prism spectrum",
    },
    moodLabel: "Dichroic prism",
    moods: {
      dusk: "Golden Dusk",
      ultraviolet: "Ultraviolet",
      rosequartz: "Rose Quartz",
    },
    studio: {
      heading: "Live director deck — shift optics and atmospheric glass light",
      body: "Select any scene preset below to update camera optics, color pipeline metadata, and the live 3D dichroic glass ribbons refracting behind every card.",
      promptLabel: "Active scene direction",
      lensLabel: "Cinema lens",
      fpsLabel: "Frame cadence",
      codecLabel: "Color space",
      presets: {
        dusk: {
          title: "Architectural Rain at Golden Hour",
          prompt: "Slow dolly glide across rain-slicked basalt courtyard, warm amber reflections across glass louvers, low mist",
          lens: "35mm Anamorphic · T1.8",
          fps: "24 fps · 180°",
          codec: "ACEScg 16-bit EXR",
        },
        ultraviolet: {
          title: "Midnight Dichroic Prism Study",
          prompt: "Macro orbital sweep around rotating optical glass torus in dark studio with violet and cyan caustics",
          lens: "50mm Master Prime · T1.4",
          fps: "48 fps · 172.8°",
          codec: "ProRes 4444 XQ",
        },
        rosequartz: {
          title: "Desert Horizon over Rose Crystal",
          prompt: "Wide horizontal pan over wind-carved dunes beneath rose-gold dawn haze with suspended dust motes",
          lens: "85mm Portrait · T2.0",
          fps: "24 fps · 180°",
          codec: "REDWideGamutRGB",
        },
      },
    },
    capabilitiesHeading: "Director control, never slot-machine randomness",
    capabilities: [
      {
        title: "Locked subject & lighting continuity",
        badge: "Scene Lock",
        body: "Preserve character identity, wardrobe fabric, and key-light Kelvin across every cut in your sequence.",
      },
      {
        title: "Editable 3D camera trajectories",
        badge: "6-DOF Path",
        body: "Key dolly push-ins, crane arcs, and rack focuses directly on a spatial timeline.",
      },
      {
        title: "Multi-pass depth & cryptomatte export",
        badge: "Multi-Pass EXR",
        body: "Render beauty, linear Z-depth, and optical flow passes straight into Nuke or DaVinci Resolve.",
      },
    ],
    access: {
      heading: "Request private Velvet Cloud studio seats",
      body: "New render cluster invitations open weekly for directors, motion houses, and creative technologists.",
      placeholder: "director@filmhouse.studio",
      submit: "Request studio invite",
      confirmed: "Your studio seat request for Velvet Cloud is confirmed.",
      validationError: "Please enter a valid email address.",
    },
  },
  ar: {
    brand: "فيلفيت كلاود",
    tagline: "استوديو السينما العصبية · زجاج ثنائي الطيف",
    hero: {
      headline: "أخرِج الضوء والعدسات وحركة الكاميرا داخل زجاج طيفي حيّ",
      lead: "فيلفيت كلاود محرك سينما عصبية يجمع مسارات الكاميرا الفيزيائية وإعادة الإضاءة الحجمية ومخرجات EXR داخل واجهة زجاجية دافئة متعددة الطبقات.",
      primaryCta: "اطلب دخول الاستوديو",
      secondaryCta: "بدّل طيف الزجاج",
    },
    moodLabel: "طيف الزجاج",
    moods: {
      dusk: "غسق ذهبي",
      ultraviolet: "بنفسجي مخملي",
      rosequartz: "كوارتز وردي",
    },
    studio: {
      heading: "طاولة الإخراج الحية — بدّل العدسات وطيف الإضاءة",
      body: "اختر أي مشهد لتحديث إعدادات العدسة ونظام الألوان وتحويل أشرطة الزجاج ثلاثية الأبعاد خلف البطاقات فوراً.",
      promptLabel: "وصف المشهد النشط",
      lensLabel: "العدسة السينمائية",
      fpsLabel: "معدل الإطارات",
      codecLabel: "نطاق الألوان",
      presets: {
        dusk: {
          title: "مطر معماري في الساعة الذهبية",
          prompt: "حركة دوللي هادئة فوق فناء بازلتي مبلل بالمطر مع انعكاسات عنبرية دافئة وضباب منخفض",
          lens: "35mm Anamorphic · T1.8",
          fps: "24 fps · 180°",
          codec: "ACEScg 16-bit EXR",
        },
        ultraviolet: {
          title: "دراسة موشور ليلي ثنائي الطيف",
          prompt: "لقطة ماكرو دوّارة حول حلقة زجاجية بصرية في استوديو مظلم مع انكسارات بنفسجية وفيروزية",
          lens: "50mm Master Prime · T1.4",
          fps: "48 fps · 172.8°",
          codec: "ProRes 4444 XQ",
        },
        rosequartz: {
          title: "أفق الصحراء فوق بلور الكوارتز",
          prompt: "لقطة أفقية واسعة فوق كثبان ناعمة تحت سماء وردية ذهبية وذرّات ضوء معلّقة",
          lens: "85mm Portrait · T2.0",
          fps: "24 fps · 180°",
          codec: "REDWideGamutRGB",
        },
      },
    },
    capabilitiesHeading: "تحكم المخرج الكامل بدلاً من العشوائية",
    capabilities: [
      {
        title: "تثبيت هوية المشهد والإضاءة",
        badge: "Scene Lock",
        body: "الحفاظ على ملامح الشخصية ودرجة حرارة الإضاءة عبر جميع اللقطات المتتالية.",
      },
      {
        title: "مسارات كاميرا ثلاثية الأبعاد قابلة للتعديل",
        badge: "6-DOF Path",
        body: "اضبط حركات الكرين والدوللي ونقاط التركيز بدقة على خط زمني مكاني.",
      },
      {
        title: "تصدير طبقات العمق والعزل",
        badge: "Multi-Pass EXR",
        body: "احصل على طبقات الألوان وعمق المشهد جاهزة للدمج المباشر في برامج المونتاج.",
      },
    ],
    access: {
      heading: "اطلب مقعدك في النسخة الخاصة من فيلفيت كلاود",
      body: "تُفتح مقاعد جديدة أسبوعياً للمخرجين واستوديوهات الحركة والتصميم البصري.",
      placeholder: "director@filmhouse.studio",
      submit: "طلب دعوة الاستوديو",
      confirmed: "تم تسجيل طلب انضمامك إلى استوديو فيلفيت كلاود.",
      validationError: "يرجى إدخال بريد إلكتروني صحيح.",
    },
  },
};
