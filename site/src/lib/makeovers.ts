/**
 * Interactive chart makeovers for the blog.
 * Each kind is a pure function draw(t) -> SVG markup, t = 0 (before) … 1 (after).
 * The same code renders on the server (t = 0) and animates in the browser.
 * Colours come from CSS classes (theme-aware): .ink .mute .line .hl .grid .r0-.r4 (rainbow "before" colours).
 */
export type Kind = 'pie' | 'axis' | 'line' | 'sowhat' | 'dates' | 'count' | 'pace';
export const W = 520;
export const H = 320;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (t: number) => Math.max(0, Math.min(1, t));
/** progress of t inside [a, b], eased */
const seg = (t: number, a: number, b: number) => {
  const x = clamp((t - a) / (b - a));
  return x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
};
const f = (n: number) => n.toFixed(1);
const txt = (x: number, y: number, s: string, cls: string, o = 1, anchor = 'start') =>
  `<text x="${f(x)}" y="${f(y)}" class="${cls}" text-anchor="${anchor}" opacity="${f(o)}">${s}</text>`;

function titles(t: number, before: string, after: string, subBefore = '', subAfter = '') {
  const a = 1 - seg(t, 0, 0.4), b = seg(t, 0.55, 1);
  return (
    txt(0, 22, before, 't-before', a) + (subBefore ? txt(0, 40, subBefore, 'sub', a) : '') +
    txt(0, 22, after, 't-after', b) + (subAfter ? txt(0, 40, subAfter, 'sub', b) : '')
  );
}

/* ---------- 1. pie -> sorted bars ---------- */
const PIE: [string, number][] = [['Meetings', 35], ['Coding', 25], ['Email', 20], ['Docs', 12], ['Coffee', 8]];
function pie(t: number) {
  let out = titles(t, 'How my team spends its week (%)', '<tspan class="em">Meetings</tspan> eat a third of our week', '', 'share of a typical week, %');
  // pie (fades + shrinks)
  const p = 1 - seg(t, 0, 0.45);
  if (p > 0.01) {
    const cx = 150, cy = 185, r = 105 * (0.6 + 0.4 * p);
    let a0 = -Math.PI / 2;
    PIE.forEach(([, v], i) => {
      const a1 = a0 + (v / 100) * Math.PI * 2;
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      out += `<path class="r${i} slice" opacity="${f(p)}" d="M${f(cx)},${f(cy)} L${f(x0)},${f(y0)} A${f(r)},${f(r)} 0 ${large} 1 ${f(x1)},${f(y1)} Z"/>`;
      a0 = a1;
    });
    PIE.forEach(([n], i) => {
      out += `<rect x="330" y="${92 + i * 24}" width="12" height="12" class="r${i}" opacity="${f(p)}"/>`;
      out += txt(350, 102 + i * 24, n, 'lbl', p);
    });
  }
  // bars (grow)
  const b = seg(t, 0.35, 1);
  if (b > 0.01) {
    const x0 = 92, maxW = 360, bh = 30;
    PIE.forEach(([n, v], i) => {
      const y = 72 + i * 46;
      const w = (v / 35) * maxW * b;
      out += txt(x0 - 10, y + bh / 2 + 4, n, 'lbl', b, 'end');
      out += `<rect x="${x0}" y="${y}" width="${f(w)}" height="${bh}" rx="3" class="${i === 0 ? 'hl' : 'bar'}"/>`;
      out += txt(x0 + w + 8, y + bh / 2 + 5, `${v}%`, i === 0 ? 'val em' : 'val', b);
    });
  }
  return out;
}

