import { K, tree, bloomTree, palm, bush, grass, cloud, pole, wires, flat } from "./kit.mjs";
const W = 2400;
const L = (H, seed, draw, stroke) => (sketch) => { const k = new K(W, H, sketch, seed, stroke); draw(k); return k; };

/* ---------- hills: the flat-topped basalt mesas of the Deccan ---------- */
function mesa(k, x, base, w, h, c, strata) {
  const t = w * k.r(0.28, 0.4), l = x - w / 2, r = x + w / 2, a = x - t / 2 + k.r(-20, 20), b = a + t, y = base - h;
  k.path(`M${l} ${base + 40}Q${l + w * 0.16} ${base - h * 0.3} ${a - w * 0.09} ${y + h * 0.36}L${a - w * 0.05} ${y + h * 0.16}L${a} ${y + 3}Q${(a + b) / 2} ${y - 5} ${b} ${y + 2}L${b + w * 0.05} ${y + h * 0.18}L${b + w * 0.1} ${y + h * 0.38}Q${r - w * 0.16} ${base - h * 0.28} ${r} ${base + 40}Z`, c);
  [0.2, 0.36].forEach((q, i) => k.line(`M${a - w * (0.04 + i * 0.05)} ${y + h * q}Q${(a + b) / 2} ${y + h * q + 7} ${b + w * (0.04 + i * 0.05)} ${y + h * q + 2}`, strata, 2.4, { detail: true, o: 0.55 }));
}

/* ---------- Pune ---------- */
function gate(k, x, y) { // an old Peshwa-era fort gate
  const st = "#c7a582", sd = "#a98666", wd = "#7a4a36";
  k.rect(x - 250, y - 74, 500, 76, st); for (let i = -250; i < 250; i += 25) k.rect(x + i + 4, y - 84, 14, 11, st, { line: 0.7 });
  k.rect(x - 78, y - 118, 156, 120, st);
  [-104, 104].forEach((o) => { k.path(`M${x + o - 34} ${y + 2}L${x + o - 29} ${y - 132}L${x + o + 29} ${y - 132}L${x + o + 34} ${y + 2}Z`, sd); k.rect(x + o - 33, y - 142, 66, 12, st); for (let i = -30; i < 30; i += 20) k.rect(x + o + i + 2, y - 152, 12, 11, st, { line: 0.7 }); [40, 70, 100].forEach((q) => k.line(`M${x + o - 30} ${y - q}h60`, "#8d6d51", 1.6, { detail: true, o: 0.5 })); });
  k.rect(x - 70, y - 168, 140, 50, wd); k.path(`M${x - 88} ${y - 166}L${x - 72} ${y - 186}L${x + 72} ${y - 186}L${x + 88} ${y - 166}Z`, "#96573d");
  for (let i = 0; i < 5; i++) k.path(`M${x - 62 + i * 26} ${y - 122}v-24q9 -14 18 0v24Z`, "#f0d6a4", { line: 0.8 });
  k.path(`M${x - 36} ${y + 2}V${y - 60}Q${x - 34} ${y - 88} ${x} ${y - 102}Q${x + 34} ${y - 88} ${x + 36} ${y - 60}V${y + 2}Z`, "#8d6a4e"); k.path(`M${x - 27} ${y + 2}V${y - 56}Q${x - 24} ${y - 78} ${x} ${y - 89}Q${x + 24} ${y - 78} ${x + 27} ${y - 56}V${y + 2}Z`, "#4f3128");
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) k.oval(x - 15 + i * 15, y - 12 - j * 14, 1.8, 1.8, "#d8a860", { detail: true });
}
function wada(k, x, y, s = 1) { // tiled-roof house with a timber gallery
  k.rect(x, y - 96 * s, 190 * s, 98 * s, "#f2dfb8"); k.rect(x, y - 52 * s, 190 * s, 7 * s, "#8a553d");
  k.path(`M${x - 16 * s} ${y - 92 * s}L${x + 14 * s} ${y - 130 * s}H${x + 176 * s}L${x + 206 * s} ${y - 92 * s}Z`, "#c8643f");
  for (let i = 0; i < 11; i++) k.line(`M${x + (14 + i * 16) * s} ${y - 127 * s}l${(i - 5) * 2.6 * s} ${32 * s}`, "#a94e30", 1.8, { detail: true, o: 0.6 });
  for (let i = 0; i < 5; i++) { k.rect(x + (12 + i * 36) * s, y - 86 * s, 22 * s, 32 * s, "#5f8f8b", { line: 0.8 }); k.rect(x + (8 + i * 36) * s, y - 60 * s, 30 * s, 8 * s, "#8a553d", { detail: true }); }
  k.rect(x + 80 * s, y - 40 * s, 30 * s, 42 * s, "#8a4a36"); [18, 138].forEach((o) => k.rect(x + o * s, y - 36 * s, 28 * s, 22 * s, "#5f8f8b", { line: 0.8 }));
}
function teaStall(k, x, y) {
  k.rect(x, y - 52, 120, 52, "#3d7f86"); k.rect(x - 5, y - 58, 130, 9, "#e9d6ab"); k.rect(x + 8, y - 40, 104, 28, "#59a0a3", { detail: true });
  k.rect(x + 4, y - 116, 5, 60, "#6b4a3a"); k.rect(x + 111, y - 116, 5, 60, "#6b4a3a");
  for (let i = 0; i < 6; i++) k.path(`M${x - 14 + i * 24.7} ${y - 116}h24.7v15q-12.3 12 -24.7 0Z`, i % 2 ? "#fbf1d8" : "#e2574c"); k.rect(x - 14, y - 121, 148, 8, "#c94a42");
  k.path(`M${x + 24} ${y - 58}l3 -17h22l3 17Z`, "#b9bfc2"); k.path(`M${x + 52} ${y - 66}l11 -8l2 4l-10 10Z`, "#b9bfc2", { detail: true }); [72, 84, 96].forEach((o) => k.path(`M${x + o} ${y - 58}l-1.5 -12h10l-1.5 12Z`, "#c8803f", { line: 0.6 }));
  k.rect(x + 140, y - 22, 52, 6, "#8a6a52"); k.rect(x + 146, y - 18, 5, 18, "#6b4a3a"); k.rect(x + 181, y - 18, 5, 18, "#6b4a3a");
}
const puneFar = L(280, 3, (k) => {
  [[260, 620, 150], [980, 760, 190], [1720, 560, 140], [2160, 420, 165]].forEach(([x, w, h]) => mesa(k, x, 250, w, h, "#b9d0d1", "#9dbbbd"));
  [[620, 520, 92], [1400, 700, 108], [1980, 480, 80]].forEach(([x, w, h]) => mesa(k, x, 262, w, h, "#9cc0b4", "#7fa999"));
  k.ground(k.ridge(236, 9), "#a9c9a4");
});
const puneMid = L(330, 8, (k) => {
  const g = 296, pal = [{ wall: "#f0c9a4", trim: "#d99a72", win: "#7fa6b5" }, { wall: "#dfe3d0", trim: "#a9b697", win: "#7c9fae" }, { wall: "#f3dfa9", trim: "#d9b361", win: "#7fa6b5" }, { wall: "#c9dbe0", trim: "#8fb0bb", win: "#668b9c" }, { wall: "#eebcb0", trim: "#cf8778", win: "#7c9fae" }];
  let i = 0; for (const [x, w, h] of [[60, 110, 150], [182, 84, 196], [280, 120, 120], [1010, 96, 170], [1118, 130, 128], [1570, 100, 186], [1684, 128, 142], [1826, 90, 210], [2120, 120, 150], [2252, 92, 182]]) flat(k, x, g, w, h, pal[i++ % 5]);
  k.ground(k.ridge(290, 4), "#9dbd84");
  gate(k, 720, 300); wada(k, 1310, 300); wada(k, 1934, 300, 0.86);
  [[44, 0.8], [440, 0.9], [985, 0.85], [1262, 0.8], [1548, 0.9], [2106, 0.8], [2368, 0.7]].forEach(([x, s]) => tree(k, x, 304, s));
  for (let n = 0; n < 16; n++) bush(k, k.r(60, 2330), 308, k.r(0.6, 1), ["#7fae6c", "#a3c784"]);
});
const puneNear = L(330, 21, (k) => {
  const g = 312, P = [180, 780, 1380, 1980];
  k.ground(k.ridge(g - 3, 2), "#c2b184");
  [[250, 260], [1110, 230], [1680, 250]].forEach(([x, w]) => { k.rect(x, g - 54, w, 56, "#f3e3c3"); k.rect(x - 4, g - 60, w + 8, 8, "#d8ad7a"); for (let i = 0; i < w / 15; i++) k.blob(x + k.r(0, w), g - k.r(44, 74), k.r(12, 20), k.r(8, 13), k.pick(["#d9487f", "#e76a99", "#c93a6e", "#5c9455"]), { line: 0.6 }); });
  teaStall(k, 900, g); tree(k, 640, g + 2, 1.35); tree(k, 1500, g + 2, 1.5, { leaf: ["#e2623f", "#4f8a55", "#f08a54"] }); tree(k, 2230, g + 2, 1.3);
  P.forEach((x) => pole(k, x, g, 250)); wires(k, P, g, 250);
  for (let i = 0; i < 26; i++) grass(k, k.r(10, 2380), g + 6, k.r(0.7, 1.1), k.pick(["#7fa35c", "#93b368"]));
});

