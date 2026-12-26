import type { Metadata } from "next";
import { MonolithFolioView } from "@/components/flagship/MonolithFolioView";

export const metadata: Metadata = {
  title: "Kiarash Studio | Creative Direction Poster & Spatial Monolith",
  description:
    "Trilingual creative director flagship inspired by Awwwards SOTD Surya Aditya (Obys) and Belen Jones — edge-to-edge poster masthead, outlined titles overlapping a 3D monolith, white brutalist index, and acid-lime fluid shader.",
};

export default function MonolithFolioPage() {
  return <MonolithFolioView />;
}
