import Link from 'next/link';
import { byState, COMPANY, stateSlug, telHref } from '../lib/facilities';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <img src="/images/logo.png" alt="Storage of America" width={150} height={50} className="footer-logo" />
          <p>Family-owned self storage across the Midwest. Rent online in about 5 minutes. Help 24/7 by chat, call or text.</p>
          <p><a href={telHref(COMPANY.phone)}>{COMPANY.phone}</a></p>
        </div>
        <div>
          <h4>Storage</h4>
          <ul>
            <li><Link href="/climate-controlled-storage/">Climate-controlled</Link></li>
            <li><Link href="/vehicle-and-rv-storage/">Vehicle and RV</Link></li>
            <li><Link href="/boat-storage/">Boat storage</Link></li>
            <li><Link href="/business-storage/">Business storage</Link></li>
            <li><Link href="/residential-storage/">Residential storage</Link></li>
            <li><Link href="/student-storage/">Student storage</Link></li>
          </ul>
          <h4 className="mt">Help</h4>
          <ul>
            <li><Link href="/storage-unit-size-guide/">Size guide</Link></li>
            <li><Link href="/storage-faqs/">Storage FAQs</Link></li>
            <li><Link href="/packing-and-storage-tips/">Packing tips</Link></li>
            <li><Link href="/tenant-protection-plan/">Tenant Protection Plan</Link></li>
            <li><Link href="/safety-features/">Safety features</Link></li>
            <li><Link href="/soa-referral-club/">Referral Club</Link></li>
            <li><Link href="/about-us/">About us</Link></li>
            <li><Link href="/contact-us/">Contact us</Link></li>
            <li><Link href="/blog/">Blog</Link></li>
          </ul>
        </div>
        {byState().map((s) => (
          <div key={s.code}>
            <h4><Link href={`/self-storage-locations/${stateSlug(s.code)}/`}>{s.name}</Link></h4>
            <ul>{s.list.map((f) => <li key={f.slug}><Link href={`/${f.slug}/`}>{f.name}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="copyright">
        <div className="wrap">© {new Date().getFullYear()} Storage of America · <Link href="/privacy-policy/">Privacy</Link> · <Link href="/terms/">Terms</Link></div>
      </div>
    </footer>
  );
}
