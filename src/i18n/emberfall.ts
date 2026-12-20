import type { Locale } from "./types";

export type RelicInfusionId = "ember" | "frostflame" | "void";
export type HeroClassId = "knight" | "pyromancer" | "warden";

export interface EmberfallDictionary {
  brand: string;
  tagline: string;
  hero: {
    headline: string;
    lead: string;
    primaryCta: string;
    strikeCta: string;
    chapterNote: string;
  };
  hud: {
    infusionLabel: string;
    infusions: Record<RelicInfusionId, string>;
    reduceShake: string;
    sfxToggle: string;
    critPop: Record<RelicInfusionId, string>;
  };
  classes: {
    heading: string;
    body: string;
    statLabels: [string, string, string, string];
    items: Record<
      HeroClassId,
      {
        name: string;
        archetype: string;
        weapon: string;
        lore: string;
        stats: [number, number, number, number];
      }
    >;
  };
  realmsHeading: string;
  realms: { numeral: string; title: string; boss: string; body: string }[];
  oath: {
    heading: string;
    body: string;
    placeholder: string;
    submit: string;
    confirmed: string;
    validationError: string;
  };
}

export const EMBERFALL_CONTENT: Record<Locale, EmberfallDictionary> = {
  fa: {
    brand: "امبرفال",
    tagline: "اکشن-نقش‌آفرینی فانتزی تاریک · خاکسترهای تاج",
    hero: {
      headline: "شمشیرِ خاکستر را از سنگ بیرون بکش و تاجِ شکسته را دوباره برافروز",
      lead: "امبرفال یک اکشن-نقش‌آفرینی فانتزی تاریک با مبارزات وزن‌دار، جادوهای رونیک و دنیای پیوستهٔ ویران‌شده زیر آسمانِ اخگر است.",
      primaryCta: "دریافت دعوت‌نامهٔ تست شبکه",
      strikeCta: "برافروختن رونِ شمشیر",
      chapterNote: "فصل نخست · محراب تاج سوخته",
    },
    hud: {
      infusionLabel: "دمش جادویی تیغه",
      infusions: {
        ember: "اخگر مذاب",
        frostflame: "شعلهٔ یخی",
        void: "خلاء کهن",
      },
      reduceShake: "کاهش لرزش",
      sfxToggle: "صدای محراب",
      critPop: {
        ember: "+1,840 EMBER CRIT",
        frostflame: "+1,620 FROST SHATTER",
        void: "+2,190 VOID REND",
      },
    },
    classes: {
      heading: "سه مسیرِ سقوط — کلاس مبارز خود را برگزینید",
      body: "هر ردهٔ جنگی سبک دفاع، ریتم جاخالی و پیوند ویژه‌ای با تیغهٔ رونیک و تاج خاکستر دارد.",
      statLabels: ["جان", "پایداری", "قدرت", "جادوی کهن"],
      items: {
        knight: {
          name: "شوالیهٔ خاکستری",
          archetype: "زره سنگین و شمشیر دو‌دستی",
          weapon: "گریت‌سورد بازالتیِ محراب",
          lore: "بازماندهٔ گارد سلطنتی که با ضربات سنگین و زمان‌بندی دقیقِ دفع ضربه، صف دشمنان را می‌شکند.",
          stats: [92, 86, 94, 42],
        },
        pyromancer: {
          name: "شعله‌خوانِ تاج",
          archetype: "جادوی اخگر و انفجار منطقه‌ای",
          weapon: "تسبیح زنجیرِ آتش و خنجر رونیک",
          lore: "خاکستر باستانی را در هوا شعله‌ور می‌کند و میان ضربات سریع و موج‌های آتش تعادل می‌سازد.",
          stats: [68, 74, 58, 97],
        },
        warden: {
          name: "نگهبانِ سایه",
          archetype: "چابکی، ضدحمله و تیغهٔ خلاء",
          weapon: "شمشیر منحنیِ ابسیدین",
          lore: "با گام‌های بی‌صدا از میان ضربات باس عبور می‌کند و نشان خلاء را بر زره دشمنان حک می‌کند.",
          stats: [74, 95, 80, 76],
        },
      },
    },
    realmsHeading: "سرزمین‌ها و نگهبانانِ تاج",
    realms: [
      {
        numeral: "I",
        title: "کلیسای سقوط‌کردهٔ خاکستر",
        boss: "باس: مالکور، آهنگَرِ تاج",
        body: "تالارهای طاق‌دار از سنگ آتشفشانی که خاکستر طلایی بی‌وقفه از گنبد شکافتهٔ آن فرو می‌ریزد.",
      },
      {
        numeral: "II",
        title: "دریاچهٔ یخ‌زدهٔ سوگند",
        boss: "باس: سرافینا، شوالیهٔ یخ‌شعله",
        body: "دشت آینه‌ای پوشیده از شمشیرهای یخ‌زده که هر قدم روی آن پژواک نبردی هزارساله دارد.",
      },
      {
        numeral: "III",
        title: "تختگاهِ خلاء بی‌ستاره",
        boss: "باس: پادشاه بی‌نامِ امبرفال",
        body: "برج معلق میان زمین و تاریکی مطلق؛ جایی که آخرین قطعهٔ تاج شکسته در انتظار وارث است.",
      },
    ],
    oath: {
      heading: "پیمان برای ورود به آزمایش شبکهٔ امبرفال",
      body: "ایمیل خود را ثبت کنید تا در نخستین فصل آزمایشی روی PC و کنسول به محراب خاکستر فراخوانده شوید.",
      placeholder: "wanderer@emberfall.game",
      submit: "ثبت پیمان",
      confirmed: "پیمان شما در طومار آزمایش شبکهٔ امبرفال مهر شد.",
      validationError: "لطفاً یک ایمیل معتبر وارد کنید.",
    },
  },
  en: {
    brand: "Emberfall",
    tagline: "Dark Fantasy Action-RPG · Ashes of the Crown",
    hero: {
      headline: "Draw the runic blade from basalt and kindle the shattered crown",
      lead: "Emberfall is a dark fantasy action-RPG forged around deliberate blade weight, molten runic infusions, and an interconnected ruined kingdom beneath an ash-lit sky.",
      primaryCta: "Join the network test",
      strikeCta: "Ignite blade runes",
      chapterNote: "Act I · Shrine of the Cinder Crown",
    },
    hud: {
      infusionLabel: "Relic infusion",
      infusions: {
        ember: "Molten Ember",
        frostflame: "Frostflame",
        void: "Abyssal Void",
      },
      reduceShake: "Reduce shake",
      sfxToggle: "Shrine SFX",
      critPop: {
        ember: "+1,840 EMBER CRIT",
        frostflame: "+1,620 FROST SHATTER",
        void: "+2,190 VOID REND",
      },
    },
    classes: {
      heading: "Three fallen lineages — choose your starting class",
      body: "Each discipline reshapes your parry cadence, poise threshold, and resonance with the levitating Cinder Crown.",
      statLabels: ["Vitality", "Endurance", "Strength", "Arcana"],
      items: {
        knight: {
          name: "Ashen Knight",
          archetype: "Heavy plate & two-handed greatsword",
          weapon: "Basalt Shrine Greatsword",
          lore: "A sworn remnant of the Crown Guard built for crushing stagger breaks and razor-timed iron parries.",
          stats: [92, 86, 94, 42],
        },
        pyromancer: {
          name: "Crown Pyromancer",
          archetype: "Molten sorcery & ember bursts",
          weapon: "Cinder Chain & Runic Catalyst",
          lore: "Weaves suspended volcanic ash into sweeping arcs of fire, chaining short-cast ignitions with blade strikes.",
          stats: [68, 74, 58, 97],
        },
        warden: {
          name: "Shadow Warden",
          archetype: "Evasion, riposte & void blades",
          weapon: "Curved Obsidian Sabre",
          lore: "Dashes cleanly through boss cleaves to etch Abyssal Void sigils that detonate on the third strike.",
          stats: [74, 95, 80, 76],
        },
      },
    },
    realmsHeading: "Ruined Realms & Crown Wardens",
    realms: [
      {
        numeral: "I",
        title: "Cathedral of Falling Ash",
        boss: "Boss: Malkor, Smith of the Crown",
        body: "Vaulted volcanic stone nave where glowing cinders drift endlessly down through a fractured oculus.",
      },
      {
        numeral: "II",
        title: "Frozen Lake of Oaths",
        boss: "Boss: Seraphina of the Frostflame",
        body: "A mirror-black glacier impaled with ancient greatswords that ring when struck by cold wind.",
      },
      {
        numeral: "III",
        title: "Throne of the Starless Void",
        boss: "Boss: The Nameless Sovereign",
        body: "A fractured citadel suspended above oblivion where the final shard of the crown still burns.",
      },
    ],
    oath: {
      heading: "Swear the oath for the Emberfall Network Test",
      body: "Leave your email to receive an early trial summons on PC, PS5, and Xbox Series X.",
      placeholder: "wanderer@emberfall.game",
      submit: "Seal the oath",
      confirmed: "Your summons has been etched into the Emberfall trial scroll.",
      validationError: "Please enter a valid email address.",
    },
  },
  ar: {
    brand: "إمبرفول",
    tagline: "أكشن-آر بي جي فانتازيا مظلمة · رماد التاج",
    hero: {
      headline: "استلّ النصل الروني من البازلت وأشعل التاج المحطّم من جديد",
      lead: "إمبرفول لعبة أكشن-آر بي جي فانتازيا مظلمة تقوم على ثقل الضربات ودقة الصدّ ونقوش الرون المشتعلة عبر مملكة منهارة تحت سماء الجمر.",
      primaryCta: "انضم لاختبار الشبكة",
      strikeCta: "إشعال نقوش النصل",
      chapterNote: "الفصل الأول · محراب التاج المحترق",
    },
    hud: {
      infusionLabel: "سحر النصل",
      infusions: {
        ember: "جمر مصهور",
        frostflame: "لهب الصقيع",
        void: "فراغ سحيق",
      },
      reduceShake: "تقليل الاهتزاز",
      sfxToggle: "أصوات المحراب",
      critPop: {
        ember: "+1,840 EMBER CRIT",
        frostflame: "+1,620 FROST SHATTER",
        void: "+2,190 VOID REND",
      },
    },
    classes: {
      heading: "ثلاث سلالات ساقطة — اختر فئة مقاتلك",
      body: "تمنحك كل فئة إيقاع مراوغة مختلفاً وتوازناً فريداً مع السيف الروني وتاج الجمر المعلّق.",
      statLabels: ["الحيوية", "التحمّل", "القوة", "السحر القديم"],
      items: {
        knight: {
          name: "فارس الرماد",
          archetype: "درع ثقيل وسيف عظيم بكلتا اليدين",
          weapon: "سيف محراب البازلت العظيم",
          lore: "آخر حراس التاج؛ متخصص في كسر توازن الزعماء والصدّ الحديدي المحكم في اللحظة الفاصلة.",
          stats: [92, 86, 94, 42],
        },
        pyromancer: {
          name: "ساحر جمر التاج",
          archetype: "سحر اللهب وانفجارات الرماد",
          weapon: "سلسلة الجمر وخنجر الرون",
          lore: "يحوّل الرماد المعلّق في الهواء إلى أقواس نارية متتابعة تمزج السحر بالاشتباك القريب.",
          stats: [68, 74, 58, 97],
        },
        warden: {
          name: "حارس الظل",
          archetype: "رشاقة وهجوم مضاد ونصل الفراغ",
          weapon: "سيف الأوبسيديان المقوّس",
          lore: "ينساب بخفة عبر ضربات الزعماء ليحفر أختام الفراغ التي تنفجر عند الضربة الثالثة.",
          stats: [74, 95, 80, 76],
        },
      },
    },
    realmsHeading: "الممالك المنهارة وحراس التاج",
    realms: [
      {
        numeral: "I",
        title: "كاتدرائية الرماد المتساقط",
        boss: "الزعيم: مالكور، حدّاد التاج",
        body: "أروقة حجرية بركانية تتساقط فيها شرارات الجمر الذهبية بلا انقطاع من القبة المشقوقة.",
      },
      {
        numeral: "II",
        title: "بحيرة العهود المتجمدة",
        boss: "الزعيم: سيرافينا، فارسة لهب الصقيع",
        body: "سطح جليدي أسود كالمرآة تغرس فيه سيوف قديمة يرنّ معدنها مع هبوب الريح الباردة.",
      },
      {
        numeral: "III",
        title: "عرش الفراغ بلا نجوم",
        boss: "الزعيم: الملك المجهول لإمبرفول",
        body: "قلعة معلّقة بين الأرض والعدم حيث ما تزال الشظية الأخيرة من التاج تتوهج.",
      },
    ],
    oath: {
      heading: "اقطع العهد للانضمام إلى اختبار إمبرفول",
      body: "أدخل بريدك الإلكتروني لاستلام دعوة التجربة المبكرة على الحاسوب ومنصات الجيل الجديد.",
      placeholder: "wanderer@emberfall.game",
      submit: "توثيق العهد",
      confirmed: "تم ختم عهدك في سجل اختبار شبكة إمبرفول.",
      validationError: "يرجى إدخال بريد إلكتروني صحيح.",
    },
  },
};
