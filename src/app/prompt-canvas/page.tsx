import type { Metadata } from "next";
import { INSPIRED_EDITIONS } from "@/i18n/inspiredMeta";
import { PromptCanvasView } from "@/components/inspired/PromptCanvasView";

const meta = INSPIRED_EDITIONS["prompt-canvas"];

export const metadata: Metadata = {
  title: `${meta.brand.fa} | ${meta.title.fa}`,
  description: meta.summary.fa,
};

export default function PromptCanvasPage() {
  return <PromptCanvasView />;
}
