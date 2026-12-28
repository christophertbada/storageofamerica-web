import data from '../data/facilities.json';

export type Feature = 'climate' | 'driveup' | 'smart' | 'parking' | 'office';
export type Facility = {
  slug: string; state: string; name: string; street: string; city: string; zip: string; phone: string;
  features: Feature[]; title: string; description: string; h1: string; heroH2: string; heroP: string;
  sections: { h: string; p: string[] }[]; faqs: { q: string; a: string }[]; aliases: string[];
};

export const facilities = data as Facility[];
export const STATES: Record<string, string> = { IL: 'Illinois', IN: 'Indiana', MI: 'Michigan', MO: 'Missouri', OH: 'Ohio' };
export const FEATURE_LABEL: Record<Feature, string> = {
  climate: 'Climate-controlled', driveup: 'Drive-up', smart: 'Smart units', parking: 'Vehicle parking', office: 'Offices',
};
export const getFacility = (slug: string) => facilities.find((f) => f.slug === slug);
export const byState = () =>
  Object.keys(STATES).map((st) => ({ code: st, name: STATES[st], list: facilities.filter((f) => f.state === st) }));
export const telHref = (p: string) => 'tel:' + p.replace(/\D/g, '');
export const COMPANY = { phone: '(888) 368-5844', count: facilities.length };

import photos from '../data/facility-photos.json';
const PHOTOS = photos as Record<string, string[]>;
/** Photos from the old site's media library. The first one is the hero. */
export const facilityPhotos = (slug: string) => (PHOTOS[slug] || []).map((f) => `/images/facilities/${slug}/${f}`);

export const slugify = (s: string) => s.toLowerCase().replace(/\./g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const stateSlug = (code: string) => slugify(STATES[code]);
export const stateFromSlug = (s: string) => Object.keys(STATES).find((c) => stateSlug(c) === s);
/** City pages exist only where we have more than one facility (matches the old site's city URLs). */
export const multiCities = () => {
  const m = new Map<string, Facility[]>();
  facilities.forEach((f) => { const k = `${f.state}|${f.city}`; m.set(k, [...(m.get(k) || []), f]); });
  return [...m.entries()].filter(([, l]) => l.length > 1).map(([k, list]) => ({ state: k.split('|')[0], city: k.split('|')[1], slug: slugify(k.split('|')[1]), list }));
};
