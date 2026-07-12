"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone, Wrench } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { site } from "@/lib/site";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-white/10 bg-ink-950/85 backdrop-blur-lg" : "bg-transparent"
      }`}
    >
      <div className="container-s2 flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2" aria-label="S2 Automotive home">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500 text-ink-950 shadow-glow">
            <Wrench size={18} strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            S2 <span className="text-brand-500">Automotive</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname.startsWith(n.href) ? "text-brand-400" : "text-ink-300 hover:text-white"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Link href="/portal" className="btn-ghost text-sm">My Garage</Link>
          <a href={site.phoneHref} className="btn-secondary">
            <Phone size={16} /> {site.phone}
          </a>
          <Link href="/booking" className="btn-primary">Book Now</Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            className="btn-ghost p-2"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-ink-950/95 backdrop-blur-lg lg:hidden animate-fade-in">
          <nav className="container-s2 flex flex-col gap-1 py-4" aria-label="Mobile">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="rounded-lg px-3 py-3 text-base font-medium text-ink-200 hover:bg-white/5">
                {n.label}
              </Link>
            ))}
            <Link href="/portal" className="rounded-lg px-3 py-3 text-base font-medium text-ink-200 hover:bg-white/5">My Garage</Link>
            <div className="mt-2 flex gap-2 px-3">
              <a href={site.phoneHref} className="btn-secondary flex-1"><Phone size={16} /> Call</a>
              <Link href="/booking" className="btn-primary flex-1">Book Now</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
