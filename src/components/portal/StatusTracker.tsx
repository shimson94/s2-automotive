"use client";
import { Check, Circle } from "lucide-react";
import { demoStatusSteps, statusLabels } from "@/lib/demo";

export default function StatusTracker({ status }: { status: string }) {
  const idx = demoStatusSteps.indexOf(status as (typeof demoStatusSteps)[number]);
  return (
    <ol className="space-y-0" aria-label="Repair progress">
      {demoStatusSteps.map((s, i) => {
        const done = idx >= 0 && i < idx;
        const current = i === idx;
        return (
          <li key={s} className="relative flex gap-3 pb-5 last:pb-0">
            {i < demoStatusSteps.length - 1 && (
              <span className={`absolute left-[11px] top-6 h-full w-0.5 ${done ? "bg-brand-500" : "bg-white/10"}`} aria-hidden />
            )}
            <span
              className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs ${
                done ? "bg-brand-500 text-ink-950" : current ? "border-2 border-brand-500 bg-ink-950 text-brand-400" : "border border-white/15 text-ink-600"
              }`}
            >
              {done ? <Check size={12} aria-hidden /> : <Circle size={7} className={current ? "fill-brand-400" : ""} aria-hidden />}
            </span>
            <div>
              <p className={`text-sm font-medium ${current ? "text-brand-400" : done ? "" : "text-ink-500"}`}>
                {statusLabels[s]}
                {current && <span className="ml-2 rounded-full bg-brand-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-400">Now</span>}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
