import redirects from './data/redirects.json' with { type: 'json' };

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The current site's URLs all end in a slash. Keep them exactly that way.
  trailingSlash: true,
  async redirects() {
    return redirects.map((r) => ({ source: r.source, destination: r.destination, permanent: r.permanent !== false }));
  },
  async headers() {
    // Keep every non-production deployment out of search results.
    if (process.env.VERCEL_ENV === 'production' && process.env.SITE_LIVE === 'true') return [];
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
};
export default nextConfig;
