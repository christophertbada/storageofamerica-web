import Link from 'next/link';
export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="wrap cta-row">
        <div><h2>Find a unit right for you today</h2><p>See live sizes and promo rates. Reserve free or rent online in about 5 minutes.</p></div>
        <Link href="/self-storage-locations/" className="btn btn-light btn-lg">Find a location</Link>
      </div>
    </section>
  );
}
