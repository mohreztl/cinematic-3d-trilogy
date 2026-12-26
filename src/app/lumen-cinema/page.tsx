import type { Metadata } from "next";
import { LumenCinemaView } from "@/components/masterpiece/LumenCinemaView";

export const metadata: Metadata = {
  title: "Lumen Film | Anamorphic Cinema Production & 35mm LUT Studio",
  description:
    "Trilingual boutique cinema house inspired by A24 & Division featuring live 35mm color-grade LUT switching, 2.39:1 viewfinder HUD, and director roster.",
};

export default function LumenCinemaPage() {
  return <LumenCinemaView />;
}
