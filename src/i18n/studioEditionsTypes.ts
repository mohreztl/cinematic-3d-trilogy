import type { Locale } from "./types";
import type {
  StudioCameraPreset,
  StudioGlbSceneConfig,
} from "@/components/studio-glb/StudioGlbCanvas";
import type { StudioLightingMood } from "@/lib/three/studioEnv";

export type StudioEditionSlug =
  | "chronos-watch"
  | "aegis-helmet"
  | "veloce-gt"
  | "lumina-camera"
  | "stratos-sneaker"
  | "solaris-eyewear"
  | "milon-atelier"
  | "amber-relic"
  | "jade-dragon"
  | "royal-chess"
  | "marble-bust"
  | "bronze-stallion"
  | "galleon-ship"
  | "palace-chandelier"
  | "vintage-clock"
  | "tiffany-lamp"
  | "velvet-salon"
  | "retro-boombox"
  | "porcelain-tea"
  | "crystal-lantern";

export type StudioArchetype =
  | "horology"
  | "aerospace"
  | "automotive"
  | "optics"
  | "footwear"
  | "eyewear"
  | "interior"
  | "museum"
  | "crystal"
  | "atelier"
  | "sculpture"
  | "maritime"
  | "lighting"
  | "audio"
  | "ceramics";

export interface StudioBadge {
  label: string;
  value: string;
  ltrValue?: boolean;
}

export interface StudioChapter {
  num: string;
  tag: string;
  title: string;
  body: string;
  highlightLabel: string;
  highlightValue: string;
  ltrHighlight?: boolean;
}

export interface StudioSpecItem {
  label: string;
  value: string;
  detail: string;
  ltrValue?: boolean;
}

export interface StudioMaterialCard {
  name: string;
  finish: string;
  description: string;
}

export interface StudioEditionLocaleCopy {
  metaTitle: string;
  metaDescription: string;
  brand: string;
  discipline: string;
  editionNote: string;
  heroTitle: string;
  heroLead: string;
  primaryCta: string;
  secondaryCta: string;
  heroBadges: [StudioBadge, StudioBadge, StudioBadge];
  inspectorTitle: string;
  inspectorSubtitle: string;
  dragHint: string;
  loadingLabel: string;
  cameraHeading: string;
  cameraLabels: Record<StudioCameraPreset, string>;
  moodHeading: string;
  moodLabels: Record<StudioLightingMood, string>;
  variantHeading: string;
  animationHeading: string;
  animationModes: { pause: string; slow: string; live: string };
  rimBoostLabel: string;
  turntableLabel: string;
  wireframeLabel: string;
  chaptersHeading: string;
  chapters: [StudioChapter, StudioChapter, StudioChapter];
  specsHeading: string;
  specsSubtitle: string;
  specs: [
    StudioSpecItem,
    StudioSpecItem,
    StudioSpecItem,
    StudioSpecItem,
    StudioSpecItem,
    StudioSpecItem,
  ];
  materialsHeading: string;
  materials: [StudioMaterialCard, StudioMaterialCard, StudioMaterialCard];
  bookingHeading: string;
  bookingLead: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  editionLabel: string;
  editionOptions: [string, string, string];
  submitLabel: string;
  confirmedTitle: string;
  confirmedBody: string;
  footerLeft: string;
  footerRight: string;
}

export interface StudioEditionPalette {
  bg: string;
  surface: string;
  border: string;
  accent: string;
  accentText: string;
  secondary: string;
  text: string;
  muted: string;
  navSurface: string;
  navActive: string;
  navAccentBtn: string;
}

export interface StudioEditionDefinition {
  slug: StudioEditionSlug;
  romanIndex: string;
  archetype: StudioArchetype;
  typography: "editorial" | "tech";
  cardShape: "sharp" | "chamfer" | "soft" | "gallery";
  themeClass: string;
  accentSliderName: string;
  scene: StudioGlbSceneConfig;
  palette: StudioEditionPalette;
  copy: Record<Locale, StudioEditionLocaleCopy>;
}
