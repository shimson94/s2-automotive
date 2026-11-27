import type { Metadata } from "next";
import { Suspense } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Truck } from "lucide-react";
import { site } from "@/lib/site";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Get a Quote",
  description: "Get a vehicle transport or recovery quote from S2 Automotive. Call, WhatsApp or send the job details online. Birmingham-based, nationwide transport."
};

const contactCards = [
  { href: site.phoneHref, icon: Phone, label: "Phone", value: site.phone },
  { href: site.whatsapp, icon: MessageCircle, label: "WhatsApp", value: "Message us directly", external: true },
  { href: `mailto:${site.email}`, icon: Mail, label: "Email", value: site.email }
];

export default function ContactPage() {
  return (
    <div className="container-s2 py-12 lg:py-16">
      <p className="eyebrow">Get in touch</p>
      <h1 className="section-title">Get a quote</h1>
      <p className="mt-3 max-w-2xl text-ink-400">
        Send us the job details and we'll come back with a price. For urgent recoveries, call us instead. It's the quickest way to reach us.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px]">
        <Suspense fallback={<div className="card h-96 animate-pulse" />}>
          <EnquiryForm />
        </Suspense>

        <aside className="space-y-4 lg:sticky lg:top-36 lg:self-start">
          {contactCards.map((c) => (
            <a
              key={c.label}
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="card card-hover flex items-center gap-4 p-5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400">
                <c.icon size={20} aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-ink-500">{c.label}</p>
                <p className="truncate font-semibold">{c.value}</p>
              </div>
            </a>
          ))}

          <div className="card flex items-start gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400">
              <MapPin size={20} aria-hidden />
            </span>
            <div className="text-sm">
              <p className="text-xs uppercase tracking-wider text-ink-500">Coverage</p>
              <p className="mt-1"><span className="font-medium">Based in:</span> <span className="text-ink-400">{site.base}</span></p>
              <p><span className="font-medium">Transport:</span> <span className="text-ink-400">{site.coverage.transport}</span></p>
              <p><span className="font-medium">Recovery:</span> <span className="text-ink-400">{site.coverage.recovery}</span></p>
            </div>
          </div>

          <div className="card flex items-start gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400">
              <Clock size={20} aria-hidden />
            </span>
            <div>
              <p className="text-xs uppercase tracking-wider text-ink-500">Availability</p>
              {site.hours.map((h) => (
                <p key={h.d} className="text-sm"><span className="font-medium">{h.d}:</span> <span className="text-ink-400">{h.h}</span></p>
              ))}
            </div>
          </div>

          <div className="glass flex items-start gap-3 p-4 text-sm text-ink-300">
            <Truck size={17} className="mt-0.5 shrink-0 text-brand-400" aria-hidden />
            We don't have a public yard or drop-off point. Every job is collected from and delivered to the addresses you give us.
          </div>
        </aside>
      </div>
    </div>
  );
}
