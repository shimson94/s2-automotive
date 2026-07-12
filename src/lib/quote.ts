import { getService } from "./services";

export type VehicleInfo = {
  registration: string;
  make: string | null;
  model?: string | null;
  year: number;
  engineSize?: string | null; // e.g. "1998cc"
  fuelType?: string | null; // PETROL | DIESEL | HYBRID | ELECTRIC
  colour?: string | null;
};

const premiumMakes = ["BMW", "MERCEDES", "MERCEDES-BENZ", "AUDI", "JAGUAR", "LAND ROVER", "PORSCHE", "LEXUS", "TESLA", "VOLVO"];

/** Estimate a price band for a service given the vehicle. Transparent multipliers, not a black box. */
export function estimateQuote(serviceSlug: string, vehicle: Partial<VehicleInfo>, options?: { urgent?: boolean; courtesyCar?: boolean }) {
  const svc = getService(serviceSlug);
  if (!svc) return null;

  let mult = 1;
  const notes: string[] = [];

  const cc = parseInt(String(vehicle.engineSize || "").replace(/\D/g, ""), 10);
  if (cc >= 2500) { mult += 0.25; notes.push("Larger engine (more oil/bigger parts)"); }
  else if (cc >= 1800) { mult += 0.1; notes.push("Mid-size engine"); }

  if ((vehicle.fuelType || "").toUpperCase() === "DIESEL") { mult += 0.08; notes.push("Diesel-specific parts"); }
  if (premiumMakes.includes((vehicle.make || "").toUpperCase())) { mult += 0.2; notes.push("Premium marque parts pricing"); }

  const age = vehicle.year ? new Date().getFullYear() - vehicle.year : 0;
  if (age > 15) { mult += 0.1; notes.push("Older vehicle — parts availability"); }

  if (options?.urgent) { mult += 0.1; notes.push("Priority same-day slot"); }

  const low = Math.round(svc.priceFrom * mult);
  const high = Math.round((svc.priceTo ?? svc.priceFrom * 1.6) * mult);

  return {
    service: svc.name,
    low,
    high,
    notes,
    disclaimer: "Guide price only — we confirm a fixed quote after inspection and before any work starts."
  };
}
