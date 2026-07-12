import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Inside S2 Automotive — our Birmingham workshop, equipment, team and before & after repair photos."
};

export default function GalleryPage() {
  return (
    <div className="container-s2 py-12 lg:py-16">
      <p className="eyebrow">Gallery</p>
      <h1 className="section-title">Inside the workshop</h1>
      <p className="mt-3 max-w-2xl text-ink-400">
        A look at where your car will be looked after — the workshop, the kit, the people, and the work itself.
      </p>
      <div className="mt-10">
        <GalleryGrid />
      </div>
    </div>
  );
}
