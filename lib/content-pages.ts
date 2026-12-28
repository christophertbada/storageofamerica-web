import data from '../data/content-pages.json';

export type Block =
  | { t: 'h2' | 'h3' | 'p'; x: string }
  | { t: 'ul' | 'ol'; items: string[] }
  | { t: 'table'; rows: string[][] };
export type ContentPage = { path: string; title: string; description: string; h1: string; blocks: Block[] };

// Copy, titles and descriptions carried over word for word from the old site.
export const contentPages = data as Record<string, ContentPage>;
export const getContentPage = (slug: string) => contentPages[slug];
