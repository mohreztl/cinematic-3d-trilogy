"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Globe2 } from "lucide-react";
import { LOCALES, LOCALE_ORDER, type Locale } from "@/i18n/types";
import { PORTAL_CONTENT } from "@/i18n/portal";
import {
  STUDIO_EDITIONS,
  type StudioEditionSlug,
} from "@/i18n/studioEditions";
import {
  INSPIRED_EDITIONS,
  type InspiredEditionSlug,
} from "@/i18n/inspiredMeta";
import {
  FLAGSHIP_EDITIONS,
  type FlagshipSlug,
} from "@/i18n/flagshipMeta";
import {
  MASTERPIECE_EDITIONS,
  type MasterpieceSlug,
} from "@/i18n/masterpieceMeta";
import {
  VANGUARD_EDITIONS,
  type VanguardSlug,
} from "@/i18n/vanguardMeta";
import {
  EXPERIMENTAL_EDITIONS,
  type ExperimentalSlug,
} from "@/i18n/experimentalMeta";
import {
  PREMIER_EDITIONS,
  type PremierSlug,
} from "@/i18n/premierMeta";
import {
  EASTERN_EDITIONS,
  type EasternSlug,
} from "@/i18n/easternMeta";
import {
  EASTERN_WAVE2_EDITIONS,
  type EasternWave2Slug,
} from "@/i18n/easternWave2Meta";
import { useLanguageStore } from "@/store/useLanguageStore";
import { cn } from "@/lib/cn";

type BuiltInWorldKey =
  | "portal"
  | "qasr"
  | "nereid"
  | "soraia"
  | "aurum"
  | "kineta"
  | "verdant"
  | "valdoro"
  | "kaze"
  | "celestia"
  | "sonata"
  | "monolith"
  | "kronos"
  | "aura-glass"
  | "lumen-vault"
  | "velvet-cloud"
  | "valkyrie"
  | "emberfall"
  | "driftline";

interface TopNavProps {
  brand: string;
  world:
    | BuiltInWorldKey
    | StudioEditionSlug
    | InspiredEditionSlug
    | FlagshipSlug
    | MasterpieceSlug
    | VanguardSlug
    | ExperimentalSlug
    | PremierSlug
    | EasternSlug
    | EasternWave2Slug;
  ctaLabel?: string;
  ctaHref?: string;
  accentClass?: string;
}

