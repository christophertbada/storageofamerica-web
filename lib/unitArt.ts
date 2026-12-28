// Storage of America unit illustrations, drawn in code so every size SiteLink returns gets one
// (5×5 through 10×30, and odd sizes like 7×11 or 10×25), in brand colors, with no licensed artwork.
// Style: a front-facing 3D unit like a product shot. Navy frame with a red inner trim, blue roll-up door
// partly raised, lit ribbed walls, and everyday contents that grow with the unit's size.

type Pt = [number, number];
const H = 8; // wall height, ft
const T = 0.55; // frame thickness, ft
const ANG = (32 * Math.PI) / 180;
const KZ = 0.34; // how much depth shows, per foot

const C = {
  navy: '#0a2d74', navyTop: '#16449c', navySide: '#061d4d', red: '#ac0f3d', door: '#1f4fb4', doorRib: '#173f94',
  back1: '#f7f9fc', back2: '#dde3ec', left1: '#e9edf4', left2: '#c8d0dd', floor1: '#d6dbe3', floor2: '#bcc3cf', rib: 'rgba(10,45,116,0.09)',
  boxF: '#d9a764', boxT: '#ecc48b', boxS: '#b98340', tape: '#f4dcb5',
  woodF: '#8a5a3b', woodT: '#a36f4b', woodS: '#6c442b',
  redF: '#c8264f', redT: '#e0476d', redS: '#93163a',
  navyF: '#1f4396', navyT: '#3560b8', navyS: '#142f6c',
  whiteF: '#f4f6fa', whiteT: '#ffffff', whiteS: '#d3d9e4',
  matF: '#e9eef8', matT: '#f7f9fd', matS: '#c9d3e6',
  green: '#3f9a5b', greenD: '#2c7743', pot: '#b9642f', yellow: '#f5c542', metal: '#7d8796', ink: '#0b1733',
};

const f2 = (n: number) => n.toFixed(2);
const pts = (a: Pt[]) => a.map((p) => `${f2(p[0])},${f2(p[1])}`).join(' ');

