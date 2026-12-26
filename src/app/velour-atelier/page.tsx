import type { Metadata } from "next";
import { VelourAtelierView } from "@/components/flagship/VelourAtelierView";

export const metadata: Metadata = {
  title: "Maison Velour® | Avant-Garde Couture & Swiss Print-Zine",
  description:
    "Trilingual avant-garde fashion editorial landing page inspired by Dribbble's Culture of Society® — 1px architectural grid, bespoke fashion plates, floating pass card, and dark exhibition flip.",
};

export default function VelourAtelierPage() {
  return <VelourAtelierView />;
}