export function TopNav({
  brand,
  world,
  ctaLabel,
  ctaHref,
  accentClass = "border-[#d4a15a]/40 text-[#f5ede0] hover:bg-[#d4a15a]/15",
}: TopNavProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dir = useLanguageStore((s) => s.dir);
  const setLocale = useLanguageStore((s) => s.setLocale);
  const portalCopy = PORTAL_CONTENT[locale];

  const isSubWorld = world !== "portal";
  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  const studioEdition =
    world in STUDIO_EDITIONS
      ? STUDIO_EDITIONS[world as StudioEditionSlug]
      : null;
  const inspiredEdition =
    world in INSPIRED_EDITIONS
      ? INSPIRED_EDITIONS[world as InspiredEditionSlug]
      : null;
  const flagshipEdition =
    world in FLAGSHIP_EDITIONS
      ? FLAGSHIP_EDITIONS[world as FlagshipSlug]
      : null;
  const masterpieceEdition =
    world in MASTERPIECE_EDITIONS
      ? MASTERPIECE_EDITIONS[world as MasterpieceSlug]
      : null;
  const vanguardEdition =
    world in VANGUARD_EDITIONS
      ? VANGUARD_EDITIONS[world as VanguardSlug]
      : null;
  const experimentalEdition =
    world in EXPERIMENTAL_EDITIONS
      ? EXPERIMENTAL_EDITIONS[world as ExperimentalSlug]
      : null;
  const premierEdition =
    world in PREMIER_EDITIONS
      ? PREMIER_EDITIONS[world as PremierSlug]
      : null;
  const easternEdition =
    world in EASTERN_EDITIONS
      ? EASTERN_EDITIONS[world as EasternSlug]
      : null;
  const easternWave2Edition =
    world in EASTERN_WAVE2_EDITIONS
      ? EASTERN_WAVE2_EDITIONS[world as EasternWave2Slug]
      : null;
  const isLightGlass =
    world === "aura-glass" ||
    Boolean(inspiredEdition?.isLight) ||
    Boolean(flagshipEdition?.isLight) ||
    Boolean(masterpieceEdition?.isLight) ||
    Boolean(vanguardEdition?.isLight) ||
    Boolean(experimentalEdition?.isLight) ||
    Boolean(premierEdition?.isLight) ||
    Boolean(easternEdition?.isLight) ||
    Boolean(easternWave2Edition?.isLight);
  const isBrutalist =
    world === "neopop-studio" ||
    world === "kinetic-zine" ||
    world === "bauhaus-studio" ||
    world === "brutalist-arch" ||
    world === "cherry-defense" ||
    world === "dope-brutalist";

  const surfaceTone = easternWave2Edition
    ? easternWave2Edition.navSurface
    : easternEdition
      ? easternEdition.navSurface
    : premierEdition
      ? premierEdition.navSurface
    : experimentalEdition
      ? experimentalEdition.navSurface
    : vanguardEdition
      ? vanguardEdition.navSurface
    : masterpieceEdition
      ? masterpieceEdition.navSurface
    : flagshipEdition
      ? flagshipEdition.navSurface
    : inspiredEdition
      ? inspiredEdition.navSurface
      : studioEdition
        ? studioEdition.palette.navSurface
    : world === "qasr"
      ? "bg-[#17120d]/72 border-[#d4a15a]/20 text-[#f5ede0]"
      : world === "nereid"
        ? "bg-[#040b14]/72 border-[#38d9c0]/20 text-[#e6f0f8]"
        : world === "soraia"
          ? "bg-[#110a10]/74 border-[#e39a3b]/20 text-[#f6efe6]"
          : world === "aurum"
            ? "bg-[#12100e]/76 border-[#e0b46a]/22 text-[#f4eee6]"
            : world === "kineta"
              ? "bg-[#0b0c10]/78 border-[#ff453a]/24 text-[#edf2f7]"
              : world === "verdant"
                ? "bg-[#071612]/76 border-[#43d18e]/22 text-[#eff5f0]"
                : world === "valdoro"
                  ? "bg-[#0d0b0a]/78 border-[#d99f54]/24 text-[#f5efe8]"
                  : world === "kaze"
                    ? "bg-[#080b10]/78 border-[#4da6ff]/24 text-[#e9f1fa]"
                    : world === "celestia"
                      ? "bg-[#070912]/78 border-[#dfb262]/24 text-[#f6efe4]"
                      : world === "sonata"
                        ? "bg-[#09080a]/78 border-[#d8ac60]/24 text-[#f6f1e8]"
                        : world === "monolith"
                          ? "bg-[#060a12]/78 border-[#e4b65e]/24 text-[#edf4fc]"
                          : world === "kronos"
                            ? "bg-[#0a0d12]/78 border-[#2dd4bf]/24 text-[#eef6fa]"
                            : world === "aura-glass"
                              ? "bg-white/65 border-white/80 text-[#0f172a] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_36px_rgba(15,23,42,0.08)]"
                              : world === "lumen-vault"
                                ? "bg-[#0c1420]/62 border-white/16 text-[#ecfdf5]"
                                : world === "velvet-cloud"
                                  ? "bg-white/[0.08] border-white/22 text-[#fdf2f8]"
                                  : world === "valkyrie"
                                    ? "bg-[#070b11]/82 border-[#f59e0b]/30 text-[#f8fafc]"
                                    : world === "emberfall"
                                      ? "bg-[#0e0806]/84 border-[#f97316]/30 text-[#fef3e7]"
                                      : world === "driftline"
                                        ? "bg-[#080518]/82 border-[#06b6d4]/35 text-[#f5f3ff]"
                                        : "bg-[#0d0c0b]/74 border-white/12 text-[#f4efe8]";

  const activePillTone = easternWave2Edition
    ? easternWave2Edition.navActive
    : easternEdition
      ? easternEdition.navActive
    : premierEdition
      ? premierEdition.navActive
    : experimentalEdition
      ? experimentalEdition.navActive
    : vanguardEdition
      ? vanguardEdition.navActive
    : masterpieceEdition
      ? masterpieceEdition.navActive
    : flagshipEdition
      ? flagshipEdition.navActive
    : inspiredEdition
      ? inspiredEdition.navActive
      : studioEdition
        ? studioEdition.palette.navActive
    : world === "qasr"
      ? "bg-[#d4a15a] text-[#17120d]"
      : world === "nereid"
        ? "bg-[#38d9c0] text-[#040b14]"
        : world === "soraia"
          ? "bg-[#e39a3b] text-[#140b12]"
          : world === "aurum"
            ? "bg-[#e0b46a] text-[#12100e]"
            : world === "kineta"
              ? "bg-[#ff453a] text-[#ffffff]"
              : world === "verdant"
                ? "bg-[#43d18e] text-[#071612]"
                : world === "valdoro"
                  ? "bg-[#d99f54] text-[#0d0b0a]"
                  : world === "kaze"
                    ? "bg-[#4da6ff] text-[#080b10]"
                    : world === "celestia"
                      ? "bg-[#dfb262] text-[#070912]"
                      : world === "sonata"
                        ? "bg-[#d8ac60] text-[#09080a]"
                        : world === "monolith"
                          ? "bg-[#e4b65e] text-[#060a12]"
                          : world === "kronos"
                            ? "bg-[#2dd4bf] text-[#0a0d12]"
                            : world === "aura-glass"
                              ? "bg-[#0f172a] text-white"
                              : world === "lumen-vault"
                                ? "bg-[#10b981] text-[#04100b]"
                                : world === "velvet-cloud"
                                  ? "bg-[#f472b6] text-[#140610]"
                                  : world === "valkyrie"
                                    ? "bg-[#f59e0b] text-[#090c10]"
                                    : world === "emberfall"
                                      ? "bg-[#f97316] text-[#120805]"
                                      : world === "driftline"
                                        ? "bg-[#06b6d4] text-[#05030f]"
                                        : "bg-[#f4efe8] text-[#0c0b0a]";

  const fontBrandClass = easternWave2Edition
    ? easternWave2Edition.typography === "tech"
      ? "font-display-marine"
      : "font-serif-editorial"
    : easternEdition
      ? easternEdition.typography === "tech"
        ? "font-display-marine"
        : "font-serif-editorial"
    : premierEdition
      ? premierEdition.typography === "tech"
        ? "font-display-marine"
        : "font-serif-editorial"
    : experimentalEdition
      ? experimentalEdition.typography === "tech"
      ? "font-display-marine"
      : "font-serif-editorial"
    : vanguardEdition
      ? vanguardEdition.typography === "tech"
      ? "font-display-marine"
      : "font-serif-editorial"
    : masterpieceEdition
      ? masterpieceEdition.typography === "tech"
        ? "font-display-marine"
        : "font-serif-editorial"
    : flagshipEdition
      ? flagshipEdition.typography === "tech"
        ? "font-display-marine"
        : "font-serif-editorial"
    : inspiredEdition
      ? inspiredEdition.typography === "tech"
        ? "font-display-marine"
        : "font-serif-editorial"
      : studioEdition
        ? studioEdition.typography === "tech"
          ? "font-display-marine"
          : "font-serif-editorial"
    : world === "nereid" ||
        world === "kineta" ||
        world === "kaze" ||
        world === "monolith" ||
        world === "kronos" ||
        world === "aura-glass" ||
        world === "lumen-vault" ||
        world === "valkyrie" ||
        world === "driftline"
      ? "font-display-marine"
      : "font-serif-editorial";

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-8 sm:pt-5 pointer-events-none">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-3 border px-4 py-2.5 backdrop-blur-md transition-colors pointer-events-auto",
          isBrutalist
            ? "rounded-xl"
            : "rounded-full shadow-[0_12px_36px_rgba(0,0,0,0.22)]",
          surfaceTone,
        )}
      >
        {/* Start: Brand & Optional Back to Gallery */}
        <div className="flex items-center gap-3 min-w-0">
          {isSubWorld && (
            <Link
              href={`/?lang=${locale}`}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium opacity-80 transition hover:opacity-100",
                isLightGlass
                  ? "border-slate-900/15 hover:border-slate-900/35"
                  : "border-white/15 hover:border-white/35",
              )}
              aria-label={portalCopy.backToGallery}
            >
              <BackIcon className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">{portalCopy.backToGallery}</span>
            </Link>
          )}
          <Link
            href={isSubWorld ? `/${world}/?lang=${locale}` : `/?lang=${locale}`}
            className={cn(
              "truncate text-lg sm:text-xl font-semibold tracking-tight",
              fontBrandClass,
            )}
          >
            {brand}
          </Link>
        </div>

        {/* Center/End: Language Switcher + CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          <nav
            aria-label="Language switcher"
            className={cn(
              "flex items-center gap-0.5 rounded-full border p-1",
              isLightGlass
                ? "border-slate-900/12 bg-slate-900/5"
                : "border-white/12 bg-black/25",
            )}
          >
            <Globe2 className="mx-1.5 hidden h-3.5 w-3.5 opacity-60 sm:block" aria-hidden="true" />
            {LOCALE_ORDER.map((code: Locale) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-pressed={active}
                  title={LOCALES[code].nativeLabel}
                  className={cn(
                    "cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium transition-all",
                    active
                      ? activePillTone
                      : isLightGlass
                        ? "opacity-75 hover:opacity-100 hover:bg-slate-900/10"
                        : "opacity-75 hover:opacity-100 hover:bg-white/10",
                  )}
                >
                  {LOCALES[code].shortLabel}
                </button>
              );
            })}
          </nav>

          {ctaLabel && ctaHref && (
            <a
              href={ctaHref}
              className={cn(
                "hidden md:inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
                accentClass,
              )}
            >
              {ctaLabel}
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
