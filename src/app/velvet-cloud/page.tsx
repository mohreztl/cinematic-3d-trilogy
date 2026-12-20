import type { Metadata } from "next";
import { VelvetCloudLanding } from "@/components/glass/VelvetCloudLanding";

export const metadata: Metadata = {
  title: "Velvet Cloud — Dichroic Sunset Neural Cinema Studio",
  description:
    "Optical dichroic glassmorphism showcase with live iridescent 3D torus-knot prism, director viewfinder deck, spectrum switcher, and FA/EN/AR parity.",
};

export default function VelvetCloudPage() {
  return <VelvetCloudLanding />;
}