/* ---------- 2. stretched axis -> honest axis (Toni's Figure 1) ---------- */
const PRICE = [3.0, 2.98, 3.15, 3.19, 3.23, 3.2, 3.25, 3.13, 3.03, 3.25, 3.13, 3.09];
function axis(t: number) {
  let out = titles(t, 'Prices are exploding! 📈', 'Prices <tspan class="em">barely moved</tspan> all year', 'monthly price, $', 'monthly price, $ (axis from zero)');
  const k = seg(t, 0.1, 0.9);
  const lo = lerp(2.96, 0, k), hi = lerp(3.27, 3.5, k);
  const L = 56, R = W - 16, T = 64, B = H - 40;
  const y = (v: number) => B - ((v - lo) / (hi - lo)) * (B - T);
  const x = (i: number) => L + 10 + (i * (R - L - 20)) / 11;
  const tb = [3.0, 3.1, 3.2], ta = [0, 1, 2, 3];
  tb.forEach((v) => { const yy = y(v); if (yy > T - 5 && yy < B + 5) out += `<line x1="${L}" x2="${R}" y1="${f(yy)}" y2="${f(yy)}" class="grid" opacity="${f(1 - k)}"/>` + txt(L - 8, yy + 4, `$${v.toFixed(2)}`, 'tick', 1 - k, 'end'); });
  ta.forEach((v) => { const yy = y(v); if (yy > T - 5 && yy < B + 5) out += `<line x1="${L}" x2="${R}" y1="${f(yy)}" y2="${f(yy)}" class="grid soft" opacity="${f(k)}"/>` + txt(L - 8, yy + 4, `$${v}`, 'tick', k, 'end'); });
  out += `<line x1="${L}" x2="${R}" y1="${B}" y2="${B}" class="axis"/>`;
  const pts = PRICE.map((v, i) => `${f(x(i))},${f(y(v))}`).join(' ');
  out += `<polyline points="${pts}" class="pline"/>`;
  PRICE.forEach((v, i) => { out += `<circle cx="${f(x(i))}" cy="${f(y(v))}" r="3.5" class="hl"/>`; });
  [0, 5, 11].forEach((i) => { out += txt(x(i), B + 18, ['Jan', 'Jun', 'Dec'][[0, 5, 11].indexOf(i)], 'tick', 1, 'middle'); });
  out += txt(R, T - 8, 'range: $2.98 – $3.25', 'note', seg(t, 0.7, 1), 'end');
  return out;
}

/* ---------- 3. line over categories -> sorted bars ---------- */
const EXAMS: [string, number][] = [['Maths', 62], ['History', 48], ['Art', 81], ['Physics', 55]];
function line(t: number) {
  let out = titles(t, 'Average score by subject', '<tspan class="em">Art</tspan> leads, History needs help', 'a line implies a trend… between subjects?', 'average score, %');
  const L = 40, R = W - 20, T = 70, B = H - 40;
  const y = (v: number) => B - (v / 100) * (B - T);
  const sorted = [...EXAMS].sort((a, b) => b[1] - a[1]);
  const slot = (R - L) / EXAMS.length;
  const k = seg(t, 0.3, 0.8), g = seg(t, 0.45, 1), l = 1 - seg(t, 0, 0.35);
  const xs = EXAMS.map(([n], i) => L + slot * lerp(i, sorted.findIndex((s) => s[0] === n), k) + slot / 2);
  [25, 50, 75, 100].forEach((v) => { out += `<line x1="${L}" x2="${R}" y1="${f(y(v))}" y2="${f(y(v))}" class="grid" opacity="${f(lerp(1, 0.25, g))}"/>` + txt(L - 6, y(v) + 4, String(v), 'tick', 1 - g, 'end'); });
  out += `<line x1="${L}" x2="${R}" y1="${B}" y2="${B}" class="axis"/>`;
  if (l > 0.01) out += `<polyline points="${EXAMS.map(([, v], i) => `${f(xs[i])},${f(y(v))}`).join(' ')}" class="pline" opacity="${f(l)}"/>`;
  EXAMS.forEach(([n, v], i) => {
    const top = y(v), bw = 64;
    const isTop = n === sorted[0][0];
    if (g > 0.01) out += `<rect x="${f(xs[i] - bw / 2)}" y="${f(lerp(B, top, g))}" width="${bw}" height="${f((B - top) * g)}" rx="3" class="${isTop ? 'hl' : 'bar'}"/>`;
    out += `<circle cx="${f(xs[i])}" cy="${f(top)}" r="${f(lerp(5, 0, g))}" class="hl"/>`;
    out += txt(xs[i], top - 10, String(v), isTop ? 'val em' : 'val', g, 'middle');
    out += txt(xs[i], B + 18, n, 'tick', 1, 'middle');
  });
  return out;
}

