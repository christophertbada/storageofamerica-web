import type { MetadataRoute } from 'next';
import { facilities, multiCities, STATES, stateSlug } from '../lib/facilities';
import { contentPages } from '../lib/content-pages';
import { getPosts, pageCount } from '../lib/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const b = 'https://storageofamerica.com';
  return [
    { url: `${b}/` },
    { url: `${b}/self-storage-locations/` },
    { url: `${b}/storage-unit-size-guide/` },
    ...Object.keys(STATES).map((c) => ({ url: `${b}/self-storage-locations/${stateSlug(c)}/` })),
    ...multiCities().map((c) => ({ url: `${b}/self-storage-locations/${stateSlug(c.state)}/${c.slug}/` })),
    ...facilities.map((f) => ({ url: `${b}/${f.slug}/` })),
    ...Object.values(contentPages).map((c) => ({ url: `${b}${c.path}` })),
    { url: `${b}/blog/` },
    ...Array.from({ length: pageCount() - 1 }, (_, i) => ({ url: `${b}/blog/page/${i + 2}/` })),
    ...getPosts().map((p) => ({ url: `${b}/blog/${p.slug}/`, lastModified: p.modified || p.published })),
  ];
}
