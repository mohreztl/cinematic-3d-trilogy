import type { Metadata } from "next";
import { AtelierKinetikView } from "@/components/masterpiece/AtelierKinetikView";

export const metadata: Metadata = {
  title: "Kinetik 01 | Titanium AI Spatial Hardware & Layer Inspector",
  description:
    "Trilingual flagship industrial AI hardware page featuring interactive technical callout layer pins, daylight-to-obsidian contrast flip, and neural benchmarks.",
};

export default function AtelierKinetikPage() {
  return <AtelierKinetikView />;
}
