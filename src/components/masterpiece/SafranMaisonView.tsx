"use client";

import { useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Flame, Sparkles } from "lucide-react";
import { TopNav } from "@/components/shared/TopNav";
import { MASTERPIECE_EDITIONS } from "@/i18n/masterpieceMeta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { resolveAssetUrl } from "@/lib/assets";
import {
  FilmGrainOverlay,
  useFlagshipScroll,
} from "@/components/flagship/GraphicPrimitives";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/types";

interface TastingCourse {
  num: string;
  name: string;
  origin: string;
  pairing: string;
  notes: string;
  image: string;
  profile: { saffron: number; smoke: number; acidity: number };
}

interface SafranCopy {
  brand: string;
  ctaNav: string;
  heroTitle: string;
  heroSub: string;
  heroCta: string;
  heroMeta: string;
  menuHeading: string;
  menuSub: string;
  pairingLabel: string;
  flavorLabels: { saffron: string; smoke: string; acidity: string };
  courses: TastingCourse[];
  bookHeading: string;
  bookSub: string;
  guestsLabel: string;
  seatingLabel: string;
  seatings: string[];
  bookBtn: string;
  bookConfirmed: string;
  footerLeft: string;
  footerRight: string;
}

const COPY: Record<Locale, SafranCopy> = {
  fa: {
    brand: "سفران مِزون",
    ctaNav: "رزرو میز سرآشپز",
    heroTitle: "آتش، زعفران و تئاترِ دوازده صندلی.",
    heroSub:
      "منوی فصلی هفت‌وعده‌ای در اطراف اجاق چوب بلوط؛ جایی که محصولات بومی ایران و تکنیک آشپزی مدرن در سکوت شمع‌افروخته سرو می‌شوند.",
    heroCta: "مشاهدهٔ منوی هفت‌وعده‌ای",
    heroMeta: "سه ستارهٔ راهنمای غذا · ۱۲ صندلی در هر نوبت · صرفاً با رزرو",
    menuHeading: "منوی فصلی پاییز و زمستان",
    menuSub: "روی هر وعده کلیک کنید تا بشقاب استودیویی، خاستگاه مواد و توازن طعم آن را ببینید.",
    pairingLabel: "نوشیدنی همراه پیشنهادی",
    flavorLabels: { saffron: "زعفران و ادویه", smoke: "دود بلوط", acidity: "تراوت و مرکبات" },
    courses: [
      {
        num: "01",
        name: "توربوت بخارپز با امولسیون زعفران قائنات",
        origin: "خلیج فارس · زعفران سرگل",
        pairing: "دم‌نوش سرد بهارنارنج و انگور سبز تخمیری",
        notes: "فیلهٔ تازهٔ دریایی پخته‌شده در دمای ۵۲ درجه با سس مخملی زعفران، روغن سبزیجات وحشی و نمک صورتی.",
        image: "/art/safran-maison/safran-course-1.webp",
        profile: { saffron: 92, smoke: 34, acidity: 68 },
      },
      {
        num: "02",
        name: "سوپ شفاف قارچ جنگلی و گردوی برشته",
        origin: "جنگل‌های هیرکانی · بلوط سوخته",
        pairing: "چای سفید دودیِ سرددم",
        notes: "عصارهٔ ۲۴ ساعتهٔ قارچ‌های وحشی با قطرهٔ روغن گردوی سردفشرده و بخار چوب بلوط.",
        image: "/art/safran-maison/safran-hero.webp",
        profile: { saffron: 28, smoke: 88, acidity: 42 },
      },
      {
        num: "03",
        name: "انجیر سیاه کبابی، تور عسل و پرالین پسته",
        origin: "استهبان · پستهٔ رفسنجان",
        pairing: "عصارهٔ انار کهنه و هل سبز",
        notes: "انجیر کاراملی‌شده روی زغال سفید با توری ترد عسل وحشی، کرم پسته و ورق طلای خوراکی.",
        image: "/art/safran-maison/safran-course-2.webp",
        profile: { saffron: 64, smoke: 58, acidity: 74 },
      },
      {
        num: "04",
        name: "نان تنوری خمیرترش ۴۸ ساعته و کرهٔ دودی",
        origin: "گندم بومی خراسان",
        pairing: "سرکهٔ سیب کهنه و رزماری",
        notes: "سرو مستقیم از تنور سنگی همراه با کرهٔ محلی طعم‌دارشده با خاکستر تره‌فرنگی.",
        image: "/art/safran-maison/safran-hero.webp",
        profile: { saffron: 40, smoke: 76, acidity: 55 },
      },
    ],
    bookHeading: "رزرو صندلی در پیشخوان سرآشپز",
    bookSub: "هر شب تنها دو نوبت پذیرایی برای ۱۲ مهمان برگزار می‌شود.",
    guestsLabel: "تعداد مهمان",
    seatingLabel: "نوبت پذیرایی",
    seatings: ["19:00 · غروب", "21:30 · شامگاه"],
    bookBtn: "ثبت رزرو میز سرآشپز",
    bookConfirmed: "رزرو شما با موفقیت در دفتر شب ثبت شد.",
    footerLeft: "سفران مِزون · خانهٔ آشپزی مدرن و میز سرآشپز",
    footerRight: "طراحی گرافیکی با الهام از Noma و Frantzén Gastronomy",
  },
  en: {
    brand: "Safran Maison",
    ctaNav: "Chef's Counter",
    heroTitle: "Hearth, Saffron & Twelve Candlelit Seats.",
    heroSub:
      "A seasonal seven-course tasting narrative cooked over charred oak—uniting rare botanical terroir and modern gastronomy around one intimate counter.",
    heroCta: "Explore Tasting Menu",
    heroMeta: "Three Culinary Stars · 12 Counter Seats · By Reservation",
    menuHeading: "Autumn / Winter Tasting Menu",
    menuSub: "Select any course to inspect the studio plate, provenance, and balanced flavor signature.",
    pairingLabel: "Curated Pairing",
    flavorLabels: { saffron: "Saffron & Spice", smoke: "Charred Oak", acidity: "Bright Acidity" },
    courses: [
      {
        num: "01",
        name: "Poached Turbot & Qaenat Saffron Emulsion",
        origin: "Coastal catch · Harvest saffron",
        pairing: "Cold-fermented bitter orange blossom & green grape",
        notes: "Line-caught turbot gently poached at 52°C beneath a velvet saffron reduction, wild herb oil, and flaky sea salt.",
        image: "/art/safran-maison/safran-course-1.webp",
        profile: { saffron: 92, smoke: 34, acidity: 68 },
      },
      {
        num: "02",
        name: "Hyrcanian Forest Mushroom Broth & Toasted Walnut",
        origin: "Northern highlands · Smoked oak",
        pairing: "Cold-brewed smoked silver-needle tea",
        notes: "Twenty-four-hour clarified wild mushroom consommé finished tableside with pressed walnut oil and ember mist.",
        image: "/art/safran-maison/safran-hero.webp",
        profile: { saffron: 28, smoke: 88, acidity: 42 },
      },
      {
        num: "03",
        name: "Roasted Black Fig, Spun Honey & Pistachio Praline",
        origin: "Estahban figs · Rafsanjan pistachio",
        pairing: "Aged pomegranate reduction & green cardamom",
        notes: "White-charcoal glazed fig crowned with crisp caramelized mountain honey veil and brushed 24k edible gold leaf.",
        image: "/art/safran-maison/safran-course-2.webp",
        profile: { saffron: 64, smoke: 58, acidity: 74 },
      },
      {
        num: "04",
        name: "48-Hour Heritage Sourdough & Ember Butter",
        origin: "Heirloom Khorasan wheat",
        pairing: "Cellared apple shrub & charred rosemary",
        notes: "Served warm from the basalt hearth alongside cultured butter whipped with leek ash.",
        image: "/art/safran-maison/safran-hero.webp",
        profile: { saffron: 40, smoke: 76, acidity: 55 },
      },
    ],
    bookHeading: "Reserve the Chef's Counter",
    bookSub: "Two unhurried seatings nightly for twelve guests around the open hearth.",
    guestsLabel: "Guests",
    seatingLabel: "Seating",
    seatings: ["19:00 · First Seating", "21:30 · Late Seating"],
    bookBtn: "Confirm Counter Table",
    bookConfirmed: "Your chef's counter seats have been reserved in tonight's ledger.",
    footerLeft: "Safran Maison · Haute Gastronomy & Chef's Table",
    footerRight: "Art-directed after Noma & Frantzén editorial flagships",
  },
  ar: {
    brand: "سافران ميزون",
    ctaNav: "طاولة الشيف",
    heroTitle: "النار والزعفران ومسرحٌ لاثني عشر مقعداً.",
    heroSub:
      "قائمة تذوّق موسمية من سبعة أطباق تُطهى فوق حطب البلوط المحروق؛ تجربة طهي حميمة على ضوء الشموع.",
    heroCta: "استكشف قائمة التذوّق",
    heroMeta: "ثلاث نجوم طهي · ١٢ مقعداً فقط · بالحجز المسبق",
    menuHeading: "قائمة التذوّق الموسمية",
    menuSub: "اختر أي طبق لمشاهدة التصوير الاستوديوي ومصدر المكوّنات وتوازن النكهات.",
    pairingLabel: "المشروب المرافق",
    flavorLabels: { saffron: "الزعفران والتوابل", smoke: "دخان البلوط", acidity: "الحموضة المنعشة" },
    courses: [
      {
        num: "01",
        name: "سمك التوربوت مع مستحلب زعفران قائنات",
        origin: "صيد بحري طازج · زعفران فاخر",
        pairing: "منقوع زهر النارنج البارد والعنب الأخضر",
        notes: "فيليه مطهو بهدوء على حرارة ٥٢ درجة مع صلصة الزعفران المخملية وزيت الأعشاب البرية.",
        image: "/art/safran-maison/safran-course-1.webp",
        profile: { saffron: 92, smoke: 34, acidity: 68 },
      },
      {
        num: "02",
        name: "مرق فطر الغابات الصافي والجوز المحمّص",
        origin: "غابات هيركانيا · بلوط مدخّن",
        pairing: "شاي أبيض مدخّن بالتقطير البارد",
        notes: "خلاصة فطر بري مطهو ٢٤ ساعة مع قطرات زيت الجوز المعصور على البارد.",
        image: "/art/safran-maison/safran-hero.webp",
        profile: { saffron: 28, smoke: 88, acidity: 42 },
      },
      {
        num: "03",
        name: "تين أسود مشوي وحجاب العسل وبرالين الفستق",
        origin: "تين إستهبان · فستق رفسنجان",
        pairing: "خلاصة الرمان المعتّق والهيل الأخضر",
        notes: "تين مشوي على الفحم الأبيض مع غزل العسل الجبلي المقرمش وورقة ذهب صالحة للأكل.",
        image: "/art/safran-maison/safran-course-2.webp",
        profile: { saffron: 64, smoke: 58, acidity: 74 },
      },
      {
        num: "04",
        name: "خبز الخميرة الطبيعية ٤٨ ساعة وزبدة الجمر",
        origin: "قمح تراثي مطحون بالحجر",
        pairing: "شراب التفاح المعتّق وإكليل الجبل",
        notes: "يُقدّم ساخناً من الفرن الحجري مع زبدة محلية مخفوقة برماد الكراث.",
        image: "/art/safran-maison/safran-hero.webp",
        profile: { saffron: 40, smoke: 76, acidity: 55 },
      },
    ],
    bookHeading: "احجز مقعدك على طاولة الشيف",
    bookSub: "فترتان فقط كل مساء لاثني عشر ضيفاً حول الموقد المفتوح.",
    guestsLabel: "عدد الضيوف",
    seatingLabel: "موعد الجلسة",
    seatings: ["19:00 · الجلسة الأولى", "21:30 · الجلسة الثانية"],
    bookBtn: "تأكيد حجز الطاولة",
    bookConfirmed: "تم تسجيل حجزك في سجل طاولة الشيف بنجاح.",
    footerLeft: "سافران ميزون · فنون الطهي الرفيع وطاولة الشيف",
    footerRight: "مستوحى من Noma وFrantzén Gastronomy",
  },
};