/* ---------- Nanded ---------- */
const nandedFar = L(280, 5, (k) => {
  mesa(k, 500, 258, 900, 70, "#bcd3c4", "#a3c0af"); mesa(k, 1600, 258, 1100, 86, "#c4d8c6", "#a3c0af");
  k.ground(k.ridge(226, 7), "#b9d09a"); for (let i = 0; i < 30; i++) k.blob(k.r(20, 2380), 224, k.r(10, 24), k.r(7, 12), "#93b67d", { line: 0.6 });
  k.rect(-20, 244, W + 40, 60, "#8fc6d2"); for (let i = 0; i < 60; i++) k.line(`M${k.r(0, 2350)} ${k.r(250, 276)}h${k.r(16, 60)}`, "#c9e6e6", 2.2, { detail: true, o: 0.8 });
});
function bridge(k, x, y, n) { // stone arches over the Godavari
  const c = "#d9c09a"; let d = `M${x} ${y - 72}H${x + n * 92}V${y}`;
  for (let i = n - 1; i >= 0; i--) d += `H${x + i * 92 + 80}V${y - 26}A34 34 0 0 0 ${x + i * 92 + 12} ${y - 26}V${y}`;
  k.path(d + `H${x}Z`, c); k.rect(x - 8, y - 82, n * 92 + 16, 11, "#c2a377"); for (let i = 0; i < n * 5; i++) k.rect(x + 4 + i * 18.4, y - 92, 4, 11, "#c2a377", { detail: true });
}
function hospital(k, x, y) {
  k.rect(x, y - 92, 230, 94, "#fbf7ea"); k.rect(x - 5, y - 98, 240, 9, "#7fb9b2"); k.rect(x + 78, y - 130, 74, 40, "#fbf7ea"); k.rect(x + 74, y - 135, 82, 7, "#7fb9b2");
  k.rect(x + 109, y - 124, 12, 30, "#e2574c", { line: 0.7 }); k.rect(x + 100, y - 115, 30, 12, "#e2574c", { line: 0.7 });
  [14, 46, 164, 196].forEach((o) => [80, 42].forEach((q) => k.rect(x + o, y - q, 20, 22, "#8db9c6", { line: 0.8 }))); k.rect(x + 94, y - 48, 42, 50, "#5f9a96"); k.rect(x + 86, y - 58, 58, 8, "#e2574c");
}
const nandedMid = L(330, 14, (k) => {
  bridge(k, 120, 286, 8);
  const y = k.ridge(282, 6); k.ground((x) => y(x) + (x > 60 && x < 920 ? 12 : 0), "#e9cf7d");
  hospital(k, 1180, 294); tree(k, 1150, 296, 0.95); tree(k, 1450, 296, 0.85); palm(k, 1040, 296, 0.95); palm(k, 1086, 297, 0.78);
  [[1560, 240, "#c7cf72"], [1800, 260, "#f0d98c"], [2060, 260, "#a9c571"]].forEach(([x, w, c]) => k.poly([[x, 300], [x + 40, 282], [x + w - 20, 282], [x + w + 20, 300]], c));
  [1640, 1700, 2010].forEach((x) => { k.path(`M${x - 26} 300Q${x - 22} 250 ${x} 244Q${x + 22} 250 ${x + 26} 300Z`, "#e0b356"); k.line(`M${x - 18} 280q18 8 36 0`, "#c4933f", 2, { detail: true }); });
  tree(k, 1900, 300, 1.0); tree(k, 2240, 300, 0.9); tree(k, 60, 300, 0.8); for (let i = 0; i < 14; i++) bush(k, k.r(960, 2330), 306, k.r(0.5, 0.8), ["#8fb35f", "#b5cb74"]);
});
const nandedNear = L(330, 31, (k) => {
  const g = 312, P = [420, 1220, 2020]; k.ground(k.ridge(g - 3, 2), "#caa765");
  const flower = (x, s) => { const y = g - 62 * s; k.line(`M${x} ${g + 2}Q${x + 3} ${g - 30 * s} ${x} ${y}`, "#5f8a45", 4 * s); k.path(`M${x} ${g - 26 * s}q${15 * s} ${-15 * s} ${24 * s} ${-3 * s}q${-10 * s} ${11 * s} ${-24 * s} ${3 * s}Z`, "#6f9c4d", { detail: true }); k.blob(x, y, 16 * s, 16 * s, "#f3b52c", { n: 14, j: 0.22 }); k.oval(x, y, 7.5 * s, 7.5 * s, "#7a4a2c"); };
  for (let x = 560; x < 1130; x += k.r(22, 34)) flower(x, k.r(0.8, 1.15)); for (let x = 1480; x < 1900; x += k.r(24, 36)) flower(x, k.r(0.75, 1.1));
  palm(k, 230, g + 2, 1.5); palm(k, 300, g + 2, 1.2); tree(k, 1330, g + 2, 1.4, { leaf: ["#6d9a4b", "#578540", "#93b85f"] }); tree(k, 2170, g + 2, 1.5, { leaf: ["#6d9a4b", "#578540", "#93b85f"] });
  P.forEach((x) => pole(k, x, g, 240)); wires(k, P, g, 240);
  for (let i = 0; i < 40; i++) grass(k, k.r(10, 2380), g + 6, k.r(0.7, 1.2), k.pick(["#a8954a", "#8fa050"]));
});

