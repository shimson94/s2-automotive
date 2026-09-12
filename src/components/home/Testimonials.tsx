"use client";
import { Star, ExternalLink } from "lucide-react";
import Link from "next/link";
import { site } from "@/lib/site";

export default function Testimonials() {
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <div className="flex gap-1" aria-label={`${site.googleRating} out of 5 stars on Google`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={28}
            className={i < Math.round(site.googleRating) ? "fill-brand-400 text-brand-400" : "text-ink-600"}
            aria-hidden
          />
        ))}
      </div>
      <p className="font-display text-4xl font-bold">
        {site.googleRating}<span className="text-2xl text-ink-400"> / 5</span>
      </p>
      <p className="max-w-md text-ink-400">
        Rated {site.googleRating} stars on Google by our customers in Birmingham. Read what people say about our work.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href={site.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          Read our Google reviews <ExternalLink size={16} aria-hidden />
        </Link>
        <Link
          href={site.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          Leave us a review <ExternalLink size={16} aria-hidden />
        </Link>
      </div>
      <p className="text-xs text-ink-500">
        Reviews are verified via Google Business Profile.
      </p>
    </div>
  );
}