export function SafranMaisonView() {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const copy = COPY[locale];
  const meta = MASTERPIECE_EDITIONS["safran-maison"];

  const rootRef = useRef<HTMLDivElement | null>(null);
  useFlagshipScroll(rootRef);

  const [courseIdx, setCourseIdx] = useState(0);
  const [guests, setGuests] = useState(2);
  const [seatingIdx, setSeatingIdx] = useState(0);
  const [booked, setBooked] = useState(false);

  const activeCourse = copy.courses[courseIdx] ?? copy.courses[0];
  const ArrowIcon = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="theme-safran-maison min-h-screen bg-[#0f0c0a] font-sans-body text-[#f7efe4]"
    >
      <FilmGrainOverlay opacity={0.045} />

      <TopNav
        brand={copy.brand}
        world="safran-maison"
        ctaLabel={copy.ctaNav}
        ctaHref="#counter-booking"
        accentClass={meta.navAccentBtn}
      />

      {/* 1. CHIAROSCURO HEARTH DINING HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#0c0907]">
        <img
          src={resolveAssetUrl("/art/safran-maison/safran-hero.webp")}
          alt={copy.brand}
          data-parallax="7"
          className="absolute inset-0 h-[112%] w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,12,10,0.58) 0%, rgba(15,12,10,0.18) 46%, rgba(15,12,10,0.95) 100%)",
          }}
        />

        <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-end px-5 pb-14 pt-32 text-center sm:px-8 sm:pb-20">
          <div data-hero-stagger className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d99b38]/40 bg-[#0f0c0a]/70 px-4 py-1.5 text-xs text-[#e7bd73] backdrop-blur-md">
            <Flame className="h-3.5 w-3.5" />
            <span>{copy.heroMeta}</span>
          </div>
          <h1
            data-hero-stagger
            className="font-serif-editorial display-leading max-w-4xl text-[clamp(2.7rem,6.4vw,5.8rem)] font-semibold text-[#fbf4e9]"
          >
            {copy.heroTitle}
          </h1>
          <p
            data-hero-stagger
            className="mt-5 max-w-2xl text-sm leading-relaxed text-[#dfd2c0] sm:text-base"
          >
            {copy.heroSub}
          </p>
          <div data-hero-stagger className="mt-8">
            <a
              href="#tasting-menu"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#d99b38] px-7 py-3.5 text-xs font-semibold text-[#120e0b] transition hover:bg-[#fbf4e9] active:scale-[0.97]"
            >
              <span>{copy.heroCta}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE TASTING MENU & STUDIO PLATE VIEWER */}
      <section id="tasting-menu" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-12 max-w-2xl space-y-2.5">
          <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fbf4e9] sm:text-5xl">
            {copy.menuHeading}
          </h2>
          <p className="text-sm text-[#c4b7a5]">{copy.menuSub}</p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Interactive Course List */}
          <div className="divide-y divide-[#d99b38]/18 border-y border-[#d99b38]/18 lg:col-span-6">
            {copy.courses.map((c, idx) => {
              const active = idx === courseIdx;
              return (
                <button
                  key={c.num}
                  type="button"
                  onClick={() => setCourseIdx(idx)}
                  className={cn(
                    "block w-full cursor-pointer px-4 py-6 text-start transition-colors",
                    active ? "bg-[#1a1410]" : "hover:bg-white/[0.025]",
                  )}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        dir="ltr"
                        className={cn(
                          "font-mono-telemetry text-xs font-semibold",
                          active ? "text-[#d99b38]" : "text-[#8e8170]",
                        )}
                      >
                        {c.num}
                      </span>
                      <h3 className="font-serif-editorial text-xl font-semibold text-[#fbf4e9] sm:text-2xl">
                        {c.name}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-2 ps-9 text-xs text-[#b7a894]">{c.origin}</p>
                  {active && (
                    <p className="mt-3 ps-9 text-sm leading-relaxed text-[#e6d9c7]">
                      {c.notes}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Live Studio Plated Dish Showcase + Flavor Profile */}
          <div className="overflow-hidden rounded-[28px] border border-[#d99b38]/24 bg-[#17120e] shadow-[0_32px_80px_rgba(0,0,0,0.65)] lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden bg-black">
              <img
                src={resolveAssetUrl(activeCourse.image)}
                alt={activeCourse.name}
                className="h-full w-full object-cover transition-opacity duration-300"
              />
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs text-[#d99b38]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{copy.pairingLabel}</span>
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#fbf4e9]">{activeCourse.pairing}</p>
                </div>
                <span dir="ltr" className="font-mono-telemetry text-xs text-[#b7a894]">
                  COURSE {activeCourse.num}
                </span>
              </div>

              {/* 3 Flavor Balance Bars */}
              <div className="space-y-3">
                {[
                  { label: copy.flavorLabels.saffron, pct: activeCourse.profile.saffron },
                  { label: copy.flavorLabels.smoke, pct: activeCourse.profile.smoke },
                  { label: copy.flavorLabels.acidity, pct: activeCourse.profile.acidity },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between text-xs text-[#cfc2b0]">
                      <span>{bar.label}</span>
                      <span dir="ltr" className="font-mono-telemetry text-[#d99b38]">
                        {bar.pct}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        style={{ width: `${bar.pct}%` }}
                        className="h-full rounded-full bg-[#d99b38] transition-all duration-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRIVATE 12-SEAT CHEF'S COUNTER BOOKING */}
      <section
        id="counter-booking"
        className="border-t border-[#d99b38]/18 bg-[#15100c] px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif-editorial display-leading text-3xl font-semibold text-[#fbf4e9] sm:text-5xl">
            {copy.bookHeading}
          </h2>
          <p className="mt-3 text-sm text-[#c4b7a5]">{copy.bookSub}</p>

          <div className="mt-8 rounded-3xl border border-[#d99b38]/25 bg-[#0f0c0a] p-6 text-start sm:p-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs text-[#b7a894]">{copy.guestsLabel}</p>
                <div className="mt-3 flex gap-2">
                  {[2, 4, 6].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        setGuests(n);
                        setBooked(false);
                      }}
                      className={cn(
                        "flex-1 cursor-pointer rounded-xl border py-2.5 font-mono-telemetry text-sm font-semibold transition",
                        guests === n
                          ? "border-[#d99b38] bg-[#d99b38] text-[#120e0b]"
                          : "border-white/15 text-[#e6d9c7] hover:border-[#d99b38]/60",
                      )}
                    >
                      <span dir="ltr">{n}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs text-[#b7a894]">{copy.seatingLabel}</p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  {copy.seatings.map((st, idx) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        setSeatingIdx(idx);
                        setBooked(false);
                      }}
                      className={cn(
                        "flex-1 cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-medium transition",
                        seatingIdx === idx
                          ? "border-[#d99b38] bg-[#d99b38] text-[#120e0b]"
                          : "border-white/15 text-[#e6d9c7] hover:border-[#d99b38]/60",
                      )}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6">
              {booked ? (
                <div className="flex items-center justify-center gap-2.5 rounded-2xl border border-[#d99b38]/45 bg-[#d99b38]/15 py-4 text-sm font-medium text-[#fbf4e9]">
                  <Check className="h-4 w-4 text-[#d99b38]" />
                  <span>{copy.bookConfirmed}</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setBooked(true)}
                  className="w-full cursor-pointer rounded-2xl bg-[#d99b38] py-4 text-xs font-bold text-[#120e0b] transition hover:bg-[#fbf4e9] active:scale-[0.98]"
                >
                  {copy.bookBtn}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-xs text-[#9c8f7e] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>{copy.footerLeft}</span>
          <span>{copy.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
