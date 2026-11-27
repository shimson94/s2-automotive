import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight, Phone, MapPin } from "lucide-react";
import { services, getService, audienceLabels } from "@/lib/services";
import { site } from "@/lib/site";
import ServiceIcon from "@/components/ServiceIcon";
import FAQAccordion from "@/components/FAQAccordion";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return { title: s.name, description: `${s.short} S2 Automotive: Birmingham-based vehicle transport & recovery.` };
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();

  const isRecovery = s.audience === "recovery";
  const area = isRecovery ? site.coverage.recovery : site.coverage.transport;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    provider: { "@type": "AutomotiveBusiness", name: site.name, telephone: site.phone },
    areaServed: isRecovery ? "West Midlands, UK" : "United Kingdom"
  };

  return (
    <div className="container-s2 py-12 lg:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-ink-500">
        <Link href="/services" className="hover:text-brand-400">Services</Link> / <span className="text-ink-300">{s.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
        <div>
          <span className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-brand-500/15 text-brand-400">
            <ServiceIcon name={s.icon} size={28} />
          </span>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-brand-400">{audienceLabels[s.audience]}</p>
          <h1 className="section-title">{s.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-400">{s.description}</p>

          <section className="mt-10" aria-labelledby="ideal-h">
            <h2 id="ideal-h" className="font-display text-xl font-semibold">Ideal for</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {s.idealFor.map((item) => (
                <li key={item} className="glass flex items-start gap-2 p-3.5 text-sm text-ink-300">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-brand-500" aria-hidden />{item}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10" aria-labelledby="process-h">
            <h2 id="process-h" className="font-display text-xl font-semibold">How it works</h2>
            <ol className="mt-4 space-y-3">
              {s.process.map((p, i) => (
                <li key={p} className="flex gap-3 text-sm">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-500 font-bold text-ink-950">{i + 1}</span>
                  <span className="pt-1 text-ink-300">{p}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-10" aria-labelledby="faq-h">
            <h2 id="faq-h" className="mb-4 font-display text-xl font-semibold">FAQs</h2>
            <FAQAccordion faqs={s.faqs} />
          </section>

          <section className="mt-10" aria-labelledby="related-h">
            <h2 id="related-h" className="mb-4 font-display text-xl font-semibold">Related services</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {s.related.map((slug) => {
                const r = getService(slug);
                if (!r) return null;
                return (
                  <Link key={slug} href={`/services/${slug}`} className="card card-hover flex items-center gap-3 p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-500/15 text-brand-400"><ServiceIcon name={r.icon} size={18} /></span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold">{r.name}</span>
                      <span className="text-xs text-ink-500">{audienceLabels[r.audience]}</span>
                    </span>
                    <ArrowRight size={15} className="text-ink-500" aria-hidden />
                  </Link>
                );
              })}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-36 lg:self-start">
          <div className="card p-6">
            <p className="text-xs uppercase tracking-wider text-ink-500">What's included</p>
            <ul className="mt-4 space-y-3 text-sm text-ink-300">
              {s.included.map((inc) => (
                <li key={inc} className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-500" aria-hidden />{inc}</li>
              ))}
              <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-brand-500" aria-hidden />{area}</li>
            </ul>
            {isRecovery ? (
              <>
                <a href={site.phoneHref} className="btn-primary mt-6 w-full"><Phone size={16} /> Call {site.phone}</a>
                <p className="mt-3 text-center text-xs text-ink-500">7 days a week, subject to availability. Price agreed on the phone.</p>
              </>
            ) : (
              <>
                <Link href={`/contact?type=${s.audience === "trade" ? "trade" : "transport"}`} className="btn-primary mt-6 w-full">Get a quote</Link>
                <p className="mt-3 text-center text-xs text-ink-500">Priced per job, mainly on distance. No hidden extras.</p>
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
