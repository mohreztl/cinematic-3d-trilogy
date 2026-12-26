import type { Metadata } from "next";
import { DarbandEstatesView } from "@/components/masterpiece/DarbandEstatesView";

export const metadata: Metadata = {
  title: "Darband Residences | Ultra-Luxury Cantilevered Mountain Architecture",
  description:
    "Trilingual ultra-luxury real estate flagship featuring an interactive Day-to-Dusk optical lighting slider, architectural elevation selector, and private concierge viewing.",
};

export default function DarbandEstatesPage() {
  return <DarbandEstatesView />;
}
