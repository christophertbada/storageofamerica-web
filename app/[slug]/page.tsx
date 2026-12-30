import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Faq from '../../components/Faq';
import UnitPicker from '../../components/UnitPicker';
import { facilities, FEATURE_LABEL, facilityPhotos, getFacility, multiCities, slugify, STATES, stateSlug, telHref } from '../../lib/facilities';
import { contentPages, getContentPage } from '../../lib/content-pages';
import Blocks from '../../components/Blocks';
import PageHero from '../../components/PageHero';
import CtaBand from '../../components/CtaBand';
import { COMPANY } from '../../lib/facilities';
import SizeGuide from '../../components/SizeGuide';
import Reviews from '../../components/Reviews';
import Stars from '../../components/Stars';
import { getPlace } from '../../lib/google';
import TrustStrip from '../../components/TrustStrip';
import FacilityCards from '../../components/FacilityCards';
import { GATE_HOURS } from '../../lib/content';
import { sampleUnits } from '../../lib/units';

export const dynamicParams = false;
export const revalidate = 86400; // refresh Google ratings daily
// One top-level route serves both facility pages and the carried-over content pages (About, FAQs, etc.).
export const generateStaticParams = () => [...facilities.map((f) => ({ slug: f.slug })), ...Object.keys(contentPages).map((slug) => ({ slug }))];

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const slug = (await params).slug;
  const c = getContentPage(slug);
  if (c) return { title: c.title, description: c.description || undefined, alternates: { canonical: c.path } };
  const f = getFacility(slug);
  if (!f) return {};
  // Title, description and canonical carried over word for word from the current site.
  return { title: f.title, description: f.description, alternates: { canonical: `/${f.slug}/` } };
}

const AMENITIES: Record<string, string> = {
  climate: 'Climate-controlled units', driveup: 'Drive-up access', smart: 'StorageDefender smart units',
  parking: 'Vehicle, boat and RV parking', office: 'Office space',
};

export default async function Page({ params }: P) {
  const slug = (await params).slug;
  const c = getContentPage(slug);
  if (c) return <ContentPageView slug={slug} />;
  const f = getFacility(slug);
  if (!f) notFound();
  const photos = facilityPhotos(f.slug);
  const place = await getPlace(f);
  const city = multiCities().find((m) => m.state === f.state && m.city === f.city);
  // Two SiteLink locations can share one property and gate (Broadway, Crawfordsville, Trotwood).
  const sibling = facilities.find((x) => x.slug !== f.slug && x.street === f.street && x.city === f.city);
  const nearby = facilities.filter((x) => x.state === f.state && x.slug !== f.slug).sort((a, b) => Number(b.city === f.city) - Number(a.city === f.city)).slice(0, 3);
  const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: f.faqs.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })) };
  const mapQ = encodeURIComponent(`Storage of America ${f.street}, ${f.city}, ${f.state} ${f.zip}`);
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'SelfStorage', name: `Storage of America – ${f.name}`, telephone: f.phone,
    url: `https://storageofamerica.com/${f.slug}/`, image: photos.map((p) => `https://storageofamerica.com${p}`),
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '06:00', closes: '21:00' },
    parentOrganization: { '@type': 'Organization', name: 'Storage of America', url: 'https://storageofamerica.com/' },
    ...(place ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: place.rating, reviewCount: place.count } } : {}),
    address: { '@type': 'PostalAddress', streetAddress: f.street, addressLocality: f.city, addressRegion: f.state, postalCode: f.zip, addressCountry: 'US' },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {f.faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      <section className="fac-hero">
        <img src={photos[0] || '/images/building-flag.jpg'} alt={`Storage of America ${f.name}, ${f.city}`} />
        <div className="fac-band">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/self-storage-locations/">Locations</Link> › <Link href={`/self-storage-locations/${stateSlug(f.state)}/`}>{STATES[f.state]}</Link> › {city ? <Link href={`/self-storage-locations/${stateSlug(f.state)}/${city.slug}/`}>{f.city}</Link> : f.city}</nav>
            <h1>{f.h1}</h1>
            <p className="fac-sub">{f.name} · {f.street}, {f.city}, {f.state} {f.zip}</p>
            {place && <a className="fac-rating" href="#reviews"><Stars value={place.rating} /> <b>{place.rating.toFixed(1)}</b> · {place.count} Google reviews</a>}
            <div className="fac-meta">
              <a href={telHref(f.phone)}>{f.phone}</a>
              <span>Gate access {GATE_HOURS}</span>
              <a href={`https://www.google.com/maps/search/?api=1&query=${mapQ}`} target="_blank" rel="noopener">Get directions</a>
            </div>
            <div className="tags">{f.features.map((x) => <span key={x} className="tag tag-light">{FEATURE_LABEL[x]}</span>)}</div>
          </div>
        </div>
      </section>

      <TrustStrip />
      {sibling && (
        <div className="wrap">
          <p className="sibling-note">Same property and gate as <Link href={`/${sibling.slug}/`}>{sibling.name}</Link>. Each lists its own units, so check both for the size you need.</p>
        </div>
      )}
      <section className="section">
        <div className="wrap">
          {f.heroH2 && <h2>{f.heroH2}</h2>}
          {f.heroP && <p className="muted">{f.heroP}</p>}
          <UnitPicker units={sampleUnits(f.features)} name={f.name} slug={f.slug} />
        </div>
      </section>

      {photos.length > 1 && (
        <section className="section section-tight">
          <div className="wrap">
            <h2>Photos of {f.name}</h2>
            <div className="gallery">{photos.slice(1).map((src, i) => <img key={src} src={src} alt={`Storage of America ${f.name}, photo ${i + 2}`} loading="lazy" />)}</div>
          </div>
        </section>
      )}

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

      {place && place.reviews.length > 0 && <div id="reviews"><Reviews place={place} name={f.name} /></div>}

      <section className="section section-tight">
        <div className="wrap">
          <h2>Not sure what size you need?</h2>
          <SizeGuide compact />
          <p className="muted"><Link href="/storage-unit-size-guide/">See the full size guide</Link> or chat with us and we’ll help you pick.</p>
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

      {nearby.length > 0 && (
        <section className="section">
          <div className="wrap">
            <h2>Other locations near {f.city}</h2>
            <FacilityCards list={nearby} />
          </div>
        </section>
      )}
    </>
  );
}

function ContentPageView({ slug }: { slug: string }) {
  const c = getContentPage(slug)!;
  return (
    <>
      <PageHero h1={c.h1 || c.title.split('|')[0].trim()} />
      <section className="section">
        <div className="wrap narrow prose">
          <Blocks blocks={c.blocks} />
          {slug === 'contact-us' && (
            <div className="contact-grid">
              <div className="option"><h3>Call or text</h3><p><a href={telHref(COMPANY.phone)}>{COMPANY.phone}</a></p><p className="muted">Help 24/7 by chat, call or text.</p></div>
              <div className="option"><h3>Email</h3><p><a href="mailto:info@storageofamerica.com">info@storageofamerica.com</a></p></div>
              <div className="option"><h3>Locations</h3><p>Each location’s address and phone number is on its page.</p><p><Link href="/self-storage-locations/">See all {facilities.length} locations</Link></p></div>
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
