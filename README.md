# Cinematic 3D Trilogy — Atelier Trois

Three trilingual (**Persian · English · Arabic**) real-time **3D WebGL** cinematic landing experiences built with **Next.js (App Router static export)**, **Three.js**, **custom GLSL shaders**, **Tailwind CSS v4**, and **Zustand**, deployed live on **GitHub Pages**.

**Live Demo:** [https://mohreztl.github.io/cinematic-3d-trilogy/](https://mohreztl.github.io/cinematic-3d-trilogy/)

---

## The Three Cinematic Worlds

1. **Qasr Al-Noor (`/qasr`) — Architectural Light & Desert Sanctuary**
   - Parametric 120-rib Muqarnas limestone & brass vault built with `InstancedMesh`
   - Custom GLSL reflecting water basin with animated golden caustics and cursor ripples
   - Volumetric sunbeam light shaft + live **Sun Altitude** (`Dawn`, `High Noon`, `Golden Hour`, `Twilight`) and **Quarry Stone Finish** switcher
   - 5-act scroll-driven `CatmullRomCurve3` camera choreography

2. **Nereid HF-42 (`/nereid`) — Electric Carbon-Foil Hyper-Tender**
   - Sculpted procedural 3D electric hydrofoil tender with panoramic physical glass canopy, procedural Burmese teak decking, and articulated submerged T-foil wings
   - Multi-octave custom GLSL Gerstner wave ocean shader with hydrodynamic V-wake
   - Live **Flight Mode** (`Silent Anchor`, `Hull Cruise`, `Foil Flight`) and **Hull Finish** configurator + interactive nautical range & power simulator synced with live 3D foil elevation

3. **Soraia Atelier (`/soraia`) — Haute Parfumerie & Botanical Alchemy**
   - Lead-free refractive crystal flacon (`MeshPhysicalMaterial` transmission + IOR 1.52) with custom GLSL swirling liquid serum and cursor-reactive meniscus
   - Scroll-choreographed magnetic brass cap levitation & curling GLSL botanical aroma plume
   - Live morphing across three signature extraits (`Khorasan Saffron`, `Kashan Midnight Rose`, `Dhofar Frankincense`) + **real-time 3D bottle plaque monogram engraving**

---

## Trilingual & Engineering Highlights

- **Native FA / EN / AR support** with automatic `<html dir="rtl" | "ltr">` switching, URL query sync (`?lang=fa|en|ar`), and localStorage persistence
- **Self-hosted trilingual typography** via `next/font/google` (`Vazirmatn`, `Amiri`, `IBM Plex Sans Arabic`, `Cormorant Garamond`, `Syne`, `Plus Jakarta Sans`, `JetBrains Mono`) — zero runtime external font fetches
- **100% procedural 3D geometry & PBR canvas textures** — zero broken CDN models or external texture failures
- **ACES Filmic tone mapping + `EffectComposer` (`UnrealBloomPass` + `OutputPass`)** with full GPU disposal on route unmount and `prefers-reduced-motion` support

---

## Local Development

```bash
pnpm install
pnpm dev
```

Build static export for GitHub Pages:

```bash
pnpm typecheck
GITHUB_PAGES=true pnpm build
```
