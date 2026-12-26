import type { Metadata } from "next";
import { OudAlchemieView } from "@/components/masterpiece/OudAlchemieView";

export const metadata: Metadata = {
  title: "Oud Alchemie | Haute Parfumerie Extrait & Olfactory Mixer",
  description:
    "Trilingual artisanal fragrance house with live olfactory pyramid mixer, atmospheric color shifts, and custom bottle monogram engraving.",
};

export default function OudAlchemiePage() {
  return <OudAlchemieView />;
}
