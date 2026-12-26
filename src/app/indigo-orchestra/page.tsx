import type { Metadata } from "next";
import { IndigoOrchestraView } from "@/components/vanguard/IndigoOrchestraView";

export const metadata: Metadata = {
  title: "Sinfonia Nocturne | Philharmonic Season & Acoustic Seating Map",
  description:
    "Trilingual Prussian-indigo and copper philharmonic concert hall flagship featuring an interactive SVG acoustic seating map with live RT60 metrics.",
};

export default function IndigoOrchestraPage() {
  return <IndigoOrchestraView />;
}
