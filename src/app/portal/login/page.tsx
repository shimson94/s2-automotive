"use client";
import { useState } from "react";
import Link from "next/link";
import { Mail, Loader2, CheckCircle2 } from "lucide-react";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setErr("");
    const sb = getSupabase();
    if (!sb) { setErr("Demo mode — Supabase isn't connected yet, so sign-in is disabled. The portal is viewable without an account."); setBusy(false); return; }
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: `${location.origin}/portal` } });
    if (error) setErr(error.message);
    else setSent(true);
    setBusy(false);
  };

  return (
    <div className="container-s2 flex min-h-[60vh] items-center justify-center py-16">
      <div className="card w-full max-w-md p-8">
        <h1 className="font-display text-2xl font-bold">Sign in to My Garage</h1>
        <p className="mt-2 text-sm text-ink-400">We'll email you a secure magic link — no password needed.</p>
        {sent ? (
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-emerald-500/10 p-4 text-sm text-emerald-300">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden />
            Check your inbox — we've sent a sign-in link to {email}.
          </div>
        ) : (
          <form onSubmit={send} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="label">Email address</label>
              <input id="email" type="email" required className="input" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </div>
            {err && <p role="alert" className="text-sm text-amber-400">{err}</p>}
            <button className="btn-primary w-full" disabled={busy || !supabaseConfigured()}>
              {busy ? <Loader2 size={16} className="animate-spin" /> : <Mail size={16} />} Send magic link
            </button>
            {!supabaseConfigured() && (
              <p className="text-center text-xs text-ink-500">Demo mode: <Link href="/portal" className="text-brand-400 hover:underline">view the portal without signing in</Link></p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
