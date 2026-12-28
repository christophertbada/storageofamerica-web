import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

export type Post = { slug: string; title: string; seoTitle: string; description: string; published: string; modified?: string; image?: string; html: string; excerpt: string };
const DIR = path.join(process.cwd(), 'content/blog');
const ymd = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v).slice(0, 10));
export const PER_PAGE = 6;

const fixLinks = (md: string) =>
  md
    .replace(/\(\.\.\/images\//g, '(/blog/images/')
    .replace(/\((images\/)/g, '(/blog/images/')
    .replace(/https?:\/\/(www\.)?storageofamerica\.com(?=[\/)"])/g, '');

let cache: Post[] | null = null;
export function getPosts(): Post[] {
  if (cache) return cache;
  cache = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, f), 'utf8'));
      const slug = new URL(data.url).pathname.replace(/^\/blog\/|\/$/g, '');
      // Drop the markdown H1 and lead image: the page template shows them.
      const body = fixLinks(content).replace(/^# .*\n+/, '').replace(/^!\[[^\]]*\]\([^)]*\)\n+/, '');
      const text = body.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/[#*_>\[\]]|\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
      return {
        slug,
        title: data.title,
        seoTitle: data.seo_title || data.title,
        description: data.meta_description || '',
        published: ymd(data.published),
        modified: data.modified ? ymd(data.modified) : undefined,
        image: data.featured_image ? String(data.featured_image).replace('../images/', '/blog/images/') : undefined,
        html: marked.parse(body, { async: false }) as string,
        excerpt: text.slice(0, 180).replace(/\s\S*$/, '') + '…',
      };
    })
    .sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : a.slug.localeCompare(b.slug)));
  return cache;
}
export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);
export const pageCount = () => Math.ceil(getPosts().length / PER_PAGE);
export const postsForPage = (n: number) => getPosts().slice((n - 1) * PER_PAGE, n * PER_PAGE);
export const fmtDate = (d: string) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
