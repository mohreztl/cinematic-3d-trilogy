import type { Metadata } from "next";
import { LuneSkincareView } from "@/components/flagship/LuneSkincareView";

export const metadata: Metadata = {
  title: "Lune·Zé | Atmospheric Botanical Skincare & Sky Aura",
  description:
    "Trilingual luxury skincare experience inspired by Dribbble's Hey·Zé — monumental wordmark layered behind a frosted glass vessel, live 8-mood Aura selector, and staggered PDP showcase.",
};

export default function LuneSkincarePage() {
  return <LuneSkincareView />;
}
