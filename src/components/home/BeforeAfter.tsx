"use client";
import { useState } from "react";
import ImagePlaceholder from "@/components/ImagePlaceholder";

const jobs = [
  { title: "Brake disc & pad replacement", before: "Before — worn, lipped discs", after: "After — new discs & pads fitted" },
  { title: "Suspension rebuild", before: "Before — corroded, leaking shocks", after: "After — new shocks, springs & links" },
  { title: "Full engine bay refresh", before: "Before — neglected engine bay", after: "After — serviced & detailed" }
];

export default function BeforeAfter() {
  const [active, setActive] = useState(0);
  const [showAfter, setShowAfter] = useState(true);
  const job = jobs[active];

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
      <div>
        <ImagePlaceholder
          key={`${active}-${showAfter}`}
          label={showAfter ? job.after : job.before}
          ratio="aspect-video"
          className="animate-fade-in"
        />
        <div className="mt-4 flex gap-2" role="group" aria-label="Before or after view">
          <button
            onClick={() => setShowAfter(false)}
            aria-pressed={!showAfter}
            className={!showAfter ? "btn-primary flex-1" : "btn-secondary flex-1"}
          >
            Before
          </button>
          <button
            onClick={() => setShowAfter(true)}
            aria-pressed={showAfter}
            className={showAfter ? "btn-primary flex-1" : "btn-secondary flex-1"}
          >
            After
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {jobs.map((j, i) => (
          <button
            key={j.title}
            onClick={() => { setActive(i); setShowAfter(true); }}
            aria-pressed={active === i}
            className={`card p-4 text-left text-sm font-medium transition-colors ${
              active === i ? "border-brand-500/50 text-white" : "text-ink-400 hover:text-white"
            }`}
          >
            {j.title}
          </button>
        ))}
      </div>
    </div>
  );
}
