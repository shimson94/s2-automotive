import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, AlertTriangle, Clock, ArrowRight } from "lucide-react";
import { services, getService } from "@/lib/services";
import ServiceIcon from "@/components/ServiceIcon";
import FAQAccordion from "@/components/FAQAccordion";
import ImagePlaceholder from "@/components/ImagePlaceholder";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug);
  if (!s) return {};
  return { title: `${s.name} — Birmingham`, description: `${s.short} ${s.priceOnRequest ? "Quote on request" : `From £${s.priceFrom}`} at S2 Automotive, Birmingham.` };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = getService(params.slug);
  if (!s) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    provider: { "@type": "AutoRepair", name: "S2 Automotive" },
    areaServed: "Birmingham, UK",
    offers: { "@type": "Offer", priceCurrency: "GBP", price: s.priceFrom }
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
          <h1 className="section-title">{s.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-400">{s.description}</p>

          <section className="mt-10" aria-labelledby="symptoms-h">
            <h2 id="symptoms-h" className="flex items-center gap-2 font-display text-xl font-semibold">
              <AlertTriangle size={19} className="text-brand-500" aria-hidden /> Common symptoms
            </h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {s.symptoms.map((sym) => (
                <li key={sym} className="glass flex items-start gap-2 p-3.5 text-sm text-ink-300">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-brand-500" aria-hidden />{sym}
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

          <section className="mt-10" aria-labelledby="ba-h">
            <h2 id="ba-h" className="font-display text-xl font-semibold">Recent work</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <ImagePlaceholder label={`Before — ${s.name.toLowerCase()}`} />
              <ImagePlaceholder label={`After — ${s.name.toLowerCase()}`} />
            </div>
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
                      <span className="text-xs text-ink-500">{r.priceOnRequest ? "Quote on request" : `From £${r.priceFrom}`}</span>
                    </span>
                    <ArrowRight size={15} className="text-ink-500" aria-hidden />
                  </Link>
                );
              })}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <p className="text-xs uppercase tracking-wider text-ink-500">Guide price</p>
            <p className="mt-1 font-display text-3xl font-bold text-brand-400">
              {s.priceOnRequest
                ? <span className="text-2xl">Quote on request</span>
                : <>from £{s.priceFrom}{s.priceTo && <span className="text-xl text-ink-400"> – £{s.priceTo}</span>}</>}
            </p>
            <ul className="mt-5 space-y-3 text-sm text-ink-300">
              <li className="flex gap-2"><Clock size={16} className="mt-0.5 shrink-0 text-brand-500" aria-hidden />{s.turnaround}</li>
              <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-500" aria-hidden />Fixed quote before any work starts</li>
              <li className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-500" aria-hidden />Quality parts on every job</li>
            </ul>
            <Link href="/contact" className="btn-primary mt-6 w-full">Book now</Link>
            <p className="mt-3 text-center text-xs text-ink-500">Get an instant estimate for your exact car on the booking page.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
