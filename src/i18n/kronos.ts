import type { Locale } from "./types";

export type RobotPoseId = "assembly" | "metrology" | "calibrate";
export type ChassisCoatId = "ceramic" | "titanium" | "stealth";

export interface KronosDictionary {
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
    poseLabel: string;
    coatLabel: string;
    poses: Record<RobotPoseId, string>;
    coats: Record<ChassisCoatId, string>;
  };
  kinematics: {
    heading: string;
    body: string;
    metrics: { label: string; value: string; note: string }[];
  };
  programs: {
    heading: string;
    body: string;
    poseNotes: Record<RobotPoseId, { title: string; tolerance: string; torque: string; note: string }>;
  };
  tooling: {
    heading: string;
    body: string;
    coats: Record<ChassisCoatId, { name: string; shell: string; joints: string }>;
  };
  demo: {
    heading: string;
    body: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    sectorLabel: string;
    sectors: string[];
    submit: string;
    confirmedTitle: string;
    confirmedBody: string;
    resetAction: string;
    validationError: string;
  };
}

export const KRONOS_CONTENT: Record<Locale, KronosDictionary> = {
  fa: {
    brand: "کرونوس رباتیک",
    modelCode: "KRONOS AX-6 PRO",
    chapters: [
      { id: "kronos-hero", label: "بازوی ۶ محوره" },
      { id: "kronos-kin", label: "مفاصل هارمونیک" },
      { id: "kronos-pose", label: "برنامه حرکتی" },
      { id: "kronos-coat", label: "سرامیک و تیتانیوم" },
      { id: "kronos-demo", label: "درخواست دمو" },
    ],
    hero: {
      headline: "تکرارپذیریِ دو میکرون با شش مفصلِ تیتانیوم و سرامیک",
      lead: "بازوی رباتیک شش‌محورهٔ کرونوس AX-6 با گیربکس‌های هارمونیک بدون لقی، حسگرهای گشتاور در هر مفصل و اسکنر لیزری هم‌محور برای مونتاژ اپتیک، جراحی دقیق و خطوط تولید پیشرفته طراحی شده است.",
      primaryCta: "رزرو دموی مهندسی",
      secondaryCta: "اجرای اسکن لیزری زنده",
      specs: [
        { label: "دقت تکرارپذیری", value: "±0.002 mm" },
        { label: "درجه آزادی", value: "6-DOF" },
        { label: "شعاع دسترسی", value: "1,120 mm" },
        { label: "نرخ حلقه کنترل", value: "4 kHz" },
      ],
    },
    hud: {
      poseLabel: "برنامه حرکتی",
      coatLabel: "پوشش بدنه",
      poses: {
        assembly: "مونتاژ دقیق",
        metrology: "اسکن لیزری",
        calibrate: "کالیبراسیون صفر",
      },
      coats: {
        ceramic: "سرامیک سفید",
        titanium: "تیتانیوم خام",
        stealth: "کربن گرافیت",
      },
    },
    kinematics: {
      heading: "شش عملگر هارمونیک یکپارچه با انکودرهای ۲۴ بیتی اپتیکال",
      body: "تمام کابل‌های قدرت و فیبر نوری از درون شفت توخالی مفاصل عبور می‌کنند و تنها مجرای انعطاف‌پذیر حفاظتی بیرون باقی می‌ماند تا حرکت در زوایای تنگ بدون برخورد انجام شود.",
      metrics: [
        {
          label: "حسگر گشتاور شش‌گانه",
          value: "0.08 Nm",
          note: "توقف ایمن آنی در کمتر از ۳ میلی‌ثانیه هنگام تماس با اپراتور انسانی.",
        },
        {
          label: "گریپر سروو سه‌انگشتی هوشمند",
          value: "±0.01 N",
          note: "گرفتن هم‌زمان عدسی‌های شیشه‌ای ظریف تا قطعات فولادی ۱۲ کیلویی.",
        },
        {
          label: "حلقهٔ کینماتیک معکوس بی‌درنگ",
          value: "4,000 Hz",
          note: "مسیرهای نرم بدون لرزش حتی در شتاب‌های بالای ۴ جی.",
        },
      ],
    },
    programs: {
      heading: "برنامه‌های حرکتی زنده — مفاصل بازو را مستقیم هدایت کنید",
      body: "حالت عملکرد را تغییر دهید تا هر شش مفصل رباتیک، زاویهٔ مچ، گشودگی انگشتان گریپر و پرتو اسکنر لیزری روی قطعهٔ آزمایش زنده عمل کنند.",
      poseNotes: {
        assembly: {
          title: "مونتاژ میکرونی قطعه (Pick & Seat)",
          tolerance: "±2 µm",
          torque: "18.4 Nm",
          note: "حرکت هماهنگ شانه و آرنج همراه با بسته شدن دقیق گریپر سه‌انگشتی.",
        },
        metrology: {
          title: "مترولوژی و اسکن لیزری سه‌بعدی",
          tolerance: "±0.8 µm",
          torque: "6.2 Nm",
          note: "جاروب افقی لیزر آبی-فیروزه‌ای روی قطعهٔ مرجع برای کنترل کیفیت میکرونی.",
        },
        calibrate: {
          title: "کالیبراسیون عمودی صفر-جی",
          tolerance: "0.000°",
          torque: "2.1 Nm",
          note: "تراز کامل تمام شش محور و بررسی بالانس گرانشی بازو.",
        },
      },
    },
    tooling: {
      heading: "سرامیک اتاق تمیز ISO-3، تیتانیوم ماشین‌کاری‌شده و کربن",
      body: "پوستهٔ ضدالکتریسیتهٔ ساکن کرونوس برای اتاق‌های تمیز نیمه‌هادی و پزشکی گواهی گرفته است. پوشش بدنه را زنده مقایسه کنید.",
      coats: {
        ceramic: {
          name: "سرامیک سفید اتاق تمیز + حلقه‌های تیتانیوم",
          shell: "پوشش ضدمیکروب و مقاوم به مواد ضدعفونی‌کننده",
          joints: "حلقه‌های هارمونیک تیتانیوم برس‌خورده و LED فیروزه‌ای",
        },
        titanium: {
          name: "آلیاژ تیتانیوم خام ماشین‌کاری‌شده CNC",
          shell: "بدنهٔ فلزی یکپارچه با دفع حرارت حداکثری",
          joints: "یراق‌آلات برنز صنعتی و نشانگرهای کهربایی",
        },
        stealth: {
          name: "کربن گرافیت مات برای آزمایشگاه اپتیک لیزر",
          shell: "جذب کامل بازتاب نور مزاحم در محیط‌های لیزری",
          joints: "تیتانیوم دودی آنودایز با پرتو مترولوژی فیروزه‌ای",
        },
      },
    },
    demo: {
      heading: "درخواست جلسهٔ ارزیابی و فایل URDF / ROS2",
      body: "فایل‌های شبیه‌سازی کامل کینماتیک، SDK کنترل بی‌درنگ و برنامهٔ ارزیابی حضوری برای تیم‌های رباتیک صنعتی آماده است.",
      nameLabel: "نام و عنوان فنی",
      namePlaceholder: "مثلاً: مهندس آرمان کاظمی",
      emailLabel: "پست الکترونیک کاری",
      emailPlaceholder: "automation@robotics.io",
      sectorLabel: "حوزهٔ کاربرد",
      sectors: ["مونتاژ نیمه‌هادی و اپتیک", "مترولوژی لیزری و کنترل کیفیت", "تجهیزات جراحی و آزمایشگاهی"],
      submit: "درخواست دمو و بستهٔ SDK",
      confirmedTitle: "درخواست دموی مهندسی ثبت شد",
      confirmedBody:
        "مهندس کاربرد کرونوس ظرف ۲۴ ساعت بستهٔ URDF/ROS2 و زمان دمو را ارسال می‌کند.",
      resetAction: "انتخاب حوزهٔ دیگر",
      validationError: "لطفاً نام و ایمیل معتبر خود را وارد کنید.",
    },
  },
  en: {
    brand: "Kronos Robotics",
    modelCode: "KRONOS AX-6 PRO",
    chapters: [
      { id: "kronos-hero", label: "6-Axis Arm" },
      { id: "kronos-kin", label: "Harmonic Joints" },
      { id: "kronos-pose", label: "Live Kinematics" },
      { id: "kronos-coat", label: "Finishes" },
      { id: "kronos-demo", label: "Request Demo" },
    ],
    hero: {
      headline: "Two-micron repeatability articulated in ceramic and titanium",
      lead: "The Kronos AX-6 pairs zero-backlash harmonic actuators, joint-level torque sensing, and an integrated coaxial laser metrology head for semiconductor, optical, and surgical automation.",
      primaryCta: "Schedule engineering demo",
      secondaryCta: "Activate live laser scan",
      specs: [
        { label: "Repeatability", value: "±0.002 mm" },
        { label: "Kinematics", value: "6-DOF" },
        { label: "Working reach", value: "1,120 mm" },
        { label: "Servo loop", value: "4 kHz" },
      ],
    },
    hud: {
      poseLabel: "Kinematic program",
      coatLabel: "Shell finish",
      poses: {
        assembly: "Precision Assembly",
        metrology: "Laser Metrology",
        calibrate: "Zero-G Home",
      },
      coats: {
        ceramic: "Cleanroom Ceramic",
        titanium: "Raw Titanium",
        stealth: "Optics Carbon",
      },
    },
    kinematics: {
      heading: "Six hollow-shaft harmonic drives with 24-bit optical encoders",
      body: "Power, EtherCAT, and fiber optics route internally through sealed hollow bearings—eliminating snag hazards while allowing continuous 360° wrist articulation.",
      metrics: [
        {
          label: "Six-axis joint torque sensing",
          value: "0.08 Nm",
          note: "Sub-3 ms compliant stop enables safe human-robot optical collaboration.",
        },
        {
          label: "Three-finger servo gripper",
          value: "±0.01 N",
          note: "Handles delicate optical lenses up to 12 kg billet fixtures seamlessly.",
        },
        {
          label: "Real-time inverse kinematics",
          value: "4,000 Hz",
          note: "Jerk-limited splines eliminate end-effector oscillation at peak velocity.",
        },
      ],
    },
    programs: {
      heading: "Live kinematic states — drive all six articulated joints",
      body: "Switch operating modes below to observe real-time hierarchical joint movement, servo gripper actuation, and the cyan optical metrology scanner.",
      poseNotes: {
        assembly: {
          title: "Precision Pick & Seat Cycle",
          tolerance: "±2 µm",
          torque: "18.4 Nm",
          note: "Coordinated shoulder-elbow trajectory with synchronized three-finger grasp.",
        },
        metrology: {
          title: "Coaxial 3D Laser Metrology",
          tolerance: "±0.8 µm",
          torque: "6.2 Nm",
          note: "Constant-velocity cyan line-laser sweep measuring surface flatness live.",
        },
        calibrate: {
          title: "Zero-G Vertical Calibration",
          tolerance: "0.000°",
          torque: "2.1 Nm",
          note: "Full vertical alignment verifying encoder zero-marks and gravity compensation.",
        },
      },
    },
    tooling: {
      heading: "ISO-3 cleanroom ceramic, billet titanium, and non-reflective carbon",
      body: "Certified for sterile cleanrooms and laser optics benches. Compare live protective shell finishes directly on the 3D manipulator.",
      coats: {
        ceramic: {
          name: "ISO-3 Cleanroom White Ceramic & Brushed Titanium",
          shell: "Antimicrobial sealed ceramic shell resisting harsh sterilants",
          joints: "Machined titanium harmonic rings & cyan status halos",
        },
        titanium: {
          name: "CNC-Milled Raw Billet Titanium Alloy",
          shell: "Unpainted structural alloy for maximum thermal dissipation",
          joints: "Industrial bronze collars & amber telemetry indicators",
        },
        stealth: {
          name: "Matte Carbon Graphite for Laser Optics Benches",
          shell: "Ultra-low reflectance shell preventing stray beam scatter",
          joints: "Smoked anodized titanium & cyan metrology beam",
        },
      },
    },
    demo: {
      heading: "Request an evaluation unit & ROS2 / URDF simulation pack",
      body: "Complete kinematic meshes, real-time C++ SDK, and on-site proof-of-concept trials are ready for automation teams.",
      nameLabel: "Name & title",
      namePlaceholder: "e.g. Dr. Lukas Meyer",
      emailLabel: "Work email",
      emailPlaceholder: "automation@robotics.io",
      sectorLabel: "Application domain",
      sectors: ["Semiconductor & Photonics Assembly", "3D Laser Metrology & QA", "Surgical & Lab Automation"],
      submit: "Request demo & SDK pack",
      confirmedTitle: "Engineering demo logged",
      confirmedBody:
        "A Kronos applications engineer will send the URDF/ROS2 simulation bundle and demo slot within 24 hours.",
      resetAction: "Choose another sector",
      validationError: "Please enter your name and a valid work email.",
    },
  },
  ar: {
    brand: "كرونوس للروبوتات",
    modelCode: "KRONOS AX-6 PRO",
    chapters: [
      { id: "kronos-hero", label: "الذراع السداسية" },
      { id: "kronos-kin", label: "المفاصل التوافقية" },
      { id: "kronos-pose", label: "الحركة الحية" },
      { id: "kronos-coat", label: "الخامات" },
      { id: "kronos-demo", label: "طلب تجربة" },
    ],
    hero: {
      headline: "دقة تكرار تبلغ ميكرونين في ستة مفاصل من التيتانيوم والسيراميك",
      lead: "تجمع ذراع كرونوس AX-6 السداسية بين محركات توافقية دون ارتداد ومستشعرات عزم في كل مفصل وماسح ليزري مدمج لتجميع البصريات وأتمتة المختبرات الدقيقة.",
      primaryCta: "احجز عرضاً هندسياً",
      secondaryCta: "فعّل المسح الليزري الحي",
      specs: [
        { label: "دقة التكرار", value: "±0.002 mm" },
        { label: "درجات الحرية", value: "6-DOF" },
        { label: "نطاق الوصول", value: "1,120 mm" },
        { label: "تردد التحكم", value: "4 kHz" },
      ],
    },
    hud: {
      poseLabel: "برنامج الحركة",
      coatLabel: "غلاف الذراع",
      poses: {
        assembly: "تجميع دقيق",
        metrology: "مسح ليزري",
        calibrate: "معايرة عمودية",
      },
      coats: {
        ceramic: "سيراميك أبيض",
        titanium: "تيتانيوم خام",
        stealth: "كربون غرافيت",
      },
    },
    kinematics: {
      heading: "ستة مشغّلات توافقية مجوّفة بمشفّرات بصرية 24-بت",
      body: "تمرّ كابلات الطاقة والألياف البصرية داخل محاور المفاصل المغلقة لمنع التشابك والسماح بدوران مستمر للمعصم بزاوية 360 درجة.",
      metrics: [
        {
          label: "استشعار العزم في ستة محاور",
          value: "0.08 Nm",
          note: "توقف آمن خلال أقل من 3 مللي ثانية للعمل الآمن بجانب المهندسين.",
        },
        {
          label: "قابض سيرفو ثلاثي الأصابع",
          value: "±0.01 N",
          note: "يلتقط العدسات الزجاجية الرقيقة وقطع التيتانيوم حتى 12 كغ بثبات.",
        },
        {
          label: "حساب الحركة العكسية الفوري",
          value: "4,000 Hz",
          note: "مسارات ناعمة خالية من الاهتزاز عند أعلى سرعات التشغيل.",
        },
      ],
    },
    programs: {
      heading: "برامج حركية حية — وجّه المفاصل الستة مباشرة",
      body: "بدّل أوضاع التشغيل أدناه لمشاهدة حركة المفاصل الهرمية الحقيقية وإغلاق القابض الثلاثي وشعاع الماسح الليزري الفيروزي.",
      poseNotes: {
        assembly: {
          title: "دورة التجميع الميكروني الدقيق",
          tolerance: "±2 µm",
          torque: "18.4 Nm",
          note: "تناسق حركة الكتف والمرفق مع إغلاق القابض الثلاثي فوق قطعة العمل.",
        },
        metrology: {
          title: "القياس الليزري ثلاثي الأبعاد",
          tolerance: "±0.8 µm",
          torque: "6.2 Nm",
          note: "مسح خطي بالليزر الفيروزي لفحص استواء السطوح بدقة دون الميكرون.",
        },
        calibrate: {
          title: "معايرة التوازن العمودي",
          tolerance: "0.000°",
          torque: "2.1 Nm",
          note: "اصطفاف تام لجميع المحاور الستة للتحقق من نقاط الصفر.",
        },
      },
    },
    tooling: {
      heading: "سيراميك غرف نظيفة ISO-3 وتيتانيوم CNC وكربون مطفي",
      body: "معتمدة لغرف أشباه الموصلات ومختبرات الليزر. قارن التشطيبات مباشرة على الذراع ثلاثية الأبعاد.",
      coats: {
        ceramic: {
          name: "سيراميك أبيض للغرف النظيفة مع حلقات تيتانيوم",
          shell: "سطح مقاوم للتعقيم ومضاد للكهرباء الساكنة",
          joints: "حلقات تيتانيوم مصقولة وهالات حالة فيروزية",
        },
        titanium: {
          name: "سبيكة تيتانيوم خام مخروطة CNC",
          shell: "هيكل معدني صلب لتبديد حراري فائق",
          joints: "ياقات برونزية صناعية ومؤشرات عنبرية",
        },
        stealth: {
          name: "كربون غرافيت مطفي لمختبرات الليزر",
          shell: "انخفاض فائق للانعكاس لمنع تشتّت أشعة الليزر",
          joints: "تيتانيوم داكن مؤكسد مع شعاع قياس فيروزي",
        },
      },
    },
    demo: {
      heading: "اطلب عرضاً تجريبياً وحزمة المحاكاة ROS2 / URDF",
      body: "تتوفر نماذج الحركة الكاملة وحزمة التطوير الفورية لفرق الأتمتة والروبوتات الصناعية.",
      nameLabel: "الاسم والمنصب الهندسي",
      namePlaceholder: "مثال: م. سيف الكعبي",
      emailLabel: "البريد المهني",
      emailPlaceholder: "automation@robotics.io",
      sectorLabel: "مجال التطبيق",
      sectors: ["تجميع أشباه الموصلات والبصريات", "المترولوجيا الليزرية وفحص الجودة", "أتمتة المختبرات والجراحة الدقيقة"],
      submit: "طلب التجربة وحزمة SDK",
      confirmedTitle: "تم تسجيل طلب العرض الهندسي",
      confirmedBody:
        "سيرسل مهندس التطبيقات حزمة URDF/ROS2 وموعد العرض خلال 24 ساعة.",
      resetAction: "اختيار قطاع آخر",
      validationError: "يرجى إدخال الاسم وبريد مهني صحيح.",
    },
  },
};
