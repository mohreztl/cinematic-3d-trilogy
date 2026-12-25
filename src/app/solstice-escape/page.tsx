import type { Metadata } from "next";
import { INSPIRED_EDITIONS } from "@/i18n/inspiredMeta";
import { SolsticeEscapeView } from "@/components/inspired/SolsticeEscapeView";

const meta = INSPIRED_EDITIONS["solstice-escape"];

export const metadata: Metadata = {
  title: `${meta.brand.fa} | ${meta.title.fa}`,
  description: meta.summary.fa,
};

export default function SolsticeEscapePage() {
  return <SolsticeEscapeView />;
}
