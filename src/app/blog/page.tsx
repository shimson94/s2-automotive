import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { posts } from "@/lib/blog";
import ImagePlaceholder from "@/components/ImagePlaceholder";

export const metadata: Metadata = {
  title: "Blog & Guides",
  description: "Maintenance tips, seasonal advice, car buying guides and repair explanations from the S2 Automotive workshop in Birmingham."
};

export default function BlogPage() {
  return (
    <div className="container-s2 py-12 lg:py-16">
      <p className="eyebrow">Blog & guides</p>
      <h1 className="section-title">From the workshop</h1>
      <p className="mt-3 max-w-2xl text-ink-400">Plain-English advice from the people who actually fix the cars.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="card card-hover group overflow-hidden">
            <ImagePlaceholder label={p.category} ratio="aspect-[16/9]" className="rounded-b-none border-0" />
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-400">{p.category}</p>
              <h2 className="mt-2 font-display text-lg font-semibold leading-snug group-hover:text-brand-300">{p.title}</h2>
              <p className="mt-2 text-sm text-ink-400">{p.excerpt}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-ink-500">
                <span className="flex items-center gap-1"><Clock size={12} aria-hidden />{p.readMins} min read</span>
                <span className="inline-flex items-center gap-1 font-semibold text-brand-400">Read <ArrowRight size={12} aria-hidden /></span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
