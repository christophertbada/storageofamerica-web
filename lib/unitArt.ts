// Storage of America unit illustrations, drawn in code so every size SiteLink returns gets one
// (5×5 through 10×30, and odd sizes like 7×11 or 10×25), in brand colors, with no licensed artwork.
// Isometric view: the back two walls, the floor drawn to scale, the roll-up door header at the front,
// and typical contents filling roughly what that size holds.

const C = Math.cos(Math.PI / 6);
const S = 0.5;
const H = 8; // wall height, feet

const COL = {
  wallL: '#e9edf4', wallR: '#f3f5f9', rib: '#d3d9e4', floor: '#c9d0dc', floorEdge: '#b4bccb',
  stripe: '#ac0f3d', navy: '#0a2d74', navyDark: '#00173c', ink: '#0b1733',
  boxTop: '#e6bd84', boxL: '#cd9c5f', boxR: '#b78649', tape: '#f1d6ad',
  whiteTop: '#ffffff', whiteL: '#e6eaf1', whiteR: '#d4dbe6',
  woodTop: '#a06c46', woodL: '#86563a', woodR: '#6f462f',
  sofaTop: '#2f53a3', sofaL: '#1f3f86', sofaR: '#16306b',
  matTop: '#f2f5fb', matL: '#dde4f1', matR: '#c9d3e6',
};

type Pt = [number, number];
const P = (x: number, y: number, z: number): Pt => [(x - y) * C, (x + y) * S - z];
const poly = (pts: Pt[], fill: string, stroke = 'none', sw = 0) =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(' ')}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"` : ''}/>`;
const line = (a: Pt, b: Pt, stroke: string, sw: number) =>
  `<line x1="${a[0].toFixed(2)}" y1="${a[1].toFixed(2)}" x2="${b[0].toFixed(2)}" y2="${b[1].toFixed(2)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>`;

function box(x0: number, y0: number, z0: number, dx: number, dy: number, dz: number, top: string, left: string, right: string) {
  const x1 = x0 + dx, y1 = y0 + dy, z1 = z0 + dz;
  const edge = 'rgba(11,23,51,.35)';
  return (
    poly([P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1)], right, edge, 0.04) +
    poly([P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)], left, edge, 0.04) +
    poly([P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)], top, edge, 0.04)
  );
}

function cardboard(x: number, y: number, z: number, dx: number, dy: number, dz: number) {
  // a box with a strip of packing tape across its top
  return box(x, y, z, dx, dy, dz, COL.boxTop, COL.boxL, COL.boxR) +
    poly([P(x + dx * 0.42, y, z + dz), P(x + dx * 0.58, y, z + dz), P(x + dx * 0.58, y + dy, z + dz), P(x + dx * 0.42, y + dy, z + dz)], COL.tape);
}

