// Drawing kit: every shape goes through `K`, so one scene description can be
// rendered twice, as painted colour and as a pencil sketch, in perfect register.
export function rng(s) {
  return () => {
    s |= 0; s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const PAPER = "#f7f6f2";
export const PENCIL = "#9a9890";
const f = (n) => Math.round(n * 10) / 10;

/** A layer is W wide and repeats in x. Shapes near an edge are drawn again on the other side. */
export class K {
  constructor(W, H, sketch, seed, stroke = 3.2) {
    this.W = W; this.H = H; this.sketch = sketch; this.R = rng(seed); this.out = []; this.sw = stroke;
  }
  r(a, b) { return a + this.R() * (b - a); }
  pick(a) { return a[Math.floor(this.R() * a.length)]; }
  style(fill, { o = 1, detail = false, line = 1 } = {}) {
    if (!this.sketch) return `fill="${fill}"${o < 1 ? ` opacity="${o}"` : ""}`;
    if (detail) return null; // small colour-only detail disappears in the sketch
    return `fill="${PAPER}" stroke="${PENCIL}" stroke-width="${f(this.sw * line)}" stroke-linejoin="round"`;
  }
  raw(s) { this.out.push(s); }
  path(d, fill, o) { const s = this.style(fill, o); if (s) this.raw(`<path d="${d}" ${s}/>`); }
  rect(x, y, w, h, fill, o = {}) {
    const s = this.style(fill, o);
    if (s) this.raw(`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.rx ?? 0}" ${s}/>`);
  }
  oval(x, y, rx, ry, fill, o) {
    const s = this.style(fill, o);
    if (s) this.raw(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" ${s}/>`);
  }
  poly(pts, fill, o) { this.path("M" + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join("L") + "Z", fill, o); }
  line(d, color, w, { detail = false, o = 1 } = {}) {
    if (this.sketch && detail) return;
    const c = this.sketch ? PENCIL : color;
    this.raw(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${f(this.sketch ? Math.min(w, this.sw) : w)}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ""}/>`);
  }
  /** Periodic ground or ridge line. */
  ridge(base, amp, n = 5) {
    const ph = Array.from({ length: n }, () => this.R() * 6.283);
    const am = Array.from({ length: n }, (_, i) => (amp * (0.5 + this.R() * 0.5)) / (i + 1));
    return (x) => base + am.reduce((s, a, i) => s + a * Math.sin((6.2832 * (i + 1) * x) / this.W + ph[i]), 0);
  }
  ground(y, fill, o) {
    let d = `M-20 ${f(y(-20))}`;
    for (let x = 0; x <= this.W + 20; x += 24) d += `L${x} ${f(y(x))}`;
    this.path(d + `L${this.W + 20} ${this.H + 30}L-20 ${this.H + 30}Z`, fill, o);
  }
  /** Organic blob: foliage, clouds, shadows. */
  blob(x, y, rx, ry, fill, o = {}) {
    const n = o.n ?? 11, j = o.j ?? 0.16, p = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.2832, k = 1 + (this.R() - 0.5) * 2 * j;
      p.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]);
    }
    const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const s = m(p[n - 1], p[0]);
    let d = `M${f(s[0])} ${f(s[1])}`;
    p.forEach((q, i) => { const e = m(q, p[(i + 1) % n]); d += `Q${f(q[0])} ${f(q[1])} ${f(e[0])} ${f(e[1])}`; });
    this.path(d + "Z", fill, o);
  }
  svg(scale) {
    const { W, H } = this, body = this.out.join("");
    // wrapped copies sit under the centre one, so anything crossing an edge continues on the other side
    const wrap = this.wrap === false ? "" : `<use href="#b" x="${W}"/><use href="#b" x="${-W}"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(W * scale)}" height="${Math.round(H * scale)}" viewBox="0 0 ${W} ${H}"><defs><g id="b">${body}</g></defs>${wrap}<use href="#b"/></svg>`;
  }
}

/* ---------- plants ---------- */
export function tree(k, x, y, s, { leaf = ["#4f8a55", "#3f7549", "#76a85f"], trunk = "#6b4a3a" } = {}) {
  k.path(`M${x - 7 * s} ${y}Q${x - 3 * s} ${y - 45 * s} ${x - 12 * s} ${y - 80 * s}L${x - 4 * s} ${y - 82 * s}L${x} ${y - 62 * s}L${x + 9 * s} ${y - 84 * s}L${x + 15 * s} ${y - 80 * s}Q${x + 5 * s} ${y - 45 * s} ${x + 8 * s} ${y}Z`, trunk);
  k.blob(x - 26 * s, y - 92 * s, 34 * s, 27 * s, leaf[1]);
  k.blob(x + 28 * s, y - 94 * s, 36 * s, 28 * s, leaf[1]);
  k.blob(x, y - 116 * s, 46 * s, 36 * s, leaf[0]);
  for (let i = 0; i < 7; i++) k.blob(x + k.r(-42, 36) * s, y - k.r(98, 136) * s, k.r(7, 14) * s, k.r(5, 9) * s, leaf[2], { detail: true, o: 0.75 });
}
export function bloomTree(k, x, y, s, c = ["#ef8fb4", "#dd6f9d", "#ffc1d4"]) {
  k.line(`M${x} ${y}Q${x + 3 * s} ${y - 50 * s} ${x - 4 * s} ${y - 78 * s}M${x} ${y - 46 * s}L${x - 34 * s} ${y - 92 * s}M${x + 1 * s} ${y - 52 * s}L${x + 34 * s} ${y - 96 * s}`, "#6f5058", 7 * s);
  [[-40, 96, 28, 20], [36, 100, 32, 22], [-8, 118, 36, 25], [14, 88, 26, 17]].forEach(([a, b, c1, d], i) => k.blob(x + a * s, y - b * s, c1 * s, d * s, c[i % 2], { j: 0.24 }));
  for (let i = 0; i < 14; i++) k.oval(x + k.r(-62, 62) * s, y - k.r(82, 138) * s, 4.5 * s, 3.5 * s, c[2], { detail: true });
  for (let i = 0; i < 6; i++) k.oval(x + k.r(-55, 55) * s, y - k.r(0, 4), 4 * s, 2 * s, c[0], { detail: true });
}
export function palm(k, x, y, s, leaf = ["#3f7f5a", "#5a9a63"]) {
  k.line(`M${x} ${y}Q${x + 10 * s} ${y - 70 * s} ${x + 4 * s} ${y - 130 * s}`, "#8a6a52", 8 * s);
  for (let i = 0; i < 9; i++) {
    const a = -2.95 + i * 0.35 + k.r(-0.08, 0.08), L = k.r(48, 62) * s, cx = x + 4 * s, cy = y - 130 * s;
    const ex = cx + Math.cos(a) * L, ey = cy + Math.sin(a) * L * 0.7 + 18 * s, mx = cx + Math.cos(a) * L * 0.55, my = cy + Math.sin(a) * L * 0.9 - 8 * s;
    k.path(`M${f(cx)} ${f(cy)}Q${f(mx)} ${f(my - 7 * s)} ${f(ex)} ${f(ey)}Q${f(mx)} ${f(my + 9 * s)} ${f(cx)} ${f(cy + 4 * s)}Z`, leaf[i % 2]);
  }
}
export function bush(k, x, y, s, c = ["#5d9a5b", "#7fb368"]) {
  k.blob(x, y - 12 * s, 30 * s, 17 * s, c[0]); k.blob(x + 24 * s, y - 8 * s, 20 * s, 12 * s, c[0]);
  for (let i = 0; i < 4; i++) k.blob(x + k.r(-18, 28) * s, y - k.r(8, 22) * s, 6 * s, 4 * s, c[1], { detail: true });
}
export function grass(k, x, y, s, c) {
  for (let i = 0; i < 5; i++) k.line(`M${f(x + i * 4 * s)} ${f(y)}q${f(k.r(-4, 4) * s)} ${f(-8 * s)} ${f(k.r(-7, 7) * s)} ${f(-k.r(12, 22) * s)}`, c, 2.6 * s, { detail: true });
}
export function cloud(k, x, y, s, c = "#ffffff") {
  // soft cumulus: one outline of round arcs over a flat, rounded base
  const m = k.R() < 0.5 ? 1 : -1;
  const p = [[-96, -4], [-74, -27], [-34, -47], [16, -55], [56, -33], [94, -5]].map(([a, b]) => [x + a * s + k.r(-5, 5) * s, y + (b + k.r(-4, 4)) * s]);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 1; i < p.length; i++) { const q = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]) * 0.56; d += `A${f(q)} ${f(q)} 0 0 1 ${f(p[i][0])} ${f(p[i][1])}`; }
  d += `Q${f(x + 102 * s)} ${f(y + 12 * s)} ${f(x + 78 * s)} ${f(y + 12 * s)}H${f(x - 80 * s)}Q${f(x - 106 * s)} ${f(y + 12 * s)} ${f(p[0][0])} ${f(p[0][1])}Z`;
  const flip = m < 0 ? `<g transform="translate(${f(2 * x)} 0) scale(-1 1)">` : "<g>";
  k.raw(flip); k.path(d, c, { o: 0.92 }); k.raw("</g>");
}

