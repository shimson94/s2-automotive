export const site = {
  name: "S2 Automotive",
  tagline: "Birmingham's trusted independent garage",
  description:
    "Independent mechanics & car sales in Birmingham. Servicing, diagnostics, brakes, suspension and repairs — all backed by a 3-month warranty.",
  url: "https://s2automotive.co.uk",
  phone: process.env.NEXT_PUBLIC_PHONE || "+44 121 000 0000",
  phoneHref: `tel:${(process.env.NEXT_PUBLIC_PHONE || "+441210000000").replace(/\s/g, "")}`,
  whatsapp: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP || "441210000000"}`,
  email: process.env.NEXT_PUBLIC_EMAIL || "bookings@s2automotive.co.uk",
  address: "Unit 2, Example Trading Estate, Birmingham B62 8XX",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2430.0!2d-2.05!3d52.45!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zUzIgQXV0b21vdGl2ZQ!5e0!3m2!1sen!2suk!4v1700000000000",
  hours: [
    { d: "Monday – Friday", h: "8:30am – 6:00pm" },
    { d: "Saturday", h: "9:00am – 4:00pm" },
    { d: "Sunday", h: "Closed" }
  ],
  warrantyMonths: 3,
  yearsInBusiness: 12,
  googleRating: 4.9,
  reviewCount: 180
};

export const slots = [
  "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00"
];
