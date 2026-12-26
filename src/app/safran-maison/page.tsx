import type { Metadata } from "next";
import { SafranMaisonView } from "@/components/masterpiece/SafranMaisonView";

export const metadata: Metadata = {
  title: "Safran Maison | 3-Star Michelin Gastronomy & Chef's Counter",
  description:
    "Trilingual Michelin gastronomy flagship featuring chiaroscuro dining photography, interactive 7-course tasting menu, and private 12-seat counter booking.",
};

export default function SafranMaisonPage() {
  return <SafranMaisonView />;
}
