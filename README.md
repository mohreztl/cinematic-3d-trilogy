# Cinematic 3D Collection — Atelier Trois (Six Trilingual Worlds)

Six trilingual (**Persian · English · Arabic**) real-time **3D WebGL** cinematic landing pages built with **Next.js (App Router static export)**, **Three.js**, **custom GLSL shaders**, **Tailwind CSS v4**, and **Zustand**, deployed live on **GitHub Pages**.

**Live Gallery:** [https://mohreztl.github.io/cinematic-3d-trilogy/](https://mohreztl.github.io/cinematic-3d-trilogy/)

---

## Volume II — Sound, Wind & Biosphere

4. **Aurum Acoustica (`/aurum`) — Reference Analog Turntable & Class-A Valves**
   - 18.4 kg solid brass platter with magnetic-float glow, procedural LP micro-grooves, articulated carbon tonearm, and twin glowing `300B` vacuum tubes
   - Live drive speed (`Standby` / `33⅓ RPM` / `45 RPM`), 3 selectable audiophile vinyl pressings, GLSL acoustic harmonic rings, and optional Web Audio API harmonic drone synthesis
5. **Kineta Evo (`/kineta`) — Electric Hyper-GT in a Live Wind Tunnel**
   - Sculpted electric coupe speedform with full-width front/rear LED lightblades, forged aero-turbine wheels, and active carbon rear wing
   - Animated custom GLSL laminar wind-tunnel streamlines, live speed & downforce simulator, and 4 metallic/ceramic coachwork finishes
6. **Verdant Biome (`/verdant`) — Geodesic Copper & Glass Living Conservatory**
   - Column-free geodesic copper lattice & translucent glass biosphere sheltering a Chaharbagh dew basin and 380 instanced swaying botanical foliage clusters
   - 3 live microclimate atmospheres (`Morning Mist`, `Tropical Canopy`, `Nocturnal Biolume`), glass/lattice toggle, and floating bioluminescent pollen shader

## Volume I — Light, Ocean & Alchemy

1. **Qasr Al-Noor (`/qasr`) — Architectural Light & Desert Sanctuary**
   - Parametric 120-rib Muqarnas limestone & brass vault (`InstancedMesh`), GLSL reflecting water caustics, volumetric sunbeam, and live sun-altitude & quarry finish controls
2. **Nereid HF-42 (`/nereid`) — Electric Carbon-Foil Hyper-Tender**
   - Sculpted electric hydrofoil tender above a multi-octave GLSL Gerstner wave ocean with live foil-flight actuation, hull configurator, and nautical range simulator
3. **Soraia Atelier (`/soraia`) — Haute Parfumerie & Crystal Alchemy**
   - Refractive optical crystal flacon (`IOR 1.52`), scroll-choreographed magnetic uncapping, swirling liquid GLSL serum, 3 live-morphing extraits, and real-time 3D bottle plaque monogram engraving

---

## Local Development

```bash
pnpm install
pnpm dev
```

Build static export for GitHub Pages:

```bash
pnpm typecheck
pnpm lint
GITHUB_PAGES=true pnpm build
```
