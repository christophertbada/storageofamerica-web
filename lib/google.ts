import type { Facility } from './facilities';
import placeIds from '../data/google-place-ids.json';

// Google ratings and reviews via the Places API (New). Refreshed at most once a day.
// Needs GOOGLE_PLACES_API_KEY. Without it, ratings and reviews are simply hidden.
// Google's terms: show reviews with the author's name and Google attribution, and don't store them long-term
// (the daily refresh handles that). Place IDs may be stored, so pin them in data/google-place-ids.json once confirmed.

export type Review = { author: string; authorUrl?: string; photo?: string; rating: number; text: string; when: string };
export type PlaceInfo = { rating: number; count: number; url: string; reviews: Review[] };

const KEY = process.env.GOOGLE_PLACES_API_KEY;
const FIELDS = 'id,formattedAddress,rating,userRatingCount,googleMapsUri,reviews';
const IDS = placeIds as Record<string, string>;
const DAY = 86400;

type Raw = {
  id?: string; formattedAddress?: string; rating?: number; userRatingCount?: number; googleMapsUri?: string;
  reviews?: { rating: number; relativePublishTimeDescription: string; text?: { text: string }; authorAttribution?: { displayName: string; uri?: string; photoUri?: string } }[];
};

const shape = (p: Raw): PlaceInfo | null =>
  p && p.rating
    ? {
        rating: p.rating, count: p.userRatingCount || 0, url: p.googleMapsUri || '',
        reviews: (p.reviews || []).filter((r) => r.text?.text).map((r) => ({
          author: r.authorAttribution?.displayName || 'Google user', authorUrl: r.authorAttribution?.uri, photo: r.authorAttribution?.photoUri,
          rating: r.rating, text: r.text!.text, when: r.relativePublishTimeDescription,
        })),
      }
    : null;

export async function getPlace(f: Facility): Promise<PlaceInfo | null> {
  if (!KEY) return null;
  const headers = { 'X-Goog-Api-Key': KEY, 'X-Goog-FieldMask': FIELDS };
  try {
    const id = IDS[f.slug];
    if (id) {
      const r = await fetch(`https://places.googleapis.com/v1/places/${id}`, { headers, next: { revalidate: DAY } });
      return r.ok ? shape(await r.json()) : null;
    }
    const r = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST', headers: { ...headers, 'Content-Type': 'application/json', 'X-Goog-FieldMask': FIELDS.split(',').map((x) => 'places.' + x).join(',') },
      body: JSON.stringify({ textQuery: `Storage of America ${f.street}, ${f.city}, ${f.state} ${f.zip}`, maxResultCount: 1 }),
      next: { revalidate: DAY },
    });
    if (!r.ok) return null;
    const p: Raw | undefined = (await r.json()).places?.[0];
    // Only trust a match at the right street number, so we never show another business's reviews.
    if (!p || !p.formattedAddress?.startsWith(f.street.split(' ')[0] + ' ')) return null;
    return shape(p);
  } catch {
    return null;
  }
}

export async function getAllRatings(list: Facility[]) {
  const entries = await Promise.all(list.map(async (f) => [f.slug, await getPlace(f)] as const));
  const map: Record<string, { rating: number; count: number }> = {};
  let sum = 0, n = 0;
  for (const [slug, p] of entries) if (p) { map[slug] = { rating: p.rating, count: p.count }; sum += p.rating * p.count; n += p.count; }
  return { map, overall: n ? { rating: Math.round((sum / n) * 10) / 10, count: n } : null };
}
