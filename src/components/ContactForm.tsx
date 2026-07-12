"use client";
import { useState } from "react";
import { Loader2, Send, CheckCircle2 } from "lucide-react";
import { getSupabase } from "@/lib/supabase";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setErr("");
    try {
      const sb = getSupabase();
      if (sb) {
        const { error } = await sb.from("contact_messages").insert({
          name: form.name, email: form.email, phone: form.phone || null,
          subject: form.subject || null, message: form.message
        });
        if (error) throw error;
      }
      setSent(true);
    } catch {
      setErr("Couldn't send just now — please try again or call us.");
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <div className="flex items-start gap-3 rounded-xl bg-emerald-500/10 p-5 text-sm text-emerald-300 animate-fade-in">
        <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden />
        Thanks {form.name.split(" ")[0]} — message received. We reply within one working day (usually much faster).
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor="cn">Name *</label><input id="cn" required className="input" value={form.name} onChange={set("name")} autoComplete="name" /></div>
        <div><label className="label" htmlFor="cp">Phone</label><input id="cp" className="input" value={form.phone} onChange={set("phone")} autoComplete="tel" /></div>
      </div>
      <div><label className="label" htmlFor="ce">Email *</label><input id="ce" type="email" required className="input" value={form.email} onChange={set("email")} autoComplete="email" /></div>
      <div><label className="label" htmlFor="cs">Subject</label><input id="cs" className="input" value={form.subject} onChange={set("subject")} placeholder="e.g. Quote for brake pads — Ford Focus" /></div>
      <div><label className="label" htmlFor="cm">Message *</label><textarea id="cm" required className="input min-h-[130px]" value={form.message} onChange={set("message")} /></div>
      {err && <p role="alert" className="text-sm text-red-400">{err}</p>}
      <button className="btn-primary" disabled={busy}>
        {busy ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} Send message
      </button>
    </form>
  );
}
