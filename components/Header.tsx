import Link from 'next/link';
import { COMPANY, telHref } from '../lib/facilities';

const nav = [
  { href: '/#locations', label: 'Locations' },
  { href: '/storage-faqs/', label: 'FAQs' },
  { href: '/climate-controlled-storage/', label: 'Storage types' },
  { href: '/#ways-to-save', label: 'Ways to save' },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="utility">
        <div className="wrap utility-row">
          <span className="utility-tag">Family owned · {COMPANY.count} locations in 5 Midwest states</span>
          <span className="utility-links">
            <a href={telHref(COMPANY.phone)}>{COMPANY.phone}</a>
            <a href="#pay">Pay my bill</a>
            <a href="#login">Tenant login</a>
          </span>
        </div>
      </div>
      <div className="masthead">
        <div className="wrap masthead-row">
          <Link href="/" className="logo" aria-label="Storage of America home">
            <img src="/images/logo.png" alt="Storage of America" width={170} height={56} />
          </Link>
          <nav className="main-nav" aria-label="Main">
            {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          </nav>
          <div className="masthead-cta">
            <Link href="/#locations" className="btn btn-primary">Find a unit</Link>
            <details className="menu">
              <summary aria-label="Menu"><span /><span /><span /></summary>
              <div className="menu-panel">
                {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
                <a href="#pay">Pay my bill</a>
                <a href="#login">Tenant login</a>
              </div>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}
