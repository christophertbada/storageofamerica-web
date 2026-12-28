import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHero from '../../../../components/PageHero';
import FacilityCards from '../../../../components/FacilityCards';
import CtaBand from '../../../../components/CtaBand';
import { multiCities, STATES, stateSlug } from '../../../../lib/facilities';

export const dynamicParams = false;
export const generateStaticParams = () => multiCities().map((c) => ({ state: stateSlug(c.state), city: c.slug }));
type P = { params: Promise<{ state: string; city: string }> };
const find = async (params: P['params']) => { const p = await params; return multiCities().find((c) => stateSlug(c.state) === p.state && c.slug === p.city); };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = await find(params);
  if (!c) return {};
  return {
    title: `Self Storage Units in ${c.city}, ${c.state} | Storage of America`,
    description: `${c.list.length} Storage of America locations in ${c.city}, ${STATES[c.state]}. Compare features, see promo rates and rent online in minutes.`,
    alternates: { canonical: `/self-storage-locations/${stateSlug(c.state)}/${c.slug}/` },
  };
}

export default async function CityPage({ params }: P) {
  const c = await find(params);
  if (!c) notFound();
  return (
    <>
      <PageHero
        h1={`Self Storage in ${c.city}, ${c.state}`}
        sub={`${c.list.length} Storage of America locations in ${c.city}.`}
        crumbs={[{ href: '/self-storage-locations/', label: 'Locations' }, { href: `/self-storage-locations/${stateSlug(c.state)}/`, label: STATES[c.state] }, { label: c.city }]}
      />
      <section className="section"><div className="wrap"><FacilityCards list={c.list} /></div></section>
      <CtaBand />
    </>
  );
}
