import type { Metadata } from "next";
import { INSPIRED_EDITIONS } from "@/i18n/inspiredMeta";
import { CalmaBreathView } from "@/components/inspired/CalmaBreathView";

const meta = INSPIRED_EDITIONS["calma-breath"];

export const metadata: Metadata = {
  title: `${meta.brand.fa} | ${meta.title.fa}`,
  description: meta.summary.fa,
};

export default function CalmaBreathPage() {
  return <CalmaBreathView />;
}
