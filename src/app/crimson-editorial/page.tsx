import type { Metadata } from "next";
import { CrimsonEditorialView } from "@/components/vanguard/CrimsonEditorialView";

export const metadata: Metadata = {
  title: "Verve Press | Avant-Garde Print Journal & Issue Archive",
  description:
    "Trilingual vermilion-red and warm newsprint independent magazine flagship featuring live issue cover flipper, essay index, and collector editions.",
};

export default function CrimsonEditorialPage() {
  return <CrimsonEditorialView />;
}
