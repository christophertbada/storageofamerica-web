import { NextResponse } from 'next/server';

// First step of checkout: we save the renter's contact info before payment so an unfinished
// rental can be followed up (see docs/abandoned-rental-recovery.md).
// Where it goes: LEAD_WEBHOOK_URL (Klaviyo, HubSpot or another tool that runs the follow-up).
// When the renter finishes, checkout sends a "completed" event to the same place to stop follow-ups.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (v: unknown, n = 120) => (typeof v === 'string' ? v.trim().slice(0, n) : '');

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  const c = (body.contact || {}) as Record<string, unknown>;
  const email = clip(c.email).toLowerCase();
  const phone = clip(c.phone, 30).replace(/[^\d+]/g, '');
  if (!EMAIL.test(email) || phone.replace(/\D/g, '').length < 10 || !clip(c.first)) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 422 });
  }
  const u = (body.unit || {}) as Record<string, unknown>;
  const event = {
    type: 'checkout_started',
    at: new Date().toISOString(),
    facility: clip(body.facility), facilityName: clip(body.facilityName),
    unit: { id: clip(u.id), size: clip(u.size), type: clip(u.type), promo: Number(u.promo) || null },
    mode: body.mode === 'reserve' ? 'reserve' : 'rent',
    plan: clip(body.plan, 20),
    contact: { first: clip(c.first), last: clip(c.last), email, phone, textsOk: c.texts === true },
    page: clip(body.page, 300),
  };

  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    try {
      const r = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(event) });
      if (!r.ok) console.error('lead webhook failed', r.status);
    } catch (e) { console.error('lead webhook error', e); }
  } else {
    // No destination set yet (preview). Log without personal details.
    console.log('checkout_started (no LEAD_WEBHOOK_URL set)', event.facility, event.unit.size, event.mode);
  }
  return NextResponse.json({ ok: true });
}
