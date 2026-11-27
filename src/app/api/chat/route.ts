import { NextResponse } from "next/server";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { tradePricing, tradeRateText, formatGBP } from "@/lib/pricing";

const systemPrompt = `You are the friendly assistant for S2 Automotive, a Birmingham-based vehicle transport and recovery business in the UK.

Facts you know:
- Services: ${services.map((s) => `${s.name}: ${s.short}`).join(" ")}
- Coverage: transport is ${site.coverage.transport}; recovery covers ${site.coverage.recovery}.
- Availability: transport bookings Monday to Saturday; recovery 7 days a week, subject to availability. Never promise an arrival time.
- Pricing: apart from the trade prices below, every job is quoted individually, mainly on distance and whether the vehicle runs. An agreed price is given before any job goes ahead. Never invent prices.
- Every vehicle is photographed at collection and delivery. Non-runners can be winched on. Vehicles are moved on a transporter, so no miles are added and no tax/MOT is needed.
- Trade rate for businesses and dealerships: ${tradeRateText}, plus a positioning charge for collections outside the West Midlands; minimum ${formatGBP(tradePricing.minimumCharge)}. Fixed BCA collection prices (delivered to a West Midlands dealership): ${tradePricing.bcaSites.map((b) => `${b.site} ${formatGBP(b.price)}`).join(", ")}. Other auctions, long-distance jobs, local hops and recoveries are quoted individually. Full list at ${site.url}/dealerships#prices. There are no trade accounts or monthly invoicing.
- Quotes: ${site.url}/contact. Phone: ${site.phone}. WhatsApp available. S2 no longer does mechanical repairs, servicing or car sales.

Rules: Be warm, concise and jargon-free. If someone is broken down or has had an accident, tell them to get somewhere safe first (behind the barrier on motorways) and to call ${site.phone} straight away. For quotes, ask for collection and delivery postcodes, the vehicle, and whether it runs, then point them to the quote form or phone. If asked something unrelated to vehicle transport or recovery, politely steer back.`;

// Simple keyword fallback used when no ANTHROPIC_API_KEY is configured.
function fallbackReply(text: string): string {
  const t = text.toLowerCase();
  if (/(broken|breakdown|break down|accident|crash|stuck|stranded|recover)/.test(t))
    return `Sorry to hear that. Get yourself somewhere safe first, behind the barrier if you're on a motorway. Then call us on ${site.phone} with your location and we'll give you a price and let you know if we can get to you.`;
  if (/(price|cost|how much|quote|charge)/.test(t))
    return "Every job is priced individually, mainly on distance and whether the vehicle runs. Send us the collection and delivery postcodes on the Get a quote page and we'll come back with an agreed price, with no hidden extras.";
  if (/(dealer|trade|account|invoice|auction)/.test(t))
    return `Our trade rate for businesses and dealerships is ${tradeRateText}, and BCA collections back to the West Midlands have fixed prices from ${formatGBP(tradePricing.minimumCharge)}. The full list is on our Dealerships page.`;
  if (/(where|area|cover|nationwide|distance|far)/.test(t))
    return `We're based in ${site.base}. Transport covers ${site.coverage.transport.toLowerCase()}; recovery covers ${site.coverage.recovery}.`;
  if (/(non.?runner|doesn.?t start|won.?t start|no keys|sorn|mot|tax)/.test(t))
    return "No problem. Our transporter has a winch, so non-runners can be loaded safely, and because the car's on the transporter it doesn't need tax or an MOT to be moved.";
  if (/(hour|open|time|when|available)/.test(t))
    return `Transport bookings run Monday to Saturday. Recovery is 7 days a week, subject to availability. Call ${site.phone} to check.`;
  if (/(insur|damage|cover)/.test(t))
    return "Vehicles are covered while in our care, and we photograph every vehicle at collection and delivery so there's a clear record of its condition.";
  if (/(repair|service|mot test|mechanic|garage|for sale|buy a car)/.test(t))
    return "We've moved on from repairs and car sales. S2 now specialises in vehicle transport and recovery. If your car needs getting to a garage, though, we can take it there!";
  return `Happy to help! Ask me about vehicle transport, auction collections, home deliveries or recovery. For a price, use the Get a quote page or call ${site.phone}.`;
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
