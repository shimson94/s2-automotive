export const site = {
  name: "S2 Automotive",
  tagline: "Birmingham's trusted independent garage",
  description:
    "Independent mechanics & car sales in Birmingham. Servicing, diagnostics, brakes, suspension and repairs — honest prices, fixed quotes.",
  url: "https://s2automotive.co.uk",
  phone: process.env.NEXT_PUBLIC_PHONE || "+44 7915 849173",
  phoneHref: `tel:${(process.env.NEXT_PUBLIC_PHONE || "+44 7915 849173").replace(/\s/g, "")}`,
  whatsapp: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP || "447915849173"}`,
  email: process.env.NEXT_PUBLIC_EMAIL || "s2.automotive.ltd@gmail.com",
  address: "Birmingham, B12 8JD",
  mapsEmbed:
    "https://maps.google.com/maps?q=B12+8JD,+Birmingham,+UK&output=embed",
  googleReviewsUrl: "https://www.google.com/maps/place/S2+Automotive/@52.4577489,-1.8776373,17z/data=!4m8!3m7!1s0x4870bb717c499537:0x4e5cfa243d0902bc!8m2!3d52.4577457!4d-1.8750624!9m1!1b1!16s%2Fg%2F11nvgxx_gq?entry=ttu&g_ep=EgoyMDI2MDkwOS4wIKXMDSoASAFQAw%3D%3D",
  hours: [
    { d: "Monday – Friday", h: "10:00am – 6:00pm" },
    { d: "Saturday", h: "10:00am – 4:00pm" },
    { d: "Sunday", h: "Closed" }
  ],
  yearsInBusiness: 3,
  googleRating: 4.9,
  reviewCount: 180
};

export const slots = [
  "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00"
];
