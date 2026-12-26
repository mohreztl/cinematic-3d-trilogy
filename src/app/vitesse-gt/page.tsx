import type { Metadata } from "next";
import { VitesseGtView } from "@/components/masterpiece/VitesseGtView";

export const metadata: Metadata = {
  title: "Vitesse Automobili | 1,850 HP Electric Hypercar Premiere",
  description:
    "Trilingual automotive hypercar launch with live Strada/Sport/Corsa cockpit telemetry, forged carbon studio plates, and bespoke build allocation desk.",
};

export default function VitesseGtPage() {
  return <VitesseGtView />;
}
