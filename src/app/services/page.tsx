import type { Metadata } from "next";
import ServicesExplorer from "@/components/ServicesExplorer";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description: "Oil changes, brakes, full servicing, dealer-level diagnostics, suspension and general repairs in Birmingham — transparent prices and fixed quotes."
};

export default function ServicesPage() {
  return (
    <div className="container-s2 py-12 lg:py-16">
      <p className="eyebrow">Services</p>
      <h1 className="section-title">Services & pricing</h1>
      <p className="mt-3 max-w-2xl text-ink-400">
        Transparent guide prices and fixed quotes before work starts. Use the filters to find what you need.
      </p>
      <div className="mt-10">
        <ServicesExplorer />
      </div>
    </div>
  );
}
