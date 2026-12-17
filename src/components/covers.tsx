/* Project covers: light pastel scenes on a soft glowing grid (the grid and glow come from CSS).
   Each loop shows what the project does. They are illustrations, not screenshots. */
const INK = "#2b2a27";
const bar = (x: number, y: number, w: number, c: string, h = 7) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />;
/** A white panel with a soft, stacked shadow (no blur filters, so the loops stay cheap to repaint). */
const panel = (x: number, y: number, w: number, h: number, r = 14, fill = "#fffefb") => (
  <g>
    <rect x={x} y={y + 10} width={w} height={h} rx={r} fill="#6b6a60" opacity=".045" />
    <rect x={x} y={y + 5} width={w} height={h} rx={r} fill="#6b6a60" opacity=".05" />
    <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />
  </g>
);

function MediTrack() {
  const booked: [number, number, string][] = [[0, 0, "#fbe3a6"], [0, 2, "#f8cfc2"], [1, 2, "#cfe6f0"], [2, 0, "#d6eccb"], [2, 3, "#fbe3a6"]];
  return (
    <svg viewBox="0 0 824 380" className="cv">
      {panel(70, 70, 230, 250)}
      <path d="M70 116V84q0-14 14-14H286q14 0 14 14V116Z" fill="#cfe9e1" />
      <text x="90" y="100" fill="#3f6f64" className="t-s">Patient record</text>
      <circle cx="110" cy="152" r="19" fill="#f6dcc2" />
      <path d="M91 151q0-21 19-21t19 21q-19-11-38 0Z" fill="#6a5a50" />
      {bar(142, 141, 100, "#c9cfc9")}
      {bar(142, 157, 64, "#e3e6e1")}
      {[196, 222, 248].map((y, i) => <g key={y}>{bar(90, y, 52, "#e3e6e1")}{bar(156, y, [104, 80, 116][i], "#d3d8d2")}</g>)}
      <rect x="90" y="274" width="190" height="30" rx="8" fill="#f1f7f3" />
      <path d="M102 290h30l7-10 9 19 8-14 5 5h62" fill="none" stroke="#e78d82" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" className="pulse" pathLength="100" />
      {panel(336, 46, 430, 290)}
      <text x="360" y="82" fill={INK} className="t-s">Appointments</text>
      {[0, 1, 2].map((c) => (
        <g key={c}>
          {bar(360 + c * 134, 100, 46, "#dcded8")}
          {[0, 1, 2, 3].map((r) => <rect key={r} x={360 + c * 134} y={118 + r * 50} width="120" height="42" rx="9" fill="#f4f5f1" />)}
        </g>
      ))}
      {booked.map(([c, r, f]) => (
        <g key={`${c}${r}`}>
          <rect x={360 + c * 134} y={118 + r * 50} width="120" height="42" rx="9" fill={f} />
          {bar(372 + c * 134, 130 + r * 50, 56, "rgba(43,42,39,.3)", 6)}
          {bar(372 + c * 134, 142 + r * 50, 34, "rgba(43,42,39,.16)", 6)}
        </g>
      ))}
      <g className="slot-move">
        <rect x="360" y="168" width="120" height="42" rx="9" fill="#7cbfae" />
        {bar(372, 180, 60, "#fffefb", 6)}
        {bar(372, 192, 38, "#c9e8df", 6)}
      </g>
    </svg>
  );
}

