import type { Metadata } from "next";
import { INSPIRED_EDITIONS } from "@/i18n/inspiredMeta";
import { KivoBentoView } from "@/components/inspired/KivoBentoView";

const meta = INSPIRED_EDITIONS["kivo-bento"];

export const metadata: Metadata = {
  title: `${meta.brand.fa} | ${meta.title.fa}`,
  description: meta.summary.fa,
};

export default function KivoBentoPage() {
  return <KivoBentoView />;
}
