"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Car, CalendarDays, FileText, Bell, ShieldCheck, LogOut, Info } from "lucide-react";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";
import { demoBookings, statusLabels } from "@/lib/demo";
import StatusTracker from "@/components/portal/StatusTracker";

type Booking = {
  id: string; reference: string; service_name: string; booking_date: string;
  booking_slot: string; status: string; vehicle_reg?: string | null;
  vehicle_summary?: string | null; estimated_price?: number | null;
};

const demoVehiclesList = [
  { id: "v1", reg: "BD63 KLM", summary: "Ford Focus 1.6 Petrol 2013", mot: "2026-11-04", lastService: "2026-02-10" },
  { id: "v2", reg: "YT19 XWZ", summary: "VW Golf 2.0 TDI 2019", mot: "2027-03-18", lastService: "2025-09-22" }
];

const demoReminders = [
  { id: "r1", kind: "MOT due", note: "Ford Focus — MOT expires 4 Nov 2026", due: "2026-11-04" },
  { id: "r2", kind: "Service due", note: "VW Golf — 12 months since last full service", due: "2026-09-22" }
];

const demoInvoices = [
  { id: "i1", number: "INV-1042", amount: 189, issued: "2026-06-02", desc: "Brake & Pad Changes — Ford Focus", paid: true },
  { id: "i2", number: "INV-0981", amount: 199, issued: "2026-02-10", desc: "Full Service — Ford Focus", paid: true }
];

export default function PortalPage() {
  const configured = supabaseConfigured();
  const [session, setSession] = useState<any>(null);
  const [bookings, setBookings] = useState<Booking[]>(demoBookings.slice(0, 2));
  const [checked, setChecked] = useState(!configured);
  const active = bookings.find((b) => !["collected", "cancelled", "pending", "confirmed"].includes(b.status));

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    sb.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setChecked(true);
      if (data.session) {
        sb.from("bookings")
          .select("*")
          .eq("customer_id", data.session.user.id)
          .order("booking_date", { ascending: false })
          .then(({ data: rows }) => { if (rows) setBookings(rows as Booking[]); });
      }
    });
  }, []);

  const signOut = async () => {
    await getSupabase()?.auth.signOut();
    setSession(null);
  };

  if (configured && checked && !session) {
    return (
      <div className="container-s2 flex min-h-[50vh] items-center justify-center py-16">
        <div className="card max-w-md p-8 text-center">
          <h1 className="font-display text-2xl font-bold">My Garage</h1>
          <p className="mt-3 text-sm text-ink-400">Sign in to see your bookings, saved vehicles, repair status, invoices and warranty details.</p>
          <Link href="/portal/login" className="btn-primary mt-6 w-full">Sign in / Register</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-s2 py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Customer portal</p>
          <h1 className="section-title">My Garage</h1>
          {!configured && (
            <p className="mt-2 flex items-center gap-1.5 text-xs text-ink-500">
              <Info size={13} aria-hidden /> Demo mode — connect Supabase to enable real accounts and live data.
            </p>
          )}
        </div>
        {session && <button onClick={signOut} className="btn-ghost text-sm"><LogOut size={15} /> Sign out</button>}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Live status */}
        <section className="card p-6 lg:row-span-2" aria-labelledby="status-h">
          <h2 id="status-h" className="mb-1 flex items-center gap-2 font-display font-semibold"><CalendarDays size={18} className="text-brand-500" aria-hidden /> Live repair status</h2>
          {active ? (
            <>
              <p className="mb-5 text-sm text-ink-400">{active.vehicle_summary ?? active.vehicle_reg} — {active.service_name} <span className="font-mono text-xs">({active.reference})</span></p>
              <StatusTracker status={active.status} />
            </>
          ) : (
            <p className="mt-3 text-sm text-ink-400">No vehicle currently in the workshop. <Link href="/booking" className="text-brand-400 hover:underline">Book a service</Link>.</p>
          )}
        </section>

        {/* Bookings */}
        <section className="card p-6 lg:col-span-2" aria-labelledby="bookings-h">
          <h2 id="bookings-h" className="mb-4 flex items-center gap-2 font-display font-semibold"><CalendarDays size={18} className="text-brand-500" aria-hidden /> Bookings & history</h2>
          <ul className="space-y-3">
            {bookings.map((b) => (
              <li key={b.id} className="glass flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
                <div>
                  <p className="font-semibold">{b.service_name} <span className="font-mono text-xs text-ink-500">{b.reference}</span></p>
                  <p className="text-xs text-ink-400">{b.vehicle_summary ?? b.vehicle_reg} · {b.booking_date} at {b.booking_slot}</p>
                </div>
                <span className="rounded-full bg-brand-500/15 px-3 py-1 text-xs font-semibold text-brand-400">{statusLabels[b.status] ?? b.status}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Vehicles */}
        <section className="card p-6" aria-labelledby="vehicles-h">
          <h2 id="vehicles-h" className="mb-4 flex items-center gap-2 font-display font-semibold"><Car size={18} className="text-brand-500" aria-hidden /> Saved vehicles</h2>
          <ul className="space-y-3">
            {demoVehiclesList.map((v) => (
              <li key={v.id} className="glass p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="reg-plate text-xs">{v.reg}</span>
                  <span className="text-xs text-ink-500">MOT due {v.mot}</span>
                </div>
                <p className="mt-2 font-medium">{v.summary}</p>
                <p className="text-xs text-ink-500">Last serviced {v.lastService}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Reminders */}
        <section className="card p-6" aria-labelledby="reminders-h">
          <h2 id="reminders-h" className="mb-4 flex items-center gap-2 font-display font-semibold"><Bell size={18} className="text-brand-500" aria-hidden /> Reminders</h2>
          <ul className="space-y-3 text-sm">
            {demoReminders.map((r) => (
              <li key={r.id} className="glass p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-400">{r.kind}</p>
                <p className="mt-1">{r.note}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Invoices + warranty */}
        <section className="card p-6" aria-labelledby="invoices-h">
          <h2 id="invoices-h" className="mb-4 flex items-center gap-2 font-display font-semibold"><FileText size={18} className="text-brand-500" aria-hidden /> Invoices</h2>
          <ul className="space-y-3 text-sm">
            {demoInvoices.map((inv) => (
              <li key={inv.id} className="glass flex items-center justify-between p-4">
                <div>
                  <p className="font-semibold">{inv.number} · £{inv.amount}</p>
                  <p className="text-xs text-ink-400">{inv.desc} · {inv.issued}</p>
                </div>
                <span className={`text-xs font-bold ${inv.paid ? "text-emerald-400" : "text-amber-400"}`}>{inv.paid ? "Paid" : "Due"}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2 border-t border-white/10 pt-4 text-xs text-ink-400">
            <ShieldCheck size={15} className="mt-0.5 shrink-0 text-brand-500" aria-hidden />
            All work above is covered by our 3-month parts & labour warranty from the invoice date.
          </p>
        </section>
      </div>
    </div>
  );
}
