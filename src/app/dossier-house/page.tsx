import type { Metadata } from "next";
import { DossierHouseView } from "@/components/flagship/DossierHouseView";

export const metadata: Metadata = {
  title: "Nard Works | Analog Editorial Strategy & Turnaround Dossier",
  description:
    "Trilingual investigative editorial consultancy inspired by Dribbble's odd — masking-taped tilted Polaroids, 4 structured chapter dossiers, monumental KPIs, and a crimson-string case board.",
};

export default function DossierHousePage() {
  return <DossierHouseView />;
}
