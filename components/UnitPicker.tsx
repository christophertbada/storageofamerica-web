'use client';
import { useMemo, useState } from 'react';
import type { Unit } from '../lib/units';
import { DISCOUNT_GROUPS, PROTECTION, PROTECTION_GRACE_DAYS } from '../lib/content';
import { fitsFor } from '../lib/sizes';
import UnitArt from './UnitArt';

type Plan = (typeof PROTECTION)[number]['id'] | 'own' | 'later';
const SIZES = [
  { id: 'all', label: 'All sizes', test: () => true },
  { id: 's', label: 'Small', test: (u: Unit) => u.w * u.l <= 50 },
  { id: 'm', label: 'Medium', test: (u: Unit) => u.w * u.l > 50 && u.w * u.l <= 150 },
  { id: 'l', label: 'Large', test: (u: Unit) => u.w * u.l > 150 },
];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function UnitPicker({ units, name, slug }: { units: Unit[]; name: string; slug: string }) {
  const [size, setSize] = useState('all');
  const [sel, setSel] = useState<string | null>(units[0]?.id ?? null);
  const [plan, setPlan] = useState<Plan>('later');
  const [mode, setMode] = useState<'reserve' | 'rent'>('rent');
  const [contact, setContact] = useState({ first: '', last: '', email: '', phone: '', texts: false });
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const list = useMemo(() => units.filter(SIZES.find((s) => s.id === size)!.test), [units, size]);
  const unit = units.find((u) => u.id === sel);
  const planObj = PROTECTION.find((p) => p.id === plan);
  const planPrice = planObj ? planObj.price : 0;
  const digits = contact.phone.replace(/\D/g, '');
  const ready = contact.first.trim() && EMAIL.test(contact.email) && digits.length >= 10;

  // Step 1 of checkout: save contact info first, so an unfinished rental can be followed up.
  async function start() {
    if (!unit || !ready) return;
    setStatus('saving');
    try {
      const r = await fetch('/api/checkout-start/', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ facility: slug, facilityName: name, unit: { id: unit.id, size: unit.size, type: unit.type, promo: unit.promo }, mode, plan, contact, page: location.href }),
      });
      setStatus(r.ok ? 'saved' : 'error');
    } catch { setStatus('error'); }
  }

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
              <div className="unit-size"><UnitArt w={u.w} l={u.l} label={false} className="unit-thumb" /><span>{u.size}</span></div>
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
            <UnitArt w={unit.w} l={unit.l} className="checkout-art" />
            <p className="checkout-unit"><b>{unit.size} {unit.type}</b> · ${unit.promo}/mo promo rate</p>
            <div className="seg" role="group" aria-label="Reserve or rent">
              <button aria-pressed={mode === 'reserve'} onClick={() => setMode('reserve')}>Reserve free</button>
              <button aria-pressed={mode === 'rent'} onClick={() => setMode('rent')}>Rent now</button>
            </div>

            <p className="label">Protect your belongings</p>
            <div className="plans">
              <button className={'pl' + (plan === 'later' ? ' on' : '')} onClick={() => setPlan('later')}>
                <b>Decide later</b><span>Add a plan or proof of insurance within {PROTECTION_GRACE_DAYS} days</span>
              </button>
              {PROTECTION.map((p) => (
                <button key={p.id} className={'pl' + (plan === p.id ? ' on' : '')} onClick={() => setPlan(p.id)}>
                  <b>{p.name}</b><span>${p.price}/mo · ${p.coverage.toLocaleString()} coverage</span>
                </button>
              ))}
              <button className={'pl' + (plan === 'own' ? ' on' : '')} onClick={() => setPlan('own')}>
                <b>I have my own insurance</b><span>Upload proof any time in the next {PROTECTION_GRACE_DAYS} days</span>
              </button>
            </div>
            {(plan === 'later' || plan === 'own') && (
              <p className="fine">Every unit needs coverage. If we don’t have your plan choice or proof of insurance within {PROTECTION_GRACE_DAYS} days, you’ll be enrolled in Basic ($10/mo).</p>
            )}

            <label className="label" htmlFor="disc">Discount (proof required)</label>
            <select id="disc" defaultValue="">
              <option value="">None</option>
              {DISCOUNT_GROUPS.map((g) => <option key={g}>{g} · 10% off</option>)}
            </select>

            <dl className="totals">
              <div><dt>First month</dt><dd>${unit.promo}</dd></div>
              {planObj && <div><dt>{planObj.name} protection</dt><dd>${planPrice}</dd></div>}
              <div><dt>Fees, if any</dt><dd>[$0]</dd></div>
              <div className="total"><dt>{mode === 'rent' ? 'Due today' : 'Due at move-in'}</dt><dd>${unit.promo + planPrice}</dd></div>
            </dl>

            {status === 'saved' ? (
              <div className="saved-note">
                <b>Thanks, {contact.first}. Your {unit.size} is next.</b>
                <p>Next: {mode === 'rent' ? 'pay and e-sign, then upload your ID to get your gate code.' : 'confirm your move-in date. Nothing to pay today.'}</p>
                <p className="fine">Preview only: payment and lease signing connect to SiteLink in the next phase.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); start(); }} className="contact-form">
                <p className="label">Your contact info</p>
                <div className="row2">
                  <input aria-label="First name" placeholder="First name" autoComplete="given-name" value={contact.first} onChange={(e) => setContact({ ...contact, first: e.target.value })} />
                  <input aria-label="Last name" placeholder="Last name" autoComplete="family-name" value={contact.last} onChange={(e) => setContact({ ...contact, last: e.target.value })} />
                </div>
                <input aria-label="Email" type="email" placeholder="Email" autoComplete="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
                <input aria-label="Mobile phone" type="tel" placeholder="Mobile phone" autoComplete="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
                <label className="check"><input type="checkbox" checked={contact.texts} onChange={(e) => setContact({ ...contact, texts: e.target.checked })} /> Text me about my rental. Msg and data rates may apply. Reply STOP to opt out.</label>
                <button className="btn btn-primary btn-block btn-lg" disabled={!ready || status === 'saving'}>
                  {status === 'saving' ? 'Saving…' : mode === 'rent' ? 'Continue to rent' : 'Reserve free'}
                </button>
                {status === 'error' && <p className="fine err">Something went wrong. Please try again, or chat with us.</p>}
              </form>
            )}
            <ul className="assure">
              <li>No deposit. Month to month.</li>
              <li>Move out any time with 3 days notice.</li>
              <li>Price shown is the price you pay.</li>
            </ul>
            <p className="fine">{mode === 'rent' ? 'Card or bank account. Autopay included. Upload your ID after you pay to get your gate code.' : 'Holds your unit up to 30 days. Nothing to pay today.'}</p>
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