/* ---------- 4. description -> so-what ---------- */
const SIGNUPS = [420, 432, 448, 455, 468, 318, 296, 290, 301, 294, 305, 299];
function sowhat(t: number) {
  let out = titles(t, 'Monthly sign-ups, 2026', 'Sign-ups fell <tspan class="em">a third</tspan> after June’s new price', 'source: CRM export', 'so what? → test the old price in one market');
  const L = 44, R = W - 20, T = 70, B = H - 40;
  const y = (v: number) => B - (v / 500) * (B - T);
  const x = (i: number) => L + 10 + (i * (R - L - 20)) / 11;
  const s = seg(t, 0.2, 0.9);
  [100, 200, 300, 400, 500].forEach((v) => { out += `<line x1="${L}" x2="${R}" y1="${f(y(v))}" y2="${f(y(v))}" class="grid" opacity="${f(1 - s * 0.85)}"/>` + txt(L - 6, y(v) + 4, String(v), 'tick', 1 - s * 0.6, 'end'); });
  out += `<line x1="${L}" x2="${R}" y1="${B}" y2="${B}" class="axis"/>`;
  // shaded "after" zone
  out += `<rect x="${f(x(4.5))}" y="${T}" width="${f(R - x(4.5))}" height="${B - T}" class="zone" opacity="${f(s)}"/>`;
  out += `<polyline points="${SIGNUPS.slice(0, 6).map((v, i) => `${f(x(i))},${f(y(v))}`).join(' ')}" class="pline grey" />`;
  out += `<polyline points="${SIGNUPS.slice(5).map((v, i) => `${f(x(i + 5))},${f(y(v))}`).join(' ')}" class="pline grey"/>`;
  out += `<polyline points="${SIGNUPS.slice(5).map((v, i) => `${f(x(i + 5))},${f(y(v))}`).join(' ')}" class="pline thick" opacity="${f(s)}"/>`;
  out += `<line x1="${f(x(5))}" x2="${f(x(5))}" y1="${T + 6}" y2="${B}" class="marker" opacity="${f(s)}"/>`;
  out += txt(x(5) + 6, T + 18, 'June: new pricing', 'note', s);
  out += txt(x(8), y(300) - 22, '−33%', 'big em', seg(t, 0.6, 1), 'middle');
  ['Jan', 'Jun', 'Dec'].forEach((m, j) => { out += txt(x([0, 5, 11][j]), B + 18, m, 'tick', 1, 'middle'); });
  return out;
}

/* ---------- 5. chart speed dating (Let the Agent Cook) ---------- */
export const DATES = [
  { name: 'Grouped bars', verdict: 'Nice, but I have to compare 8 bars in my head. 😐' },
  { name: 'Two pies', verdict: 'Pies? We said no desserts. 🙅' },
  { name: 'Heat table', verdict: 'Precise, but where is the story? 😴' },
  { name: 'Slope graph', verdict: 'It’s a match! Support’s jump pops out. 💘' },
];
const TEAMS: [string, number, number][] = [['Sales', 6.1, 6.4], ['Support', 5.2, 7.9], ['Engineering', 7.0, 7.1], ['Ops', 6.0, 5.8]];
function dateView(i: number, o: number) {
  let out = '';
  const L = 60, R = W - 30, T = 70, B = H - 40;
  if (i === 0) {
    const y = (v: number) => B - (v / 10) * (B - T); const slot = (R - L) / 4;
    TEAMS.forEach(([n, a, b], k) => {
      const x = L + k * slot + 18;
      out += `<rect x="${f(x)}" y="${f(y(a))}" width="34" height="${f(B - y(a))}" class="r1" opacity="${f(o)}"/><rect x="${f(x + 36)}" y="${f(y(b))}" width="34" height="${f(B - y(b))}" class="r2" opacity="${f(o)}"/>`;
      out += txt(x + 35, B + 18, n, 'tick', o, 'middle');
    });
    out += `<rect x="${R - 120}" y="54" width="10" height="10" class="r1" opacity="${f(o)}"/>` + txt(R - 104, 63, '2025', 'lbl', o) + `<rect x="${R - 60}" y="54" width="10" height="10" class="r2" opacity="${f(o)}"/>` + txt(R - 44, 63, '2026', 'lbl', o);
  } else if (i === 1) {
    [1, 2].forEach((col, c) => {
      const cx = 150 + c * 220, cy = 185, r = 80; let a0 = -Math.PI / 2; const tot = TEAMS.reduce((s, t) => s + t[col], 0);
      TEAMS.forEach((tm, k) => { const v = tm[col] as number; const a1 = a0 + (v / tot) * Math.PI * 2; const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1); out += `<path class="r${k} slice" opacity="${f(o)}" d="M${cx},${cy} L${f(x0)},${f(y0)} A${r},${r} 0 0 1 ${f(x1)},${f(y1)} Z"/>`; a0 = a1; });
      out += txt(cx, cy + r + 24, c ? '2026' : '2025', 'lbl', o, 'middle');
    });
  } else if (i === 2) {
    out += txt(200, 80, '2025', 'lbl', o, 'middle') + txt(330, 80, '2026', 'lbl', o, 'middle');
    TEAMS.forEach(([n, a, b], k) => {
      const yy = 96 + k * 46;
      out += txt(130, yy + 27, n, 'lbl', o, 'end');
      [a, b].forEach((v, c) => { out += `<rect x="${150 + c * 130}" y="${yy}" width="100" height="40" class="heat" style="fill-opacity:${f(((v - 5) / 3) * o)}"/>` + txt(200 + c * 130, yy + 26, v.toFixed(1), 'val', o, 'middle'); });
    });
  } else {
    const y = (v: number) => B - ((v - 5) / 3.2) * (B - T); const xa = 170, xb = 360;
    out += `<line x1="${xa}" x2="${xa}" y1="${T}" y2="${B}" class="grid" opacity="${f(o)}"/><line x1="${xb}" x2="${xb}" y1="${T}" y2="${B}" class="grid" opacity="${f(o)}"/>`;
    out += txt(xa, B + 18, '2025', 'tick', o, 'middle') + txt(xb, B + 18, '2026', 'tick', o, 'middle');
    TEAMS.forEach(([n, a, b]) => {
      const star = n === 'Support';
      out += `<line x1="${xa}" y1="${f(y(a))}" x2="${xb}" y2="${f(y(b))}" class="${star ? 'slope hlstroke' : 'slope'}" opacity="${f(o)}"/>`;
      out += `<circle cx="${xa}" cy="${f(y(a))}" r="4" class="${star ? 'hl' : 'dot'}" opacity="${f(o)}"/><circle cx="${xb}" cy="${f(y(b))}" r="4" class="${star ? 'hl' : 'dot'}" opacity="${f(o)}"/>`;
      out += txt(xb + 10, y(b) + 4, `${n} ${b.toFixed(1)}`, star ? 'val em' : 'lbl', o);
      if (star || n === 'Engineering') out += txt(xa - 10, y(a) + 4, a.toFixed(1), star ? 'val em' : 'tick', o, 'end');
    });
  }
  return out;
}
/** for 'dates', t encodes the transition: from = floor(t), progress = t - floor(t) */
function dates(t: number) {
  const from = Math.floor(t), p = t - from, to = Math.min(from + 1, DATES.length - 1);
  let out = txt(0, 22, 'Team satisfaction, 2025 → 2026', 't-before') + txt(0, 40, `date #${(p > 0.5 ? to : from) + 1}: ${DATES[p > 0.5 ? to : from].name.toLowerCase()}`, 'sub');
  out += dateView(from, 1 - seg(p, 0, 0.5));
  if (p > 0) out += dateView(to, seg(p, 0.5, 1));
  return out;
}

