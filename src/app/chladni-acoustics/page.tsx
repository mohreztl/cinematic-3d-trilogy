import { ChladniAcousticsView } from "@/components/balkan/ChladniAcousticsView";

export const metadata = {
  title: "Chladni Resonance | 5,000-Particle Standing-Wave Physics & Audio",
  description: "Trilingual museum-grade acoustic lab simulating true Chladni standing-wave equations on 5,000 brass particles with Web Audio synthesis.",
};

export default function Page() {
  return <ChladniAcousticsView />;
}
