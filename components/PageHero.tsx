import Link from 'next/link';
export default function PageHero({ h1, sub, crumbs }: { h1: string; sub?: string; crumbs?: { href?: string; label: string }[] }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        {crumbs && (
          <nav className="crumbs" aria-label="Breadcrumb">
            {crumbs.map((c, i) => <span key={i}>{i > 0 && ' › '}{c.href ? <Link href={c.href}>{c.label}</Link> : c.label}</span>)}
          </nav>
        )}
        <h1>{h1}</h1>
        {sub && <p className="lead">{sub}</p>}
      </div>
    </section>
  );
}
