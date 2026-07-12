import Link from "next/link";
import {
  Phone, CalendarCheck, Star, ShieldCheck, Award, Users, BadgeCheck,
  PoundSterling, Zap, Truck, ArrowRight, MapPin, Clock, Sparkles
} from "lucide-react";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { generalFaqs } from "@/lib/faqs";
import ServiceIcon from "@/components/ServiceIcon";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import Testimonials from "@/components/home/Testimonials";
import BeforeAfter from "@/components/home/BeforeAfter";
import FAQAccordion from "@/components/FAQAccordion";

const whyUs = [
  { icon: Users, title: "Experienced technicians", body: "Time-served mechanics who explain everything in plain English — no jargon, no upselling." },
  { icon: ShieldCheck, title: "3-month warranty", body: "Every repair covered on parts and labour. If it's not right, we make it right — free." },
  { icon: BadgeCheck, title: "Quality parts", body: "Branded, manufacturer-grade parts on every job. Never cheap unbranded components." },
  { icon: PoundSterling, title: "Transparent pricing", body: "Fixed quotes before work starts. Extra work only ever with your approval — with photos." },
  { icon: Zap, title: "Same-day options", body: "Diagnostics, oil changes and most brake jobs turned around the same day." },
  { icon: Truck, title: "Collection & delivery", body: "Can't get to us? We'll collect your car and return it — ask when booking." }
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,.15),transparent_50%)]" aria-hidden />
        <div className="container-s2 grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up">
            <p className="eyebrow"><Sparkles size={12} className="mr-1 inline" aria-hidden />Birmingham · Serving Halesowen & the Black Country</p>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Honest repairs.<br />
              <span className="text-brand-500">Dealer-level</span> diagnostics.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-ink-400">
              Independent mechanics & car sales you can trust. Servicing, brakes, suspension and diagnostics — every job backed by our 3-month warranty.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/booking" className="btn-primary text-base"><CalendarCheck size={18} /> Book Now</Link>
              <a href={site.phoneHref} className="btn-secondary text-base"><Phone size={18} /> Call Now</a>
            </div>
            <p className="mt-4 text-sm text-ink-500">
              Broken down or urgent? Call us — same-day slots most weekdays.
            </p>

            {/* Trust badges */}
            <dl className="mt-10 grid grid-cols-3 gap-4">
              <div className="glass p-4 text-center">
                <dt className="sr-only">Google rating</dt>
                <dd className="flex items-center justify-center gap-1 font-display text-2xl font-bold">
                  {site.googleRating}<Star size={16} className="fill-brand-400 text-brand-400" aria-hidden />
                </dd>
                <dd className="mt-1 text-xs text-ink-400">{site.reviewCount}+ Google reviews</dd>
              </div>
              <div className="glass p-4 text-center">
                <dt className="sr-only">Experience</dt>
                <dd className="font-display text-2xl font-bold">{site.yearsInBusiness}+</dd>
                <dd className="mt-1 text-xs text-ink-400">Years in business</dd>
              </div>
              <div className="glass p-4 text-center">
                <dt className="sr-only">Warranty</dt>
                <dd className="font-display text-2xl font-bold">3<span className="text-base">mo</span></dd>
                <dd className="mt-1 text-xs text-ink-400">Warranty on all work</dd>
              </div>
            </dl>
          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: ".15s" }}>
            <ImagePlaceholder label="Workshop hero photo — replace with your best shot of the workshop floor" ratio="aspect-[4/3]" />
            <div className="glass absolute -bottom-5 left-5 right-5 flex items-center gap-3 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-500/20 text-brand-400"><ShieldCheck size={20} aria-hidden /></span>
              <div>
                <p className="text-sm font-semibold">3-month warranty on all work</p>
                <p className="text-xs text-ink-400">Parts & labour, no small print</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="container-s2 py-20" aria-labelledby="services-heading">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 id="services-heading" className="section-title">Services & pricing</h2>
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
                <span className="font-semibold text-brand-400">From £{s.priceFrom}</span>
                <span className="text-xs text-ink-500">{s.urgency === "same-day" ? "Same day" : s.turnaround}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="border-y border-white/10 bg-ink-900/40 py-20" aria-labelledby="why-heading">
        <div className="container-s2">
          <p className="eyebrow">Why S2</p>
          <h2 id="why-heading" className="section-title mb-10">Why drivers choose us</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((w) => (
              <div key={w.title} className="card p-6">
                <w.icon size={22} className="mb-3 text-brand-500" aria-hidden />
                <h3 className="font-semibold">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-s2 py-20" aria-labelledby="reviews-heading">
        <p className="eyebrow">Reviews</p>
        <h2 id="reviews-heading" className="section-title mb-10">What customers say</h2>
        <Testimonials />
      </section>

      {/* Before / After */}
      <section className="border-y border-white/10 bg-ink-900/40 py-20" aria-labelledby="ba-heading">
        <div className="container-s2">
          <p className="eyebrow">Our work</p>
          <h2 id="ba-heading" className="section-title mb-10">Before & after</h2>
          <BeforeAfter />
        </div>
      </section>

      {/* Offers */}
      <section className="container-s2 py-20" aria-labelledby="offers-heading">
        <p className="eyebrow">Latest offers</p>
        <h2 id="offers-heading" className="section-title mb-10">This month at S2</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { t: "Free brake check", d: "Book any service and we'll inspect your brakes free — with photos of what we find.", tag: "Free" },
            { t: "£10 off full service", d: "Mention code S2WEB10 when booking a full service online.", tag: "Save £10" },
            { t: "Diagnostic fee refunded", d: "The £45 scan fee comes off your bill when we do the repair.", tag: "Popular" }
          ].map((o) => (
            <div key={o.t} className="card card-hover relative overflow-hidden p-6">
              <span className="absolute right-4 top-4 rounded-full bg-brand-500/15 px-2.5 py-1 text-xs font-bold text-brand-400">{o.tag}</span>
              <Award size={22} className="mb-3 text-brand-500" aria-hidden />
              <h3 className="font-semibold">{o.t}</h3>
              <p className="mt-2 text-sm text-ink-400">{o.d}</p>
              <Link href="/booking" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-400 hover:text-brand-300">
                Book now <ArrowRight size={14} aria-hidden />
              </Link>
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
          <FAQAccordion faqs={generalFaqs.slice(0, 5)} />
        </div>
      </section>

      {/* Contact strip */}
      <section className="container-s2 py-20" aria-labelledby="contact-heading">
        <div className="card overflow-hidden lg:grid lg:grid-cols-2">
          <div className="p-8 lg:p-10">
            <p className="eyebrow">Get in touch</p>
            <h2 id="contact-heading" className="section-title">Ready when you are</h2>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex items-center gap-3"><Phone size={18} className="text-brand-500" aria-hidden /><a href={site.phoneHref} className="font-semibold hover:text-brand-400">{site.phone}</a></li>
              <li className="flex items-center gap-3"><MapPin size={18} className="text-brand-500" aria-hidden />{site.address}</li>
              <li className="flex items-start gap-3"><Clock size={18} className="mt-0.5 text-brand-500" aria-hidden /><span>{site.hours.map((h) => <span key={h.d} className="block">{h.d}: {h.h}</span>)}</span></li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/booking" className="btn-primary">Book an appointment</Link>
              <Link href="/contact" className="btn-secondary">Contact us</Link>
            </div>
          </div>
          <iframe
            title="Map to S2 Automotive"
            src={site.mapsEmbed}
            className="h-72 w-full border-0 lg:h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
