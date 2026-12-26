import type { Metadata } from "next";
import { CobaltGalleryView } from "@/components/vanguard/CobaltGalleryView";

export const metadata: Metadata = {
  title: "Fondazione Cobalt | International Klein Blue Contemporary Art Museum",
  description:
    "Trilingual contemporary art biennale flagship in International Klein Blue and pure gallery white with interactive wing switcher and live Web Audio ambience.",
};

export default function CobaltGalleryPage() {
  return <CobaltGalleryView />;
}
