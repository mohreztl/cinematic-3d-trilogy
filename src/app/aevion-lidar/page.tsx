import { AevionLidarView } from "@/components/eastern/AevionLidarView";

export const metadata = {
  title: "Aevion LiDAR | Autonomous 3D LiDAR Drone & Point-Cloud Scanner",
  description: "Trilingual clinical hardware showcase featuring a live Three.js autonomous LiDAR quad-rotor sweeping a 4,500-point terrain cloud.",
};

export default function Page() {
  return <AevionLidarView />;
}
