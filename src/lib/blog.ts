export type Post = { slug: string; title: string; excerpt: string; category: string; date: string; readMins: number; body: string[] };

export const posts: Post[] = [
  {
    slug: "winter-car-checklist",
    title: "Winter Car Checklist: 8 Things to Sort Before the Cold Hits",
    excerpt: "Batteries, tyres, coolant and more — get winter-ready in an afternoon.",
    category: "Seasonal Advice", date: "2026-06-20", readMins: 5,
    body: [
      "Cold weather is the toughest test your car faces all year. Batteries lose up to a third of their power below freezing, rubber hardens, and small faults that were harmless in July become breakdowns in January.",
      "Start with the battery: if yours is over four years old and the car cranks slowly on cold mornings, get it tested — most garages (including us) test them free. Next, tyres: check tread depth with a 20p coin; if the outer band is visible, you're near the 1.6mm legal limit and well past the point of good winter grip.",
      "Top up coolant with the right antifreeze mix, check your screenwash is rated to at least -10°C, and replace wiper blades that smear. Finally, keep the tank above a quarter full — condensation in a near-empty tank causes fuel system issues in freezing weather.",
      "Want it all done in one visit? A full service covers every item on this list, with a written report of anything that needs attention."
    ]
  },
  {
    slug: "why-is-my-car-knocking",
    title: "Why Is My Car Knocking Over Bumps?",
    excerpt: "That clunk is usually one of four suspension parts. Here's how we diagnose it.",
    category: "Suspension Care", date: "2026-05-14", readMins: 4,
    body: [
      "A knock or clunk over speed bumps is one of the most common issues we see — and one of the cheapest to fix if caught early.",
      "The usual suspects, in order of likelihood: drop links (small connecting rods that wear quickly on our pothole-rich roads), anti-roll bar bushes, top mounts, and ball joints. Each makes a slightly different noise, which is why we always road test before quoting.",
      "Left alone, a £40 drop link can wear the parts around it and turn into a £300 job. Worse, worn ball joints are an MOT failure and a genuine safety risk.",
      "Our approach: road test, ramp inspection, then photos of the worn part next to a new one so you can see exactly why it needs changing. Book an inspection and we'll quote you before touching anything."
    ]
  },
  {
    slug: "how-often-oil-change",
    title: "How Often Should You Really Change Your Oil?",
    excerpt: "Forget the myths — here's what your engine actually needs.",
    category: "Maintenance Tips", date: "2026-04-02", readMins: 4,
    body: [
      "Oil change intervals cause endless debate. The honest answer: it depends on your engine, your oil, and how you drive.",
      "Modern long-life oils can genuinely go 12,000–18,000 miles in ideal conditions. But short urban trips — the school run, the supermarket — are the hardest miles an engine does. The oil never fully warms up, moisture and fuel build up in it, and it degrades far faster than the sticker suggests.",
      "Our rule of thumb for Birmingham driving: every 9,000 miles or 12 months, whichever comes first. Diesels with DPFs doing mostly short trips should aim shorter.",
      "It's the cheapest insurance your engine can buy — from £30 here, done in under an hour while you wait."
    ]
  },
  {
    slug: "used-car-buying-guide",
    title: "Used Car Buying Guide: What We Check Before We Sell",
    excerpt: "The 30-point inspection every S2 sales car goes through.",
    category: "Car Buying", date: "2026-03-11", readMins: 6,
    body: [
      "Buying used doesn't have to be a gamble. Every car we sell goes through the same 30-point inspection we'd want on a car for our own family.",
      "The big-ticket items first: compression and leak checks on the engine, gearbox and clutch operation, and a full diagnostic scan of every module — because a cleared warning light is not a fixed fault.",
      "Then the safety items: brakes measured (not just glanced at), suspension checked on the ramp, tyres dated and measured, and structural rust ruled out.",
      "Finally the history: MOT record cross-checked, mileage verified, outstanding finance checked. If you're buying privately elsewhere, we offer the same inspection as a pre-purchase check — cheaper than buying someone else's problem."
    ]
  },
  {
    slug: "common-faults-by-brand",
    title: "Common Faults by Brand: What We See Most in the Workshop",
    excerpt: "The patterns we see across VW, BMW, Ford, Vauxhall and more.",
    category: "Repair Explanations", date: "2026-02-05", readMins: 7,
    body: [
      "After thousands of repairs, patterns emerge. None of these make a car 'bad' — they're just the things worth checking as mileage climbs.",
      "VW group (VW, Audi, SEAT, Škoda): timing chain tensioners on older 1.4 TSIs, water pumps, and DSG gearbox services that get skipped. BMW: timing chain wear on the N47 diesel, EGR coolers, and rear suspension bushes.",
      "Ford: clutch and flywheel wear on the Fiesta/Focus, wet belt engines needing timely belt changes — do not skip these. Vauxhall: coil packs and cooling system parts on older petrol engines.",
      "The common thread? Almost all of these are affordable if caught early and expensive if ignored. A diagnostic scan plus an honest inspection tells you where your car stands."
    ]
  }
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
