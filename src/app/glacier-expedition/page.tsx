import type { Metadata } from "next";
import { GlacierExpeditionView } from "@/components/vanguard/GlacierExpeditionView";

export const metadata: Metadata = {
  title: "Norrland Arctic | Nordic Fjord Sanctuary & Aurora Kp Forecast",
  description:
    "Trilingual Arctic polar architecture sanctuary in glacial white, fjord slate, and aurora cyan with interactive seasonal Kp-Index expedition planner.",
};

export default function GlacierExpeditionPage() {
  return <GlacierExpeditionView />;
}
