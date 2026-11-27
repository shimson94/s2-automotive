"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, MapPin, Flag } from "lucide-react";

export default function QuickQuote() {
  const router = useRouter();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({ type: "transport" });
    if (from.trim()) params.set("from", from.trim().toUpperCase());
    if (to.trim()) params.set("to", to.trim().toUpperCase());
    router.push(`/contact?${params.toString()}`);
  };

  return (
    <form onSubmit={submit} className="glass p-6 sm:p-7">
      <p className="font-display text-lg font-semibold">Get a transport quote</p>
      <p className="mt-1 text-sm text-ink-400">Tell us where from and where to, and we'll come back with a price.</p>
      <div className="mt-5 space-y-3">
        <div className="relative">
          <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-400" aria-hidden />
          <label htmlFor="qq-from" className="sr-only">Collection postcode</label>
          <input id="qq-from" className="input pl-10 uppercase" placeholder="Collection postcode" value={from} onChange={(e) => setFrom(e.target.value)} maxLength={8} />
        </div>
        <div className="relative">
          <Flag size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-400" aria-hidden />
          <label htmlFor="qq-to" className="sr-only">Delivery postcode</label>
          <input id="qq-to" className="input pl-10 uppercase" placeholder="Delivery postcode" value={to} onChange={(e) => setTo(e.target.value)} maxLength={8} />
        </div>
      </div>
      <button className="btn-primary mt-5 w-full">Continue <ArrowRight size={16} /></button>
    </form>
  );
}
