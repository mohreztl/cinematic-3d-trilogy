import type { Metadata } from "next";
import { PortalFoundryView } from "@/components/flagship/PortalFoundryView";

export const metadata: Metadata = {
  title: "Kova Studio | Visual Technology & Spatial CGI Foundry",
  description:
    "Trilingual creative technology agency inspired by Awwwards SOTD Oui Will and Area Technology — 3D CGI portal tunnel, asymmetric work gallery, glossy chromatic studio folders, and pitch-black lightbox.",
};

export default function PortalFoundryPage() {
  return <PortalFoundryView />;
}
