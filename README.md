# StorageofAmerica.com

Storage of America's own website: Next.js on Vercel, built in-house with Claude.

## What's here
- `data/facilities.json`: all 29 facilities, with titles, meta descriptions, H1s, page copy and FAQs carried over word for word from the old site.
- `data/redirects.json`: old URLs (location aliases and retired pages) sent to their current pages with permanent redirects.
- `data/url-inventory.json`: every live URL on the old site, used to check nothing gets dropped.
- `content/blog/`: blog posts in Markdown. `data/content-pages.json`: About, FAQs and the other content pages. `data/facility-photos.json`: each facility's photos (first one is the hero).
- `app/`: pages. `components/`: shared pieces. `lib/`: data helpers, company rules, and (for now) sample unit data.

## Design
Design B (bold red, white and blue), chosen by leadership on Dec 24, 2026. Brand colors and fonts are the tokens at the top of `app/globals.css`.

## Safety
- Previews require a Vercel login for the SoA team and send `noindex`, so search engines never see them.
- Search indexing turns on only when `SITE_LIVE=true` on production (launch day).
- Secrets (SiteLink credentials) live in Vercel environment variables only. Never commit them. See `.env.example` for the names.

## Status
- Done: home page, all 29 facility pages, phone layouts, old-URL redirects, sitemap, robots.
- Next: live SiteLink units and rates, reserve and move-in checkout, content pages, blog, state and city pages, Uniti chat, analytics.