// Small deterministic random so each size always draws the same way.
function rng(seed: number) {
  let t = seed >>> 0;
  return () => { t += 0x6d2b79f5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
}

type Item = { x: number; y: number; draw: () => string };

function contents(w: number, l: number): Item[] {
  const area0 = w * l;
  // Bigger units use bigger cells, so the contents read as furniture and boxes, not clutter.
  const cell = area0 >= 100 ? Math.max(3, w / 3) : 2.5;
  const cols = Math.max(1, Math.round(w / cell));
  const rows = Math.max(1, Math.round(l / cell));
  const cw = w / cols, cl = l / rows;
  const rand = rng(w * 1000 + l);
  const items: Item[] = [];
  const area = w * l;
  // Leave the front row clear as an aisle on anything bigger than a closet.
  const lastRow = area <= 25 ? rows : rows - 1;
  let appliance = 0, sofa = 0, dresser = 0, mattress = 0;
  for (let j = 0; j < lastRow; j++) {
    for (let i = 0; i < cols; i++) {
      // In a 5×5, keep the front-right corner open so it doesn't read as solid.
      if (area <= 25 && i === cols - 1 && j === rows - 1) continue;
      const x = i * cw + 0.15, y = j * cl + 0.15, dx = cw - 0.3, dy = cl - 0.3;
      const r = rand();
      // Bigger units get furniture and appliances; small ones are mostly boxes.
      if (area >= 100 && sofa < Math.floor(area / 150) + 1 && j >= 1 && r < 0.18) {
        sofa++;
        items.push({ x, y, draw: () =>
          box(x, y, 0, dx, dy, 1.4, COL.sofaTop, COL.sofaL, COL.sofaR) +
          box(x, y, 1.4, dx, 0.55, 1.2, COL.sofaTop, COL.sofaL, COL.sofaR) +
          box(x, y + 0.55, 1.4, 0.45, dy - 0.55, 0.6, COL.sofaTop, COL.sofaL, COL.sofaR) +
          box(x + dx - 0.45, y + 0.55, 1.4, 0.45, dy - 0.55, 0.6, COL.sofaTop, COL.sofaL, COL.sofaR) });
        continue;
      }
      if (area >= 50 && appliance < Math.ceil(area / 120) && r < 0.32) {
        appliance++;
        const ah = r < 0.25 ? 6 : 3.2; // fridge or washer
        items.push({ x, y, draw: () =>
          box(x + 0.1, y + 0.1, 0, dx - 0.2, dy - 0.2, ah, COL.whiteTop, COL.whiteL, COL.whiteR) +
          (ah > 4 ? line(P(x + dx - 0.1, y + 0.4, ah * 0.62), P(x + dx - 0.1, y + dy - 0.4, ah * 0.62), '#aab3c4', 0.05) : '') });
        continue;
      }
      if (area >= 50 && dresser < Math.ceil(area / 100) && r < 0.44) {
        dresser++;
        items.push({ x, y, draw: () => {
          let s = box(x + 0.1, y + 0.3, 0, dx - 0.2, dy - 0.6, 3.6, COL.woodTop, COL.woodL, COL.woodR);
          for (const zz of [0.9, 1.8, 2.7]) s += line(P(x + dx - 0.1, y + 0.45, zz), P(x + dx - 0.1, y + dy - 0.45, zz), 'rgba(0,0,0,.25)', 0.05);
          return s;
        } });
        continue;
      }
      if (area >= 50 && mattress < Math.ceil(area / 150) && r < 0.52) {
        mattress++;
        items.push({ x, y, draw: () => box(x + 0.1, y + 0.1, 0, 0.7, dy - 0.2, 6.2, COL.matTop, COL.matL, COL.matR) + cardboard(x + 1, y + 0.3, 0, dx - 1.1, dy - 0.6, 1.8) });
        continue;
      }
      // Stack of cardboard boxes, taller toward the back wall.
      const levels = Math.min(3, 1 + Math.floor(rand() * (j === 0 ? 3 : 2.4)));
      items.push({ x, y, draw: () => {
        let s = '', z = 0;
        for (let k = 0; k < levels; k++) {
          const inset = k * 0.18, hgt = 1.7 - k * 0.15;
          s += cardboard(x + inset, y + inset, z, dx - inset * 2, dy - inset * 2, hgt);
          z += hgt;
        }
        return s;
      } });
    }
  }
  return items;
}

/** Returns a complete SVG for a unit of width w (door side) by length l, in feet. */
export function unitSvg(w: number, l: number, opts: { label?: boolean; title?: string } = {}) {
  const { label = true } = opts;
  const parts: string[] = [];
  // Floor
  parts.push(poly([P(0, 0, 0), P(w, 0, 0), P(w, l, 0), P(0, l, 0)], COL.floor, COL.floorEdge, 0.06));
  // Back walls with ribs and a red brand stripe
  parts.push(poly([P(0, 0, 0), P(0, l, 0), P(0, l, H), P(0, 0, H)], COL.wallL, COL.rib, 0.05));
  parts.push(poly([P(0, 0, 0), P(w, 0, 0), P(w, 0, H), P(0, 0, H)], COL.wallR, COL.rib, 0.05));
  for (let y = 1; y < l; y += 1) parts.push(line(P(0, y, 0.05), P(0, y, H - 0.4), COL.rib, 0.05));
  for (let x = 1; x < w; x += 1) parts.push(line(P(x, 0, 0.05), P(x, 0, H - 0.4), COL.rib, 0.05));
  parts.push(poly([P(0, l, H - 0.4), P(0, 0, H - 0.4), P(0, 0, H), P(0, l, H)], COL.stripe));
  parts.push(poly([P(0, 0, H - 0.4), P(w, 0, H - 0.4), P(w, 0, H), P(0, 0, H)], COL.stripe));
  // Contents, back to front
  const items = contents(w, l).sort((a, b) => a.x + a.y - (b.x + b.y));
  for (const it of items) parts.push(it.draw());
  // Navy door frame posts at the open front corners
  parts.push(line(P(0, l, 0), P(0, l, H), COL.navy, 0.14));
  parts.push(line(P(w, 0, 0), P(w, 0, H), COL.navy, 0.14));
  // Dimension labels along the front and right floor edges
  if (label) {
    const fs = Math.max(0.9, Math.min(1.6, (w + l) / 18));
    const a = P(w / 2, l + 1.3, 0), b = P(w + 1.3, l / 2, 0);
    parts.push(`<text x="${a[0].toFixed(2)}" y="${a[1].toFixed(2)}" font-size="${fs}" font-family="Inter, system-ui, sans-serif" font-weight="700" fill="${COL.ink}" text-anchor="middle" transform="rotate(-30 ${a[0].toFixed(2)} ${a[1].toFixed(2)})">${w} ft</text>`);
    parts.push(`<text x="${b[0].toFixed(2)}" y="${b[1].toFixed(2)}" font-size="${fs}" font-family="Inter, system-ui, sans-serif" font-weight="700" fill="${COL.ink}" text-anchor="middle" transform="rotate(30 ${b[0].toFixed(2)} ${b[1].toFixed(2)})">${l} ft</text>`);
  }
  // Fit the view to the drawing
  const corners = [P(0, 0, H), P(w, 0, H), P(0, l, H), P(w, l, 0), P(0, l, 0), P(w, 0, 0), P(w / 2, l + 2.4, 0), P(w + 2.4, l / 2, 0)];
  const xs = corners.map((p) => p[0]), ys = corners.map((p) => p[1]);
  const pad = 0.6;
  const vb = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) - Math.min(...xs) + pad * 2, Math.max(...ys) - Math.min(...ys) + pad * 2];
  const title = opts.title ?? `${w} by ${l} foot storage unit`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map((v) => v.toFixed(2)).join(' ')}" role="img" aria-label="${title}"><title>${title}</title>${parts.join('')}</svg>`;
}

export const parseSize = (s: string): [number, number] | null => {
  const m = s.match(/(\d+(?:\.\d+)?)\s*[x×X]\s*(\d+(?:\.\d+)?)/);
  return m ? [Number(m[1]), Number(m[2])] : null;
};
