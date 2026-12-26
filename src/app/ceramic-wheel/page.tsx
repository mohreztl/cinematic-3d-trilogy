import { CeramicWheelView } from "@/components/experimental/CeramicWheelView";

export const metadata = {
  title: "Clay & Kiln | Real-Time 3D Three.js Pottery Wheel & Glaze Lab",
  description:
    "Trilingual tactile stoneware studio powered by a live spinning Three.js LatheGeometry pottery wheel, parametric vessel sliders, and 5 PBR mineral kiln glazes.",
};

export default function CeramicWheelPage() {
  return <CeramicWheelView />;
}
