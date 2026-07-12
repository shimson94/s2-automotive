"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export type FAQ = { q: string; a: string };

export default function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {faqs.map((f, i) => (
        <div key={f.q} className="card overflow-hidden">
          <button
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
          >
            {f.q}
            <ChevronDown size={18} className={`shrink-0 text-brand-500 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`} aria-hidden />
          </button>
          <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden">
              <p className="px-5 pb-5 text-sm leading-relaxed text-ink-400">{f.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
