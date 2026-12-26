import type { Metadata } from "next";
import { CalibreGeneveView } from "@/components/masterpiece/CalibreGeneveView";

export const metadata: Metadata = {
  title: "Calibre Genève | Haute Horlogerie Tourbillon & 2.4× Optical Loupe",
  description:
    "Trilingual Swiss watchmaking presentation featuring a real cursor-tracking 2.4× optical glass magnifier over an openworked rose-gold tourbillon movement.",
};

export default function CalibreGenevePage() {
  return <CalibreGeneveView />;
}