/* ---------- Bengaluru ---------- */
const blrFar = L(300, 6, (k) => {
  const c = ["#c9a9cf", "#bd9cc8", "#d6b4cf"]; let x = 20;
  while (x < 2340) { const w = k.r(44, 96), h = k.r(70, 215), q = k.pick(c); if (x + w > 2390) break; k.rect(x, 280 - h, w, h + 30, q, { line: 0.8 }); if (k.R() < 0.3) k.rect(x + w / 2 - 2, 280 - h - 26, 4, 28, q, { line: 0.6 }); for (let i = 0; i < 5; i++) k.rect(x + k.r(6, w - 14), 280 - h + k.r(10, h - 20), 6, 8, "#ffe3a8", { detail: true, o: 0.8 }); x += w + k.r(4, 46); }
  k.ground(k.ridge(262, 5), "#b493bd");
});
function glass(k, x, y, w, h, c, hi) {
  k.path(`M${x} ${y}V${y - h + 18}L${x + w} ${y - h}V${y}Z`, c); for (let i = 1; i < h / 24; i++) k.line(`M${x + 2} ${y - i * 24 + 8}h${w - 4}`, hi, 2, { detail: true, o: 0.5 });
  for (let i = 0; i < (w * h) / 1300; i++) k.rect(x + 5 + Math.floor(k.r(0, (w - 14) / 13)) * 13, y - 16 - Math.floor(k.r(0, (h - 50) / 24)) * 24, 9, 12, "#ffdf9a", { detail: true });
  if (k.sketch) for (let i = 1; i < h / 44; i++) k.line(`M${x + 6} ${y - i * 44}h${w - 12}`, "", 2);
}
const blrMid = L(340, 17, (k) => {
  const g = 306; [[70, 110, 190, "#7f77b5"], [200, 86, 250, "#6a6aa8"], [420, 130, 170, "#9579b5"], [770, 96, 226, "#7671b0"], [900, 130, 180, "#8d7ab8"], [1260, 112, 262, "#6a6aa8"], [1400, 92, 196, "#9579b5"], [1720, 140, 212, "#7671b0"], [1890, 90, 256, "#8d7ab8"], [2180, 120, 200, "#6f6cab"]].forEach(([x, w, h, c]) => glass(k, x, g, w, h, c, "#b9b3dd"));
  k.ground(k.ridge(300, 3), "#8f8a78");
  for (let x = 60; x < W; x += 200) { k.path(`M${x - 9} 312V226L${x - 26} 212H${x + 26}L${x + 9} 226V312Z`, "#cbb9c4"); }
  k.rect(-20, 196, W + 40, 18, "#dccbd2"); k.rect(-20, 190, W + 40, 7, "#c3afbd", { line: 0.6 });
  for (let i = 0; i < 4; i++) { const x = 520 + i * 152; k.path(`M${x} 190V${150}Q${x} 144 ${x + 6} 144H${x + (i === 3 ? 118 : 142)}Q${x + (i === 3 ? 146 : 148)} 146 ${x + 148} ${i === 3 ? 176 : 150}V190Z`, "#f4eef2"); k.rect(x, 178, 148, 7, "#6f4fa0", { line: 0.6 }); for (let j = 0; j < 5; j++) k.rect(x + 9 + j * 26, 152, 19, 17, "#5c5a8c", { line: 0.7 }); }
  [[330, 0.8], [700, 0.7], [1180, 0.85], [1620, 0.8], [2080, 0.9]].forEach(([x, s]) => bloomTree(k, x, 314, s)); for (let n = 0; n < 14; n++) bush(k, k.r(60, 2330), 314, k.r(0.6, 0.9), ["#6d8f74", "#8dab84"]);
});
function lamp(k, x, g) { k.rect(x - 3, g - 205, 6, 207, "#4f4863"); k.line(`M${x} ${g - 203}q4 -22 34 -20`, "#4f4863", 5); k.path(`M${x + 26} ${g - 228}h28l-5 10h-18Z`, "#4f4863"); k.oval(x + 40, g - 216, 9, 5, "#fff0bd", { detail: true }); k.path(`M${x + 32} ${g - 214}h16l34 212h-84Z`, "#ffe9a8", { detail: true, o: 0.13 }); }
const blrNear = L(330, 41, (k) => {
  const g = 312; k.ground(k.ridge(g - 3, 2), "#a08d94");
  [[440, 420], [1500, 480]].forEach(([x, w]) => { for (let i = 0; i <= w; i += 15) k.rect(x + i, g - 48, 4, 50, "#4f4863", { line: 0.5 }); k.rect(x - 4, g - 42, w + 12, 5, "#4f4863", { line: 0.6 }); k.rect(x - 4, g - 12, w + 12, 5, "#4f4863", { line: 0.6 }); });
  [[120, 1.5], [520, 1.7], [760, 1.35], [1280, 1.6], [1640, 1.75], [1900, 1.4], [2260, 1.5]].forEach(([x, s], i) => bloomTree(k, x, g + 2, s, i % 3 === 2 ? ["#f3a9c4", "#e78bb0", "#ffd7e4"] : undefined));
  const x = 980; k.rect(x, g - 84, 150, 86, "#f3dcc0"); k.rect(x - 8, g - 118, 166, 34, "#7a3f4f"); k.rect(x + 10, g - 72, 86, 38, "#5a3b3d"); k.rect(x + 6, g - 34, 94, 7, "#b98560"); k.rect(x + 108, g - 72, 30, 74, "#8b5a4e"); [22, 42, 62].forEach((o) => k.path(`M${x + o} ${g - 34}l-2 -12h12l-2 12Z`, "#d9a05b", { line: 0.5 })); k.oval(x + 75, g - 101, 12, 10, "#f7ead2"); k.path(`M${x + 69} ${g - 106}h12l-1 10h-10Z`, "#7a3f4f", { detail: true });
  [330, 1150, 2070].forEach((p) => lamp(k, p, g));
});

