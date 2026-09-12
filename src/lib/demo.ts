// Demo data used when Supabase env vars are not set, so the site runs out of the box.

export const demoTestimonials = [
  { id: "1", customer_name: "Dan W. — Halesowen", rating: 5, body: "Brakes done same day at half the dealer quote. They showed me the worn pads before replacing anything. Proper honest garage.", service: "Brake & Pad Changes" },
  { id: "2", customer_name: "Sarah K. — Quinton", rating: 5, body: "Engine light on and two other garages guessing. S2 plugged in the scanner, found the fault in 20 minutes and fixed it next day.", service: "Diagnostics" },
  { id: "3", customer_name: "Mo A. — Birmingham", rating: 5, body: "Full service plus MOT prep on my Golf. Great communication, photos of everything they found, fair price. Will be back.", service: "Full Service" },
  { id: "4", customer_name: "Lucy H. — Oldbury", rating: 5, body: "Clunking suspension sorted properly — new drop links and alignment. Car drives like new. Honest pricing and great communication throughout.", service: "Suspension Work" },
  { id: "5", customer_name: "James T. — Cradley Heath", rating: 4, body: "Bought a car from them too — straight talking, no pressure, and they serviced it before handover.", service: "Car Sales" }
];

export const demoStatusSteps = [
  "checked_in", "inspection_complete", "awaiting_approval",
  "parts_ordered", "repair_underway", "quality_checked", "ready_for_collection"
] as const;

export const statusLabels: Record<string, string> = {
  pending: "Booking received",
  confirmed: "Booking confirmed",
  checked_in: "Checked in",
  inspection_complete: "Inspection complete",
  awaiting_approval: "Awaiting your approval",
  parts_ordered: "Parts ordered",
  repair_underway: "Repair underway",
  quality_checked: "Quality checked",
  ready_for_collection: "Ready for collection",
  collected: "Collected",
  cancelled: "Cancelled"
};

export const demoBookings = [
  { id: "d1", reference: "S2-240001", customer_name: "Dan Whitehouse", vehicle_reg: "BD63 KLM", vehicle_summary: "Ford Focus 1.6 Petrol 2013", service_name: "Brake & Pad Changes", booking_date: new Date().toISOString().slice(0, 10), booking_slot: "09:00", status: "repair_underway", estimated_price: 189 },
  { id: "d2", reference: "S2-240002", customer_name: "Sarah Khan", vehicle_reg: "YT19 XWZ", vehicle_summary: "VW Golf 2.0 TDI 2019", service_name: "Diagnostics", booking_date: new Date().toISOString().slice(0, 10), booking_slot: "11:00", status: "inspection_complete", estimated_price: 45 },
  { id: "d3", reference: "S2-240003", customer_name: "Mo Ali", vehicle_reg: "KV68 PLE", vehicle_summary: "BMW 320d 2018", service_name: "Full Service", booking_date: new Date(Date.now() + 864e5).toISOString().slice(0, 10), booking_slot: "09:30", status: "confirmed", estimated_price: 199 },
  { id: "d4", reference: "S2-240004", customer_name: "Lucy Harper", vehicle_reg: "WR15 TFG", vehicle_summary: "Vauxhall Corsa 1.4 2015", service_name: "Suspension Work", booking_date: new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10), booking_slot: "14:00", status: "pending", estimated_price: 260 }
];

export const demoVehicles: Record<string, { make: string; model: string; year: number; engineSize: string; fuelType: string; colour: string }> = {
  "BD63KLM": { make: "FORD", model: "Focus", year: 2013, engineSize: "1596cc", fuelType: "PETROL", colour: "Blue" },
  "YT19XWZ": { make: "VOLKSWAGEN", model: "Golf", year: 2019, engineSize: "1968cc", fuelType: "DIESEL", colour: "Grey" },
  "KV68PLE": { make: "BMW", model: "320d", year: 2018, engineSize: "1995cc", fuelType: "DIESEL", colour: "Black" },
  "WR15TFG": { make: "VAUXHALL", model: "Corsa", year: 2015, engineSize: "1398cc", fuelType: "PETROL", colour: "Red" }
};
