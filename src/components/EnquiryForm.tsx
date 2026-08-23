"use client";
import { useState } from "react";
import { Search, Car, Loader2, Send, CheckCircle2, Info } from "lucide-react";
import { services } from "@/lib/services";

type Vehicle = {
  registration: string;
  make: string;
  model?: string | null;
  year: number;
  engineSize?: string | null;
  fuelType?: string | null;
  colour?: string | null;
  source?: string;
};

// Replace with your Formspree form ID from formspree.io
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID || "";

export default function EnquiryForm() {
  const [reg, setReg] = useState("");
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [looking, setLooking] = useState(false);
  const [lookupErr, setLookupErr] = useState("");

  const [form, setForm] = useState({
    name: "", phone: "", email: "", service: "", contactMethod: "phone", notes: ""
  });
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm({ ...form, [k]: e.target.value });

  const lookup = async () => {
    setLooking(true); setLookupErr(""); setVehicle(null);
    try {
      const res = await fetch("/api/reg-lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ registration: reg })
      });
      const data = await res.json();
      if (!res.ok) { setLookupErr(data.error || "Lookup failed."); return; }
      setVehicle(data);
    } catch {
      setLookupErr("Lookup failed — try again or describe your vehicle in the notes.");
    } finally {
      setLooking(false);
    }
  };

  const vehicleSummary = vehicle
    ? `${vehicle.registration} — ${vehicle.make} ${vehicle.model ?? ""} ${vehicle.year} ${vehicle.engineSize ?? ""} ${vehicle.fuelType ?? ""}`.replace(/\s+/g, " ").trim()
    : "";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setErr("");

    const payload = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      service: form.service,
      preferred_contact: form.contactMethod,
      vehicle: vehicleSummary || "Not provided",
      notes: form.notes,
      _subject: `New enquiry from ${form.name} — ${form.service || "S2 Automotive"}`
    };

    try {
      if (FORMSPREE_ID) {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error("Formspree error");
      }
      // If no Formspree ID set, still show success in dev/demo mode
      setSent(true);
    } catch {
      setErr("Couldn't send just now — please try calling us or sending a WhatsApp.");
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <div className="card p-8 flex flex-col items-center text-center gap-4 animate-fade-in">
        <CheckCircle2 size={40} className="text-brand-500" aria-hidden />
        <h2 className="font-display text-xl font-bold">Enquiry received!</h2>
        <p className="text-ink-400 max-w-md">
          Thanks {form.name.split(" ")[0]} — we'll give you a call or text to arrange a drop-off time. Usually within a few hours during opening hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card p-6 sm:p-8 space-y-6">

      {/* Registration lookup */}
      <div>
        <label className="label" htmlFor="reg">Vehicle registration *</label>
        <div className="flex gap-2">
          <input
            id="reg"
            required
            className="input reg-plate max-w-[220px] text-base"
            placeholder="AB12 CDE"
            value={reg}
            onChange={(e) => setReg(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), lookup())}
            maxLength={8}
          />
          <button
            type="button"
            onClick={lookup}
            disabled={looking || reg.replace(/\s/g, "").length < 2}
            className="btn-secondary"
          >
            {looking ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
            Look up
          </button>
        </div>
        {lookupErr && <p role="alert" className="mt-2 text-sm text-red-400">{lookupErr}</p>}

        {vehicle && (
          <div className="glass animate-fade-up mt-3 flex items-start gap-4 p-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400">
              <Car size={20} aria-hidden />
            </span>
            <div>
              <p className="font-semibold">{vehicle.make} {vehicle.model ?? ""} <span className="text-ink-400">({vehicle.year})</span></p>
              <p className="mt-0.5 text-sm text-ink-400">
                {[vehicle.engineSize, vehicle.fuelType, vehicle.colour].filter(Boolean).join(" · ")}
              </p>
              {vehicle.source === "demo" && (
                <p className="mt-1 text-xs text-ink-500">
                  <Info size={11} className="mr-1 inline" aria-hidden />Demo data — connect DVLA API key for live lookups
                </p>
              )}
            </div>
          </div>
        )}

        {!vehicle && (
          <p className="mt-2 text-xs text-ink-500">
            Enter your reg and click Look up — we'll auto-fill your vehicle details.
          </p>
        )}
      </div>

      {/* Contact details */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="eq-name">Full name *</label>
          <input id="eq-name" required className="input" value={form.name} onChange={set("name")} autoComplete="name" />
        </div>
        <div>
          <label className="label" htmlFor="eq-phone">Phone number *</label>
          <input id="eq-phone" required className="input" value={form.phone} onChange={set("phone")} autoComplete="tel" placeholder="+44 7700 000000" />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="eq-email">Email address *</label>
        <input id="eq-email" type="email" required className="input" value={form.email} onChange={set("email")} autoComplete="email" />
      </div>

      {/* Service */}
      <div>
        <label className="label" htmlFor="eq-service">What do you need?</label>
        <select id="eq-service" className="input" value={form.service} onChange={set("service")}>
          <option value="">— Select a service (optional)</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>{s.name} — from £{s.priceFrom}</option>
          ))}
          <option value="Not sure / other">Not sure — describe below</option>
        </select>
      </div>

      {/* Preferred contact method */}
      <div>
        <p className="label mb-2">How would you like us to get back to you? *</p>
        <div className="flex flex-wrap gap-3">
          {[
            { value: "phone", label: "Phone call" },
            { value: "text", label: "Text message" },
            { value: "email", label: "Email" }
          ].map((opt) => (
            <label key={opt.value} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
              form.contactMethod === opt.value
                ? "border-brand-500 bg-brand-500/10 text-brand-300"
                : "border-white/15 hover:border-white/30"
            }`}>
              <input
                type="radio"
                name="contactMethod"
                value={opt.value}
                checked={form.contactMethod === opt.value}
                onChange={set("contactMethod")}
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="label" htmlFor="eq-notes">Describe the issue *</label>
        <textarea
          id="eq-notes"
          required
          className="input min-h-[180px]"
          value={form.notes}
          onChange={set("notes")}
          placeholder="e.g. Knocking noise from front right over bumps, started last week. Engine management light also on."
        />
      </div>

      {err && <p role="alert" className="text-sm text-red-400">{err}</p>}

      <button className="btn-primary w-full sm:w-auto" disabled={busy}>
        {busy ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        Send enquiry
      </button>

      <p className="text-xs text-ink-500">
        We'll get back to you by phone, text or email to confirm a drop-off time. Payment is taken at the garage on collection — we accept cash, card and bank transfer.
      </p>
    </form>
  );
}