/* ---------- Western Ghats, monsoon ---------- */
function falls(k, x, y, h, s = 1) { k.path(`M${x - 4 * s} ${y}Q${x + 6 * s} ${y + h * 0.4} ${x - 8 * s} ${y + h}H${x + 14 * s}Q${x + 12 * s} ${y + h * 0.4} ${x + 6 * s} ${y}Z`, "#f4faf8", { line: 0.6 }); k.blob(x + 3 * s, y + h, 22 * s, 8 * s, "#f4faf8", { detail: true, o: 0.8 }); }
const ghatFar = L(320, 9, (k) => {
  [[240, 640, 230], [1060, 720, 250], [1880, 700, 215]].forEach(([x, w, h]) => mesa(k, x, 290, w, h, "#a9c5c1", "#8fb1ad"));
  [[640, 600, 170], [1480, 640, 185], [2200, 380, 150]].forEach(([x, w, h]) => mesa(k, x, 298, w, h, "#88ada5", "#6f978f"));
  falls(k, 690, 156, 120); falls(k, 1440, 146, 124, 1.2); falls(k, 1080, 70, 130, 0.8); falls(k, 2180, 176, 90, 0.8);
  k.ground(k.ridge(282, 10), "#7ba595");
});
const ghatMid = L(330, 19, (k) => {
  const a = k.ridge(190, 46, 4), b = k.ridge(250, 26, 5); k.ground(a, "#5f9277"); for (let i = 0; i < 90; i++) { const x = k.r(0, W); k.blob(x, a(x) + k.r(6, 70), k.r(10, 22), k.r(7, 13), k.pick(["#6fa283", "#4f8268", "#7fb08c"]), { detail: true }); }
  falls(k, 860, a(860) + 8, 92, 1.4); falls(k, 1890, a(1890) + 8, 80, 1.1);
  k.ground(b, "#437a5d"); for (let i = 0; i < 130; i++) { const x = k.r(0, W); k.blob(x, b(x) + k.r(2, 60), k.r(12, 24), k.r(8, 14), k.pick(["#4f8a68", "#366a50", "#5f9a74"]), { detail: true }); }
  for (let x = 40; x < 2360; x += k.r(120, 260)) tree(k, x, b(x) + 22, k.r(0.5, 0.75), { leaf: ["#3f7a5a", "#316349", "#5f9a74"], trunk: "#4a4038" });
});
const ghatNear = L(330, 51, (k) => {
  const g = 312, lf = { leaf: ["#2f6b4c", "#25573f", "#4f8f62"], trunk: "#463a33" }; for (let i = 0; i < 46; i++) { const x = k.r(20, 2380); k.blob(x, g - k.r(8, 34), k.r(26, 48), k.r(18, 30), k.pick(["#2f6b4c", "#3b7a56", "#25573f"]), { line: 0.8 }); }
  k.ground(k.ridge(g - 3, 2), "#6f7f6a");
  [[150, 1.6], [420, 1.3], [1010, 1.7], [1560, 1.4], [1840, 1.65], [2270, 1.3]].forEach(([x, s]) => tree(k, x, g + 2, s, lf)); palm(k, 700, g + 2, 1.5, ["#2f6b4c", "#468a60"]); palm(k, 1330, g + 2, 1.35, ["#2f6b4c", "#468a60"]);
  for (let x = 0; x < W; x += 60) { k.path(`M${x + 8} ${g + 4}v-26q0 -8 8 -8h26q8 0 8 8v26Z`, "#f2f0e6"); k.rect(x + 8, g - 12, 42, 9, "#39434a", { detail: true }); }
  for (let i = 0; i < 46; i++) grass(k, k.r(10, 2380), g + 6, k.r(0.8, 1.4), k.pick(["#4f9a5f", "#6bb06c"]));
});

