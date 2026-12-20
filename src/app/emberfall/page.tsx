import type { Metadata } from "next";
import { EmberfallLanding } from "@/components/game/EmberfallLanding";

export const metadata: Metadata = {
  title: "Emberfall — Dark Fantasy Action-RPG",
  description:
    "Dark fantasy Soulslike game showcase with a 3D molten runic greatsword, levitating shattered iron crown, relic infusions, playable class sheet, and FA/EN/AR support.",
};

export default function EmberfallPage() {
  return <EmberfallLanding />;
}
