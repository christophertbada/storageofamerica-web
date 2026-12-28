import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CtaBand from '../../../components/CtaBand';
import { fmtDate, getPost, getPosts } from '../../../lib/blog';

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map((p) => ({ post: p.slug }));
type P = { params: Promise<{ post: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getPost((await params).post);
  if (!p) return {};
  return {
    title: p.seoTitle, description: p.description, alternates: { canonical: `/blog/${p.slug}/` },
    openGraph: { type: 'article', title: p.title, images: p.image ? [p.image] : undefined, publishedTime: p.published },
  };
}

export default async function PostPage({ params }: P) {
  const p = getPost((await params).post);
  if (!p) notFound();
  const more = getPosts().filter((x) => x.slug !== p.slug).slice(0, 3);
  const ld = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, datePublished: p.published, dateModified: p.modified || p.published, image: p.image ? `https://storageofamerica.com${p.image}` : undefined, publisher: { '@type': 'Organization', name: 'Storage of America' } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <article>
        <section className="page-hero">
          <div className="wrap narrow">
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/blog/">Blog</Link></nav>
            <h1>{p.title}</h1>
            <p className="lead">{fmtDate(p.published)}</p>
          </div>
        </section>
        <section className="section">
          <div className="wrap narrow prose">
            {p.image && <img className="post-hero" src={p.image} alt="" />}
            <div dangerouslySetInnerHTML={{ __html: p.html }} />
          </div>
        </section>
      </article>
      <section className="section section-alt">
        <div className="wrap">
          <h2>More from the blog</h2>
          <div className="post-grid">{more.map((m) => (
            <article key={m.slug} className="post-card">
              {m.image && <Link href={`/blog/${m.slug}/`}><img src={m.image} alt="" loading="lazy" /></Link>}
              <div className="post-body"><h3><Link href={`/blog/${m.slug}/`}>{m.title}</Link></h3></div>
            </article>))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
