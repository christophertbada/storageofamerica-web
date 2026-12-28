'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { Facility, Feature } from '../lib/facilities';
import { FEATURE_LABEL, facilityPhotos, STATES, telHref } from '../lib/facilities';

const FILTERS: Feature[] = ['climate', 'driveup', 'parking', 'smart', 'office'];

import Stars from './Stars';

export default function LocationFinder({ facilities, ratings = {} }: { facilities: Facility[]; ratings?: Record<string, { rating: number; count: number }> }) {
  const [state, setState] = useState('IN');
  const [q, setQ] = useState('');
  const [on, setOn] = useState<Feature[]>([]);
  useEffect(() => { const v = new URLSearchParams(window.location.search).get('q'); if (v) setQ(v); }, []);
  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return facilities.filter((f) =>
      (term ? `${f.name} ${f.city} ${f.zip} ${STATES[f.state]}`.toLowerCase().includes(term) : f.state === state) &&
      on.every((x) => f.features.includes(x)));
  }, [facilities, state, q, on]);
  const toggle = (x: Feature) => setOn((o) => (o.includes(x) ? o.filter((y) => y !== x) : [...o, x]));

  return (
    <div className="finder">
      <div className="finder-search">
        <input aria-label="City, ZIP or name" placeholder="City, ZIP or location name" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="chips" role="group" aria-label="Features">
        {FILTERS.map((x) => (
          <button key={x} className="chip" aria-pressed={on.includes(x)} onClick={() => toggle(x)}>{FEATURE_LABEL[x]}</button>
        ))}
      </div>
      {!q && (
        <div className="tabs" role="tablist">
          {Object.entries(STATES).map(([code, name]) => (
            <button key={code} role="tab" aria-selected={state === code} className="tab" onClick={() => setState(code)}>
              {name} · {facilities.filter((f) => f.state === code).length}
            </button>
          ))}
        </div>
      )}
      <div className="card-grid">
        {list.map((f) => (
          <article key={f.slug} className="loc-card loc-card-photo">
            {facilityPhotos(f.slug)[0] && <img src={facilityPhotos(f.slug)[0]} alt={`Storage of America ${f.name}`} loading="lazy" />}
            <div className="loc-body">
            <h3><Link href={`/${f.slug}/`}>{f.name}</Link></h3>
            {ratings[f.slug] && <p className="card-rating"><Stars value={ratings[f.slug].rating} size={14} /> {ratings[f.slug].rating.toFixed(1)} ({ratings[f.slug].count})</p>}
            <p className="muted">{f.street}, {f.city}, {f.state} {f.zip}<br /><a href={telHref(f.phone)}>{f.phone}</a></p>
            <div className="tags">{f.features.map((x) => <span key={x} className="tag">{FEATURE_LABEL[x]}</span>)}</div>
            <div className="loc-foot">
              <span className="muted">Units from <b className="price">$[XX]</b>/mo</span>
              <Link href={`/${f.slug}/`} className="btn btn-primary btn-block">See units and promo rates</Link>
            </div>
            </div>
          </article>
        ))}
        {list.length === 0 && <p className="muted">No locations match. Try clearing a filter.</p>}
      </div>
    </div>
  );
}
