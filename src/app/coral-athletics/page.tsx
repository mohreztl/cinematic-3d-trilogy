import type { Metadata } from "next";
import { CoralAthleticsView } from "@/components/vanguard/CoralAthleticsView";

export const metadata: Metadata = {
  title: "Kino Run Club | Carbon-Plate Running & Live Race Pace Calculator",
  description:
    "Trilingual high-energy running flagship in signal coral, chalk white, and kinetic lime featuring a live 5K/10K/Marathon pace & carbon energy return calculator.",
};

export default function CoralAthleticsPage() {
  return <CoralAthleticsView />;
}
