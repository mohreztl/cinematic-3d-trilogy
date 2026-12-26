import type { Metadata } from "next";
import { TerracottaMedView } from "@/components/vanguard/TerracottaMedView";

export const metadata: Metadata = {
  title: "Casa Solé | Sun-Baked Terracotta Ceramics & Olive Oil Atelier",
  description:
    "Trilingual Mediterranean atelier in sun-baked terracotta, limewash cream, and Aegean cobalt with arched photography and interactive harvest crate builder.",
};

export default function TerracottaMedPage() {
  return <TerracottaMedView />;
}
