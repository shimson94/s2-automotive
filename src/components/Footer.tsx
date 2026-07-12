import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ShieldCheck, Wrench } from "lucide-react";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-ink-900/50">
      <div className="container-s2 grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500 text-ink-950"><Wrench size={16} /></span>
            <span className="font-display font-bold">S2 Automotive</span>
          </div>
          <p className="text-sm text-ink-400">{site.description}</p>
          <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-brand-400">
            <ShieldCheck size={16} /> 3-month warranty on all work
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-ink-300">Services</h3>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-ink-400 transition-colors hover:text-brand-400">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-ink-300">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {[["/booking", "Book an appointment"], ["/portal", "Customer portal"], ["/gallery", "Gallery"], ["/blog", "Blog & guides"], ["/faqs", "FAQs"], ["/about", "About us"], ["/contact", "Contact"]].map(([href, label]) => (
              <li key={href}><Link href={href} className="text-ink-400 transition-colors hover:text-brand-400">{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-ink-300">Find Us</h3>
          <ul className="space-y-3 text-sm text-ink-400">
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-brand-500" /> {site.address}</li>
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0 text-brand-500" /> <a href={site.phoneHref} className="hover:text-brand-400">{site.phone}</a></li>
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0 text-brand-500" /> <a href={`mailto:${site.email}`} className="hover:text-brand-400">{site.email}</a></li>
            <li className="flex gap-2">
              <Clock size={16} className="mt-0.5 shrink-0 text-brand-500" />
              <span>{site.hours.map((h) => <span key={h.d} className="block">{h.d}: {h.h}</span>)}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6">
        <p className="container-s2 text-center text-xs text-ink-500">
          © {new Date().getFullYear()} S2 Automotive, Birmingham. All rights reserved. · Independent mechanics & car sales.
        </p>
      </div>
    </footer>
  );
}
