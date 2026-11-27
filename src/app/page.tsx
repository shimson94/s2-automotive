import Link from "next/link";
import {
  Phone, ArrowRight, Building2, Siren, Camera, ShieldCheck, MessageSquareText,
  Clock, MapPin, Truck, ClipboardCheck, PackageCheck, Route
} from "lucide-react";
import { site } from "@/lib/site";
import { services, audienceLabels } from "@/lib/services";
import { generalFaqs } from "@/lib/faqs";
import ServiceIcon from "@/components/ServiceIcon";
import FAQAccordion from "@/components/FAQAccordion";
import QuickQuote from "@/components/QuickQuote";

const whyUs = [
  { icon: Camera, title: "Photographed every time", body: "Condition photos at collection and delivery, sent to you, so there's never a question about what happened in transit." },
  { icon: ShieldCheck, title: "Covered in transit", body: "Your vehicle is covered while it's in our care, from the moment it's loaded until it's signed for." },
  { icon: MessageSquareText, title: "You're kept in the loop", body: "Updates by phone, text or WhatsApp. No chasing, no wondering where the car is." },
  { icon: Clock, title: "On time, as agreed", body: "We give you a realistic collection and delivery time, then we stick to it." }
];

const steps = [
  { icon: Route, title: "Send the job", body: "Collection and delivery postcodes, the vehicle, and when you need it." },
  { icon: ClipboardCheck, title: "Agree the price", body: "You get a clear price upfront. No fuel surcharges or surprise extras." },
  { icon: Truck, title: "Collected & moved", body: "Photographed, loaded and moved on our transporter. No miles added." },
  { icon: PackageCheck, title: "Delivered & signed", body: "Handed over, signed for, and delivery photos sent to you." }
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(168,85,247,.18),transparent_55%)]" aria-hidden />
        <div className="container-s2 grid items-center gap-12 py-16 lg:grid-cols-[1.2fr_1fr] lg:py-24">
          <div className="animate-fade-up">
            <p className="eyebrow"><Truck size={12} className="mr-1 inline" aria-hidden />Vehicle transport & recovery</p>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your vehicles moved,<br />
              <span className="text-brand-500">on time</span> and in one piece.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-400">
              Birmingham-based car transport for dealerships and the trade, available nationwide. Plus breakdown and accident recovery across the West Midlands.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact?type=transport" className="btn-primary text-base">Get a quote <ArrowRight size={18} /></Link>
              <a href={site.phoneHref} className="btn-secondary text-base"><Phone size={18} /> Need a recovery? Call now</a>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4">
              {[
                ["UK-wide", "Transport coverage"],
                ["Photos", "At every handover"],
                ["£1.30", "Per loaded mile, trade"]
              ].map(([stat, label]) => (
                <div key={label} className="glass p-4 text-center">
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-xl font-bold sm:text-2xl">{stat}</dd>
                  <dd className="mt-1 text-xs text-ink-400">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: ".15s" }}>
            <QuickQuote />
          </div>
        </div>
      </section>

      {/* Two audiences */}
      <section className="container-s2 py-12" aria-label="Who we work with">
        <div className="grid gap-5 md:grid-cols-2">
          <Link href="/dealerships" className="card card-hover group p-8">
            <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-brand-500/15 text-brand-400 transition-colors group-hover:bg-brand-500 group-hover:text-ink-950">
              <Building2 size={24} aria-hidden />
            </span>
            <h2 className="font-display text-2xl font-semibold">For dealerships & trade</h2>
            <p className="mt-2 text-ink-400">
              Stock moves, auction collections and customer home deliveries. Trade rates from £1.30 per loaded mile, with fixed BCA collection prices.
            </p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-400">Trade prices & services <ArrowRight size={15} aria-hidden /></span>
          </Link>
          <a href={site.phoneHref} className="card card-hover group p-8">
            <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-brand-500/15 text-brand-400 transition-colors group-hover:bg-brand-500 group-hover:text-ink-950">
              <Siren size={24} aria-hidden />
            </span>
            <h2 className="font-display text-2xl font-semibold">Broken down or had an accident?</h2>
            <p className="mt-2 text-ink-400">
              Recovery across Birmingham and the West Midlands, 7 days a week, subject to availability. Price agreed on the phone.
            </p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-400"><Phone size={15} aria-hidden /> Call {site.phone}</span>
          </a>
        </div>
      </section>

      {/* Services grid */}
      <section className="container-s2 py-16" aria-labelledby="services-heading">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 id="services-heading" className="section-title">Transport & recovery services</h2>
          </div>
          <Link href="/services" className="btn-ghost">All services <ArrowRight size={16} /></Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="card card-hover group p-6 animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-500/15 text-brand-400 transition-colors group-hover:bg-brand-500 group-hover:text-ink-950">
                <ServiceIcon name={s.icon} />
              </span>
              <h3 className="font-display text-lg font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm text-ink-400">{s.short}</p>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-400">{audienceLabels[s.audience]}</span>
                <ArrowRight size={14} className="text-ink-500" aria-hidden />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-white/10 bg-ink-900/40 py-20" aria-labelledby="how-heading">
        <div className="container-s2">
          <p className="eyebrow">How it works</p>
          <h2 id="how-heading" className="section-title mb-10">Simple from quote to handover</h2>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="card relative p-6">
                <span className="absolute right-5 top-5 font-display text-3xl font-bold text-white/10">{i + 1}</span>
                <s.icon size={22} className="mb-3 text-brand-500" aria-hidden />
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why choose us */}
      <section className="container-s2 py-20" aria-labelledby="why-heading">
        <p className="eyebrow">Why S2</p>
        <h2 id="why-heading" className="section-title mb-10">Why dealers trust us with their stock</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w) => (
            <div key={w.title} className="card p-6">
              <w.icon size={22} className="mb-3 text-brand-500" aria-hidden />
              <h3 className="font-semibold">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-400">{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="border-y border-white/10 bg-ink-900/40 py-20" aria-labelledby="faq-heading">
        <div className="container-s2 grid gap-10 lg:grid-cols-[380px_1fr]">
          <div>
            <p className="eyebrow">FAQs</p>
            <h2 id="faq-heading" className="section-title">Common questions</h2>
            <p className="mt-4 text-sm text-ink-400">
              Can't find your answer? Ask the chat assistant in the corner, or <Link href="/contact" className="text-brand-400 underline-offset-2 hover:underline">get in touch</Link>.
            </p>
          </div>
          <FAQAccordion faqs={generalFaqs} />
        </div>
      </section>

      {/* Contact strip */}
      <section className="container-s2 py-20" aria-labelledby="contact-heading">
        <div className="card relative overflow-hidden p-8 lg:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(168,85,247,.15),transparent_60%)]" aria-hidden />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="eyebrow">Get in touch</p>
              <h2 id="contact-heading" className="section-title">Got a car that needs moving?</h2>
              <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-300">
                <li className="flex items-center gap-2"><MapPin size={16} className="text-brand-500" aria-hidden />Based in {site.base}</li>
                <li className="flex items-center gap-2"><Truck size={16} className="text-brand-500" aria-hidden />Transport: {site.coverage.transport}</li>
                <li className="flex items-center gap-2"><Siren size={16} className="text-brand-500" aria-hidden />Recovery: {site.coverage.recovery}</li>
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Get a quote</Link>
              <a href={site.phoneHref} className="btn-secondary"><Phone size={16} /> {site.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
