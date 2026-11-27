import type { Metadata } from "next";
import Link from "next/link";
import { Handshake, Camera, Clock, MessageSquareText, Truck, MapPin, Building2, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "S2 Automotive is a Birmingham-based vehicle transport and recovery business working with dealerships, traders and private customers across the UK."
};

const values = [
  { icon: Clock, title: "Turn up when we say", body: "In the motor trade a missed collection costs a sale. We give realistic times and keep to them." },
  { icon: Camera, title: "Treat it like our own", body: "Every vehicle is photographed, loaded carefully and secured properly. It arrives the way it left." },
  { icon: MessageSquareText, title: "Keep you posted", body: "You'll know when it's collected and when it's delivered, without having to chase." },
  { icon: Handshake, title: "Straight pricing", body: "One agreed price before we set off. No fuel surcharges or waiting-time surprises." }
];

const highlights = [
  { icon: Truck, stat: "Nationwide", label: "Transport anywhere in mainland UK" },
  { icon: MapPin, stat: "West Midlands", label: "Breakdown & accident recovery" },
  { icon: Building2, stat: "Trade accounts", label: "Monthly invoicing for dealers" }
];

export default function AboutPage() {
  return (
    <div className="container-s2 py-12 lg:py-16">
      <p className="eyebrow">About S2</p>
      <h1 className="section-title max-w-3xl">Built in the motor trade, for the motor trade</h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-400">
        S2 Automotive is a Birmingham-based vehicle transport and recovery business. We move cars for dealerships and traders across the UK and recover vehicles across the West Midlands.
      </p>

      <div className="mt-12 grid gap-5 sm:grid-cols-3">
        {highlights.map((h) => (
          <div key={h.stat} className="card p-6 text-center">
            <h.icon size={24} className="mx-auto mb-3 text-brand-500" aria-hidden />
            <p className="font-display text-lg font-bold">{h.stat}</p>
            <p className="mt-1 text-sm text-ink-400">{h.label}</p>
          </div>
        ))}
      </div>

      <section className="mt-16 max-w-3xl" aria-labelledby="story-h">
        <h2 id="story-h" className="section-title mb-5">Our story</h2>
        <div className="space-y-4 text-ink-400">
          <p>
            S2 Automotive started out as an independent garage and small dealership in Birmingham. Years of buying, selling and fixing cars showed us how much the trade relies on good transport, and how often it lets dealers down: missed collections, no updates, and damage nobody will own.
          </p>
          <p>
            So we made transport and recovery the whole business. Because we've been on the dealer side, we know what matters: the car turns up when the customer expects it, it's in the condition it left in, and there's a photo to prove it.
          </p>
          <p>
            Today we work with franchised and independent dealers, traders and private customers. We move stock across the country and help drivers across the West Midlands when they break down.
          </p>
        </div>
      </section>

      <section className="mt-16" aria-labelledby="values-h">
        <h2 id="values-h" className="section-title mb-8">How we work</h2>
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

      <div className="mt-16 flex flex-wrap gap-3">
        <Link href="/contact" className="btn-primary">Get a quote <ArrowRight size={16} /></Link>
        <a href={site.phoneHref} className="btn-secondary">Call {site.phone}</a>
      </div>
    </div>
  );
}
