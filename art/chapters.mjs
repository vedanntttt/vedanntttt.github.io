// Contact sheet of the six career chapters, composed as the page composes them.
import sharp from "sharp";
const dir = "public/world/", out = process.argv[2], X = +(process.argv[3] ?? 500);
export const chapters = [
  ["pune-far", "campus-mid", "campus-near", ["#d4e9f1", "#f7eedf"]],
  ["nanded-far", "nanded-mid", "nanded-near", ["#cde6f1", "#f8f3e2"]],
  ["blr-far", "blr-mid", "blr-near", ["#ddd3ee", "#f9e1d3"]],
  ["pune-far", "hack-mid", "hack-near", ["#d9e7f3", "#fbf0dc"]],
  ["pune-far", "pune-mid", "pune-near", ["#e3e6f2", "#fae8dc"]],
  ["ghat-far", "voco-mid", "voco-near", ["#e6ddf0", "#fbe6dc"]],
];
const VW = 1500, H = 600, k = 0.5, w = VW * k, h = H * k, tiles = [];
const cut = async (f, dx) => { const b = await sharp(dir + f).resize({ width: Math.round(2400 * k) }).toBuffer(); const m = await sharp(b).metadata(); return { input: await sharp(b).extract({ left: Math.round(dx * k), top: 0, width: w, height: m.height }).toBuffer(), h: m.height }; };
for (const [far, mid, near, [a, b]] of chapters) {
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".72" stop-color="${b}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
  const c = [];
  const add = async (f, bottom) => { const q = await cut(f + ".webp", X); c.push({ input: q.input, left: 0, top: Math.round((H - bottom) * k) - q.h }); };
  await add(far, 108); await add(mid, 84); await add(near, 72); await add("road", 0);
  tiles.push({ input: await sharp(bg).composite(c).png().toBuffer(), left: (tiles.length % 2) * (w + 6), top: Math.floor(tiles.length / 2) * (h + 6) });
}
await sharp({ create: { width: w * 2 + 6, height: (h + 6) * 3, channels: 3, background: "#fff" } }).composite(tiles).jpeg({ quality: 86 }).toFile(out);
