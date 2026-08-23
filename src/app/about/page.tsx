import type { Metadata } from "next";
import { BadgeCheck, Heart, Handshake, Gauge, ShieldCheck, Wrench, Star } from "lucide-react";
import ImagePlaceholder from "@/components/ImagePlaceholder";

export const metadata: Metadata = {
  title: "About Us",
  description: "S2 Automotive is a Birmingham independent garage built on honest work, quality parts and straight-talking service — backed by a 3-month warranty on every job."
};

const values = [
  { icon: Handshake, title: "Straight talking", body: "We explain the fault, show you the part, and quote before we touch anything. No jargon, no pressure, no hidden charges." },
  { icon: BadgeCheck, title: "Done properly", body: "Quality parts, torque wrenches, road tests. Every car leaves the way we'd want our own to leave." },
  { icon: Heart, title: "Local first", body: "Birmingham born and based. Most of our work comes from repeat customers and word of mouth — that's the standard we hold ourselves to." },
  { icon: Gauge, title: "Stand behind it", body: "3-month parts & labour warranty on every job — because we're confident it won't come back." }
];

const highlights = [
  { icon: Wrench, stat: "All makes & models", label: "Petrol, diesel and hybrid" },
  { icon: ShieldCheck, stat: "3-month warranty", label: "Every repair, every time" },
  { icon: Star, stat: "Dealer-level kit", label: "Without the dealer price" }
];

export default function AboutPage() {
  return (
    <div className="container-s2 py-12 lg:py-16">
      <p className="eyebrow">About S2</p>
      <h1 className="section-title">An independent garage that does things properly</h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-400">
        S2 Automotive is a Birmingham-based independent garage offering servicing, diagnostics, repairs and quality used cars. Built on one idea: treat every customer's car like your own.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <ImagePlaceholder label="Workshop photo" ratio="aspect-[4/3]" />
        <ImagePlaceholder label="Diagnostic equipment in use" ratio="aspect-[4/3]" />
      </div>

      {/* Highlights */}
      <div className="mt-14 grid gap-5 sm:grid-cols-3">
        {highlights.map((h) => (
          <div key={h.stat} className="card p-6 text-center">
            <h.icon size={24} className="mx-auto mb-3 text-brand-500" aria-hidden />
            <p className="font-display text-lg font-bold">{h.stat}</p>
            <p className="mt-1 text-sm text-ink-400">{h.label}</p>
          </div>
        ))}
      </div>

      {/* Story */}
      <section className="mt-16 grid gap-10 lg:grid-cols-2 lg:items-center" aria-labelledby="story-h">
        <div>
          <h2 id="story-h" className="section-title mb-5">Why S2 Automotive?</h2>
          <div className="space-y-4 text-ink-400">
            <p>
              Too many garages treat customers as a number — vague quotes, surprise add-ons, and a car handed back with faults that weren't mentioned. S2 Automotive was opened to do the opposite.
            </p>
            <p>
              Every job starts with a proper inspection and a fixed quote. If we find something extra, we call with photos and a price before touching it. Work only ever goes ahead with your approval.
            </p>
            <p>
              We use dealer-level diagnostic equipment covering all major makes — the same tools main dealers use, at a fraction of the price. And every repair is backed by our 3-month parts and labour warranty, because good work shouldn't need a second visit.
            </p>
          </div>
        </div>
        <ImagePlaceholder label="Garage owner working on a vehicle" ratio="aspect-[4/3]" />
      </section>

      {/* Values */}
      <section className="mt-16" aria-labelledby="values-h">
        <h2 id="values-h" className="section-title mb-8">What we stand for</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="card p-6">
              <v.icon size={22} className="mb-3 text-brand-500" aria-hidden />
              <h3 className="font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-ink-400">{v.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