export function unitSvg(w: number, lReal: number, opts: { label?: boolean; title?: string } = {}) {
  const { label = false } = opts;
  const l0 = lReal;
  // Depth is drawn compressed (5 ft shows as 5, 30 ft as 10), so the inside stays visible through the door.
  const l = Math.min(lReal, 4 + lReal * 0.2);
  const id = `u${String(w).replace('.', '_')}x${String(l0).replace('.', '_')}`;
  const a = Math.cos(ANG) * KZ, b = Math.sin(ANG) * KZ;
  // P(x, y, z): x across the opening, y up from the floor, z back from the opening. Oblique view.
  const P = (x: number, y: number, z: number): Pt => [x + z * a, -y - z * b];
  const poly = (p: Pt[], fill: string, extra = '') => `<polygon points="${pts(p)}" fill="${fill}"${extra}/>`;
  const out: string[] = [];

  // Oblique box: front face at depth z, width wd across, depth d back, height h up, sitting at height y0.
  const obox = (x: number, z: number, wd: number, d: number, h: number, f: string, t: string, s: string, y0 = 0) => {
    const e = ' stroke="rgba(11,23,51,.28)" stroke-width="0.035" stroke-linejoin="round"';
    return (
      poly([P(x + wd, y0, z), P(x + wd, y0, z + d), P(x + wd, y0 + h, z + d), P(x + wd, y0 + h, z)], s, e) +
      poly([P(x, y0 + h, z), P(x + wd, y0 + h, z), P(x + wd, y0 + h, z + d), P(x, y0 + h, z + d)], t, e) +
      poly([P(x, y0, z), P(x + wd, y0, z), P(x + wd, y0 + h, z), P(x, y0 + h, z)], f, e)
    );
  };
  const carton = (x: number, z: number, wd: number, d: number, h: number, y0 = 0) =>
    obox(x, z, wd, d, h, C.boxF, C.boxT, C.boxS, y0) +
    poly([P(x + wd * 0.44, y0 + h, z), P(x + wd * 0.56, y0 + h, z), P(x + wd * 0.56, y0 + h, z + d), P(x + wd * 0.44, y0 + h, z + d)], C.tape) +
    poly([P(x + wd * 0.44, y0 + h, z), P(x + wd * 0.56, y0 + h, z), P(x + wd * 0.56, y0 + h * 0.78, z), P(x + wd * 0.44, y0 + h * 0.78, z)], C.tape);

  // Items. Each returns its drawing; placed by (x, z) on the floor in feet.
  const items: { z: number; x: number; svg: string }[] = [];
  const add = (x: number, z: number, svg: string) => items.push({ x, z, svg });
  const stack = (x: number, z: number, n: number, wd = 2, d = 1.6) => {
    let s = '', y = 0;
    for (let i = 0; i < n; i++) { const hh = 1.5 - i * 0.12, ins = i * 0.12; s += carton(x + ins, z + ins, wd - ins * 2, d - ins * 2, hh, y); y += hh; }
    add(x, z, s);
  };
  const lamp = (x: number, z: number) => {
    const base = P(x, 0, z), top = P(x, 4.6, z);
    add(x, z,
      `<ellipse cx="${f2(base[0])}" cy="${f2(base[1])}" rx="0.45" ry="0.12" fill="${C.ink}" opacity=".75"/>` +
      `<line x1="${f2(base[0])}" y1="${f2(base[1])}" x2="${f2(top[0])}" y2="${f2(top[1])}" stroke="${C.ink}" stroke-width="0.09"/>` +
      `<polygon points="${pts([[top[0] - 0.45, top[1]], [top[0] + 0.45, top[1]], [top[0] + 0.3, top[1] - 0.9], [top[0] - 0.3, top[1] - 0.9]])}" fill="${C.yellow}"/>`);
  };
  const plant = (x: number, z: number) => {
    const p = P(x, 0, z);
    add(x, z,
      `<polygon points="${pts([[p[0] - 0.4, p[1]], [p[0] + 0.4, p[1]], [p[0] + 0.5, p[1] - 0.9], [p[0] - 0.5, p[1] - 0.9]])}" fill="${C.pot}"/>` +
      `<circle cx="${f2(p[0])}" cy="${f2(p[1] - 1.7)}" r="0.75" fill="${C.green}"/><circle cx="${f2(p[0] - 0.5)}" cy="${f2(p[1] - 1.3)}" r="0.5" fill="${C.greenD}"/><circle cx="${f2(p[0] + 0.5)}" cy="${f2(p[1] - 1.35)}" r="0.5" fill="${C.greenD}"/>`);
  };
  const bike = (x: number, z: number) => {
    const p = P(x, 0, z), r = 0.95, y = p[1] - r;
    const L = p[0], R = p[0] + 3.2;
    add(x, z,
      `<g fill="none" stroke="${C.ink}" stroke-width="0.1"><circle cx="${f2(L)}" cy="${f2(y)}" r="${r}"/><circle cx="${f2(R)}" cy="${f2(y)}" r="${r}"/>` +
      `<polyline points="${pts([[L, y], [L + 1.3, y - 1.35], [R - 0.7, y - 1.35], [R, y]])}" stroke="${C.red}" stroke-width="0.14"/>` +
      `<polyline points="${pts([[L + 1.3, y - 1.35], [L + 1.6, y], [R - 0.7, y - 1.35]])}" stroke="${C.red}" stroke-width="0.14"/>` +
      `<line x1="${f2(L + 1.15)}" y1="${f2(y - 1.75)}" x2="${f2(L + 1.75)}" y2="${f2(y - 1.75)}"/><line x1="${f2(R - 0.7)}" y1="${f2(y - 1.35)}" x2="${f2(R - 0.55)}" y2="${f2(y - 2)}"/></g>`);
  };
  const chair = (x: number, z: number, f = C.redF, t = C.redT, s = C.redS) =>
    add(x, z, obox(x, z, 2.4, 2.2, 1.4, f, t, s) + obox(x, z + 1.7, 2.4, 0.5, 1.5, f, t, s, 1.4) + obox(x, z, 0.45, 1.7, 0.7, f, t, s, 1.4) + obox(x + 1.95, z, 0.45, 1.7, 0.7, f, t, s, 1.4));
  const sofa = (x: number, z: number) => chair(x, z, C.navyF, C.navyT, C.navyS);
  const dresser = (x: number, z: number) => {
    let s = obox(x, z, 2.6, 1.6, 3.6, C.woodF, C.woodT, C.woodS);
    for (const yy of [1.1, 2.2]) { const p1 = P(x + 0.15, yy, z), p2 = P(x + 2.45, yy, z); s += `<line x1="${f2(p1[0])}" y1="${f2(p1[1])}" x2="${f2(p2[0])}" y2="${f2(p2[1])}" stroke="rgba(0,0,0,.3)" stroke-width="0.05"/>`; }
    for (const yy of [0.55, 1.65, 2.9]) { const k = P(x + 1.3, yy, z); s += `<circle cx="${f2(k[0])}" cy="${f2(k[1])}" r="0.09" fill="${C.yellow}"/>`; }
    add(x, z, s);
  };
  const fridge = (x: number, z: number) => {
    const h1 = P(x + 2.1, 3.6, z), h2 = P(x + 2.1, 5, z);
    add(x, z, obox(x, z, 2.5, 2.3, 5.8, C.whiteF, C.whiteT, C.whiteS) + `<line x1="${f2(h1[0])}" y1="${f2(h1[1])}" x2="${f2(h2[0])}" y2="${f2(h2[1])}" stroke="${C.metal}" stroke-width="0.12" stroke-linecap="round"/>`);
  };
  const washer = (x: number, z: number) => {
    const c = P(x + 1.2, 1.3, z);
    add(x, z, obox(x, z, 2.4, 2.2, 3, C.whiteF, C.whiteT, C.whiteS) + `<circle cx="${f2(c[0])}" cy="${f2(c[1])}" r="0.6" fill="#cfe0f7" stroke="${C.metal}" stroke-width="0.08"/>`);
  };
  const mattress = (x: number, z: number) => add(x, z, obox(x, z, 0.8, 5, 6.2, C.matF, C.matT, C.matS));

  // Contents grow with size. Positions are in feet from the opening's left edge and front.
  const area = w * l0;
  const X = (fr: number) => fr * w, Z = (fr: number) => fr * l;
  if (area <= 30) {
    stack(X(0.05), Z(0.55), 3, 1.9); stack(X(0.45), Z(0.6), 2, 1.9); lamp(X(0.85), Z(0.35));
  } else if (area <= 60) {
    stack(X(0.03), Z(0.75), 3); stack(X(0.45), Z(0.8), 2); dresser(X(0.04), Z(0.4)); lamp(X(0.82), Z(0.45)); bike(X(0.12), Z(0.06));
  } else if (area <= 110) {
    stack(X(0.03), Z(0.78), 3); stack(X(0.25), Z(0.8), 2); dresser(X(0.5), Z(0.78)); fridge(X(0.76), Z(0.72));
    sofa(X(0.05), Z(0.32)); lamp(X(0.4), Z(0.35)); stack(X(0.55), Z(0.3), 2); plant(X(0.86), Z(0.18));
  } else if (area <= 160) {
    stack(X(0.02), Z(0.82), 3); stack(X(0.22), Z(0.84), 3); mattress(X(0.45), Z(0.6)); dresser(X(0.55), Z(0.82)); fridge(X(0.76), Z(0.78));
    sofa(X(0.04), Z(0.45)); washer(X(0.6), Z(0.45)); stack(X(0.3), Z(0.4), 2); chair(X(0.62), Z(0.12)); lamp(X(0.04), Z(0.12)); bike(X(0.2), Z(0.05));
  } else {
    stack(X(0.02), Z(0.86), 3); stack(X(0.22), Z(0.88), 3); dresser(X(0.45), Z(0.86)); fridge(X(0.75), Z(0.84));
    mattress(X(0.05), Z(0.6)); stack(X(0.2), Z(0.62), 3); washer(X(0.48), Z(0.62)); stack(X(0.75), Z(0.62), 2);
    sofa(X(0.05), Z(0.36)); dresser(X(0.45), Z(0.36)); stack(X(0.72), Z(0.38), 3);
    chair(X(0.04), Z(0.13)); bike(X(0.35), Z(0.08)); plant(X(0.86), Z(0.14));
  }

  // Shadow
  const s0 = P(-T, -T, 0), s1 = P(w + T, -T, l);
  out.push(`<ellipse cx="${f2((s0[0] + s1[0]) / 2 + 0.3)}" cy="${f2(s0[1] + 0.15)}" rx="${f2((s1[0] - s0[0]) / 2 + 0.6)}" ry="${f2(0.5 + l * 0.04)}" fill="url(#${id}sh)"/>`);
  // Outer shell: top and right side
  out.push(poly([P(-T, H + T, 0), P(w + T, H + T, 0), P(w + T, H + T, l), P(-T, H + T, l)], `url(#${id}tp)`));
  out.push(poly([P(w + T, -T, 0), P(w + T, -T, l), P(w + T, H + T, l), P(w + T, H + T, 0)], `url(#${id}sd)`));
  // Ribbed metal on the outside wall
  for (let z = 0.6; z < l; z += 0.6) { const p1 = P(w + T, -T, z), p2 = P(w + T, H + T, z); out.push(`<line x1="${f2(p1[0])}" y1="${f2(p1[1])}" x2="${f2(p2[0])}" y2="${f2(p2[1])}" stroke="rgba(255,255,255,.07)" stroke-width="0.08"/>`); }
  // Everything inside is seen only through the opening
  out.push(`<g clip-path="url(#${id}op)">`);
  // Interior: back wall, left wall, floor, with ribs and light
  out.push(poly([P(0, 0, l), P(w, 0, l), P(w, H, l), P(0, H, l)], `url(#${id}bk)`));
  for (let x = 0.5; x < w; x += 0.5) { const p1 = P(x, 0, l), p2 = P(x, H, l); out.push(`<line x1="${f2(p1[0])}" y1="${f2(p1[1])}" x2="${f2(p2[0])}" y2="${f2(p2[1])}" stroke="${C.rib}" stroke-width="0.06"/>`); }
  out.push(poly([P(0, 0, 0), P(0, 0, l), P(0, H, l), P(0, H, 0)], `url(#${id}lf)`));
  for (let z = 0.5; z < l; z += 0.5) { const p1 = P(0, 0, z), p2 = P(0, H, z); out.push(`<line x1="${f2(p1[0])}" y1="${f2(p1[1])}" x2="${f2(p2[0])}" y2="${f2(p2[1])}" stroke="${C.rib}" stroke-width="0.05"/>`); }
  out.push(poly([P(0, 0, 0), P(w, 0, 0), P(w, 0, l), P(0, 0, l)], `url(#${id}fl)`));
  const lt = P(w / 2, H - 0.3, l);
  out.push(`<ellipse cx="${f2(lt[0])}" cy="${f2(lt[1] + 1.2)}" rx="${f2(w * 0.5)}" ry="2.2" fill="url(#${id}gl)"/>`);
  // Contents, back to front, left to right
  items.sort((p, q) => q.z - p.z || p.x - q.x).forEach((it) => out.push(it.svg));
  out.push('</g>');
  // Roll-up door, raised most of the way
  const dTop = H, dBot = H - 1.25;
  out.push(poly([P(0, dBot, 0.05), P(w, dBot, 0.05), P(w, dTop, 0.05), P(0, dTop, 0.05)], C.door));
  for (let y = dBot + 0.25; y < dTop; y += 0.25) { const p1 = P(0, y, 0.05), p2 = P(w, y, 0.05); out.push(`<line x1="${f2(p1[0])}" y1="${f2(p1[1])}" x2="${f2(p2[0])}" y2="${f2(p2[1])}" stroke="${C.doorRib}" stroke-width="0.05"/>`); }
  const hd = P(w / 2, dBot + 0.12, 0.05);
  out.push(`<rect x="${f2(hd[0] - 0.45)}" y="${f2(hd[1] - 0.06)}" width="0.9" height="0.14" rx="0.07" fill="#dfe6f3"/>`);
  // Front frame with red inner trim
  const ring = (o: Pt[], i: Pt[], fill: string) => `<path d="M${o.map((p) => `${f2(p[0])},${f2(p[1])}`).join(' L')} Z M${i.map((p) => `${f2(p[0])},${f2(p[1])}`).join(' L')} Z" fill="${fill}" fill-rule="evenodd"/>`;
  const inner = [P(0, 0, 0), P(w, 0, 0), P(w, H, 0), P(0, H, 0)];
  out.push(ring([P(-T, -T, 0), P(w + T, -T, 0), P(w + T, H + T, 0), P(-T, H + T, 0)], inner, C.navy));
  const r = 0.13;
  out.push(ring([P(-r, -0.02, 0), P(w + r, -0.02, 0), P(w + r, H + r, 0), P(-r, H + r, 0)], inner, C.red));
  // Small white star on the frame
  const st = P(-T / 2, H + T / 2, 0);
  const star = Array.from({ length: 10 }, (_, k) => { const rr = k % 2 ? 0.11 : 0.26, ang = -Math.PI / 2 + (k * Math.PI) / 5; return [st[0] + rr * Math.cos(ang), st[1] + rr * Math.sin(ang)] as Pt; });
  out.push(poly(star, '#ffffff'));

  if (label) {
    const lb = P(w / 2, -T - 1.1, 0);
    out.push(`<text x="${f2(lb[0])}" y="${f2(lb[1])}" font-size="1.05" font-family="Inter, system-ui, sans-serif" font-weight="700" fill="${C.ink}" text-anchor="middle">${w}′ wide × ${l0}′ deep</text>`);
  }

  const corners = [P(-T, -T, 0), P(w + T, -T, 0), P(-T, H + T, l), P(w + T, H + T, l), P(w + T, -T, l)];
  const xs = corners.map((p) => p[0]), ys = corners.map((p) => p[1]);
  const pad = 0.5, bottom = label ? 2.2 : 1.1;
  const vb = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) - Math.min(...xs) + pad * 2 + 0.6, Math.max(...ys) - Math.min(...ys) + pad + bottom];
  const defs =
    `<defs>` +
    `<linearGradient id="${id}bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.back1}"/><stop offset="1" stop-color="${C.back2}"/></linearGradient>` +
    `<linearGradient id="${id}lf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.left2}"/><stop offset="1" stop-color="${C.left1}"/></linearGradient>` +
    `<linearGradient id="${id}fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${C.floor2}"/><stop offset="1" stop-color="${C.floor1}"/></linearGradient>` +
    `<radialGradient id="${id}gl"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="${id}tp" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#1d4fae"/><stop offset="1" stop-color="#12398a"/></linearGradient>` +
    `<linearGradient id="${id}sd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b2a6b"/><stop offset="1" stop-color="#061a44"/></linearGradient>` +
    `<clipPath id="${id}op"><polygon points="${pts([P(0, 0, 0), P(w, 0, 0), P(w, H, 0), P(0, H, 0)])}"/></clipPath>` +
    `<radialGradient id="${id}sh"><stop offset="0" stop-color="#0b1733" stop-opacity=".28"/><stop offset="1" stop-color="#0b1733" stop-opacity="0"/></radialGradient>` +
    `</defs>`;
  const title = opts.title ?? `${w} by ${l0} foot storage unit`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(f2).join(' ')}" role="img" aria-label="${title}"><title>${title}</title>${defs}${out.join('')}</svg>`;
}

export const parseSize = (s: string): [number, number] | null => {
  const m = s.match(/(\d+(?:\.\d+)?)\s*[x×X]\s*(\d+(?:\.\d+)?)/);
  return m ? [Number(m[1]), Number(m[2])] : null;
};
