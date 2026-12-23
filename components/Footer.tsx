import Link from 'next/link';
import { byState, COMPANY, telHref } from '../lib/facilities';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <img src="/images/logo.png" alt="Storage of America" width={150} height={50} className="footer-logo" />
          <p>Family-owned self storage across the Midwest. Rent online in about 5 minutes. Help 24/7 by chat, call or text.</p>
          <p><a href={telHref(COMPANY.phone)}>{COMPANY.phone}</a></p>
        </div>
        {byState().map((s) => (
          <div key={s.code}>
            <h4>{s.name}</h4>
            <ul>{s.list.map((f) => <li key={f.slug}><Link href={`/${f.slug}/`}>{f.name}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="copyright">
        <div className="wrap">© {new Date().getFullYear()} Storage of America · <Link href="/privacy-policy/">Privacy</Link> · <Link href="/terms-and-conditions/">Terms</Link></div>
      </div>
    </footer>
  );
}