/* ---------- shared ---------- */
/* ---------- career chapters ---------- */
function person(k, x, y, s, shirt, skin = "#d9a27e", hair = "#3d3433") { // seated or standing figure, simple and round
  k.path(`M${x - 11 * s} ${y}Q${x - 12 * s} ${y - 30 * s} ${x} ${y - 32 * s}Q${x + 12 * s} ${y - 30 * s} ${x + 11 * s} ${y}Z`, shirt, { line: 0.7 });
  k.oval(x, y - 42 * s, 8.5 * s, 9.5 * s, skin, { line: 0.7 });
  k.path(`M${x - 9 * s} ${y - 44 * s}Q${x - 8 * s} ${y - 55 * s} ${x} ${y - 54 * s}Q${x + 9 * s} ${y - 54 * s} ${x + 9 * s} ${y - 45 * s}Q${x} ${y - 50 * s} ${x - 9 * s} ${y - 44 * s}Z`, hair, { detail: true });
}
function college(k, x, y) { // long academic block with a clock tower
  const wall = "#f4ead6", trim = "#c98f6d", win = "#9ec3cf";
  k.rect(x - 330, y - 128, 660, 130, wall); k.rect(x - 338, y - 136, 676, 10, trim);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 16; c++) { const wx = x - 312 + c * 40; if (Math.abs(wx - x) < 60) continue; k.rect(wx, y - 116 + r * 38, 22, 24, win, { line: 0.7 }); k.rect(wx - 3, y - 92 + r * 38, 28, 4, trim, { detail: true }); }
  k.rect(x - 58, y - 222, 116, 224, "#efe1c6"); k.path(`M${x - 70} ${y - 220}L${x} ${y - 270}L${x + 70} ${y - 220}Z`, "#c98f6d");
  k.oval(x, y - 188, 22, 22, "#fbf7ec"); k.line(`M${x} ${y - 188}V${y - 202}M${x} ${y - 188}L${x + 10} ${y - 183}`, "#6a5a50", 2.4, { detail: true });
  for (let i = 0; i < 3; i++) k.path(`M${x - 40 + i * 30} ${y - 140}v-26q10-14 20 0v26Z`, win, { line: 0.7 });
  k.path(`M${x - 32} ${y + 2}V${y - 56}Q${x} ${y - 82} ${x + 32} ${y - 56}V${y + 2}Z`, "#8a6a52");
  for (let i = 0; i < 4; i++) k.rect(x - 70 - i * 6, y - 6 + i * 2, 140 + i * 12, 3, "#e3d5bb", { detail: true });
  k.rect(x + 380, y - 160, 4, 162, "#8c8f96"); k.path(`M${x + 384} ${y - 158}h44v28h-44Z`, "#f6c64a", { line: 0.7 }); k.rect(x + 384, y - 149, 44, 9, "#fbf7ec", { detail: true });
}
const campusMid = L(330, 61, (k) => {
  k.ground(k.ridge(294, 4), "#b9d39a");
  college(k, 760, 300);
  flat(k, 1420, 298, 170, 150, { wall: "#e8eef0", trim: "#9fb6bd", win: "#9ec3cf", tank: false });
  flat(k, 1610, 298, 120, 120, { wall: "#f4e3c4", trim: "#d1a877", win: "#9ec3cf" });
  k.rect(1900, 238, 300, 62, "#f0e6d2"); k.path("M1886 240L2050 200L2214 240Z", "#c98f6d"); for (let i = 0; i < 6; i++) k.rect(1918 + i * 48, 254, 26, 30, "#9ec3cf", { line: 0.7 });
  [[120, 1.0], [300, 0.85], [1290, 0.95], [1810, 0.9], [2300, 0.85]].forEach(([x, s]) => tree(k, x, 304, s));
  for (let i = 0; i < 16; i++) bush(k, k.r(60, 2330), 308, k.r(0.6, 0.95), ["#8fbd76", "#b2d38f"]);
});
function bikeStand(k, x, y, n) { // parked bicycles, side on
  k.rect(x - 10, y - 4, n * 46 + 20, 5, "#9aa0a8");
  for (let i = 0; i < n; i++) { const bx = x + i * 46, c = k.pick(["#e58aa6", "#7cbfae", "#8a9be3", "#f4b183"]);
    k.raw(`<g opacity="0.95">`); k.oval(bx, y - 16, 14, 14, "none"); k.raw("</g>");
    k.line(`M${bx - 16} ${y - 16}a14 14 0 1 0 0.1 0M${bx + 22} ${y - 16}a14 14 0 1 0 0.1 0`, "#5b5f66", 2.4);
    k.line(`M${bx - 2} ${y - 16}L${bx + 8} ${y - 36}H${bx + 26}L${bx + 36} ${y - 16}M${bx + 8} ${y - 36}L${bx + 14} ${y - 16}L${bx + 26} ${y - 36}M${bx + 6} ${y - 40}h8M${bx + 26} ${y - 36}l2 -8h6`, c, 3);
  }
}
const campusNear = L(330, 63, (k) => {
  const g = 312; k.ground(k.ridge(g - 3, 2), "#c9c29a");
  for (let x = 0; x < W; x += 260) { k.blob(x + 60, g - 18, 70, 20, "#8fbd76", { line: 0.8 }); k.blob(x + 140, g - 14, 46, 15, "#a6cb88", { detail: true }); }
  bikeStand(k, 520, g, 5); bikeStand(k, 1640, g, 4);
  [380, 1180, 1980].forEach((x) => lamp(k, x, g));
  [[900, 1.4], [1450, 1.25], [2240, 1.35], [150, 1.3]].forEach(([x, s]) => tree(k, x, g + 2, s));
  k.rect(1010, g - 64, 110, 60, "#fbf3e4"); k.rect(1006, g - 68, 118, 8, "#c98f6d"); k.rect(1020, g - 4, 5, 6, "#8a6a52"); k.rect(1106, g - 4, 5, 6, "#8a6a52");
  [[1026, "#f8cfc2"], [1058, "#cfe6f0"], [1088, "#fbe2a4"]].forEach(([x, c]) => k.rect(x, g - 54, 24, 30, c, { line: 0.6 }));
  k.rect(1260, g - 26, 70, 6, "#a77e5c"); k.rect(1266, g - 20, 4, 20, "#8a6a52"); k.rect(1320, g - 20, 4, 20, "#8a6a52");
  for (let i = 0; i < 30; i++) grass(k, k.r(10, 2380), g + 6, k.r(0.7, 1.1), k.pick(["#7fa35c", "#93b368"]));
});
function bunting(k, x0, x1, y, sag) { // string of pennants
  k.line(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + sag} ${x1} ${y}`, "#8c8f96", 1.6);
  const n = Math.floor((x1 - x0) / 26), cols = ["#ec8a80", "#efb84e", "#6fb8a3", "#8f9be0", "#ec88a8"];
  for (let i = 1; i < n; i++) { const t = i / n, px = x0 + (x1 - x0) * t, py = y + sag * 4 * t * (1 - t) * 0.5 + 1; k.poly([[px - 8, py], [px + 8, py], [px, py + 17]], cols[i % cols.length], { line: 0.6 }); }
}
function tent(k, x, y, w, h, a, b) { // striped marquee
  const top = y - h;
  k.rect(x, y - h * 0.55, w, h * 0.55, "#fbf7ec");
  const n = Math.round(w / 34);
  for (let i = 0; i < n; i++) k.poly([[x + (w / n) * i, top + h * 0.45], [x + w / 2, top], [x + (w / n) * (i + 1), top + h * 0.45]], i % 2 ? a : b, { line: 0.6 });
  for (let i = 0; i < n; i++) k.path(`M${x + (w / n) * i} ${top + h * 0.45}q${w / n / 2} 14 ${w / n} 0Z`, i % 2 ? b : a, { line: 0.6 });
  k.rect(x + w / 2 - 2, top - 18, 4, 20, "#8c8f96"); k.poly([[x + w / 2 + 2, top - 18], [x + w / 2 + 22, top - 12], [x + w / 2 + 2, top - 6]], a);
  k.rect(x + w * 0.38, y - h * 0.4, w * 0.24, h * 0.4, "#5a5f73", { detail: true, o: 0.5 });
}
const hackMid = L(330, 71, (k) => {
  k.ground(k.ridge(294, 4), "#c7d9b0");
  // the venue hall, with a big screen
  k.rect(560, 150, 520, 152, "#d9def3"); k.path("M540 152L820 96L1100 152Z", "#8f9be0"); k.rect(640, 182, 360, 84, "#454b72"); k.rect(652, 194, 336, 60, "#7d93ea", { detail: true });
  for (let i = 0; i < 6; i++) k.rect(670 + i * 52, 206 + (i % 3) * 10, 34, 5, "#eef2ff", { detail: true, o: 0.8 });
  tent(k, 180, 300, 230, 150, "#ec8a80", "#fbf3e4"); tent(k, 1250, 300, 260, 170, "#6fb8a3", "#fbf3e4"); tent(k, 1900, 300, 220, 140, "#efb84e", "#fbf3e4");
  bunting(k, 120, 560, 160, 30); bunting(k, 1080, 1260, 156, 18); bunting(k, 1510, 1900, 166, 26);
  // an inflatable entrance arch
  k.path("M1600 302V210Q1600 150 1660 150H1760Q1820 150 1820 210V302H1790V214Q1790 182 1760 182H1660Q1630 182 1630 214V302Z", "#ec88a8");
  [[60, 0.85], [470, 0.8], [1150, 0.9], [2230, 0.85]].forEach(([x, s]) => tree(k, x, 304, s));
});
const hackNear = L(330, 73, (k) => {
  const g = 312; k.ground(k.ridge(g - 3, 2), "#d6cba7");
  // hackers on bean bags with laptops, and flags
  [[300, "#cdd3f5"], [360, "#f4b9b0"], [980, "#b9dccf"], [1040, "#fbe2a4"], [1100, "#f6cad6"], [1760, "#cdd3f5"], [1820, "#b9dccf"]].forEach(([x, c], i) => {
    k.blob(x, g - 12, 26, 15, c, { line: 0.8 }); person(k, x, g - 14, 0.95, k.pick(["#8a9be3", "#7cbfae", "#e58aa6", "#f4b183"]), k.pick(["#d9a27e", "#c98f6d", "#e8b48f"]));
    k.path(`M${x - 4} ${g - 26}l18 -2l4 -16l-3 -1l-4 13l-16 1Z`, "#dfe3ea", { line: 0.6 });
  });
  [[640, "#f4b9b0"], [1400, "#b9dccf"], [2120, "#fbe2a4"]].forEach(([x, c]) => { k.rect(x - 2, g - 180, 4, 182, "#8c8f96"); k.path(`M${x + 2} ${g - 178}q30 6 52 0v64q-22 6-52 0Z`, c, { line: 0.7 }); });
  [[160, 1.3], [1240, 1.35], [2300, 1.25]].forEach(([x, s]) => tree(k, x, g + 2, s));
  for (let i = 0; i < 30; i++) grass(k, k.r(10, 2380), g + 6, k.r(0.7, 1.1), k.pick(["#8fa86a", "#a3b86f"]));
});
function crane(k, x, y, h) {
  const c = "#f2c66b";
  k.rect(x - 9, y - h, 18, h, c); for (let i = 0; i < h / 22; i++) k.line(`M${x - 9} ${y - i * 22}L${x + 9} ${y - i * 22 - 22}`, "#c9963f", 1.6, { detail: true });
  k.rect(x - 150, y - h - 14, 420, 14, c); k.rect(x - 150, y - h - 6, 70, 26, "#9aa0a8");
  k.line(`M${x} ${y - h - 50}L${x - 150} ${y - h - 14}M${x} ${y - h - 50}L${x + 270} ${y - h - 14}`, "#9aa0a8", 2);
  k.rect(x - 5, y - h - 50, 10, 38, c); k.line(`M${x + 200} ${y - h}V${y - h + 96}`, "#6f747c", 1.6); k.rect(x + 176, y - h + 96, 48, 26, "#cfd6de");
  k.rect(x - 22, y - h + 4, 44, 30, "#cfe6f0", { line: 0.7 });
}
const vocoMid = L(330, 81, (k) => {
  k.ground(k.ridge(294, 4), "#b5cfae");
  // a building going up: finished floors below, scaffolding above
  const x = 820, y = 300;
  k.rect(x, y - 110, 300, 112, "#f3ede2"); for (let c = 0; c < 6; c++) k.rect(x + 18 + c * 46, y - 94, 26, 30, c === 2 ? "#ffe7a8" : "#a9c7d3", { line: 0.7 });
  k.rect(x + 120, y - 50, 60, 52, "#8a6a52");
  for (let r = 0; r < 3; r++) k.rect(x, y - 150 - r * 40, 300, 4, "#c9a27a");
  for (let c = 0; c <= 6; c++) k.rect(x + c * 50 - 2, y - 236, 4, 128, "#c9a27a");
  for (let c = 0; c < 6; c++) k.line(`M${x + c * 50} ${y - 112}L${x + c * 50 + 50} ${y - 152}`, "#d8b68e", 1.6, { detail: true });
  crane(k, 1260, 302, 230);
  k.rect(300, 236, 160, 66, "#fbf3e4"); k.path("M290 238L380 210L470 238Z", "#e58aa6"); k.rect(318, 252, 36, 28, "#ffe7a8"); k.rect(370, 252, 70, 28, "#a9c7d3", { line: 0.7 });
  [[1700, 0.9], [1900, 0.8], [2250, 0.85], [120, 0.85], [560, 0.75]].forEach(([x, s]) => tree(k, x, 304, s, { leaf: ["#6fa283", "#4f8268", "#8fbd98"] }));
  for (let i = 0; i < 8; i++) k.poly([[1500 + i * 46, 304], [1508 + i * 46, 284], [1516 + i * 46, 304]], "#f4b183", { line: 0.6 });
});

const vocoNear = L(330, 83, (k) => {
  const g = 312; k.ground(k.ridge(g - 3, 2), "#cfc6a4");
  for (let x = 40; x < W; x += 210) k.blob(x + k.r(0, 60), g - 14, k.r(40, 64), k.r(13, 18), k.pick(["#8fbd98", "#a9cfa6"]), { line: 0.8 });
  for (let x = 700; x < 1300; x += 120) { k.rect(x, g - 40, 96, 12, "#f2c66b", { line: 0.7 }); for (let i = 0; i < 4; i++) k.poly([[x + 8 + i * 24, g - 40], [x + 20 + i * 24, g - 40], [x + 12 + i * 24, g - 28], [x + i * 24, g - 28]], "#4a4d55", { detail: true }); k.rect(x + 6, g - 28, 5, 28, "#9aa0a8"); k.rect(x + 85, g - 28, 5, 28, "#9aa0a8"); }
  [1480, 1530, 1580, 380, 430].forEach((x) => { k.poly([[x - 12, g], [x - 4, g - 34], [x + 4, g - 34], [x + 12, g]], "#f08f5a"); k.rect(x - 7, g - 22, 14, 5, "#fbf6ea", { detail: true }); });
  [[160, 1.2], [1900, 1.3], [2260, 1.15]].forEach(([x, s]) => tree(k, x, g + 2, s, { leaf: ["#6fa283", "#4f8268", "#8fbd98"] }));
  for (let i = 0; i < 30; i++) grass(k, k.r(10, 2380), g + 6, k.r(0.7, 1.1), k.pick(["#7fa35c", "#93b368"]));
});

const road = L(96, 2, (k) => {
  k.rect(-20, 0, W + 40, 12, "#d6cbb0", { line: 0 }); k.rect(-20, 8, W + 40, 70, "#8b8f98"); for (let x = 0; x < W; x += 120) k.poly([[x + 14, 40], [x + 74, 40], [x + 70, 46], [x + 10, 46]], "#f1ecd9");
  for (let x = 0; x < W; x += 120) { k.rect(x, 76, 60, 20, "#f4d27a", { line: 0.8 }); k.rect(x + 60, 76, 60, 20, "#7d818a", { line: 0.8 }); } k.rect(-20, 74, W + 40, 4, "#767a83", { detail: true });
});
const clouds = L(260, 12, (k) => { [[180, 90, 0.9], [560, 170, 0.6], [900, 70, 1.15], [1330, 150, 0.8], [1700, 80, 1.0], [2080, 180, 0.65], [2250, 70, 0.8]].forEach(([x, y, s]) => cloud(k, x, y, s)); });

export const layers = { "campus-mid": campusMid, "campus-near": campusNear, "hack-mid": hackMid, "hack-near": hackNear, "voco-mid": vocoMid, "voco-near": vocoNear, "pune-far": puneFar, "pune-mid": puneMid, "pune-near": puneNear, "nanded-far": nandedFar, "nanded-mid": nandedMid, "nanded-near": nandedNear, "blr-far": blrFar, "blr-mid": blrMid, "blr-near": blrNear, "ghat-far": ghatFar, "ghat-mid": ghatMid, "ghat-near": ghatNear, road, clouds };

/* ---------- props ---------- */
const P = (w, h, draw, o = {}) => (sketch) => { const k = new K(w, h, sketch, 7, o.stroke ?? 3); k.wrap = false; Object.assign(k, o); draw(k); return k; };
const balloon = P(220, 300, (k) => {
  // envelope made of curved gores, clipped to the balloon outline
  const env = "M110 10C175 10 210 55 208 108C206 160 150 196 128 226H92C70 196 14 160 12 108C10 55 45 10 110 10Z";
  const gore = (o) => [[110, 10], [110 + o * 122, 12], [110 + o * 130, 150], [110 + o * 18, 226]];
  const C = (p) => `C${p[1][0]} ${p[1][1]} ${p[2][0]} ${p[2][1]} ${p[3][0]} ${p[3][1]}`;
  const R = (p) => `C${p[2][0]} ${p[2][1]} ${p[1][0]} ${p[1][1]} ${p[0][0]} ${p[0][1]}`;
  k.raw(`<defs><clipPath id="env"><path d="${env}"/></clipPath></defs>`);
  k.path(env, "#fbf3e4");
  k.raw('<g clip-path="url(#env)">');
  const cuts = [-1.15, -0.72, -0.26, 0.26, 0.72, 1.15], cols = ["#f4b9b0", "#fbe2a4", "#fdf7ec", "#fbe2a4", "#f4b9b0"];
  for (let i = 0; i < cuts.length - 1; i++) {
    const a = gore(cuts[i]), b = gore(cuts[i + 1]);
    k.path(`M110 10${C(a)}L${b[3][0]} ${b[3][1]}${R(b)}Z`, cols[i]);
  }
  k.path("M20 150Q110 176 200 150L200 172Q110 198 20 172Z", "#b9dccf", { line: 0.8 });
  k.path("M62 40Q38 70 40 112Q44 90 66 60Z", "#ffffff", { detail: true, o: 0.5 });
  k.raw("</g>");
  k.path("M90 222H130L127 234H93Z", "#c9837b");
  // ropes and basket
  k.line("M94 233L98 262M126 233L122 262M110 234V262", "#9a7f6a", 1.6);
  k.oval(103, 255, 6, 6.5, "#e8b48f"); k.path("M97 254q6-9 12-1z", "#5a4a44", { detail: true });
  k.oval(117, 256, 5.5, 6, "#c98f6d"); k.path("M111.5 255q5.5-8 11-1z", "#3d3433", { detail: true });
  k.path("M94 260H126L123 284Q110 288 97 284Z", "#d4a473");
  k.line("M96 268H124M97 276H123", "#b7875a", 1.4, { detail: true });
  k.line("M103 262V285M110 262V287M117 262V285", "#c59766", 1.2, { detail: true });
  k.rect(92, 258, 36, 5, "#b98656", { rx: 2 });
}, { hasSketch: true, scale: 2.4, stroke: 2.4 });
const milestone = P(120, 130, (k) => { k.path("M12 126V48Q12 8 60 8Q108 8 108 48V126Z", "#f7f3e6"); k.path("M12 54V48Q12 8 60 8Q108 8 108 48V54Z", "#f6bd22"); k.path("M98 126V46Q98 22 78 12Q108 18 108 48V126Z", "#2c3350", { detail: true, o: 0.1 }); for (let i = 0; i < 4; i++) grass(k, 2 + i * 32, 128, 0.9, "#6d9a5b"); }, { scale: 2.4 });
const sign = P(170, 160, (k) => {
  k.rect(38, 60, 7, 98, "#a77e5c"); k.rect(125, 60, 7, 98, "#a77e5c");
  k.rect(8, 10, 154, 84, "#fbf6ea", { rx: 10 }); k.rect(8, 10, 154, 14, "#f2c66b", { rx: 6 }); k.rect(8, 18, 154, 6, "#f2c66b", { detail: true });
  for (let i = 0; i < 5; i++) grass(k, 20 + i * 30, 158, 0.9, "#7fa35c");
}, { scale: 2.4 });
const chai = P(150, 190, (k) => {
  k.oval(84, 176, 62, 9, "#24313a", { o: 0.13 });
  k.path("M30 34L42 168Q44 176 54 176H96Q106 176 108 168L120 34Z", "#eef4f1", { o: 0.95 }); k.path("M34 62L43 156Q45 162 54 162H96Q105 162 107 156L116 62Z", "#c57b3d"); k.path("M34 62L37 92Q75 100 113 92L116 62Z", "#d99455", { detail: true });
  for (let i = 0; i < 6; i++) k.path(`M${43 + i * 11} 98L${47 + i * 9.6} 172H${52 + i * 9.6}L${50 + i * 11} 98Z`, i % 2 ? "#e8ad74" : "#a9622c", { detail: true, o: 0.55 });
  k.oval(75, 62, 41, 8.5, "#e3a86b"); k.oval(68, 61, 22, 4, "#f2c894", { detail: true }); k.path("M30 34Q75 48 120 34Q75 20 30 34Z", "#f7fbf9", { o: 0.9 }); k.path("M36 35Q75 45 114 35Q75 25 36 35Z", "#dfe9e6", { detail: true }); k.path("M41 48L49 150L54 150L48 49Z", "#ffffff", { detail: true, o: 0.6 });
}, { scale: 2.4 });
export const props = { sign };
