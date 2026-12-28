import Link from 'next/link';
import { type Facility, FEATURE_LABEL, facilityPhotos, telHref } from '../lib/facilities';
export default function FacilityCards({ list }: { list: Facility[] }) {
  return (
    <div className="card-grid">
      {list.map((f) => (
        <article key={f.slug} className="loc-card loc-card-photo">
          {facilityPhotos(f.slug)[0] && <img src={facilityPhotos(f.slug)[0]} alt={`Storage of America ${f.name}`} loading="lazy" />}
          <div className="loc-body">
            <h3><Link href={`/${f.slug}/`}>{f.name}</Link></h3>
            <p className="muted">{f.street}, {f.city}, {f.state} {f.zip}<br /><a href={telHref(f.phone)}>{f.phone}</a></p>
            <div className="tags">{f.features.map((x) => <span key={x} className="tag">{FEATURE_LABEL[x]}</span>)}</div>
            <Link href={`/${f.slug}/`} className="btn btn-primary btn-block">See units and promo rates</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
