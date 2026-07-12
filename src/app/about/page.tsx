import type { Metadata } from "next";
import { BadgeCheck, Heart, Handshake, Gauge } from "lucide-react";
import ImagePlaceholder from "@/components/ImagePlaceholder";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet the S2 Automotive team — experienced, qualified Birmingham mechanics with a straight-talking approach and a 3-month warranty on every job."
};

const team = [
  { name: "Shab", role: "Founder & Lead Technician", bio: "15+ years across independents and main dealers. If it has an engine, Shab has probably fixed one.", quals: ["City & Guilds Level 3 Vehicle Maintenance", "Hybrid/EV Level 2 certified"] },
  { name: "Sami", role: "Diagnostics Specialist", bio: "The one who finds the fault everyone else missed. Runs our dealer-level diagnostic equipment.", quals: ["IMI Advanced Diagnostic Technician", "Manufacturer scan-tool trained"] },
  { name: "Kane", role: "Technician", bio: "Brakes, suspension and servicing specialist with a reputation for spotless work.", quals: ["City & Guilds Level 2", "MOT tester (in training)"] }
];

const values = [
  { icon: Handshake, title: "Straight talking", body: "We explain the fault, show you the part, and quote before we touch anything. No jargon, no pressure." },
  { icon: BadgeCheck, title: "Do it properly", body: "Quality parts, torque wrenches, road tests. Every car leaves the way we'd want our own to." },
  { icon: Heart, title: "Local first", body: "Birmingham born and based. Most of our work comes from repeat customers and word of mouth around Halesowen." },
  { icon: Gauge, title: "Stand behind it", body: "3-month parts & labour warranty on every job — because we're confident it won't come back." }
];

export default function AboutPage() {
  return (
    <div className="container-s2 py-12 lg:py-16">
      <p className="eyebrow">About S2</p>
      <h1 className="section-title">An independent garage that does things properly</h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-400">
        S2 Automotive is a family-run workshop in Birmingham offering servicing, diagnostics, repairs and quality used cars. We built the business on one idea: treat every customer's car like our own.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <ImagePlaceholder label="Workshop exterior photo" />
        <ImagePlaceholder label="Diagnostic equipment in use" />
        <ImagePlaceholder label="Team at work photo" />
      </div>

      <section className="mt-16" aria-labelledby="team-h">
        <h2 id="team-h" className="section-title mb-8">Meet the team</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {team.map((t) => (
            <div key={t.name} className="card card-hover overflow-hidden">
              <ImagePlaceholder label={`${t.name} — team photo`} ratio="aspect-square" className="rounded-b-none border-0" />
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold">{t.name}</h3>
                <p className="text-sm font-medium text-brand-400">{t.role}</p>
                <p className="mt-3 text-sm text-ink-400">{t.bio}</p>
                <ul className="mt-4 space-y-1.5">
                  {t.quals.map((q) => (
                    <li key={q} className="flex items-start gap-1.5 text-xs text-ink-500">
                      <BadgeCheck size={13} className="mt-0.5 shrink-0 text-brand-500" aria-hidden />{q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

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
