import type { Metadata } from 'next';
import Link from 'next/link';
import LocationFinder from '../components/LocationFinder';
import Faq from '../components/Faq';
import HeroSearch from '../components/HeroSearch';
import SizeGuide from '../components/SizeGuide';
import { facilities, FEATURE_LABEL, type Feature } from '../lib/facilities';
import { COMPANY_FAQS, DISCOUNT_GROUPS, STEPS } from '../lib/content';
import home from '../data/home.json';
import { getAllRatings } from '../lib/google';
import Stars from '../components/Stars';

export const revalidate = 86400;

export const metadata: Metadata = { title: home.title, description: home.description, alternates: { canonical: '/' } };

const types: { f: Feature; d: string }[] = [
  { f: 'climate', d: 'Steady temperatures for furniture, electronics, documents and keepsakes.' },
  { f: 'driveup', d: 'Pull right up to your door. Best for moves and bulky items.' },
  { f: 'parking', d: 'Outdoor spaces for cars, boats, trailers and RVs.' },
  { f: 'smart', d: 'StorageDefender units you can monitor from your phone.' },
  { f: 'office', d: 'Small office space at select locations.' },
];

export default async function Home() {
  const ratings = await getAllRatings(facilities);
  const count = (f: Feature) => facilities.filter((x) => x.features.includes(f)).length;
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            {ratings.overall && <p className="rating"><Stars value={ratings.overall.rating} /> <b>{ratings.overall.rating.toFixed(1)}</b> from {ratings.overall.count.toLocaleString()} Google reviews</p>}
            <h1>{home.h1}</h1>
            <p className="lead">{facilities.length} locations across Illinois, Indiana, Michigan, Missouri and Ohio. See live prices, reserve free, or rent online in about 5 minutes.</p>
            <HeroSearch />
            <p className="hero-links"><Link href="#locations">Browse all {facilities.length} locations</Link> · <a href="#how">How renting works</a></p>
          </div>
          <img className="hero-img" src="/images/building-flag.jpg" alt="Storage of America building with the American flag" />
        </div>
      </section>

      <section className="band">
        <div className="wrap band-row">
          <span className="badge">Promo rates online</span>
          <span>[This month’s special]</span>
          <span>Reserve free. No credit card needed.</span>
          <span>Month to month. No long-term lease.</span>
        </div>
      </section>

      <section id="how" className="section">
        <div className="wrap">
          <h2>Rent online in about 5 minutes</h2>
          <ol className="steps">
            {STEPS.map((s, i) => <li key={s.t}><span className="step-n">{i + 1}</span><b>{s.t}</b><p>{s.d}</p></li>)}
          </ol>
          <div className="two-up">
            <div className="option"><h3>Reserve free</h3><p>Hold a unit up to 30 days ahead. Nothing to pay until the day you move in.</p><small>Best if you’re planning ahead</small></div>
            <div className="option option-strong"><h3>Rent now</h3><p>The unit is yours today. Pay your first month by card or bank account, sign your lease online and get your gate code.</p><small>Best if you’re moving today</small></div>
          </div>
        </div>
      </section>

      <section id="locations" className="section section-alt">
        <div className="wrap">
          <h2>Find your location</h2>
          <p className="muted">{facilities.length} facilities. Rent any of them online, any time.</p>
          <LocationFinder facilities={facilities} ratings={ratings.map} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Storage for whatever you’re keeping</h2>
          <div className="type-grid">
            {types.map((t) => (
              <div key={t.f} className="type-card"><h3>{FEATURE_LABEL[t.f]}</h3><p>{t.d}</p><small>{count(t.f)} locations</small></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <h2>What size do you need?</h2>
          <SizeGuide compact />
          <p className="muted"><Link href="/storage-unit-size-guide/">See what fits in each size</Link></p>
        </div>
      </section>

      <section id="ways-to-save" className="section section-dark">
        <div className="wrap two-up">
          <div>
            <h2>Ways to save</h2>
            <p><b>10% off</b> for {DISCOUNT_GROUPS.join(', ').toLowerCase()}. Proof of eligibility required.</p>
          </div>
          <div>
            <h2>Refer a friend</h2>
            <p>Get a <b>$100 credit</b> when someone you refer rents with us.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <h2>Questions, answered</h2>
          <Faq items={COMPANY_FAQS} />
          <div className="help-box">
            <b>Help 24/7 by chat, call or text.</b> [Agent name], our AI assistant, can answer questions, take payments and share gate codes. A person is always available when you need one.
          </div>
        </div>
      </section>
    </>
  );
}