/* ---------- 6. count rows -> count distinct (real EMT Madrid open data) ---------- */
function count(t: number) {
  let out = titles(t, 'How many buses does EMT Madrid run? (2025)', '<tspan class="em">2,210</tspan> buses, not 3,856: one bus, many rows',
    'quick AI answer: count the rows of the fleet file', 'EMT fleet history, open data · official figure ≈ 2,215');
  const x0 = 170, maxW = 300, bh = 38, scale = maxW / 3856;
  const a = seg(t, 0.3, 1);
  // the rows bar: bold at first, then greys out
  const y1 = lerp(150, 100, a);
  out += txt(x0 - 12, y1 + bh / 2 + 5, a < 0.5 ? 'buses in 2025' : 'rows in the file', 'lbl', 1, 'end');
  out += `<rect x="${x0}" y="${f(y1)}" width="${f(3856 * scale)}" height="${bh}" rx="3" class="${a < 0.5 ? 'r0' : 'bar'}"/>`;
  out += txt(x0 + 3856 * scale + 8, y1 + bh / 2 + 6, '3,856', a < 0.5 ? 'val' : 'val mute', 1);
  // the distinct bar grows in
  if (a > 0.01) {
    const y2 = 168, w = 2210 * scale * a;
    out += txt(x0 - 12, y2 + bh / 2 + 5, 'distinct buses', 'lbl em', a, 'end');
    out += `<rect x="${x0}" y="${y2}" width="${f(w)}" height="${bh}" rx="3" class="hl"/>`;
    out += txt(x0 + w + 8, y2 + bh / 2 + 6, '2,210', 'val em', a);
    // official figure marker
    const xo = x0 + 2215 * scale;
    out += `<line x1="${f(xo)}" y1="88" x2="${f(xo)}" y2="230" style="stroke:var(--ink)" stroke-dasharray="4 4" stroke-width="1.5" opacity="${f(a)}"/>`;
    out += txt(xo, 250, 'official ≈ 2,215', 'sub', a, 'middle');
    out += txt(0, 300, 'same file · vehicle IDs repeat, so count each bus once', 'sub', seg(t, 0.7, 1));
  }
  return out;
}

