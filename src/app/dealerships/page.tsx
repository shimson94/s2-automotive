import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Camera, FileText, Repeat, Clock, Phone, CheckCircle2 } from "lucide-react";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { tradeFaqs } from "@/lib/faqs";
import ServiceIcon from "@/components/ServiceIcon";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "Vehicle Transport for Dealerships",
  description:
    "Trade vehicle transport for UK dealerships: stock moves, auction collections and customer home deliveries. Trade accounts, monthly invoicing and photo condition reports. Birmingham-based, nationwide."
};

const benefits = [
  { icon: Repeat, title: "Trade accounts", body: "Consistent pricing for regular work, with no re-quoting the same run every week." },
  { icon: FileText, title: "Monthly invoicing", body: "One clear invoice a month, with every job referenced by reg." },
  { icon: Camera, title: "Proof at both ends", body: "Collection and delivery photos on every job, plus signed delivery notes for customer handovers." },
  { icon: Clock, title: "Same & next day", body: "Next-day is the norm and same-day is often possible. We'll always tell you honestly." }
];

export default function DealershipsPage() {
  const trade = services.filter((s) => s.audience === "trade");
  return (
    <div className="container-s2 py-12 lg:py-16">
      <p className="eyebrow">For dealerships & trade</p>
      <h1 className="section-title max-w-3xl">A transport partner your sales team can rely on</h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-400">
        We move stock for franchised and independent dealers, car supermarkets and traders. Collections are on time, every car is photographed, and your customers get a proper handover.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/contact?type=trade" className="btn-primary">Open a trade account <ArrowRight size={16} /></Link>
        <a href={site.phoneHref} className="btn-secondary"><Phone size={16} /> {site.phone}</a>
      </div>

      <section className="mt-16" aria-labelledby="trade-services-h">
        <h2 id="trade-services-h" className="section-title mb-8">Trade services</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {trade.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="card card-hover group flex flex-col p-6">
              <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-500/15 text-brand-400 transition-colors group-hover:bg-brand-500 group-hover:text-ink-950">
                <ServiceIcon name={s.icon} />
              </span>
              <h3 className="font-display text-lg font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm text-ink-400">{s.short}</p>
              <ul className="mt-4 flex-1 space-y-2 border-t border-white/10 pt-4 text-sm text-ink-300">
                {s.idealFor.slice(0, 3).map((i) => (
                  <li key={i} className="flex gap-2"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-brand-500" aria-hidden />{i}</li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-16" aria-labelledby="benefits-h">
        <h2 id="benefits-h" className="section-title mb-8">Why dealers use S2</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.title} className="card p-6">
              <b.icon size={22} className="mb-3 text-brand-500" aria-hidden />
              <h3 className="font-semibold">{b.title}</h3>
              <p className="mt-2 text-sm text-ink-400">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-10 lg:grid-cols-[380px_1fr]" aria-labelledby="trade-faq-h">
        <div>
          <h2 id="trade-faq-h" className="section-title">Trade questions</h2>
          <p className="mt-4 text-sm text-ink-400">
            Want to talk through a regular run? <Link href="/contact?type=trade" className="text-brand-400 hover:underline">Send us the details</Link> or call {site.phone}.
          </p>
        </div>
        <FAQAccordion faqs={tradeFaqs} />
      </section>
    </div>
  );
}
