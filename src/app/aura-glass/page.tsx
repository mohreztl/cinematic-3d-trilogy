import type { Metadata } from "next";
import { AuraGlassLanding } from "@/components/glass/AuraGlassLanding";

export const metadata: Metadata = {
  title: "Aura Glass — Daylight Frosted Pearl Spatial OS",
  description:
    "Optical daylight glassmorphism showcase with live refractive WebGL backdrop, interactive spatial OS widgets, and trilingual FA/EN/AR support.",
};

export default function AuraGlassPage() {
  return <AuraGlassLanding />;
}
