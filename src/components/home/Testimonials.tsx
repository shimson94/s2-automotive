"use client";
import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";
import { getSupabase } from "@/lib/supabase";
import { demoTestimonials } from "@/lib/demo";

type T = { id: string; customer_name: string; rating: number; body: string; service?: string | null };

export default function Testimonials() {
  const [items, setItems] = useState<T[]>(demoTestimonials);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    sb.from("testimonials")
      .select("id, customer_name, rating, body, service")
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(6)
      .then(({ data }) => { if (data?.length) setItems(data as T[]); });
  }, []);

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((t) => (
        <figure key={t.id} className="card card-hover flex flex-col p-6">
          <Quote size={20} className="mb-3 text-brand-500" aria-hidden />
          <div className="mb-3 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={15} className={i < t.rating ? "fill-brand-400 text-brand-400" : "text-ink-600"} aria-hidden />
            ))}
          </div>
          <blockquote className="flex-1 text-sm leading-relaxed text-ink-300">“{t.body}”</blockquote>
          <figcaption className="mt-4 border-t border-white/10 pt-3">
            <p className="text-sm font-semibold">{t.customer_name}</p>
            {t.service && <p className="text-xs text-ink-500">{t.service}</p>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
