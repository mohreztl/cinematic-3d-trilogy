import type { Metadata } from "next";
import { SolisVitalView } from "@/components/flagship/SolisVitalView";

export const metadata: Metadata = {
  title: "Solis Bio | Golden-Hour Longevity & Orbital Biomarker Clinic",
  description:
    "Trilingual longevity & endocrine wellness platform inspired by Dribbble's Everwell — sunlit meadow photography, 0°-180° orbital silhouette HUD, bronze glass lab sliders, and halftone halo footer.",
};

export default function SolisVitalPage() {
  return <SolisVitalView />;
}
