import type { Metadata } from "next";
import BookingWizard from "@/components/booking/BookingWizard";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: "Book your service, diagnostic or repair at S2 Automotive Birmingham. Instant vehicle lookup, live availability and an estimated price before you book."
};

export default function BookingPage() {
  return (
    <div className="container-s2 py-12 lg:py-16">
      <p className="eyebrow">Online booking</p>
      <h1 className="section-title">Book your appointment</h1>
      <p className="mt-3 max-w-2xl text-ink-400">
        Enter your reg, pick a service and a time — we'll confirm by email. No payment taken online; you'll receive an invoice when the work is done.
      </p>
      <div className="mt-10">
        <BookingWizard />
      </div>
    </div>
  );
}
