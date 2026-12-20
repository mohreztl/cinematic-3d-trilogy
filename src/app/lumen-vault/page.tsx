import type { Metadata } from "next";
import { LumenVaultLanding } from "@/components/glass/LumenVaultLanding";

export const metadata: Metadata = {
  title: "Lumen Vault — Smoked Obsidian & Emerald Digital Treasury",
  description:
    "Optical dark glassmorphism private treasury showcase with 3D tilting glass card, live yield allocator, WebGL silk backdrop, and FA/EN/AR parity.",
};

export default function LumenVaultPage() {
  return <LumenVaultLanding />;
}
