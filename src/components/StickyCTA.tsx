"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, CalendarCheck } from "lucide-react";
import { site } from "@/lib/site";

export default function StickyCTA() {
  const pathname = usePathname();
  if (pathname.startsWith("/contact")) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-950/90 p-3 backdrop-blur-lg lg:hidden" role="region" aria-label="Quick actions">
      <div className="flex gap-2">
        <a href={site.phoneHref} className="btn-secondary flex-1"><Phone size={16} /> Call Now</a>
        <Link href="/contact" className="btn-primary flex-1"><CalendarCheck size={16} /> Enquire</Link>
      </div>
    </div>
  );
}
