import type { Metadata } from "next";
import { STUDIO_EDITIONS } from "@/i18n/studioEditions";
import { StudioEditionView } from "@/components/studio-glb/StudioEditionView";

const copy = STUDIO_EDITIONS["jade-dragon"].copy.fa;

export const metadata: Metadata = {
  title: copy.metaTitle,
  description: copy.metaDescription,
};

export default function JadeDragonPage() {
  return <StudioEditionView slug="jade-dragon" />;
}
