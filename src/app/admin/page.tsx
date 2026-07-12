"use client";
import { useEffect, useMemo, useState } from "react";
import { Lock, TrendingUp, Users, CalendarDays, PoundSterling, Repeat, Loader2, Info, ChevronDown } from "lucide-react";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";
import { demoBookings, statusLabels, demoStatusSteps } from "@/lib/demo";

type Booking = {
  id: string; reference: string; customer_name: string; customer_email?: string;
  vehicle_reg?: string | null; vehicle_summary?: string | null; service_name: string;
  booking_date: string; booking_slot: string; status: string; estimated_price?: number | null;
};

const allStatuses = ["pending", "confirmed", ...demoStatusSteps, "collected", "cancelled"];

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>(demoBookings as Booking[]);
  const configured = supabaseConfigured();

  useEffect(() => {
    try { if (sessionStorage.getItem("s2admin") === "1") setAuthed(true); } catch {}
  }, []);

  useEffect(() => {
    if (!authed) return;
    const sb = getSupabase();
    if (!sb) return;
    sb.from("bookings").select("*").order("booking_date", { ascending: true }).then(({ data }) => {
      if (data?.length) setBookings(data as Booking[]);
    });
  }, [authed]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setErr("");
    const res = await fetch("/api/admin-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passcode: pass })
    });
    if (res.ok) {
      setAuthed(true);
      try { sessionStorage.setItem("s2admin", "1"); } catch {}
    } else setErr("Incorrect passcode.");
    setBusy(false);
  };

  const setStatus = async (id: string, status: string) => {
    setBookings((bs) => bs.map((b) => (b.id === id ? { ...b, status } : b)));
    const sb = getSupabase();
    if (sb) {
      await sb.from("bookings").update({ status }).eq("id", id);
      await sb.from("booking_status_history").insert({ booking_id: id, status });
    }
  };

  const stats = useMemo(() => {
    const revenue = bookings.filter((b) => !["cancelled"].includes(b.status)).reduce((s, b) => s + (Number(b.estimated_price) || 0), 0);
    const byService: Record<string, number> = {};
    const bySlot: Record<string, number> = {};
    const byCustomer: Record<string, number> = {};
    bookings.forEach((b) => {
      byService[b.service_name] = (byService[b.service_name] ?? 0) + 1;
      bySlot[b.booking_slot] = (bySlot[b.booking_slot] ?? 0) + 1;
      byCustomer[b.customer_name] = (byCustomer[b.customer_name] ?? 0) + 1;
    });
    const top = (o: Record<string, number>) => Object.entries(o).sort((a, b) => b[1] - a[1]);
    return {
      total: bookings.length,
      revenue,
      topServices: top(byService).slice(0, 4),
      peakSlots: top(bySlot).slice(0, 4),
      repeats: top(byCustomer).filter(([, n]) => n > 1)
    };
  }, [bookings]);

  if (!authed) {
    return (
      <div className="container-s2 flex min-h-[60vh] items-center justify-center py-16">
        <form onSubmit={login} className="card w-full max-w-sm p-8">
          <Lock size={28} className="mx-auto text-brand-500" aria-hidden />
          <h1 className="mt-3 text-center font-display text-xl font-bold">Admin dashboard</h1>
          <p className="mt-1 text-center text-xs text-ink-500">Default passcode: s2admin (set ADMIN_PASSCODE in env)</p>
          <label htmlFor="pc" className="label mt-6">Passcode</label>
          <input id="pc" type="password" className="input" value={pass} onChange={(e) => setPass(e.target.value)} />
          {err && <p role="alert" className="mt-2 text-sm text-red-400">{err}</p>}
          <button className="btn-primary mt-4 w-full" disabled={busy}>
            {busy ? <Loader2 size={16} className="animate-spin" /> : "Sign in"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="container-s2 py-12">
      <p className="eyebrow">Admin</p>
      <h1 className="section-title">Workshop dashboard</h1>
      {!configured && (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-ink-500">
          <Info size={13} aria-hidden /> Demo mode — status changes are local only until Supabase is connected.
        </p>
      )}

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: CalendarDays, label: "Bookings", value: String(stats.total) },
          { icon: PoundSterling, label: "Pipeline revenue", value: `£${stats.revenue.toLocaleString()}` },
          { icon: TrendingUp, label: "Top service", value: stats.topServices[0]?.[0] ?? "—" },
          { icon: Repeat, label: "Repeat customers", value: String(stats.repeats.length) }
        ].map((s) => (
          <div key={s.label} className="card p-5">
            <s.icon size={18} className="text-brand-500" aria-hidden />
            <p className="mt-2 font-display text-xl font-bold leading-tight">{s.value}</p>
            <p className="text-xs text-ink-500">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Bookings table */}
        <section className="card overflow-x-auto p-6 lg:col-span-2" aria-labelledby="admin-bookings">
          <h2 id="admin-bookings" className="mb-4 font-display font-semibold">Bookings</h2>
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-ink-500">
                <th className="pb-3 pr-4">Ref</th>
                <th className="pb-3 pr-4">Customer</th>
                <th className="pb-3 pr-4">Vehicle</th>
                <th className="pb-3 pr-4">Service</th>
                <th className="pb-3 pr-4">When</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b border-white/5 last:border-0">
                  <td className="py-3 pr-4 font-mono text-xs text-brand-400">{b.reference}</td>
                  <td className="py-3 pr-4 font-medium">{b.customer_name}</td>
                  <td className="py-3 pr-4 text-ink-400">{b.vehicle_reg}</td>
                  <td className="py-3 pr-4 text-ink-400">{b.service_name}</td>
                  <td className="py-3 pr-4 text-ink-400">{b.booking_date} {b.booking_slot}</td>
                  <td className="py-3">
                    <div className="relative inline-block">
                      <select
                        value={b.status}
                        onChange={(e) => setStatus(b.id, e.target.value)}
                        aria-label={`Status for ${b.reference}`}
                        className="input appearance-none py-1.5 pl-3 pr-8 text-xs"
                      >
                        {allStatuses.map((s) => <option key={s} value={s}>{statusLabels[s] ?? s}</option>)}
                      </select>
                      <ChevronDown size={13} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-500" aria-hidden />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Analytics */}
        <div className="space-y-6">
          <section className="card p-6" aria-labelledby="pop-services">
            <h2 id="pop-services" className="mb-4 font-display font-semibold">Popular services</h2>
            {stats.topServices.map(([name, n]) => (
              <div key={name} className="mb-3">
                <div className="mb-1 flex justify-between text-xs"><span>{name}</span><span className="text-ink-500">{n}</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-brand-500 transition-all" style={{ width: `${(n / stats.total) * 100}%` }} />
                </div>
              </div>
            ))}
          </section>
          <section className="card p-6" aria-labelledby="peak-times">
            <h2 id="peak-times" className="mb-4 font-display font-semibold">Peak booking times</h2>
            {stats.peakSlots.map(([t, n]) => (
              <div key={t} className="mb-3">
                <div className="mb-1 flex justify-between text-xs"><span>{t}</span><span className="text-ink-500">{n} bookings</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-brand-500/70" style={{ width: `${(n / stats.total) * 100}%` }} />
                </div>
              </div>
            ))}
          </section>
          <section className="card p-6" aria-labelledby="repeat-c">
            <h2 id="repeat-c" className="mb-3 flex items-center gap-2 font-display font-semibold"><Users size={16} className="text-brand-500" aria-hidden /> Repeat customers</h2>
            {stats.repeats.length ? stats.repeats.map(([name, n]) => (
              <p key={name} className="flex justify-between py-1.5 text-sm"><span>{name}</span><span className="text-ink-500">{n} visits</span></p>
            )) : <p className="text-sm text-ink-500">None yet in this dataset.</p>}
          </section>
        </div>
      </div>
    </div>
  );
}
