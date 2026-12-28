// Checks that every URL from the old site still loads (directly or through one or two redirects).
// Usage: npm run check-urls -- http://localhost:3000
import fs from 'node:fs';
const base = process.argv[2] || 'http://localhost:3000';
const inv = JSON.parse(fs.readFileSync(new URL('../data/url-inventory.json', import.meta.url)));
const redirects = JSON.parse(fs.readFileSync(new URL('../data/redirects.json', import.meta.url)));
const paths = [...new Set([...inv.map((p) => p.path), ...redirects.filter((r) => !r.source.includes(':')).map((r) => r.source)])];
let fail = 0;
for (const p of paths) {
  let url = base + p, hops = 0, res;
  while (hops < 4) {
    res = await fetch(url, { redirect: 'manual' });
    if (res.status >= 300 && res.status < 400) { url = new URL(res.headers.get('location'), url).href; hops++; continue; }
    break;
  }
  if (res.status !== 200) { fail++; console.log('FAIL', res.status, p); }
}
console.log(`${paths.length - fail} of ${paths.length} old URLs load.`);
process.exit(fail ? 1 : 0);
