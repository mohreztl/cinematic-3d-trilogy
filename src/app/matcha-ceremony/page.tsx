import type { Metadata } from "next";
import { MatchaCeremonyView } from "@/components/vanguard/MatchaCeremonyView";

export const metadata: Metadata = {
  title: "Kōen Matcha | Kyoto Ceremonial Uji Tea House & Live Whisk Timer",
  description:
    "Trilingual Kyoto wabi-sabi tea sanctuary on warm washi paper with interactive Usucha/Koicha brewing calculator and live countdown whisk timer.",
};

export default function MatchaCeremonyPage() {
  return <MatchaCeremonyView />;
}
