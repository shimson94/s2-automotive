"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, ValidationError } from "@formspree/react";
import { Loader2, Send, CheckCircle2, Truck, Building2, Siren, Phone } from "lucide-react";
import { site } from "@/lib/site";

type Mode = "transport" | "trade" | "recovery";

const modes: { id: Mode; label: string; icon: typeof Truck }[] = [
  { id: "transport", label: "Transport quote", icon: Truck },
  { id: "trade", label: "Trade account", icon: Building2 },
  { id: "recovery", label: "Recovery", icon: Siren }
];

const subjects: Record<Mode, string> = {
  transport: "New transport quote request — S2 Automotive",
  trade: "New trade account enquiry — S2 Automotive",
  recovery: "New recovery request — S2 Automotive"
};

export default function EnquiryForm() {
  const params = useSearchParams();
  const initial = params.get("type");
  const [mode, setMode] = useState<Mode>(initial === "trade" || initial === "recovery" ? initial : "transport");
  const [state, handleSubmit] = useForm(process.env.NEXT_PUBLIC_FORMSPREE_ID || "xjybdjed");
  const [contactMethod, setContactMethod] = useState("phone");

  if (state.succeeded) {
    return (
      <div className="card flex animate-fade-in flex-col items-center gap-4 p-8 text-center">
        <CheckCircle2 size={40} className="text-brand-500" aria-hidden />
        <h2 className="font-display text-xl font-bold">Thanks, we've got it</h2>
        <p className="max-w-md text-ink-400">
          We'll come back to you with a price as soon as we can. If it's urgent, call us on{" "}
          <a href={site.phoneHref} className="text-brand-400 hover:underline">{site.phone}</a>.
        </p>
      </div>
    );
  }

  const isTransport = mode !== "recovery";

  return (
    <form onSubmit={handleSubmit} className="card space-y-6 p-6 sm:p-8">
      <input type="hidden" name="enquiry_type" value={mode} />
      <input type="hidden" name="preferred_contact" value={contactMethod} />
      <input type="hidden" name="_subject" value={subjects[mode]} />

      {/* Enquiry type */}
      <div>
        <p className="label mb-2">What do you need?</p>
        <div className="grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Enquiry type">
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={mode === m.id}
              onClick={() => setMode(m.id)}
              className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                mode === m.id ? "border-brand-500 bg-brand-500/10 text-brand-300" : "border-white/15 text-ink-300 hover:border-white/30"
              }`}
            >
              <m.icon size={16} aria-hidden /> {m.label}
            </button>
          ))}
        </div>
      </div>

      {mode === "recovery" && (
        <div className="glass flex items-start gap-3 p-4 text-sm text-ink-300">
          <Phone size={17} className="mt-0.5 shrink-0 text-brand-400" aria-hidden />
          <p>
            <strong className="text-white">Stranded right now?</strong> Calling is quickest:{" "}
            <a href={site.phoneHref} className="font-semibold text-brand-400 hover:underline">{site.phone}</a>. Use this form for recoveries that aren't urgent.
          </p>
        </div>
      )}

      {/* Contact details */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="eq-name">Full name *</label>
          <input id="eq-name" name="name" required className="input" autoComplete="name" />
          <ValidationError field="name" errors={state.errors} className="mt-1 text-sm text-red-400" />
        </div>
        <div>
          <label className="label" htmlFor="eq-phone">Phone number *</label>
          <input id="eq-phone" name="phone" required className="input" autoComplete="tel" placeholder="07700 900000" />
          <ValidationError field="phone" errors={state.errors} className="mt-1 text-sm text-red-400" />
        </div>
      </div>

      <div className={`grid gap-4 ${mode === "trade" ? "sm:grid-cols-2" : ""}`}>
        {mode === "trade" && (
          <div>
            <label className="label" htmlFor="eq-company">Dealership / company *</label>
            <input id="eq-company" name="company" required className="input" autoComplete="organization" />
          </div>
        )}
        <div>
          <label className="label" htmlFor="eq-email">Email address {mode === "recovery" ? "" : "*"}</label>
          <input id="eq-email" name="email" type="email" required={mode !== "recovery"} className="input" autoComplete="email" />
          <ValidationError field="email" errors={state.errors} className="mt-1 text-sm text-red-400" />
        </div>
      </div>

      {/* Job details */}
      {isTransport ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="eq-from">Collection postcode {mode === "transport" ? "*" : ""}</label>
              <input id="eq-from" name="collection_postcode" required={mode === "transport"} defaultValue={params.get("from") ?? ""} className="input uppercase" maxLength={8} />
            </div>
            <div>
              <label className="label" htmlFor="eq-to">Delivery postcode {mode === "transport" ? "*" : ""}</label>
              <input id="eq-to" name="delivery_postcode" required={mode === "transport"} defaultValue={params.get("to") ?? ""} className="input uppercase" maxLength={8} />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="label" htmlFor="eq-reg">Registration</label>
              <input id="eq-reg" name="registration" className="input reg-plate text-base" placeholder="AB12 CDE" maxLength={8} />
            </div>
            <div>
              <label className="label" htmlFor="eq-runner">Does it run?</label>
              <select id="eq-runner" name="runner" className="input">
                <option>Yes, drives</option>
                <option>No, non-runner</option>
                <option>Not sure</option>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="eq-date">Needed by</label>
              <input id="eq-date" name="date_needed" type="date" className="input" />
            </div>
          </div>
        </>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="eq-location">Where is the vehicle? *</label>
            <input id="eq-location" name="vehicle_location" required className="input" placeholder="Postcode, road or landmark" />
          </div>
          <div>
            <label className="label" htmlFor="eq-dest">Where does it need to go?</label>
            <input id="eq-dest" name="destination" className="input" placeholder="Home, garage, bodyshop…" />
          </div>
          <div>
            <label className="label" htmlFor="eq-reg-r">Registration</label>
            <input id="eq-reg-r" name="registration" className="input reg-plate text-base" placeholder="AB12 CDE" maxLength={8} />
          </div>
        </div>
      )}

      {/* Preferred contact method */}
      <div>
        <p className="label mb-2">How should we get back to you?</p>
        <div className="flex flex-wrap gap-3">
          {[
            { value: "phone", label: "Phone call" },
            { value: "text", label: "Text / WhatsApp" },
            { value: "email", label: "Email" }
          ].map((opt) => (
            <label key={opt.value} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
              contactMethod === opt.value ? "border-brand-500 bg-brand-500/10 text-brand-300" : "border-white/15 hover:border-white/30"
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

      <div>
        <label className="label" htmlFor="eq-notes">
          {mode === "trade" ? "Tell us about your transport needs *" : mode === "recovery" ? "What's happened? *" : "Vehicle & any other details *"}
        </label>
        <textarea
          id="eq-notes"
          name="message"
          required
          className="input min-h-[150px]"
          placeholder={
            mode === "trade"
              ? "e.g. Franchised dealer in Solihull, around 15 moves a month: auction collections and customer deliveries."
              : mode === "recovery"
                ? "e.g. 2016 Ford Fiesta, clutch has gone, parked safely on a residential street. Needs taking to my garage."
                : "e.g. 2019 BMW 320d, bought at auction, keys available. Flexible on dates."
          }
        />
        <ValidationError field="message" errors={state.errors} className="mt-1 text-sm text-red-400" />
      </div>

      <ValidationError errors={state.errors} className="text-sm text-red-400" />

      <button className="btn-primary w-full sm:w-auto" disabled={state.submitting}>
        {state.submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        {mode === "trade" ? "Send enquiry" : "Request a quote"}
      </button>

      <p className="text-xs text-ink-500">
        No payment online. We'll confirm an agreed price before any job goes ahead.
      </p>
    </form>
  );
}
