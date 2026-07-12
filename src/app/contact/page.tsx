import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle, AlertCircle } from "lucide-react";
import { site } from "@/lib/site";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with S2 Automotive Birmingham — phone, email, WhatsApp or the contact form. Find our address, map and opening hours."
};

export default function ContactPage() {
  return (
    <div className="container-s2 py-12 lg:py-16">
      <p className="eyebrow">Contact</p>
      <h1 className="section-title">Get in touch</h1>
      <p className="mt-3 max-w-2xl text-ink-400">Call, message or drop in — whatever suits. For urgent breakdowns during opening hours, phone is fastest.</p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[380px_1fr]">
        <div className="space-y-4">
          <a href={site.phoneHref} className="card card-hover flex items-center gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400"><Phone size={20} aria-hidden /></span>
            <div><p className="text-xs uppercase tracking-wider text-ink-500">Phone</p><p className="font-semibold">{site.phone}</p></div>
          </a>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="card card-hover flex items-center gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400"><MessageCircle size={20} aria-hidden /></span>
            <div><p className="text-xs uppercase tracking-wider text-ink-500">WhatsApp</p><p className="font-semibold">Message us directly</p></div>
          </a>
          <a href={`mailto:${site.email}`} className="card card-hover flex items-center gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400"><Mail size={20} aria-hidden /></span>
            <div><p className="text-xs uppercase tracking-wider text-ink-500">Email</p><p className="font-semibold">{site.email}</p></div>
          </a>
          <div className="card flex items-start gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400"><MapPin size={20} aria-hidden /></span>
            <div><p className="text-xs uppercase tracking-wider text-ink-500">Address</p><p className="font-semibold">{site.address}</p></div>
          </div>
          <div className="card flex items-start gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400"><Clock size={20} aria-hidden /></span>
            <div>
              <p className="text-xs uppercase tracking-wider text-ink-500">Opening hours</p>
              {site.hours.map((h) => <p key={h.d} className="text-sm"><span className="font-medium">{h.d}:</span> <span className="text-ink-400">{h.h}</span></p>)}
            </div>
          </div>
          <div className="glass flex items-start gap-3 p-4 text-sm text-ink-300">
            <AlertCircle size={17} className="mt-0.5 shrink-0 text-brand-400" aria-hidden />
            Broken down? Call us during opening hours and we'll do our best to fit you in the same day.
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6 sm:p-8">
            <h2 className="mb-5 font-display text-xl font-semibold">Send us a message</h2>
            <ContactForm />
          </div>
          <iframe
            title="Map to S2 Automotive"
            src={site.mapsEmbed}
            className="h-80 w-full rounded-2xl border border-white/10"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
