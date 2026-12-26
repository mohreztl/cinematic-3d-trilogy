import type { Metadata } from "next";
import { EmeraldPrivatebankView } from "@/components/vanguard/EmeraldPrivatebankView";

export const metadata: Metadata = {
  title: "Aurelia Heritage | British Racing Emerald Private Bank & Endowment",
  description:
    "Trilingual institutional private bank in deep racing emerald and cream vellum featuring an interactive multi-asset 10-year SVG endowment simulator.",
};

export default function EmeraldPrivatebankPage() {
  return <EmeraldPrivatebankView />;
}
