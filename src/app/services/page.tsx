import type { Metadata } from "next";
import ServicesExplorer from "@/components/ServicesExplorer";

export const metadata: Metadata = {
  title: "Transport & Recovery Services",
  description: "Dealer and trade vehicle transport, auction collections, customer home deliveries, breakdown and accident recovery, and non-runner transport. Birmingham-based, nationwide."
};

export default function ServicesPage() {
  return (
    <div className="container-s2 py-12 lg:py-16">
      <p className="eyebrow">Services</p>
      <h1 className="section-title">Transport & recovery services</h1>
      <p className="mt-3 max-w-2xl text-ink-400">
        Every job is priced individually, based mainly on distance and whether the vehicle runs. You get an agreed price before we set off.
      </p>
      <div className="mt-10">
        <ServicesExplorer />
      </div>
    </div>
  );
}