/* ---------- 7. fleet by fuel -> zero-emission pace (real EMT Madrid open data) ---------- */
const FLEET: [number, number, number, number, number][] = [
  // year, electric, CNG, diesel, hydrogen (distinct vehicles on 31 Dec)
  [2020, 81, 1569, 416, 0], [2021, 130, 1656, 309, 0], [2022, 180, 1910, 0, 0],
  [2023, 265, 1837, 0, 0], [2024, 380, 1765, 0, 0], [2025, 452, 1748, 0, 10],
];
function pace(t: number) {
  let out = titles(t, 'EMT Fleet Composition by Fuel Type 2020-2025', 'Madrid must go <tspan class="em">4.6x faster</tspan> to go zero-emission by 2030',
    'number of vehicles, by fuel', 'zero-emission buses in the fleet, end of year · EMT open data');
  const a = 1 - seg(t, 0, 0.45), b = seg(t, 0.45, 1);
  const y0 = 270;
  if (a > 0.01) {
    // the default: stacked rainbow bars, gridlines, legend, every number
    const sc = 200 / 2300, bw = 44;
    for (let k = 0; k <= 2000; k += 500) out += `<line x1="40" y1="${f(y0 - k * sc)}" x2="500" y2="${f(y0 - k * sc)}" class="grid" opacity="${f(a)}"/>` + txt(34, y0 - k * sc + 4, String(k), 'tick', a, 'end');
    FLEET.forEach(([yr, ...v], i) => {
      const x = 60 + i * 74; let base = y0;
      v.forEach((n, j) => {
        if (!n) return; const h = n * sc;
        out += `<rect x="${x}" y="${f(base - h)}" width="${bw}" height="${f(h)}" class="r${[0, 1, 3, 2][j]}" opacity="${f(a)}"/>`;
        if (h > 12) out += txt(x + bw / 2, base - h / 2 + 4, String(n), 'tick', a, 'middle');
        base -= h;
      });
      out += txt(x + bw / 2, y0 + 15, String(yr), 'tick', a, 'middle');
    });
    ['Electric', 'CNG', 'Diesel', 'Hydrogen'].forEach((n, j) => {
      out += `<rect x="${60 + j * 100}" y="296" width="10" height="10" class="r${[0, 1, 3, 2][j]}" opacity="${f(a)}"/>` + txt(74 + j * 100, 305, n, 'tick', a);
    });
  }
  if (b > 0.01) {
    // the message: one line, two futures
    const X = (y: number) => 40 + (y - 2020) * 30, Y = (v: number) => y0 - v * 0.085;
    out += `<line x1="40" y1="${y0}" x2="${f(X(2030) + 8)}" y2="${y0}" class="axis" opacity="${f(b)}"/>`;
    [2020, 2025, 2030].forEach((y) => (out += txt(X(y), y0 + 16, String(y), 'tick', b, 'middle')));
    const pts = FLEET.map(([yr, el, , , h]) => `${f(X(yr))},${f(Y(el + h))}`).join(' ');
    out += `<polyline points="${pts}" fill="none" style="stroke:var(--ink)" stroke-width="3" opacity="${f(b)}"/>`;
    out += txt(X(2025) - 6, Y(462) - 10, '462 today', 'lbl', b, 'end');
    const c = seg(t, 0.7, 1);
    const xp = X(2025) + (X(2030) - X(2025)) * c;
    out += `<line x1="${f(X(2025))}" y1="${f(Y(462))}" x2="${f(xp)}" y2="${f(Y(462 + 380 * c))}" class="pline grey" stroke-dasharray="6 5"/>`;
    out += `<line x1="${f(X(2025))}" y1="${f(Y(462))}" x2="${f(xp)}" y2="${f(Y(462 + 1748 * c))}" class="pline thick"/>`;
    out += txt(X(2030) + 10, Y(2210) + 4, 'needed: all 2,210', 'val em', c) + txt(X(2030) + 10, Y(2210) + 20, '~350 new buses a year', 'sub', c);
    out += txt(X(2030) + 10, Y(842) + 4, "today's pace: ~840", 'val mute', c) + txt(X(2030) + 10, Y(842) + 20, '~76 new buses a year', 'sub', c);
    out += txt(0, 305, 'assumes the fleet stays at 2,210 buses', 'sub', c);
  }
  return out;
}

export function draw(kind: Kind, t: number): string {
  const body = kind === 'pace' ? pace(t) : kind === 'count' ? count(t) : kind === 'pie' ? pie(t) : kind === 'axis' ? axis(t) : kind === 'line' ? line(t) : kind === 'sowhat' ? sowhat(t) : dates(t);
  return body;
}
