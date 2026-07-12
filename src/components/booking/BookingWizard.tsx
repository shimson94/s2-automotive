"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Car, ChevronLeft, ChevronRight, Check, Loader2, Info } from "lucide-react";
import { services } from "@/lib/services";
import { estimateQuote } from "@/lib/quote";
import { slots } from "@/lib/site";
import { getSupabase } from "@/lib/supabase";
import ServiceIcon from "@/components/ServiceIcon";

type Vehicle = { registration: string; make: string; model?: string | null; year: number; engineSize?: string | null; fuelType?: string | null; colour?: string | null };

const steps = ["Vehicle", "Service", "Date & time", "Your details", "Confirm"];

function fmtDate(d: Date) { return d.toISOString().slice(0, 10); }
function dayLabel(d: Date) { return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }); }

export default function BookingWizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);

  // Step 1 — vehicle
  const [reg, setReg] = useState("");
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [looking, setLooking] = useState(false);
  const [lookupErr, setLookupErr] = useState("");
  const [manual, setManual] = useState(false);

  // Step 2 — service
  const [serviceSlug, setServiceSlug] = useState("");
  const [urgent, setUrgent] = useState(false);
  const [courtesyCar, setCourtesyCar] = useState(false);

  // Step 3 — date/time
  const [weekOffset, setWeekOffset] = useState(0);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [taken, setTaken] = useState<Record<string, string[]>>({});

  // Step 4 — details
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [photoNames, setPhotoNames] = useState<string[]>([]);

  const [submitting, setSubmitting] = useState(false);
  const [submitErr, setSubmitErr] = useState("");

  const quote = useMemo(
    () => (serviceSlug && vehicle ? estimateQuote(serviceSlug, vehicle, { urgent, courtesyCar }) : null),
    [serviceSlug, vehicle, urgent, courtesyCar]
  );

  // Live availability from Supabase (falls back to a deterministic demo pattern)
  useEffect(() => {
    const sb = getSupabase();
    if (!sb) {
      const t: Record<string, string[]> = {};
      for (let i = 0; i < 21; i++) {
        const d = new Date(); d.setDate(d.getDate() + i);
        const k = fmtDate(d);
        t[k] = slots.filter((_, idx) => (idx * 7 + d.getDate()) % 5 === 0);
      }
      setTaken(t);
      return;
    }
    sb.from("booked_slots").select("booking_date, booking_slot").then(({ data }) => {
      const t: Record<string, string[]> = {};
      (data ?? []).forEach((r: any) => {
        (t[r.booking_date] ??= []).push(r.booking_slot);
      });
      setTaken(t);
    });
  }, []);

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
      setLookupErr("Lookup failed — try again or enter details manually.");
    } finally {
      setLooking(false);
    }
  };

  const days = useMemo(() => {
    const out: Date[] = [];
    const start = new Date();
    start.setDate(start.getDate() + weekOffset * 7);
    for (let i = 0; i < 7; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      if (d.getDay() !== 0) out.push(d); // closed Sundays
    }
    return out;
  }, [weekOffset]);

  const canNext =
    (step === 0 && !!vehicle) ||
    (step === 1 && !!serviceSlug) ||
    (step === 2 && !!date && !!slot) ||
    (step === 3 && name.trim().length > 1 && /\S+@\S+\.\S+/.test(email));

  const submit = async () => {
    setSubmitting(true); setSubmitErr("");
    const reference = `S2-${Date.now().toString().slice(-6)}`;
    const svc = services.find((s) => s.slug === serviceSlug)!;
    const payload = {
      reference,
      customer_name: name,
      customer_email: email,
      customer_phone: phone,
      vehicle_reg: vehicle?.registration,
      vehicle_summary: vehicle ? `${vehicle.make} ${vehicle.model ?? ""} ${vehicle.engineSize ?? ""} ${vehicle.fuelType ?? ""} ${vehicle.year}`.replace(/\s+/g, " ").trim() : "",
      service_name: svc.name,
      booking_date: date,
      booking_slot: slot,
      notes: notes || null,
      courtesy_car: courtesyCar,
      estimated_price: quote ? quote.low : svc.priceFrom,
      status: "pending"
    };
    try {
      const sb = getSupabase();
      if (sb) {
        const { error } = await sb.from("bookings").insert(payload);
        if (error) throw error;
      }
      const params = new URLSearchParams({
        ref: reference, service: svc.name, date, slot,
        vehicle: payload.vehicle_summary || "your vehicle", email
      });
      router.push(`/booking/confirmed?${params.toString()}`);
    } catch {
      setSubmitErr("Couldn't save your booking. Please try again or call us.");
      setSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div className="card p-6 sm:p-8">
        {/* Stepper */}
        <ol className="mb-8 flex items-center gap-2" aria-label="Booking progress">
          {steps.map((s, i) => (
            <li key={s} className="flex flex-1 items-center gap-2">
              <span
                aria-current={step === i ? "step" : undefined}
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold transition-colors ${
                  i < step ? "bg-brand-500 text-ink-950" : i === step ? "border-2 border-brand-500 text-brand-400" : "border border-white/15 text-ink-500"
                }`}
              >
                {i < step ? <Check size={13} aria-hidden /> : i + 1}
              </span>
              <span className={`hidden text-xs font-medium sm:block ${i === step ? "text-white" : "text-ink-500"}`}>{s}</span>
              {i < steps.length - 1 && <span className="h-px flex-1 bg-white/10" aria-hidden />}
            </li>
          ))}
        </ol>

        {/* Step 1: Vehicle */}
        {step === 0 && (
          <div className="animate-fade-in space-y-5">
            <h2 className="font-display text-xl font-semibold">Find your vehicle</h2>
            <div>
              <label htmlFor="reg" className="label">UK registration</label>
              <div className="flex gap-2">
                <input
                  id="reg"
                  className="input reg-plate max-w-[220px] text-base"
                  placeholder="AB12 CDE"
                  value={reg}
                  onChange={(e) => setReg(e.target.value.toUpperCase())}
                  onKeyDown={(e) => e.key === "Enter" && lookup()}
                  maxLength={8}
                />
                <button onClick={lookup} disabled={looking || reg.replace(/\s/g, "").length < 2} className="btn-primary">
                  {looking ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />} Look up
                </button>
              </div>
              {lookupErr && <p role="alert" className="mt-2 text-sm text-red-400">{lookupErr}</p>}
            </div>

            {vehicle && (
              <div className="glass animate-fade-up flex items-start gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-400"><Car size={22} aria-hidden /></span>
                <div>
                  <p className="font-semibold">{vehicle.make} {vehicle.model ?? ""} <span className="text-ink-400">({vehicle.year})</span></p>
                  <p className="mt-1 text-sm text-ink-400">
                    {[vehicle.engineSize, vehicle.fuelType, vehicle.colour].filter(Boolean).join(" · ")}
                  </p>
                  {"source" in vehicle && (vehicle as any).source === "demo" && (
                    <p className="mt-1 text-xs text-ink-500"><Info size={11} className="mr-1 inline" aria-hidden />Demo data — connect a DVLA API key for live lookups</p>
                  )}
                </div>
              </div>
            )}

            <button className="text-sm text-ink-400 underline-offset-2 hover:text-brand-400 hover:underline" onClick={() => setManual(!manual)}>
              {manual ? "Hide manual entry" : "Can't find it? Enter details manually"}
            </button>
            {manual && (
              <div className="grid gap-3 sm:grid-cols-2">
                <div><label className="label" htmlFor="mk">Make</label><input id="mk" className="input" placeholder="e.g. Ford" onChange={(e) => setVehicle((v) => ({ ...(v ?? { registration: reg || "N/A", year: 2018 } as Vehicle), make: e.target.value }))} /></div>
                <div><label className="label" htmlFor="md">Model</label><input id="md" className="input" placeholder="e.g. Focus" onChange={(e) => setVehicle((v) => v ? { ...v, model: e.target.value } : v)} /></div>
                <div><label className="label" htmlFor="yr">Year</label><input id="yr" className="input" type="number" placeholder="2018" onChange={(e) => setVehicle((v) => v ? { ...v, year: Number(e.target.value) || 2018 } : v)} /></div>
                <div><label className="label" htmlFor="fu">Fuel</label><input id="fu" className="input" placeholder="Petrol / Diesel" onChange={(e) => setVehicle((v) => v ? { ...v, fuelType: e.target.value } : v)} /></div>
              </div>
            )}
          </div>
        )}

        {/* Step 2: Service */}
        {step === 1 && (
          <div className="animate-fade-in space-y-5">
            <h2 className="font-display text-xl font-semibold">Choose a service</h2>
            <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Service">
              {services.map((s) => (
                <button
                  key={s.slug}
                  role="radio"
                  aria-checked={serviceSlug === s.slug}
                  onClick={() => setServiceSlug(s.slug)}
                  className={`card flex items-start gap-3 p-4 text-left transition-colors ${
                    serviceSlug === s.slug ? "border-brand-500/60 bg-brand-500/5" : "hover:border-white/25"
                  }`}
                >
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${serviceSlug === s.slug ? "bg-brand-500 text-ink-950" : "bg-brand-500/15 text-brand-400"}`}>
                    <ServiceIcon name={s.icon} size={18} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{s.name}</span>
                    <span className="mt-0.5 block text-xs text-ink-400">From £{s.priceFrom} · {s.urgency === "same-day" ? "Same day" : s.turnaround}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input type="checkbox" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} className="h-4 w-4 accent-brand-500" />
                Priority same-day slot (+10%)
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input type="checkbox" checked={courtesyCar} onChange={(e) => setCourtesyCar(e.target.checked)} className="h-4 w-4 accent-brand-500" />
                Request a courtesy car (subject to availability)
              </label>
            </div>
          </div>
        )}

        {/* Step 3: Date & time */}
        {step === 2 && (
          <div className="animate-fade-in space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">Pick a date & time</h2>
              <div className="flex gap-1">
                <button className="btn-ghost p-2" onClick={() => setWeekOffset(Math.max(0, weekOffset - 1))} disabled={weekOffset === 0} aria-label="Previous week"><ChevronLeft size={18} /></button>
                <button className="btn-ghost p-2" onClick={() => setWeekOffset(weekOffset + 1)} aria-label="Next week"><ChevronRight size={18} /></button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6" role="radiogroup" aria-label="Date">
              {days.map((d) => {
                const k = fmtDate(d);
                const isPast = d < new Date(new Date().toDateString());
                return (
                  <button
                    key={k}
                    role="radio"
                    aria-checked={date === k}
                    disabled={isPast}
                    onClick={() => { setDate(k); setSlot(""); }}
                    className={`card p-3 text-center text-xs font-semibold transition-colors disabled:opacity-30 ${
                      date === k ? "border-brand-500/60 bg-brand-500/10 text-brand-300" : "hover:border-white/25"
                    }`}
                  >
                    {dayLabel(d)}
                  </button>
                );
              })}
            </div>
            {date && (
              <div className="animate-fade-in">
                <p className="label">Available times {getSupabase() ? "(live)" : "(demo availability)"}</p>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-5" role="radiogroup" aria-label="Time slot">
                  {slots.map((t) => {
                    const isTaken = (taken[date] ?? []).includes(t);
                    return (
                      <button
                        key={t}
                        role="radio"
                        aria-checked={slot === t}
                        disabled={isTaken}
                        onClick={() => setSlot(t)}
                        className={`rounded-lg border px-2 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-30 disabled:line-through ${
                          slot === t ? "border-brand-500 bg-brand-500 text-ink-950" : "border-white/15 hover:border-brand-500/50"
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Details */}
        {step === 3 && (
          <div className="animate-fade-in space-y-4">
            <h2 className="font-display text-xl font-semibold">Your details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label" htmlFor="nm">Full name *</label><input id="nm" className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></div>
              <div><label className="label" htmlFor="ph">Phone</label><input id="ph" className="input" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" /></div>
            </div>
            <div><label className="label" htmlFor="em">Email *</label><input id="em" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></div>
            <div>
              <label className="label" htmlFor="nt">Notes — describe the issue (optional)</label>
              <textarea id="nt" className="input min-h-[100px]" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. Knocking from front right over speed bumps, started last week…" />
            </div>
            <div>
              <label className="label" htmlFor="ph-up">Photos of the issue (optional)</label>
              <input
                id="ph-up" type="file" accept="image/*" multiple
                className="block w-full text-sm text-ink-400 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-500/15 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand-400 hover:file:bg-brand-500/25"
                onChange={(e) => setPhotoNames(Array.from(e.target.files ?? []).map((f) => f.name))}
              />
              {photoNames.length > 0 && <p className="mt-2 text-xs text-ink-500">{photoNames.length} photo(s) attached: {photoNames.join(", ")}</p>}
            </div>
          </div>
        )}

        {/* Step 5: Confirm */}
        {step === 4 && (
          <div className="animate-fade-in space-y-5">
            <h2 className="font-display text-xl font-semibold">Confirm your booking</h2>
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              {[
                ["Vehicle", vehicle ? `${vehicle.make} ${vehicle.model ?? ""} (${vehicle.year})` : "—"],
                ["Registration", vehicle?.registration ?? "—"],
                ["Service", services.find((s) => s.slug === serviceSlug)?.name ?? "—"],
                ["Date & time", `${date} at ${slot}`],
                ["Name", name],
                ["Contact", `${email}${phone ? " · " + phone : ""}`],
                ["Courtesy car", courtesyCar ? "Requested" : "No"],
                ["Estimated price", quote ? `£${quote.low} – £${quote.high}` : "Quoted after inspection"]
              ].map(([k, v]) => (
                <div key={k} className="glass p-3.5">
                  <dt className="text-xs uppercase tracking-wider text-ink-500">{k}</dt>
                  <dd className="mt-0.5 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            {notes && <p className="text-sm text-ink-400"><span className="font-semibold text-ink-300">Notes:</span> {notes}</p>}
            <p className="text-xs text-ink-500">
              No payment is taken online. The estimate is a guide — we confirm a fixed price after inspection and before any work starts. All work covered by our 3-month warranty.
            </p>
            {submitErr && <p role="alert" className="text-sm text-red-400">{submitErr}</p>}
          </div>
        )}

        {/* Nav */}
        <div className="mt-8 flex justify-between border-t border-white/10 pt-6">
          <button className="btn-secondary" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>
            <ChevronLeft size={16} /> Back
          </button>
          {step < 4 ? (
            <button className="btn-primary" onClick={() => setStep(step + 1)} disabled={!canNext}>
              Continue <ChevronRight size={16} />
            </button>
          ) : (
            <button className="btn-primary" onClick={submit} disabled={submitting}>
              {submitting ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />} Confirm booking
            </button>
          )}
        </div>
      </div>

      {/* Quote sidebar */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="glass p-6">
          <h3 className="font-display font-semibold">Instant estimate</h3>
          {quote ? (
            <div className="animate-fade-in">
              <p className="mt-3 font-display text-3xl font-bold text-brand-400">£{quote.low}<span className="text-lg text-ink-400"> – £{quote.high}</span></p>
              <p className="mt-1 text-xs text-ink-500">{quote.service}</p>
              {quote.notes.length > 0 && (
                <ul className="mt-4 space-y-1.5 text-xs text-ink-400">
                  {quote.notes.map((n) => <li key={n} className="flex gap-1.5"><Check size={13} className="mt-0.5 shrink-0 text-brand-500" aria-hidden />{n}</li>)}
                </ul>
              )}
              <p className="mt-4 border-t border-white/10 pt-3 text-xs text-ink-500">{quote.disclaimer}</p>
            </div>
          ) : (
            <p className="mt-3 text-sm text-ink-400">Add your vehicle and pick a service to see an estimated price range.</p>
          )}
        </div>
      </aside>
    </div>
  );
}
