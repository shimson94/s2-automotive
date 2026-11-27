"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";
import { site } from "@/lib/site";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/dealerships", label: "Dealerships" },
  { href: "/about", label: "About" },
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
      <div className="container-s2 flex h-32 items-center justify-between gap-4">
        <Link href="/" aria-label="S2 Automotive home">
          <Image
            src="/images/logo.png"
            alt="S2 Automotive"
            width={1536}
            height={1024}
            className="h-28 w-auto"
            priority
          />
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
          <a href={site.phoneHref} className="btn-secondary">
            <Phone size={16} /> {site.phone}
          </a>
          <Link href="/contact" className="btn-primary">Get a quote</Link>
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
            <div className="mt-2 flex gap-2 px-3">
              <a href={site.phoneHref} className="btn-secondary flex-1"><Phone size={16} /> Call</a>
              <Link href="/contact" className="btn-primary flex-1">Get a quote</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
