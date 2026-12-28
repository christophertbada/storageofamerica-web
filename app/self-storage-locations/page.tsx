import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import FacilityCards from '../../components/FacilityCards';
import { byState, facilities, stateSlug } from '../../lib/facilities';

export const metadata: Metadata = {
  title: 'Self Storage Locations in IL, IN, MI, MO and OH | Storage of America',
  description: `Find one of ${facilities.length} Storage of America self storage locations across Illinois, Indiana, Michigan, Missouri and Ohio. See promo rates and rent online.`,
  alternates: { canonical: '/self-storage-locations/' },
};

export default function AllLocations() {
  return (
    <>
      <PageHero h1="All Locations" sub={`${facilities.length} self storage locations across five Midwest states. Rent any of them online, any time.`} />
      {byState().map((s) => (
        <section key={s.code} className="section section-tight">
          <div className="wrap">
            <h2><Link href={`/self-storage-locations/${stateSlug(s.code)}/`}>{s.name}</Link> <small className="muted count">{s.list.length} locations</small></h2>
            <FacilityCards list={s.list} />
          </div>
        </section>
      ))}
    </>
  );
}
