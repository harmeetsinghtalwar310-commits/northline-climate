"use client";

import dynamic from "next/dynamic";

// Loaded after hydration so they never weigh on first paint.
const EstimateModal = dynamic(() => import("@/components/forms/EstimateModal").then((m) => m.EstimateModal), { ssr: false });
const ExitIntent = dynamic(() => import("@/components/forms/ExitIntent").then((m) => m.ExitIntent), { ssr: false });
const ScrollProgress = dynamic(() => import("@/components/motion/ScrollProgress").then((m) => m.ScrollProgress), { ssr: false });
const Cursor = dynamic(() => import("@/components/motion/Cursor").then((m) => m.Cursor), { ssr: false });

export function Overlays() {
  return (
    <>
      <EstimateModal />
      <ExitIntent />
      <Cursor />
      <ScrollProgress />
    </>
  );
}
