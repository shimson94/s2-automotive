import { NextResponse } from "next/server";
import { demoVehicles } from "@/lib/demo";

/**
 * Vehicle registration lookup.
 * Uses the DVLA Vehicle Enquiry Service when DVLA_API_KEY is set,
 * otherwise returns realistic demo data so the flow works out of the box.
 */
export async function POST(req: Request) {
  const { registration } = await req.json().catch(() => ({ registration: "" }));
  const reg = String(registration || "").toUpperCase().replace(/\s/g, "");
  if (!/^[A-Z0-9]{2,8}$/.test(reg)) {
    return NextResponse.json({ error: "Please enter a valid UK registration." }, { status: 400 });
  }

  const key = process.env.DVLA_API_KEY;
  if (key) {
    try {
      const res = await fetch(
        "https://driver-vehicle-licensing.api.gov.uk/vehicle-enquiry/v1/vehicles",
        {
          method: "POST",
          headers: { "x-api-key": key, "Content-Type": "application/json" },
          body: JSON.stringify({ registrationNumber: reg }),
          cache: "no-store"
        }
      );
      if (res.status === 404) {
        return NextResponse.json({ error: "Vehicle not found — check the registration." }, { status: 404 });
      }
      if (!res.ok) throw new Error(`DVLA ${res.status}`);
      const v = await res.json();
      return NextResponse.json({
        registration: reg,
        make: v.make,
        model: null, // DVLA VES does not return model
        year: v.yearOfManufacture,
        engineSize: v.engineCapacity ? `${v.engineCapacity}cc` : null,
        fuelType: v.fuelType,
        colour: v.colour,
        motStatus: v.motStatus,
        taxStatus: v.taxStatus,
        source: "dvla"
      });
    } catch {
      return NextResponse.json({ error: "Lookup service unavailable — you can enter details manually." }, { status: 502 });
    }
  }

  // Demo mode
  const known = demoVehicles[reg];
  const v = known ?? {
    make: ["FORD", "VAUXHALL", "VOLKSWAGEN", "BMW", "TOYOTA"][reg.charCodeAt(0) % 5],
    model: ["Fiesta", "Astra", "Polo", "1 Series", "Yaris"][reg.charCodeAt(1) % 5],
    year: 2012 + (reg.charCodeAt(reg.length - 1) % 12),
    engineSize: ["1198cc", "1398cc", "1598cc", "1968cc", "1995cc"][reg.length % 5],
    fuelType: reg.charCodeAt(0) % 3 === 0 ? "DIESEL" : "PETROL",
    colour: ["Black", "Silver", "Blue", "White", "Red"][reg.charCodeAt(0) % 5]
  };
  return NextResponse.json({ registration: reg, ...v, source: "demo" });
}
