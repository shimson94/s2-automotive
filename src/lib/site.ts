const phone = process.env.NEXT_PUBLIC_PHONE || "+44 7915 849173";

export const site = {
  name: "S2 Automotive",
  tagline: "Vehicle transport & recovery",
  description:
    "Birmingham-based vehicle transport for dealerships and trade, plus breakdown and accident recovery across the West Midlands. Fully covered, tracked and photographed — nationwide.",
  url: "https://s2automotive.co.uk",
  phone,
  phoneHref: `tel:${phone.replace(/\s/g, "")}`,
  whatsapp: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP || "447915849173"}`,
  email: process.env.NEXT_PUBLIC_EMAIL || "s2.automotive.ltd@gmail.com",
  base: "Birmingham, West Midlands",
  coverage: {
    transport: "Nationwide — anywhere in mainland UK",
    recovery: "Birmingham & the West Midlands"
  },
  hours: [
    { d: "Transport bookings", h: "Monday – Saturday" },
    { d: "Recovery", h: "7 days a week — call for availability" }
  ]
};
