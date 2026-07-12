import Link from "next/link";
import { CheckCircle2, CalendarDays, Car, Mail } from "lucide-react";
import { Suspense } from "react";

function Confirmation({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const { ref, service, date, slot, vehicle, email } = searchParams;
  return (
    <div className="container-s2 flex min-h-[60vh] items-center justify-center py-16">
      <div className="card w-full max-w-lg p-8 text-center animate-fade-up">
        <CheckCircle2 size={52} className="mx-auto text-brand-500" aria-hidden />
        <h1 className="mt-4 font-display text-2xl font-bold">Booking confirmed</h1>
        <p className="mt-2 text-sm text-ink-400">
          Reference <span className="font-mono font-bold text-brand-400">{ref ?? "S2-XXXXXX"}</span>
        </p>
        <dl className="mt-6 space-y-3 text-left text-sm">
          <div className="glass flex items-center gap-3 p-4">
            <CalendarDays size={18} className="shrink-0 text-brand-500" aria-hidden />
            <div><dt className="text-xs uppercase tracking-wider text-ink-500">When</dt><dd className="font-medium">{date} at {slot}</dd></div>
          </div>
          <div className="glass flex items-center gap-3 p-4">
            <Car size={18} className="shrink-0 text-brand-500" aria-hidden />
            <div><dt className="text-xs uppercase tracking-wider text-ink-500">Vehicle & service</dt><dd className="font-medium">{vehicle} — {service}</dd></div>
          </div>
          <div className="glass flex items-center gap-3 p-4">
            <Mail size={18} className="shrink-0 text-brand-500" aria-hidden />
            <div><dt className="text-xs uppercase tracking-wider text-ink-500">Confirmation sent to</dt><dd className="font-medium">{email}</dd></div>
          </div>
        </dl>
        <p className="mt-6 text-xs text-ink-500">
          Need to change anything? Call us or reply to your confirmation email. Track progress any time in your <Link href="/portal" className="text-brand-400 underline-offset-2 hover:underline">customer portal</Link>.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="btn-secondary">Back home</Link>
          <Link href="/portal" className="btn-primary">Open portal</Link>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmedPage({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  return (
    <Suspense>
      <Confirmation searchParams={searchParams} />
    </Suspense>
  );
}
