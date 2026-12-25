import type { Metadata } from "next";
import { INSPIRED_EDITIONS } from "@/i18n/inspiredMeta";
import { OndaVinylView } from "@/components/inspired/OndaVinylView";

const meta = INSPIRED_EDITIONS["onda-vinyl"];

export const metadata: Metadata = {
  title: `${meta.brand.fa} | ${meta.title.fa}`,
  description: meta.summary.fa,
};

export default function OndaVinylPage() {
  return <OndaVinylView />;
}
