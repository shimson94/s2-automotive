export type Service = {
  slug: string;
  name: string;
  icon: string; // lucide icon name key used by ServiceIcon
  short: string;
  description: string;
  priceFrom: number;
  priceTo?: number;
  priceOnRequest?: boolean; // when true, display "Quote on request" instead of a price
  turnaround: string;
  urgency: "same-day" | "next-day" | "1-3 days" | "3-5 days";
  category: "maintenance" | "repair" | "diagnostics";
  symptoms: string[];
  process: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "oil-change",
    name: "Oil Change",
    icon: "droplets",
    short: "Fresh oil & filter to keep your engine protected.",
    description:
      "A full oil and filter change using manufacturer-grade oil matched to your exact engine. We also top up essential fluids and give the car a quick visual health check while it's on the ramp.",
    priceFrom: 30,
    turnaround: "Under 1 hour — wait with a coffee",
    urgency: "same-day",
    category: "maintenance",
    symptoms: ["Oil warning light", "Dark, gritty oil on the dipstick", "It's been 12 months or 9,000 miles", "Louder engine than usual"],
    process: ["Book in & confirm the right oil spec for your engine", "Drain old oil & replace the filter", "Refill with manufacturer-grade oil", "Reset service indicator & visual health check"],
    faqs: [
      { q: "How long does it take?", a: "Usually 30–45 minutes. You're welcome to wait, or drop the car and collect later." },
      { q: "Do you use genuine oil?", a: "We use manufacturer-approved oil matched to your engine spec — never generic bulk oil." }
    ],
    related: ["full-service", "general-repairs"]
  },
  {
    slug: "brakes",
    name: "Brake & Pad Changes",
    icon: "disc",
    short: "Discs, pads and fluid — stop safely, every time.",
    description:
      "Front or rear brake pads and discs supplied and fitted with quality branded parts. Every brake job includes a fluid check, caliper inspection and road test before handover.",
    priceFrom: 50,
    turnaround: "Same day in most cases",
    urgency: "same-day",
    category: "repair",
    symptoms: ["Squealing or grinding when braking", "Vibration through the pedal", "Car pulling to one side", "Brake warning light", "Longer stopping distances"],
    process: ["Free brake inspection & photos of wear", "Quote agreed before any work starts", "Quality pads/discs fitted", "Fluid checked, brakes bedded in & road tested"],
    faqs: [
      { q: "Pads only, or pads and discs?", a: "If discs are above minimum thickness and not lipped or warped, pads alone are fine. We'll show you the measurements either way." },
      { q: "Are parts genuine?", a: "Yes — we use quality branded parts on every job, never cheap unbranded components." }
    ],
    related: ["suspension", "full-service"]
  },
  {
    slug: "full-service",
    name: "Full Service",
    icon: "clipboard",
    short: "Comprehensive multi-point service & written health report.",
    description:
      "Our most popular service: oil & filter change, air filter, plug check, brakes, suspension, steering, tyres, lights, battery and all fluids — finished with a written health report in plain English.",
    priceFrom: 60,
    turnaround: "Same day (book a morning slot)",
    urgency: "next-day",
    category: "maintenance",
    symptoms: ["Annual service due", "Buying or selling a car", "High mileage since the last check", "Preparing for a long trip or MOT"],
    process: ["Multi-point inspection on the ramp", "Oil, oil filter & air filter replaced", "Brakes, suspension & tyres measured", "Written health report + advisories, no jargon"],
    faqs: [
      { q: "Will it affect my warranty?", a: "No. We use approved parts and stamp your service book/digital record, which protects manufacturer warranties." },
      { q: "What if you find a fault?", a: "We call you with photos and a price before doing anything extra. Nothing is fitted without your approval." }
    ],
    related: ["oil-change", "diagnostics"]
  },
  {
    slug: "diagnostics",
    name: "Diagnostics",
    icon: "scan",
    short: "Top-of-the-range computer scanner diagnosis.",
    description:
      "Dealer-level diagnostic equipment that reads every module in your car — engine, gearbox, ABS, airbags, electrics. We find the actual fault, explain it simply, and quote the fix before touching anything.",
    priceFrom: 20,
    turnaround: "Same day — most scans under 1 hour",
    urgency: "same-day",
    category: "diagnostics",
    symptoms: ["Engine management light", "Car in limp mode", "Intermittent electrical faults", "Poor running, misfires or stalling", "Warning lights after a repair elsewhere"],
    process: ["Full-system scan with dealer-level equipment", "Live data & guided tests to confirm the real fault", "Plain-English report of what we found", "Fixed quote for the repair — you decide"],
    faqs: [
      { q: "Is the scan fee deducted if I go ahead?", a: "Yes — if we do the repair, the diagnostic fee comes off the bill." },
      { q: "Can you diagnose any make?", a: "Yes. Our equipment covers all major manufacturers including BMW, Audi, VW, Mercedes, Ford, Vauxhall and JLR." }
    ],
    related: ["general-repairs", "full-service"]
  },
  {
    slug: "suspension",
    name: "Suspension Work",
    icon: "waves",
    short: "Shocks, springs, bushes & drop links.",
    description:
      "From a knock over speed bumps to a full suspension overhaul — we replace shocks, springs, drop links, bushes, wishbones and top mounts with quality parts, and road test everything before handover.",
    priceFrom: 79,
    priceTo: 450,
    priceOnRequest: true,
    turnaround: "Varies by job — quoted upfront",
    urgency: "1-3 days",
    category: "repair",
    symptoms: ["Knocking or clunking over bumps", "Car sitting low on one corner", "Uneven tyre wear", "Wandering or vague steering", "Excessive bouncing"],
    process: ["Road test & ramp inspection to isolate the noise", "Photos/video of the worn component", "Quote agreed, quality parts ordered", "Fitted, torqued to spec & road tested"],
    faqs: [
      { q: "Do I need springs in pairs?", a: "We recommend replacing springs and shocks in axle pairs for balanced handling — but we'll always give you the choice." },
      { q: "Will I need an alignment?", a: "After wishbones, track rods or springs, yes — we'll tell you upfront if it's needed." }
    ],
    related: ["brakes", "general-repairs"]
  },
  {
    slug: "general-repairs",
    name: "General Repairs & Maintenance",
    icon: "wrench",
    short: "Clutches, cambelts, exhausts — all makes & models.",
    description:
      "Whatever the fault, we repair all makes and models: clutches, cambelts and water pumps, exhausts, batteries, cooling systems, starter motors and more. Fixed quotes before work starts.",
    priceFrom: 49,
    priceTo: 999,
    priceOnRequest: true,
    turnaround: "Varies by job — quoted upfront",
    urgency: "1-3 days",
    category: "repair",
    symptoms: ["Any warning light or unusual noise", "Overheating", "Clutch slipping or heavy", "Blowing exhaust", "Car struggling to start"],
    process: ["Describe the fault or book a diagnostic", "Inspection & fixed quote before work starts", "Quality parts fitted", "Road tested before handover"],
    faqs: [
      { q: "Do you work on my make of car?", a: "Almost certainly — we work on all major makes and models, petrol, diesel and hybrid." },
      { q: "How do quotes work?", a: "Fixed quotes before work starts. If we find anything extra, we call with photos and a price first." }
    ],
    related: ["diagnostics", "full-service"]
  }
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
