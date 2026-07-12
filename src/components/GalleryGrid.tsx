"use client";
import { useState } from "react";
import ImagePlaceholder from "@/components/ImagePlaceholder";

const cats = [
  { id: "all", label: "All" },
  { id: "workshop", label: "Workshop" },
  { id: "equipment", label: "Equipment" },
  { id: "team", label: "Team" },
  { id: "before_after", label: "Before & After" },
  { id: "completed", label: "Completed work" }
];

const items = [
  { id: 1, cat: "workshop", label: "Main workshop bay" },
  { id: 2, cat: "workshop", label: "Reception & waiting area" },
  { id: 3, cat: "equipment", label: "Dealer-level diagnostic scanner" },
  { id: 4, cat: "equipment", label: "Two-post lift" },
  { id: 5, cat: "equipment", label: "Wheel alignment rig" },
  { id: 6, cat: "team", label: "The S2 team" },
  { id: 7, cat: "before_after", label: "Brake discs — before & after" },
  { id: 8, cat: "before_after", label: "Suspension rebuild — before & after" },
  { id: 9, cat: "completed", label: "Full service — BMW 320d" },
  { id: 10, cat: "completed", label: "Clutch replacement — VW Golf" },
  { id: 11, cat: "workshop", label: "Parts storage" },
  { id: 12, cat: "completed", label: "Cambelt & water pump — Ford Focus" }
];

export default function GalleryGrid() {
  const [cat, setCat] = useState("all");
  const filtered = cat === "all" ? items : items.filter((i) => i.cat === cat);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
        {cats.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={cat === c.id}
            onClick={() => setCat(c.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              cat === c.id ? "bg-brand-500 text-ink-950" : "border border-white/15 text-ink-400 hover:text-white"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((i) => (
          <ImagePlaceholder key={i.id} label={i.label} className="animate-fade-in" />
        ))}
      </div>
      <p className="mt-6 text-xs text-ink-500">
        Placeholder tiles — drop your photos into <code className="text-brand-400">/public/images/gallery</code> and swap ImagePlaceholder for next/image.
      </p>
    </div>
  );
}
