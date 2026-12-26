import type { Metadata } from "next";
import { VioletBiolabView } from "@/components/vanguard/VioletBiolabView";

export const metadata: Metadata = {
  title: "Helix Botanica | Swiss Cellular Peptide Lab & Clinical Timeline",
  description:
    "Trilingual clinical-white and ultraviolet cellular skincare lab featuring an interactive 12-week clinical trial timeline and macro laboratory plates.",
};

export default function VioletBiolabPage() {
  return <VioletBiolabView />;
}
