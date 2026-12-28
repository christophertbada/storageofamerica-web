// What fits in each common unit size. Used on facility pages, the size guide and the unit picker.
export const SIZE_GUIDE = [
  { size: '5×5', sqft: 25, fits: 'A small closet', items: 'Boxes, seasonal decorations, a small dresser, sports gear' },
  { size: '5×10', sqft: 50, fits: 'A walk-in closet', items: 'A studio or dorm room: mattress set, dresser, boxes, a bike' },
  { size: '10×10', sqft: 100, fits: 'Half a one-car garage', items: 'A one-bedroom apartment: bedroom set, sofa, appliances, boxes' },
  { size: '10×15', sqft: 150, fits: 'A large bedroom', items: 'A two-bedroom home: furniture, appliances, boxes and patio items' },
  { size: '10×20', sqft: 200, fits: 'A one-car garage', items: 'A three-bedroom home, or a car or small boat' },
  { size: '10×30', sqft: 300, fits: 'A one-and-a-half-car garage', items: 'A four- or five-bedroom home, or business inventory' },
] as const;

export const fitsFor = (w: number, l: number) => {
  const area = w * l;
  const best = [...SIZE_GUIDE].sort((a, b) => Math.abs(a.sqft - area) - Math.abs(b.sqft - area))[0];
  return best.items.split(':')[0];
};
