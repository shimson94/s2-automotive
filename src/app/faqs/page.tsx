import type { Metadata } from "next";
import FAQAccordion from "@/components/FAQAccordion";
import { generalFaqs, tradeFaqs, recoveryFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers to common questions about S2 Automotive vehicle transport, trade accounts for dealerships, and breakdown and accident recovery."
};

const sections = [
  { id: "general", title: "General", faqs: generalFaqs },
  { id: "trade", title: "Dealerships & trade", faqs: tradeFaqs },
  { id: "recovery", title: "Recovery", faqs: recoveryFaqs }
];

export default function FaqsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: sections.flatMap((s) => s.faqs).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };

  return (
    <div className="container-s2 max-w-3xl py-12 lg:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <p className="eyebrow">Help centre</p>
      <h1 className="section-title">Frequently asked questions</h1>

      {sections.map((s) => (
        <section key={s.id} className="mt-10" aria-labelledby={`${s.id}-h`}>
          <h2 id={`${s.id}-h`} className="mb-4 font-display text-xl font-semibold">{s.title}</h2>
          <FAQAccordion faqs={s.faqs} />
        </section>
      ))}
    </div>
  );
}
