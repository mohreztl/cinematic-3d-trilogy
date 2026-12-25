import type { Metadata } from "next";
import { INSPIRED_EDITIONS } from "@/i18n/inspiredMeta";
import { NeopopStudioView } from "@/components/inspired/NeopopStudioView";

const meta = INSPIRED_EDITIONS["neopop-studio"];

export const metadata: Metadata = {
  title: `${meta.brand.fa} | ${meta.title.fa}`,
  description: meta.summary.fa,
};

export default function NeopopStudioPage() {
  return <NeopopStudioView />;
}
