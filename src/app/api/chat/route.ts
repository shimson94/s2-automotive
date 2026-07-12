import { NextResponse } from "next/server";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const systemPrompt = `You are the friendly assistant for S2 Automotive, an independent mechanics & car sales business in Birmingham, UK (serving Halesowen and the Black Country).

Facts you know:
- Services & guide prices: ${services.map((s) => `${s.name} from £${s.priceFrom}${s.priceTo ? ` to £${s.priceTo}` : ""} (${s.turnaround})`).join("; ")}.
- Every repair carries a 3-month parts & labour warranty.
- Diagnostics use top-of-the-range, dealer-level computer scanners; the £45 scan fee is deducted if S2 does the repair.
- Bookings are made at ${site.url}/booking — no payment online, invoice sent after the work.
- Phone: ${site.phone}. Address: ${site.address}. Hours: Mon–Fri 8:30–18:00, Sat 9:00–16:00, closed Sunday.
- Fixed quotes before work starts; extra work only with customer approval (with photos).
- Courtesy cars subject to availability; collection & delivery can be arranged.

Rules: Be warm, concise and jargon-free. For anything safety-critical (flashing engine light, grinding brakes, steering issues) advise stopping driving and calling the workshop. Never invent exact prices for specific cars — give the guide range and suggest booking a free inspection or diagnostic. If asked something unrelated to cars or the business, politely steer back.`;

// Simple keyword fallback used when no ANTHROPIC_API_KEY is configured.
function fallbackReply(text: string): string {
  const t = text.toLowerCase();
  if (/(price|cost|how much|quote)/.test(t))
    return `Guide prices: ${services.map((s) => `${s.name} from £${s.priceFrom}`).join(", ")}. For a fixed quote, use the instant estimate on our booking page — or call ${site.phone}.`;
  if (/(warrant)/.test(t))
    return "Every repair we do is covered by a 3-month parts & labour warranty. If anything we've worked on gives trouble, bring it back and we'll put it right free of charge.";
  if (/(book|appointment|slot)/.test(t))
    return "Booking is easy: go to the Booking page, enter your reg (we'll auto-fill your car's details), pick a service and a time slot. No payment online — you'll get an invoice when the work's done.";
  if (/(diagnos|engine light|warning light|scanner)/.test(t))
    return "Our diagnostics use dealer-level computer scanners covering all major makes. A full scan is £45 — refunded off the bill if we do the repair. If the light is flashing or red, stop driving and call us.";
  if (/(brake|squeal|grind)/.test(t))
    return "Squealing usually means pads are low; grinding means metal-on-metal — stop driving and call us. Brake checks are free, and pads/discs start from £89 fitted with a 3-month warranty.";
  if (/(suspension|knock|clunk|bump)/.test(t))
    return "A knock over bumps is usually a drop link, bush or top mount — inexpensive if caught early. Suspension work starts from £79. Book an inspection and we'll show you exactly what's worn.";
  if (/(hour|open|time)/.test(t))
    return "We're open Mon–Fri 8:30am–6pm, Saturday 9am–4pm, closed Sunday. Same-day slots are usually available on weekdays.";
  if (/(where|address|location|find)/.test(t))
    return `You'll find us at ${site.address} — easy parking right outside. Map and directions are on the Contact page.`;
  return `Happy to help! I can answer questions about our services, guide prices, the 3-month warranty, or how booking works. For anything specific to your car, call us on ${site.phone} or book a free inspection.`;
}

export async function POST(req: Request) {
  const { messages } = await req.json().catch(() => ({ messages: [] }));
  const clean = (Array.isArray(messages) ? messages : [])
    .filter((m: any) => m && typeof m.content === "string" && (m.role === "user" || m.role === "assistant"))
    .slice(-10);
  const lastUser = [...clean].reverse().find((m: any) => m.role === "user")?.content ?? "";

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return NextResponse.json({ reply: fallbackReply(lastUser) });

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 400,
        system: systemPrompt,
        messages: clean
      })
    });
    if (!res.ok) throw new Error(`Anthropic ${res.status}`);
    const data = await res.json();
    const reply = (data.content ?? [])
      .filter((b: any) => b.type === "text")
      .map((b: any) => b.text)
      .join("\n");
    return NextResponse.json({ reply: reply || fallbackReply(lastUser) });
  } catch {
    return NextResponse.json({ reply: fallbackReply(lastUser) });
  }
}
