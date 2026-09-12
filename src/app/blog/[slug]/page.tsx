import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ArrowLeft } from "lucide-react";
import { posts, getPost } from "@/lib/blog";
import ImagePlaceholder from "@/components/ImagePlaceholder";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPost(params.slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const p = getPost(params.slug);
  if (!p) notFound();

  return (
    <article className="container-s2 max-w-3xl py-12 lg:py-16">
      <Link href="/blog" className="mb-6 inline-flex items-center gap-1 text-sm text-ink-400 hover:text-brand-400">
        <ArrowLeft size={14} aria-hidden /> All posts
      </Link>
      <p className="text-xs font-bold uppercase tracking-wider text-brand-400">{p.category}</p>
      <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">{p.title}</h1>
      <p className="mt-3 flex items-center gap-3 text-xs text-ink-500">
        <span>{new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
        <span className="flex items-center gap-1"><Clock size={12} aria-hidden />{p.readMins} min read</span>
      </p>
      <div className="mt-8">
        <ImagePlaceholder label={`Cover image — ${p.category}`} ratio="aspect-[16/9]" />
      </div>
      <div className="prose-s2 mt-8 space-y-5">
        {p.body.map((para, i) => (
          <p key={i} className="leading-relaxed text-ink-300">{para}</p>
        ))}
      </div>
      <div className="card mt-12 flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <p className="font-display font-semibold">Need a hand with this?</p>
          <p className="text-sm text-ink-400">Book in and we'll sort it — fixed quote before we touch anything.</p>
        </div>
        <Link href="/contact" className="btn-primary">Book an appointment</Link>
      </div>
    </article>
  );
}
