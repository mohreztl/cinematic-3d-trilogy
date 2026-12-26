import type { Metadata } from "next";
import { FormaFurnitureView } from "@/components/masterpiece/FormaFurnitureView";

export const metadata: Metadata = {
  title: "Studio Forma | Collectible Italian Architectural Furniture",
  description:
    "Trilingual Milanese collectible furniture gallery featuring warm plaster whitespace, sculptural seating plates, and live material & finish specification configurator.",
};

export default function FormaFurniturePage() {
  return <FormaFurnitureView />;
}
