"use client";
import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { Loader2, Send, CheckCircle2 } from "lucide-react";
import { services } from "@/lib/services";

// ── DVLA lookup types & logic — commented out until API key is obtained ──────
// import { Search, Car, Info } from "lucide-react";
//
// type Vehicle = {
//   registration: string;
//   make: string;
//   model?: string | null;
//   year: number;
//   engineSize?: string | null;
//   fuelType?: string | null;
//   colour?: string | null;
//   source?: string;
// };
//
// const lookup = async (reg: string, setVehicle, setLooking, setLookupErr) => {
//   setLooking(true); setLookupErr(""); setVehicle(null);
//   try {
//     const res = await fetch("/api/reg-lookup", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ registration: reg })
//     });
//     const data = await res.json();
//     if (!res.ok) { setLookupErr(data.error || "Lookup failed."); return; }
//     setVehicle(data);
//   } catch {
//     setLookupErr("Lookup failed — try again or describe your vehicle in the notes.");
//   } finally {
//     setLooking(false);
//   }
// };
//
// Vehicle card UI:
// {vehicle && (
//   <div className="glass animate-fade-up mt-3 flex items-start gap-4 p-4">
//     <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400">
//       <Car size={20} aria-hidden />
//     </span>
//     <div>
//       <p className="font-semibold">{vehicle.make} {vehicle.model ?? ""} <span className="text-ink-400">({vehicle.year})</span></p>
//       <p className="mt-0.5 text-sm text-ink-400">
//         {[vehicle.engineSize, vehicle.fuelType, vehicle.colour].filter(Boolean).join(" · ")}
//       </p>
//     </div>
//   </div>
// )}
// ─────────────────────────────────────────────────────────────────────────────

export default function EnquiryForm() {
  const [state, handleSubmit] = useForm("xjybdjed");
  const [contactMethod, setContactMethod] = useState("phone");

  if (state.succeeded) {
    return (
      <div className="card p-8 flex flex-col items-center text-center gap-4 animate-fade-in">
        <CheckCircle2 size={40} className="text-brand-500" aria-hidden />
        <h2 className="font-display text-xl font-bold">Enquiry received!</h2>
        <p className="text-ink-400 max-w-md">
          We'll get back to you by phone, text or email to arrange a drop-off time. Usually within a few hours during opening hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-6">

      {/* Hidden fields passed to Formspree */}
      <input type="hidden" name="preferred_contact" value={contactMethod} />
      <input type="hidden" name="_subject" value="New enquiry — S2 Automotive" />

      {/* Vehicle registration — plain input, owner looks up manually */}
      <div>
        <label className="label" htmlFor="eq-reg">Vehicle registration *</label>
        <input
          id="eq-reg"
          name="registration"
          required
          className="input reg-plate max-w-[220px] text-base"
          placeholder="AB12 CDE"
          maxLength={8}
          onChange={(e) => e.target.value = e.target.value.toUpperCase()}
        />
      </div>

      {/* Contact details */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="eq-name">Full name *</label>
          <input id="eq-name" name="name" required className="input" autoComplete="name" />
          <ValidationError field="name" errors={state.errors} className="mt-1 text-sm text-red-400" />
        </div>
        <div>
          <label className="label" htmlFor="eq-phone">Phone number *</label>
          <input id="eq-phone" name="phone" required className="input" autoComplete="tel" placeholder="+44 7700 000000" />
          <ValidationError field="phone" errors={state.errors} className="mt-1 text-sm text-red-400" />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="eq-email">Email address *</label>
        <input id="eq-email" name="email" type="email" required className="input" autoComplete="email" />
        <ValidationError field="email" errors={state.errors} className="mt-1 text-sm text-red-400" />
      </div>

      {/* Service */}
      <div>
        <label className="label" htmlFor="eq-service">What do you need?</label>
        <select id="eq-service" name="service" className="input">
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
              contactMethod === opt.value
                ? "border-brand-500 bg-brand-500/10 text-brand-300"
                : "border-white/15 hover:border-white/30"
            }`}>
              <input
                type="radio"
                name="contact_method_ui"
                value={opt.value}
                checked={contactMethod === opt.value}
                onChange={() => setContactMethod(opt.value)}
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
          name="message"
          required
          className="input min-h-[180px]"
          placeholder="e.g. Knocking noise from front right over bumps, started last week. Engine management light also on."
        />
        <ValidationError field="message" errors={state.errors} className="mt-1 text-sm text-red-400" />
      </div>

      <ValidationError errors={state.errors} className="text-sm text-red-400" />

      <button className="btn-primary w-full sm:w-auto" disabled={state.submitting}>
        {state.submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        Send enquiry
      </button>

      <p className="text-xs text-ink-500">
        We'll get back to you by phone, text or email to confirm a drop-off time. Payment is taken at the garage on collection — we accept cash, card and bank transfer.
      </p>
    </form>
  );
}
