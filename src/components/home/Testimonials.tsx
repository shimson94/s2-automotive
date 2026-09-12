import { Star, Quote, ExternalLink } from "lucide-react";
import Link from "next/link";
import { site } from "@/lib/site";
import { getGooglePlaceData, type GoogleReview } from "@/lib/google-places";

function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <figure className="card card-hover flex flex-col p-6">
      <Quote size={20} className="mb-3 text-brand-500" aria-hidden />
      <div className="mb-3 flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={15}
            className={i < review.rating ? "fill-brand-400 text-brand-400" : "text-ink-600"}
            aria-hidden
          />
        ))}
      </div>
      <blockquote className="flex-1 text-sm leading-relaxed text-ink-300">
        &ldquo;{review.text}&rdquo;
      </blockquote>
      <figcaption className="mt-4 border-t border-white/10 pt-3">
        <p className="text-sm font-semibold">{review.author_name}</p>
        <p className="text-xs text-ink-500">{review.relative_time_description} · Google review</p>
      </figcaption>
    </figure>
  );
}

function ReviewsCTA({ rating }: { rating: number }) {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div className="flex gap-1" aria-label={`${rating} out of 5 stars on Google`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={28}
            className={i < Math.round(rating) ? "fill-brand-400 text-brand-400" : "text-ink-600"}
            aria-hidden
          />
        ))}
      </div>
      <p className="font-display text-4xl font-bold">
        {rating}<span className="text-2xl text-ink-400"> / 5</span>
      </p>
      <p className="max-w-md text-ink-400">
        Rated {rating} stars on Google by our customers. Read what people say about our work.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
          Read our Google reviews <ExternalLink size={16} aria-hidden />
        </Link>
        <Link href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
          Leave us a review <ExternalLink size={16} aria-hidden />
        </Link>
      </div>
    </div>
  );
}

export default async function Testimonials() {
  const { reviews } = await getGooglePlaceData();
  const fallbackRating = site.googleRating;

  if (!reviews.length) {
    return <ReviewsCTA rating={fallbackRating} />;
  }

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r, i) => (
          <ReviewCard key={i} review={r} />
        ))}
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
          See all reviews on Google <ExternalLink size={14} aria-hidden />
        </Link>
        <Link href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
          Leave us a review <ExternalLink size={14} aria-hidden />
        </Link>
      </div>
    </div>
  );
}