function Foot({ flip = false }: { flip?: boolean }) {
  return (
    <g transform={flip ? "translate(330 0) scale(-1 1)" : undefined}>
      <path d="M58 92C40 104 40 142 50 172C58 198 50 222 48 250C46 284 60 304 82 304C106 304 116 284 114 254C112 226 124 204 132 176C142 142 134 106 112 92C94 82 74 82 58 92Z" fill="#fffefb" stroke="#d9c7ee" strokeWidth="3" />
      {[[122, 66, 17, 21], [93, 54, 11, 13], [71, 58, 10, 12], [52, 68, 9, 11], [37, 84, 8, 10]].map(([x, y, a, b]) => (
        <ellipse key={x} cx={x} cy={y} rx={a} ry={b} fill="#fffefb" stroke="#d9c7ee" strokeWidth="3" />
      ))}
      <ellipse cx="62" cy="128" rx="12" ry="17" fill="#fbe3a6" />
      <g className="heat"><ellipse cx="108" cy="126" rx="22" ry="23" fill="#f8cfa8" /><ellipse cx="110" cy="124" rx="12" ry="12" fill="#ee8f86" /></g>
      <g className="heat h2"><ellipse cx="82" cy="274" rx="25" ry="23" fill="#fbe3a6" /><ellipse cx="82" cy="276" rx="11" ry="10" fill="#f4b183" /></g>
    </g>
  );
}

function PlantarIQ() {
  return (
    <svg viewBox="0 0 824 380" className="cv">
      <g transform="translate(70 22)">
        <Foot /><Foot flip />
        <g className="scan"><rect x="8" y="30" width="314" height="3" rx="1.5" fill="#a58fe0" opacity=".7" /><rect x="8" y="33" width="314" height="40" fill="#a58fe0" opacity=".09" /></g>
      </g>
      {panel(456, 62, 314, 256, 18)}
      <text x="482" y="126" fill={INK} className="t-num">97.59%</text>
      <text x="484" y="152" fill="#8b8982" className="t-xs">ConvNeXt-Small, wound images</text>
      <rect x="484" y="166" width="260" height="8" rx="4" fill="#efedf5" />
      <rect x="484" y="166" width="254" height="8" rx="4" fill="#b7a6ea" className="fill" />
      <text x="482" y="230" fill={INK} className="t-num">84.06%</text>
      <text x="484" y="256" fill="#8b8982" className="t-xs">ResNet-18, thermograms</text>
      <rect x="484" y="270" width="260" height="8" rx="4" fill="#efedf5" />
      <rect x="484" y="270" width="219" height="8" rx="4" fill="#f4c07a" className="fill f2" />
    </svg>
  );
}

function Sanchar() {
  const out = [["Summary", "#fbe3a6", 26], ["X thread", "#cfe6f0", 70], ["LinkedIn post", "#d6eccb", 114], ["Advisory", "#f8cfc2", 158], ["Video package", "#e7d9f3", 202]] as const;
  return (
    <svg viewBox="0 0 396 270" className="cv">
      {out.map(([t, c, y], i) => (
        <g key={t}>
          <path d={`M150 135C188 135 184 ${y + 17} 214 ${y + 17}`} fill="none" stroke="#b9c1ea" strokeWidth="2" pathLength="100" className="wire" style={{ animationDelay: `${i * 0.12}s` }} />
          <g className="fan" style={{ animationDelay: `${0.25 + i * 0.12}s` }}>
            <rect x="214" y={y} width="150" height="34" rx="10" fill={c} />
            <text x="228" y={y + 22} fill={INK} className="t-xs">{t}</text>
          </g>
        </g>
      ))}
      {panel(40, 62, 108, 146, 10)}
      <path d="M120 62L148 90H128q-8 0-8-8Z" fill="#e5e9f8" />
      {[90, 108, 126, 144, 162, 180].map((y, i) => <g key={y}>{bar(56, y, [44, 74, 66, 74, 58, 40][i], "#d8dcef", 6)}</g>)}
    </svg>
  );
}

