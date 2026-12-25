import { STUDIO_EDITIONS_A } from "./studioEditionsA";
import { STUDIO_EDITIONS_B } from "./studioEditionsB";
import { STUDIO_EDITIONS_C } from "./studioEditionsC";
import { STUDIO_EDITIONS_D } from "./studioEditionsD";
import type {
  StudioEditionDefinition,
  StudioEditionSlug,
} from "./studioEditionsTypes";

export type {
  StudioArchetype,
  StudioBadge,
  StudioChapter,
  StudioEditionDefinition,
  StudioEditionLocaleCopy,
  StudioEditionPalette,
  StudioEditionSlug,
  StudioMaterialCard,
  StudioSpecItem,
} from "./studioEditionsTypes";

export const STUDIO_EDITIONS: Record<StudioEditionSlug, StudioEditionDefinition> = {
  ...STUDIO_EDITIONS_A,
  ...STUDIO_EDITIONS_B,
  ...STUDIO_EDITIONS_C,
  ...STUDIO_EDITIONS_D,
};

export const VOLUME_SEVEN_SLUGS: StudioEditionSlug[] = [
  "chronos-watch",
  "aegis-helmet",
  "veloce-gt",
  "lumina-camera",
  "stratos-sneaker",
  "solaris-eyewear",
  "milon-atelier",
  "amber-relic",
  "jade-dragon",
  "royal-chess",
];

export const VOLUME_EIGHT_SLUGS: StudioEditionSlug[] = [
  "marble-bust",
  "bronze-stallion",
  "galleon-ship",
  "palace-chandelier",
  "vintage-clock",
  "tiffany-lamp",
  "velvet-salon",
  "retro-boombox",
  "porcelain-tea",
  "crystal-lantern",
];

export const STUDIO_EDITION_SLUGS: StudioEditionSlug[] = [
  ...VOLUME_SEVEN_SLUGS,
  ...VOLUME_EIGHT_SLUGS,
];
