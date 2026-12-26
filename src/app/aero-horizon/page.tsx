import type { Metadata } from "next";
import { AeroHorizonView } from "@/components/masterpiece/AeroHorizonView";

export const metadata: Metadata = {
  title: "Aero Horizon | Ultra-Long-Range Bespoke Private Aviation",
  description:
    "Trilingual private jet charter flagship with interactive global Mach flight-arc range calculator, bespoke cashmere cabin showcase, and instant flight dispatch.",
};

export default function AeroHorizonPage() {
  return <AeroHorizonView />;
}
