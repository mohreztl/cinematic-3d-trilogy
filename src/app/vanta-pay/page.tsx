import type { Metadata } from "next";
import { INSPIRED_EDITIONS } from "@/i18n/inspiredMeta";
import { VantaPayView } from "@/components/inspired/VantaPayView";

const meta = INSPIRED_EDITIONS["vanta-pay"];

export const metadata: Metadata = {
  title: `${meta.brand.fa} | ${meta.title.fa}`,
  description: meta.summary.fa,
};

export default function VantaPayPage() {
  return <VantaPayView />;
}
