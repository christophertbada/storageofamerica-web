import Link from 'next/link';
import { fmtDate, pageCount, postsForPage } from '../lib/blog';

export default function PostList({ page }: { page: number }) {
  const posts = postsForPage(page);
  const total = pageCount();
  const href = (n: number) => (n === 1 ? '/blog/' : `/blog/page/${n}/`);
  return (
    <section className="section">
      <div className="wrap">
        <div className="post-grid">
          {posts.map((p) => (
            <article key={p.slug} className="post-card">
              {p.image && <Link href={`/blog/${p.slug}/`}><img src={p.image} alt="" loading="lazy" /></Link>}
              <div className="post-body">
                <small className="muted">{fmtDate(p.published)}</small>
                <h3><Link href={`/blog/${p.slug}/`}>{p.title}</Link></h3>
                <p className="muted">{p.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
        <nav className="pager" aria-label="Blog pages">
          {Array.from({ length: total }, (_, i) => i + 1).map((n) =>
            n === page ? <span key={n} aria-current="page">{n}</span> : <Link key={n} href={href(n)}>{n}</Link>)}
        </nav>
      </div>
    </section>
  );
}
