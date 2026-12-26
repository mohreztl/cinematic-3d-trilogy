import type { Metadata } from "next";
import localFont from "next/font/local";
import {
  Amiri,
  Cormorant_Garamond,
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
  Oswald,
  Plus_Jakarta_Sans,
  Syne,
  Vazirmatn,
} from "next/font/google";
import { LanguageSync } from "@/components/shared/LanguageSync";
import "./globals.css";

const yekanBakh = localFont({
  src: [
    { path: "./fonts/YekanBakh-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/YekanBakh-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/YekanBakh-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/YekanBakh-ExtraBold.woff2", weight: "800", style: "normal" },
    { path: "./fonts/YekanBakh-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-yekanbakh",
  display: "swap",
});

const danaPro = localFont({
  src: [
    { path: "./fonts/Dana-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Dana-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Dana-DemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Dana-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Dana-ExtraBold.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-dana",
  display: "swap",
});

const iranSansX = localFont({
  src: [
    { path: "./fonts/IRANSansX-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/IRANSansX-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IRANSansX-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/IRANSansX-DemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/IRANSansX-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-iransansx",
  display: "swap",
});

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
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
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
  title: "Atelier Trois — 94 Ultra-Premium 3D, GLSL, Experimental, Chromatic & Luxury Worlds",
  description:
    "Ninety-four real-time trilingual (Persian, English, Arabic) landing pages led by 10 ultra-premium high-diversity flagships (3D Refractive Diamond Salon, Grand Cru Cellar, Alpine Sleeper Rail, Physics Kinetic Mobile, GLSL Liquid Silk, Swiss Neural EMG MedTech, Solar Catamaran, 3D Cedar Horn Hi-Fi, Orbital Space Hotel & Single-Origin Chocolatier).",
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
        yekanBakh.variable,
        danaPro.variable,
        iranSansX.variable,
        vazirmatn.variable,
        amiri.variable,
        ibmPlexArabic.variable,
        cormorant.variable,
        oswald.variable,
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
