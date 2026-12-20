import type { Metadata } from "next";
import { ValkyrieLanding } from "@/components/game/ValkyrieLanding";

export const metadata: Metadata = {
  title: "Valkyrie Zero — Sci-Fi Mecha Action Game",
  description:
    "AAA mecha action landing page featuring a live 3D orbital warframe, GLSL Fresnel hex shield, trauma shake & hit-stop salvo test, and FA/EN/AR support.",
};

export default function ValkyriePage() {
  return <ValkyrieLanding />;
}
