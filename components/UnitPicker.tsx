'use client';
import { useMemo, useState } from 'react';
import type { Unit } from '../lib/units';
import { DISCOUNT_GROUPS, PROTECTION } from '../lib/content';
import { fitsFor } from '../lib/sizes';

type Plan = (typeof PROTECTION)[number]['id'] | 'own';
const SIZES = [
  { id: 'all', label: 'All sizes', test: () => true },
  { id: 's', label: 'Small', test: (u: Unit) => u.w * u.l <= 50 },
  { id: 'm', label: 'Medium', test: (u: Unit) => u.w * u.l > 50 && u.w * u.l <= 150 },
  { id: 'l', label: 'Large', test: (u: Unit) => u.w * u.l > 150 },
];

export default function UnitPicker({ units, name }: { units: Unit[]; name: string }) {
  const [size, setSize] = useState('all');
  const [sel, setSel] = useState<string | null>(units[0]?.id ?? null);
  const [plan, setPlan] = useState<Plan>('basic');
  const [mode, setMode] = useState<'reserve' | 'rent'>('rent');
  const list = useMemo(() => units.filter(SIZES.find((s) => s.id === size)!.test), [units, size]);
  const unit = units.find((u) => u.id === sel);
  const planPrice = plan === 'own' ? 0 : PROTECTION.find((p) => p.id === plan)!.price;

  return (
    <div className="units-layout">
      <div>
        <p className="sample-note">Sample units and prices. Live availability and promo rates will come from SiteLink.</p>
        <div className="chips">
          {SIZES.map((s) => <button key={s.id} className="chip" aria-pressed={size === s.id} onClick={() => setSize(s.id)}>{s.label}</button>)}
        </div>
        <ul className="unit-list">
          {list.map((u) => (
            <li key={u.id} className={'unit-row' + (u.id === sel ? ' on' : '')}>
              <div className="unit-size">{u.size}</div>
              <div className="unit-info"><b>{u.type}</b><span className="muted">{u.floor} · Fits {fitsFor(u.w, u.l).toLowerCase()}</span>{u.left <= 2 && <span className="left">Only {u.left} left</span>}</div>
              <div className="unit-price"><small>Promo rate <s>${u.standard}</s></small><b>${u.promo}/mo</b></div>
              <button className="btn btn-primary" onClick={() => { setSel(u.id); if (window.innerWidth < 900) document.getElementById('checkout')?.scrollIntoView({ behavior: 'smooth' }); }}>{u.id === sel ? 'Selected' : 'Select'}</button>
            </li>
          ))}
        </ul>
      </div>
      <aside className="checkout" id="checkout" aria-label="Your unit">
        <h3>Your unit at {name}</h3>
        {unit ? (
          <>
            <p className="checkout-unit"><b>{unit.size} {unit.type}</b> · ${unit.promo}/mo promo rate</p>
            <div className="seg" role="group" aria-label="Reserve or rent">
              <button aria-pressed={mode === 'reserve'} onClick={() => setMode('reserve')}>Reserve free</button>
              <button aria-pressed={mode === 'rent'} onClick={() => setMode('rent')}>Rent now</button>
            </div>
            <p className="label">Protection (required)</p>
            <div className="plans">
              {PROTECTION.map((p) => (
                <button key={p.id} className={'pl' + (plan === p.id ? ' on' : '')} onClick={() => setPlan(p.id)}>
                  <b>{p.name}</b><span>${p.price}/mo · ${p.coverage.toLocaleString()} coverage</span>
                </button>
              ))}
              <button className={'pl' + (plan === 'own' ? ' on' : '')} onClick={() => setPlan('own')}>
                <b>My own insurance</b><span>Upload proof of coverage</span>
              </button>
            </div>
            <label className="label" htmlFor="disc">Discount (proof required)</label>
            <select id="disc" defaultValue="">
              <option value="">None</option>
              {DISCOUNT_GROUPS.map((g) => <option key={g}>{g} · 10% off</option>)}
            </select>
            <dl className="totals">
              <div><dt>First month</dt><dd>${unit.promo}</dd></div>
              <div><dt>Protection</dt><dd>${planPrice}</dd></div>
              <div><dt>Fees, if any</dt><dd>[$0]</dd></div>
              <div className="total"><dt>{mode === 'rent' ? 'Due today' : 'Due at move-in'}</dt><dd>${unit.promo + planPrice}</dd></div>
            </dl>
            <button className="btn btn-primary btn-block btn-lg" disabled title="Checkout connects to SiteLink in the next phase">
              {mode === 'rent' ? 'Continue to rent' : 'Reserve free'}
            </button>
            <ul className="assure">
              <li>No deposit. Month to month.</li>
              <li>Move out any time with 3 days notice.</li>
              <li>Price shown is the price you pay.</li>
            </ul>
            <p className="fine">{mode === 'rent' ? 'Card or bank account. Autopay included. Gate code when you’re done.' : 'Holds your unit up to 30 days. Nothing to pay today.'}</p>
          </>
        ) : <p className="muted">Pick a unit to see your total.</p>}
      </aside>
      {unit && (
        <div className="rent-bar" role="region" aria-label="Selected unit">
          <div><b>{unit.size} · ${unit.promo}/mo</b><small>{unit.type} · promo rate</small></div>
          <a href="#checkout" className="btn btn-primary">{mode === 'rent' ? 'Rent now' : 'Reserve free'}</a>
        </div>
      )}
    </div>
  );
}
