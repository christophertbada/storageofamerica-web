import type { MetadataRoute } from 'next';
import { facilities } from '../lib/facilities';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://storageofamerica.com';
  return [{ url: `${base}/` }, ...facilities.map((f) => ({ url: `${base}/${f.slug}/` }))];
}
