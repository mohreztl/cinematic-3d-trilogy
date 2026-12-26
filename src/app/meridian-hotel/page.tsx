import type { Metadata } from "next";
import { MeridianHotelView } from "@/components/masterpiece/MeridianHotelView";

export const metadata: Metadata = {
  title: "Meridian Sanctuary | Architectural Cliffside Resort & Thermal Spa",
  description:
    "Trilingual cliffside sanctuary inspired by Aman Resorts featuring coastal limestone architecture, thermal rock pools, and interactive suite & stay builder.",
};

export default function MeridianHotelPage() {
  return <MeridianHotelView />;
}