/* ---------- street ---------- */
export function pole(k, x, y, h, arm = 34) {
  k.rect(x - 3, y - h, 6, h, "#5f5a5c");
  k.rect(x - arm, y - h + 12, arm * 2, 5, "#5f5a5c");
  [-arm + 4, 0, arm - 4].forEach((a) => k.rect(x + a - 2, y - h + 5, 4, 8, "#e8e3d4", { detail: true }));
}
export function wires(k, xs, y, h, arm = 34) {
  for (let i = 0; i < xs.length; i++) {
    const a = xs[i], b = i + 1 < xs.length ? xs[i + 1] : xs[0] + k.W;
    [-arm + 4, arm - 4].forEach((o) => {
      const s = (dx) => `M${f(a + o + dx)} ${f(y - h + 6)}Q${f((a + b) / 2 + o + dx)} ${f(y - h + 44)} ${f(b + o + dx)} ${f(y - h + 6)}`;
      k.line(s(0), "#5f5a5c", 1.8, { o: 0.75 }); if (b > k.W) k.line(s(-k.W), "#5f5a5c", 1.8, { o: 0.75 });
    });
  }
}
export function flat(k, x, y, w, h, { wall, trim, win, tank = true, balcony = true }) {
  k.rect(x, y - h, w, h, wall);
  k.rect(x - 4, y - h - 6, w + 8, 8, trim);
  if (!k.sketch) k.rect(x + w * 0.78, y - h + 2, w * 0.22, h - 2, "#2c3350", { o: 0.08 });
  const cols = Math.max(2, Math.floor(w / 34)), rows = Math.max(2, Math.floor(h / 40)), cw = w / cols, rh = (h - 10) / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const wx = x + c * cw + cw * 0.25, wy = y - h + 12 + r * rh;
    k.rect(wx, wy, cw * 0.5, rh * 0.46, k.R() < 0.16 ? "#fbe6a6" : win, { line: 0.7 });
    if (balcony && c % 2 === 0) k.rect(wx - cw * 0.14, wy + rh * 0.46, cw * 0.78, 5, trim, { detail: true });
  }
  if (tank) { k.rect(x + w * 0.2, y - h - 26, 22, 18, "#3a3f49", { rx: 4 }); k.rect(x + w * 0.2 + 2, y - h - 30, 18, 5, "#4b515d", { rx: 2, detail: true }); }
}
