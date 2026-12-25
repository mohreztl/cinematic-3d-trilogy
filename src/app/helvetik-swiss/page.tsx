import type { Metadata } from "next";
import { INSPIRED_EDITIONS } from "@/i18n/inspiredMeta";
import { HelvetikSwissView } from "@/components/inspired/HelvetikSwissView";

const meta = INSPIRED_EDITIONS["helvetik-swiss"];

export const metadata: Metadata = {
  title: `${meta.brand.fa} | ${meta.title.fa}`,
  description: meta.summary.fa,
};

export default function HelvetikSwissPage() {
  return <HelvetikSwissView />;
}
