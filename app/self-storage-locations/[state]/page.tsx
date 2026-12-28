import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '../../../components/PageHero';
import FacilityCards from '../../../components/FacilityCards';
import CtaBand from '../../../components/CtaBand';
import { facilities, multiCities, STATES, stateFromSlug, stateSlug } from '../../../lib/facilities';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(STATES).map((c) => ({ state: stateSlug(c) }));
type P = { params: Promise<{ state: string }> };

const cityList = (code: string) => [...new Set(facilities.filter((f) => f.state === code).map((f) => f.city))].sort();

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const code = stateFromSlug((await params).state);
  if (!code) return {};
  const n = facilities.filter((f) => f.state === code).length;
  return {
    title: `Self Storage Units in ${STATES[code]} | Storage of America`,
    description: `${n} Storage of America self storage locations in ${STATES[code]}: ${cityList(code).join(', ')}. See promo rates, reserve free, or rent online.`,
    alternates: { canonical: `/self-storage-locations/${stateSlug(code)}/` },
  };
}

export default async function StatePage({ params }: P) {
  const code = stateFromSlug((await params).state);
  if (!code) notFound();
  const list = facilities.filter((f) => f.state === code);
  const cities = multiCities().filter((c) => c.state === code);
  return (
    <>
      <PageHero
        h1={`Self Storage in ${STATES[code]}`}
        sub={`${list.length} locations in ${cityList(code).join(', ')}.`}
        crumbs={[{ href: '/self-storage-locations/', label: 'Locations' }, { label: STATES[code] }]}
      />
      <section className="section">
        <div className="wrap">
          {cities.length > 0 && (
            <p className="chips">{cities.map((c) => <Link key={c.slug} className="chip" href={`/self-storage-locations/${stateSlug(code)}/${c.slug}/`}>{c.city} · {c.list.length}</Link>)}</p>
          )}
          <FacilityCards list={list} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
