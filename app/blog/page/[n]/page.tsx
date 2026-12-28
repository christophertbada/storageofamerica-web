import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHero from '../../../../components/PageHero';
import PostList from '../../../../components/PostList';
import { pageCount } from '../../../../lib/blog';

export const dynamicParams = false;
export const generateStaticParams = () => Array.from({ length: pageCount() - 1 }, (_, i) => ({ n: String(i + 2) }));
type P = { params: Promise<{ n: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const n = (await params).n;
  return { title: `Blog | Storage Of America | Page ${n}`, alternates: { canonical: `/blog/page/${n}/` } };
}
export default async function BlogPage({ params }: P) {
  const n = Number((await params).n);
  if (!(n >= 2 && n <= pageCount())) notFound();
  return (<><PageHero h1="Blog" sub={`Page ${n}`} /><PostList page={n} /></>);
}
