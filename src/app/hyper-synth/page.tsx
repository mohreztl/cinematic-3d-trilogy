import type { Metadata } from "next";
import { HyperSynthView } from "@/components/vanguard/HyperSynthView";

export const metadata: Metadata = {
  title: "Kōda Modular | Analog Modular Synthesizer & Live Oscilloscope",
  description:
    "Trilingual Dieter Rams-inspired modular synthesizer flagship featuring a real playable Web Audio synthesizer and live glowing phosphor oscilloscope.",
};

export default function HyperSynthPage() {
  return <HyperSynthView />;
}
