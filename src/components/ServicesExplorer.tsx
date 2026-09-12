"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { services } from "@/lib/services";
import ServiceIcon from "@/components/ServiceIcon";

const categories = [
  { id: "all", label: "All" },
  { id: "maintenance", label: "Maintenance" },
  { id: "repair", label: "Repairs" },
  { id: "diagnostics", label: "Diagnostics" }
];
const priceBands = [
  { id: "any", label: "Any price" },
  { id: "under100", label: "Under £100" },
  { id: "100-250", label: "£100 – £250" },
  { id: "over250", label: "Over £250" }
];
const urgencies = [
  { id: "any", label: "Any turnaround" },
  { id: "same-day", label: "Same day" },
  { id: "next-day", label: "Next day" },
  { id: "1-3 days", label: "1–3 days" }
];

export default function ServicesExplorer() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [band, setBand] = useState("any");
  const [urg, setUrg] = useState("any");

  const filtered = useMemo(() => services.filter((s) => {
    if (cat !== "all" && s.category !== cat) return false;
    if (urg !== "any" && s.urgency !== urg) return false;
    if (s.priceOnRequest && band !== "any") return false;
    if (band === "under100" && s.priceFrom >= 100) return false;
    if (band === "100-250" && (s.priceFrom < 100 || s.priceFrom > 250)) return false;
    if (band === "over250" && s.priceFrom <= 250) return false;
    if (q) {
      const hay = `${s.name} ${s.short} ${s.description} ${s.symptoms.join(" ")}`.toLowerCase();
      if (!hay.includes(q.toLowerCase())) return false;
    }
    return true;
  }), [q, cat, band, urg]);

  return (
    <div>
      <div className="card grid gap-3 p-4 sm:grid-cols-[1fr_auto_auto_auto]">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-500" aria-hidden />
          <input
            className="input pl-10"
            placeholder="Search symptoms or services — e.g. squealing brakes"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search services"
          />
        </div>
        <select className="input sm:w-40" value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category">
          {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <select className="input sm:w-40" value={band} onChange={(e) => setBand(e.target.value)} aria-label="Price range">
          {priceBands.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <select className="input sm:w-44" value={urg} onChange={(e) => setUrg(e.target.value)} aria-label="Turnaround">
          {urgencies.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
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
              <span className="font-semibold text-brand-400">{s.priceOnRequest ? "Quote on request" : `From £${s.priceFrom}`}</span>
              <span className="inline-flex items-center gap-1 text-xs text-ink-500">Details <ArrowRight size={13} aria-hidden /></span>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="card mt-4 p-8 text-center text-sm text-ink-400">
          Nothing matches those filters — but we probably still do it! <Link href="/contact" className="text-brand-400 hover:underline">Ask us directly</Link>.
        </div>
      )}
    </div>
  );
}
