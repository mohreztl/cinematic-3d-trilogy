import type { Metadata } from "next";
import { INSPIRED_EDITIONS } from "@/i18n/inspiredMeta";
import { SableNoirView } from "@/components/inspired/SableNoirView";

const meta = INSPIRED_EDITIONS["sable-noir"];

export const metadata: Metadata = {
  title: `${meta.brand.fa} | ${meta.title.fa}`,
  description: meta.summary.fa,
};

export default function SableNoirPage() {
  return <SableNoirView />;
}
