import type { Metadata } from "next";
import {
  Amiri,
  Cormorant_Garamond,
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Syne,
  Vazirmatn,
} from "next/font/google";
import { LanguageSync } from "@/components/shared/LanguageSync";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-vazir",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atelier Trois — 18 Game-Style, Cinematic 3D & Glassmorphism Worlds",
  description:
    "Eighteen real-time trilingual (Persian, English, Arabic) landing pages: 3 AAA game-feel worlds, 3 optical Glassmorphism editions, and 12 cinematic 3D WebGL experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={[
        vazirmatn.variable,
        amiri.variable,
        ibmPlexArabic.variable,
        cormorant.variable,
        syne.variable,
        plusJakarta.variable,
        jetbrainsMono.variable,
      ].join(" ")}
    >
      <body className="antialiased overflow-x-hidden bg-[#0c0b0a] text-[#f4efe8]">
        <LanguageSync />
        {children}
      </body>
    </html>
  );
}
