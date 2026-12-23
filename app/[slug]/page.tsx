import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Faq from '../../components/Faq';
import UnitPicker from '../../components/UnitPicker';
import { facilities, FEATURE_LABEL, getFacility, STATES, telHref } from '../../lib/facilities';
import { GATE_HOURS } from '../../lib/content';
import { sampleUnits } from '../../lib/units';

export const dynamicParams = false;
export const generateStaticParams = () => facilities.map((f) => ({ slug: f.slug }));

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const f = getFacility((await params).slug);
  if (!f) return {};
  // Title, description and canonical carried over word for word from the current site.
  return { title: f.title, description: f.description, alternates: { canonical: `/${f.slug}/` } };
}

const AMENITIES: Record<string, string> = {
  climate: 'Climate-controlled units', driveup: 'Drive-up access', smart: 'StorageDefender smart units',
  parking: 'Vehicle, boat and RV parking', office: 'Office space',
};

export default async function FacilityPage({ params }: P) {
  const f = getFacility((await params).slug);
  if (!f) notFound();
  const mapQ = encodeURIComponent(`Storage of America ${f.street}, ${f.city}, ${f.state} ${f.zip}`);
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'SelfStorage', name: `Storage of America – ${f.name}`, telephone: f.phone,
    url: `https://storageofamerica.com/${f.slug}/`,
    address: { '@type': 'PostalAddress', streetAddress: f.street, addressLocality: f.city, addressRegion: f.state, postalCode: f.zip, addressCountry: 'US' },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="fac-hero">
        <img src="/images/building-flag.jpg" alt={`Storage of America ${f.name}`} />
        <div className="fac-band">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/#locations">Locations</Link> › {STATES[f.state]} › {f.city}</nav>
            <h1>{f.h1}</h1>
            <p className="fac-sub">{f.name} · {f.street}, {f.city}, {f.state} {f.zip}</p>
            <div className="fac-meta">
              <a href={telHref(f.phone)}>{f.phone}</a>
              <span>Gate access {GATE_HOURS}</span>
              <a href={`https://www.google.com/maps/search/?api=1&query=${mapQ}`} target="_blank" rel="noopener">Get directions</a>
            </div>
            <div className="tags">{f.features.map((x) => <span key={x} className="tag tag-light">{FEATURE_LABEL[x]}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {f.heroH2 && <h2>{f.heroH2}</h2>}
          {f.heroP && <p className="muted">{f.heroP}</p>}
          <UnitPicker units={sampleUnits(f.features)} name={f.name} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <h2>At this location</h2>
          <ul className="amenities">
            {f.features.map((x) => <li key={x}>{AMENITIES[x]}</li>)}
            <li>Electronic gate access</li>
            <li>Fenced, well-lit property with cameras</li>
            <li>Rent and pay online</li>
          </ul>
        </div>
      </section>

      {f.sections.length > 0 && (
        <section className="section">
          <div className="wrap narrow prose">
            {f.sections.map((s) => (
              <div key={s.h}><h2>{s.h}</h2>{s.p.map((p, i) => <p key={i}>{p}</p>)}</div>
            ))}
          </div>
        </section>
      )}

      {f.faqs.length > 0 && (
        <section className="section section-alt">
          <div className="wrap narrow"><h2>Frequently asked questions</h2><Faq items={f.faqs} /></div>
        </section>
      )}
    </>
  );
}