function Fraud() {
  const n = [[58, 140], [140, 70], [150, 196], [238, 122], [330, 66], [334, 188]];
  const links = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]];
  const lit: Record<number, number> = { 0: 0, 2: 0.9, 3: 1.8, 4: 2.7 };
  return (
    <svg viewBox="0 0 396 270" className="cv">
      {links.map(([a, b]) => <line key={`${a}${b}`} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke="#a9cdc4" strokeWidth="2.2" strokeDasharray="2 7" strokeLinecap="round" />)}
      <path d="M58 140L150 196L238 122L330 66" fill="none" stroke="#f1b25e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" pathLength="100" className="trace" />
      {n.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y + 4} r="19" fill="#6b6a60" opacity=".06" />
          <circle cx={x} cy={y} r="19" fill="#fffefb" />
          {i in lit && <circle cx={x} cy={y} r="19" fill="#f6b7ad" className="hot" style={{ animationDelay: `${lit[i]}s` }} />}
          <text x={x} y={y + 5.5} textAnchor="middle" fill="#5b6d68" className="t-xs">₹</text>
        </g>
      ))}
      {["Detector", "Investigator", "Judge"].map((t, i) => (
        <text key={t} x={[40, 150, 290][i]} y="246" fill="#4f6560" className="t-xs cv-role" style={{ animationDelay: `${i * 1.5}s` }}>{t}</text>
      ))}
    </svg>
  );
}

function Melo() {
  const faces = ["#cfe6f0", "#d6eccb", "#fbe3a6", "#f8cfc2", "#e7d9f3"];
  return (
    <svg viewBox="0 0 396 270" className="cv">
      <g className="say">
        <path d="M36 54q0-14 14-14H196q14 0 14 14V88q0 14-14 14H64L44 118l4-16q-12-2-12-14Z" fill="#fffefb" />
        {bar(54, 60, 128, "#ecdde2")}{bar(54, 78, 84, "#f3e8eb")}
      </g>
      <g className="say s2">
        <path d="M358 140q0-14-14-14H204q-14 0-14 14v30q0 14 14 14H332l18 16-3-16q11-2 11-14Z" fill="#eea9be" />
        {bar(208, 146, 124, "#fbe0e8")}{bar(208, 162, 70, "#f5c6d4")}
      </g>
      {faces.map((c, i) => (
        <g key={c} className="mood" style={{ animationDelay: `${i * 0.7}s` }}>
          <circle cx={60 + i * 42} cy="228" r="16" fill={c} />
          <circle cx={55 + i * 42} cy="225" r="1.8" fill={INK} />
          <circle cx={65 + i * 42} cy="225" r="1.8" fill={INK} />
          <path d={`M${54 + i * 42} ${232 + [2, 1, 0, 0, 0][i]}q6 ${[-4, 0, 3, 5, 6][i]} 12 0`} fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

function Bis() {
  return (
    <svg viewBox="0 0 396 270" className="cv">
      {panel(36, 30, 324, 40, 20)}
      <circle cx="60" cy="49" r="6.5" fill="none" stroke="#8b8982" strokeWidth="2.6" />
      <path d="M65 54l5.5 5.5" stroke="#8b8982" strokeWidth="2.6" strokeLinecap="round" />
      {bar(82, 46, 150, "#e5e0cf")}
      {[0, 1, 2].map((i) => {
        const best = i === 2;
        return (
          <g key={i} className={`row-${i}`}>
            {panel(36, 88 + i * 54, 324, 44, 11, best ? "#fff6d8" : "#fffefb")}
            {bar(56, 101 + i * 54, [170, 132, 150][i], best ? "#e6c66d" : "#dedbd0")}
            {bar(56, 116 + i * 54, [104, 160, 96][i], best ? "#f1dc9c" : "#ebe8de")}
            <rect x="304" y={100 + i * 54} width="38" height="20" rx="10" fill={best ? "#f6c64a" : "#efece3"} />
          </g>
        );
      })}
    </svg>
  );
}

export const covers: Record<string, () => React.JSX.Element> = {
  MediTrack,
  PlantarIQ,
  SANCHAR: Sanchar,
  "UPI Fraud Investigation Agents": Fraud,
  Melo,
  "BIS standards RAG engine": Bis,
};
