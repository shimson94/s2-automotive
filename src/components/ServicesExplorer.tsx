"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { services, audienceLabels, type Audience } from "@/lib/services";
import ServiceIcon from "@/components/ServiceIcon";

const filters: { id: "all" | Audience; label: string }[] = [
  { id: "all", label: "All services" },
  { id: "trade", label: audienceLabels.trade },
  { id: "recovery", label: audienceLabels.recovery },
  { id: "private", label: audienceLabels.private }
];

export default function ServicesExplorer() {
  const [q, setQ] = useState("");
  const [aud, setAud] = useState<"all" | Audience>("all");

  const filtered = useMemo(() => services.filter((s) => {
    if (aud !== "all" && s.audience !== aud) return false;
    if (q) {
      const hay = `${s.name} ${s.short} ${s.description} ${s.idealFor.join(" ")}`.toLowerCase();
      if (!hay.includes(q.toLowerCase())) return false;
    }
    return true;
  }), [q, aud]);

  return (
    <div>
      <div className="card flex flex-col gap-4 p-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-500" aria-hidden />
          <input
            className="input pl-10"
            placeholder="Search, e.g. auction, non-runner, breakdown"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search services"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by customer type">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setAud(f.id)}
              aria-pressed={aud === f.id}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                aud === f.id ? "bg-brand-500 text-ink-950" : "border border-white/15 text-ink-400 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-ink-500" aria-live="polite">{filtered.length} service{filtered.length === 1 ? "" : "s"} found</p>

      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="card card-hover group p-6">
            <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-500/15 text-brand-400 transition-colors group-hover:bg-brand-500 group-hover:text-ink-950">
              <ServiceIcon name={s.icon} />
            </span>
            <h2 className="font-display text-lg font-semibold">{s.name}</h2>
            <p className="mt-2 text-sm text-ink-400">{s.short}</p>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-400">{audienceLabels[s.audience]}</span>
              <span className="inline-flex items-center gap-1 text-xs text-ink-500">Details <ArrowRight size={13} aria-hidden /></span>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="card mt-4 p-8 text-center text-sm text-ink-400">
          Nothing matches, but if it has wheels we can probably move it. <Link href="/contact" className="text-brand-400 hover:underline">Ask us directly</Link>.
        </div>
      )}
    </div>
  );
}
