// SAMPLE DATA ONLY. Replaced by live SiteLink unit types and rates once API access is set up.
export type Unit = { id: string; size: string; w: number; l: number; type: string; floor: string; promo: number; standard: number; left: number };
const base: Omit<Unit, 'id'>[] = [
  { size: '5×5', w: 5, l: 5, type: 'Climate-controlled', floor: 'Ground floor', promo: 39, standard: 49, left: 3 },
  { size: '5×10', w: 5, l: 10, type: 'Climate-controlled', floor: 'Ground floor', promo: 59, standard: 74, left: 2 },
  { size: '10×10', w: 10, l: 10, type: 'Climate-controlled', floor: 'Ground floor', promo: 99, standard: 124, left: 4 },
  { size: '10×10', w: 10, l: 10, type: 'Drive-up', floor: 'Outside', promo: 89, standard: 109, left: 1 },
  { size: '10×15', w: 10, l: 15, type: 'Drive-up', floor: 'Outside', promo: 119, standard: 145, left: 2 },
  { size: '10×20', w: 10, l: 20, type: 'Drive-up', floor: 'Outside', promo: 149, standard: 179, left: 1 },
  { size: '10×30', w: 10, l: 30, type: 'Drive-up', floor: 'Outside', promo: 209, standard: 249, left: 1 },
];
export const sampleUnits = (features: string[]): Unit[] =>
  base
    .filter((u) => (u.type === 'Drive-up' ? features.includes('driveup') || features.includes('parking') : features.includes('climate')))
    .map((u, i) => ({ ...u, id: `u${i}` }));
