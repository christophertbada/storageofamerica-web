import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots {
  const live = process.env.VERCEL_ENV === 'production' && process.env.SITE_LIVE === 'true';
  return live
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: 'https://storageofamerica.com/sitemap.xml' }
    : { rules: { userAgent: '*', disallow: '/' } };
}
