// Company-wide rules, taken from the current site's FAQ, Tenant Protection Plan and checkout.
export const GATE_HOURS = '6 AM – 9 PM, every day';
export const PROTECTION = [
  { id: 'basic', name: 'Basic', price: 10, coverage: 2000 },
  { id: 'standard', name: 'Standard', price: 15, coverage: 3500 },
  { id: 'premium', name: 'Premium', price: 20, coverage: 5000 },
] as const;
// Protection is optional at checkout. Tenants without a plan or proof of insurance after this many days are enrolled in Basic.
export const PROTECTION_GRACE_DAYS = 14;

export const DISCOUNT_GROUPS = ['Military', 'Law enforcement', 'Firefighters', 'Teachers and students', 'Ages 62+'];
export const STEPS = [
  { t: 'Choose your unit', d: 'Live sizes and promo rates for every location.' },
  { t: 'Add your contact info', d: 'Your name, email and mobile number. That’s it to start.' },
  { t: 'Pay and sign', d: 'Card or bank account, then e-sign your lease. Protection can be added now or later.' },
  { t: 'Upload your ID, get your gate code', d: "A quick photo of your driver's license, passport or state ID unlocks your code." },
];
export const COMPANY_FAQS = [
  { q: 'Can I reserve a unit without paying?', a: 'Yes. Reserve free and hold a unit for up to 30 days. Nothing is due until you move in.' },
  { q: 'What do I need to rent?', a: "An email, a mobile number and a card or bank account. After you pay, you’ll upload a government photo ID (driver's license, passport or state ID) to get your gate code." },
  { q: 'Do I need insurance?', a: 'Every unit needs coverage, but you don’t have to decide at checkout. Add our Tenant Protection Plan ($10, $15 or $20 a month for $2,000, $3,500 or $5,000 of coverage) or upload proof of your own insurance within 14 days. If we don’t receive proof by then, you’ll be enrolled in the Basic plan.' },
  { q: 'Is there a long-term contract?', a: 'No. Every rental is month to month. Give us 3 days notice before you move out.' },
  { q: 'When can I get to my unit?', a: 'Gate access is 6 AM to 9 PM every day.' },
  { q: 'How do I get a discount?', a: 'Pick your group at checkout and upload proof of eligibility. Discounts are 10% off.' },
  { q: 'What can’t I store?', a: 'No liquids, flammables, toxic materials, explosives, perishable food, weapons or illegal items. Living in a unit isn’t allowed.' },
];
