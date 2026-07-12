import type { Metadata } from "next";
import FAQAccordion from "@/components/FAQAccordion";
import { generalFaqs, troubleshooting } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "FAQs & Troubleshooting",
  description: "Answers to common questions about S2 Automotive, plus plain-English troubleshooting for warning lights, noises and common car issues."
};

export default function FaqsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [...generalFaqs, ...troubleshooting].map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };

  return (
    <div className="container-s2 max-w-3xl py-12 lg:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <p className="eyebrow">Help centre</p>
      <h1 className="section-title">FAQs & troubleshooting</h1>

      <section className="mt-10" aria-labelledby="general-h">
        <h2 id="general-h" className="mb-4 font-display text-xl font-semibold">About S2 Automotive</h2>
        <FAQAccordion faqs={generalFaqs} />
      </section>

      <section className="mt-12" aria-labelledby="trouble-h">
        <h2 id="trouble-h" className="mb-4 font-display text-xl font-semibold">Troubleshooting your car</h2>
        <FAQAccordion faqs={troubleshooting} />
      </section>
    </div>
  );
}
