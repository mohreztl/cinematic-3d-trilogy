import { STUDIO_EDITIONS_A } from "./studioEditionsA";
import { STUDIO_EDITIONS_B } from "./studioEditionsB";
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
};

export const STUDIO_EDITION_SLUGS: StudioEditionSlug[] = [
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
