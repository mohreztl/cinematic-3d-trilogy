import type { Metadata } from "next";
import { INSPIRED_EDITIONS } from "@/i18n/inspiredMeta";
import { FormaGridView } from "@/components/inspired/FormaGridView";

const meta = INSPIRED_EDITIONS["forma-grid"];

export const metadata: Metadata = {
  title: `${meta.brand.fa} | ${meta.title.fa}`,
  description: meta.summary.fa,
};

export default function FormaGridPage() {
  return <FormaGridView />;
}
