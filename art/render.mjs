// SVG -> hand-cut, grainy paint -> WebP. Everything in the post pass is periodic in x so tiles stay seamless.
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { rng } from "./kit.mjs";
import { layers, props } from "./scenes.mjs";

const OUT = new URL("../public/world/", import.meta.url);
mkdirSync(OUT, { recursive: true });
const only = process.argv[2];

// smooth value noise, periodic in x
function field(w, h, cell, seed) {
  const R = rng(seed), nx = Math.max(2, Math.round(w / cell)), ny = Math.ceil(h / cell) + 2, g = new Float32Array(nx * ny);
  for (let i = 0; i < g.length; i++) g[i] = R() * 2 - 1;
  const sm = (t) => t * t * (3 - 2 * t);
  return (x, y) => {
    const u = (((x / w) * nx) % nx + nx) % nx, v = y / cell, i = Math.floor(u), j = Math.min(ny - 2, Math.max(0, Math.floor(v)));
    const a = sm(u - i), b = sm(Math.min(1, Math.max(0, v - j))), i2 = (i + 1) % nx;
    const top = g[j * nx + i] * (1 - a) + g[j * nx + i2] * a, bot = g[(j + 1) * nx + i] * (1 - a) + g[(j + 1) * nx + i2] * a;
    return top * (1 - b) + bot * b;
  };
}
// How far each layer is lifted toward the paper: distance reads as haze, like an old watercolour.
const WASH = { far: [0.6, 0.45], mid: [0.46, 0.38], near: [0.4, 0.34], road: [0.62, 0.5], clouds: [0, 0], balloon: [0.06, 0.08], auto: [0.2, 0.2], wheel: [0.22, 0.24], milestone: [0.16, 0.24], chai: [0.16, 0.2] };
const washOf = (name) => WASH[Object.keys(WASH).find((k) => name.endsWith(k)) ?? "near"];
async function paint(svg, name, { scale, sketch, q, wrap = true, texture = 1 }) {
  const [lift, desat] = washOf(name);
  const { data: src, info } = await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info, out = Buffer.alloc(src.length), s = scale;
  const wob = field(w, h, 46 * s, 11), wob2 = field(w, h, 46 * s, 12), jag = field(w, h, 7 * s, 13), jag2 = field(w, h, 7 * s, 14);
  const wash = field(w, h, 90 * s, 15), tone = field(w, h, 22 * s, 16), str = field(w, h, 3.2 * s, 17), R = rng(99);
  const A = sketch ? 1.5 : 2.6, B = sketch ? 0.55 : 0.8;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let sx = x + (wob(x, y) * A + jag(x, y) * B) * s, sy = y + (wob2(x, y) * A + jag2(x, y) * B) * s;
    sy = Math.min(h - 1.001, Math.max(0, sy));
    sx = wrap ? ((sx % w) + w) % w : Math.min(w - 1.001, Math.max(0, sx));
    const x0 = Math.floor(sx), y0 = Math.floor(sy), fx = sx - x0, fy = sy - y0, x1 = wrap ? (x0 + 1) % w : Math.min(w - 1, x0 + 1), y1 = Math.min(h - 1, y0 + 1);
    let r = 0, g = 0, b = 0, a = 0;
    for (const [px, py, k] of [[x0, y0, (1 - fx) * (1 - fy)], [x1, y0, fx * (1 - fy)], [x0, y1, (1 - fx) * fy], [x1, y1, fx * fy]]) {
      const i = (py * w + px) * 4, al = src[i + 3] * k; r += src[i] * al; g += src[i + 1] * al; b += src[i + 2] * al; a += al;
    }
    const i = (y * w + x) * 4; if (a < 1) continue;
    r /= a; g /= a; b /= a;
    if (!sketch) {
      // wash + crayon strokes (diagonal, stretched) + fine grain
      const stroke = str(x + y * 0.55, (y - x * 0) * 0.28);
      const m = 1 + texture * (wash(x, y) * 0.05 + tone(x, y) * 0.028 + stroke * 0.05 + (R() - 0.5) * 0.07);
      const speck = texture * (R() > 0.93 ? 13 : 0);
      r = r * m + speck; g = g * m + speck; b = b * m + speck;
      const L = r * 0.3 + g * 0.59 + b * 0.11;
      r += (L - r) * desat; g += (L - g) * desat; b += (L - b) * desat;
      r += (247 - r) * lift; g += (246 - g) * lift; b += (242 - b) * lift;
    } else {
      const ink = (244 - r) / 106; if (ink > 0.25) { const u = (R() - 0.5) * 46 + jag(x * 1.7, y * 1.7) * 18; r += u; g += u; b += u; }
    }
    out[i] = Math.max(0, Math.min(255, r)); out[i + 1] = Math.max(0, Math.min(255, g)); out[i + 2] = Math.max(0, Math.min(255, b)); out[i + 3] = Math.min(255, a);
  }
  const file = new URL(`${name}.webp`, OUT);
  const res = await sharp(out, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: q, alphaQuality: 88, effort: 6, smartSubsample: true }).toFile(decodeURIComponent(file.pathname.slice(1)));
  console.log(name, `${w}x${h}`, Math.round(res.size / 1024) + "kB");
}
for (const [name, make] of Object.entries(layers)) {
  if (only && !name.startsWith(only)) continue;
  await paint(make(false).svg(1.3), name, { scale: 1.3, q: 74 });
  if (!name.startsWith("x-")) await paint(make(true).svg(0.62), `${name}-sk`, { scale: 0.62, q: 66, sketch: true });
}
for (const [name, make] of Object.entries(props)) {
  if (only && !name.startsWith(only)) continue;
  const p = make(false);
  await paint(p.svg(p.scale ?? 2.4), name, { scale: p.scale ?? 2.4, q: 86, wrap: false, texture: 0.8 });
  if (p.hasSketch) await paint(make(true).svg(1.6), `${name}-sk`, { scale: 1.6, q: 80, sketch: true, wrap: false });
}
