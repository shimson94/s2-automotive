import { cache } from "react";

export type GoogleReview = {
  author_name: string;
  rating: number;
  text: string;
  relative_time_description: string;
};

export type PlaceData = {
  rating: number | null;
  reviews: GoogleReview[];
};

/** Fetches S2 Automotive place data from Google Places API.
 *  Uses React cache() so multiple server components in the same
 *  request share one fetch — no duplicate API calls. */
export const getGooglePlaceData = cache(async (): Promise<PlaceData> => {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return { rating: null, reviews: [] };

  try {
    // Step 1: resolve the Place ID (cached 24 h)
    const findRes = await fetch(
      `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=S2+Automotive+Birmingham&inputtype=textquery&locationbias=circle:500@52.4577457,-1.8750624&fields=place_id&key=${key}`,
      { next: { revalidate: 86400 } }
    );
    const findData = await findRes.json();
    const placeId: string | undefined = findData.candidates?.[0]?.place_id;
    if (!placeId) return { rating: null, reviews: [] };

    // Step 2: fetch rating + reviews (cached 1 h)
    const detailRes = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=rating,reviews&key=${key}&language=en&reviews_sort=newest`,
      { next: { revalidate: 3600 } }
    );
    const detailData = await detailRes.json();
    const reviews: GoogleReview[] = (detailData.result?.reviews ?? [])
      .sort((a: GoogleReview, b: GoogleReview) => b.rating - a.rating);

    return {
      rating: detailData.result?.rating ?? null,
      reviews,
    };
  } catch {
    return { rating: null, reviews: [] };
  }
});
