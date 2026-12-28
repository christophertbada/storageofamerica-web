import type { Metadata } from 'next';
import PageHero from '../../components/PageHero';
import SizeGuide from '../../components/SizeGuide';
import CtaBand from '../../components/CtaBand';
import Faq from '../../components/Faq';

export const metadata: Metadata = {
  title: 'Storage Unit Size Guide: What Fits in a 5x5 to 10x30 | Storage of America',
  description: 'Find the right storage unit size. See what fits in a 5x5, 5x10, 10x10, 10x15, 10x20 and 10x30 unit, from a few boxes to a five-bedroom home.',
  alternates: { canonical: '/storage-unit-size-guide/' },
};

const faqs = [
  { q: 'What size storage unit do I need for a one-bedroom apartment?', a: 'Most one-bedroom apartments fit in a 10×10. If you have little furniture, a 5×10 may be enough.' },
  { q: 'Will my car fit in a storage unit?', a: 'Most cars and small trucks fit in a 10×20 drive-up unit. For RVs, boats and trailers, look for locations with vehicle parking.' },
  { q: 'What if I pick the wrong size?', a: 'Rentals are month to month, so you can move to a different size if it turns out you need more or less space. Chat with us any time for help.' },
  { q: 'Do I need climate control?', a: 'Choose climate-controlled storage for wood furniture, electronics, documents, photos, instruments and anything sensitive to heat, cold or humidity.' },
];

export default function SizeGuidePage() {
  return (
    <>
      <PageHero h1="Storage Unit Size Guide" sub="What fits in each unit size, from a few boxes to a whole house." />
      <section className="section">
        <div className="wrap">
          <SizeGuide />
          <p className="muted">Sizes are approximate and vary by location. Each location’s page shows the exact sizes available today.</p>
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap narrow"><h2>Size questions</h2><Faq items={faqs} /></div>
      </section>
      <CtaBand />
    </>
  );
}
