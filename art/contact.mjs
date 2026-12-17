// Contact sheet: composes each place as the page does, to judge the art without a browser.
import sharp from "sharp";
const dir = "public/world/", out = process.argv[2], X = +(process.argv[3] ?? 500);
const sky = { pune: ["#d4e9f1", "#f7eedf"], nanded: ["#cde6f1", "#f8f3e2"], blr: ["#ddd3ee", "#f9e1d3"], ghat: ["#d3e1e2", "#eff3ee"] };
const s = 1.3, VW = 1500, H = 600, tiles = [];
const cut = async (f, k, dx) => { const m = await sharp(dir + f).metadata(); const im = sharp(dir + f).resize({ width: Math.round(2400 * k) }); const b = await im.toBuffer(); const mm = await sharp(b).metadata(); return { input: await sharp(b).extract({ left: Math.round(dx * k), top: 0, width: Math.round(VW * k), height: mm.height }).toBuffer(), h: mm.height }; };
for (const sk of [false, true]) for (const [p, [a, b]] of Object.entries(sky)) {
  const k = 0.62, w = Math.round(VW * k), h = Math.round(H * k), e = sk ? "-sk.webp" : ".webp";
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${sk ? "#f7f6f2" : a}"/><stop offset=".72" stop-color="${sk ? "#f7f6f2" : b}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
  const c = []; const add = async (f, bottom, top) => { const q = await cut(f + e, k, X); c.push({ input: q.input, left: 0, top: top !== undefined ? Math.round(top * k) : Math.round((H - bottom) * k) - q.h }); };
  await add("clouds", 0, 30); await add(p + "-far", 108); await add(p + "-mid", 84); await add(p + "-near", 72); await add("road", 0);
  const put = async (f, W, x, y) => { c.push({ input: await sharp(dir + f + e).resize({ width: Math.round(W * k) }).toBuffer(), left: Math.round(x * k), top: Math.round(y * k) }); };
  const ax = 640, ay = 358; await put("auto", 280, ax, ay); await put("wheel", 52, ax + 44, ay + 142); await put("wheel", 48, ax + 180, ay + 144);
  tiles.push({ input: await sharp(bg).composite(c).png().toBuffer(), left: (tiles.length % 2) * (w + 8), top: Math.floor(tiles.length / 2) * (h + 8) });
}
const w = Math.round(VW * 0.62), h = Math.round(H * 0.62);
await sharp({ create: { width: w * 2 + 8, height: (h + 8) * 4, channels: 3, background: "#fff" } }).composite(tiles).jpeg({ quality: 88 }).toFile(out);
