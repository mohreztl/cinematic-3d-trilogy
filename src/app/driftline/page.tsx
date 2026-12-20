import type { Metadata } from "next";
import { DriftlineLanding } from "@/components/game/DriftlineLanding";

export const metadata: Metadata = {
  title: "Driftline 2099 — Anti-Gravity Cyber-Arcade Racer",
  description:
    "High-velocity synthwave arcade racing landing page with scrolling GLSL neon highway, AG-99 Interceptor craft, live plasma nitro boost FOV punch, and FA/EN/AR parity.",
};

export default function DriftlinePage() {
  return <DriftlineLanding />;
}
