/**
 * A rider on a bicycle, pedalling. The legs are solved from the pedal circle (two-bone IK) at
 * build time and played back as CSS keyframes, so the feet really stay on the pedals.
 * All loops are named loop-* so the ride can ease them to a stop together.
 */
const C = { x: 94, y: 112 }; // crank centre
const CRANK = 12;
const HIP = { x: 84, y: 60 };
const THIGH = 35, SHIN = 35;
const STEPS = 16;
const deg = (r: number) => (r * 180) / Math.PI;

function solve(theta: number) {
  const f = { x: C.x + CRANK * Math.cos(theta), y: C.y + CRANK * Math.sin(theta) };
  const dx = f.x - HIP.x, dy = f.y - HIP.y, d = Math.min(Math.hypot(dx, dy), THIGH + SHIN - 0.01);
  const a = (THIGH * THIGH - SHIN * SHIN + d * d) / (2 * d), h = Math.sqrt(Math.max(0, THIGH * THIGH - a * a));
  const mx = HIP.x + (a * dx) / d, my = HIP.y + (a * dy) / d;
  // two answers; the knee bends forward, towards the handlebars
  const k1 = { x: mx + (h * dy) / d, y: my - (h * dx) / d }, k2 = { x: mx - (h * dy) / d, y: my + (h * dx) / d };
  const k = k1.x > k2.x ? k1 : k2;
  const thigh = deg(Math.atan2(k.y - HIP.y, k.x - HIP.x));
  const shin = deg(Math.atan2(f.y - k.y, f.x - k.x)) - thigh;
  return { thigh, shin };
}
function keyframes() {
  const rows = Array.from({ length: STEPS + 1 }, (_, i) => solve((i / STEPS) * Math.PI * 2));
  // unwrap so interpolation never spins the long way round
  for (let i = 1; i < rows.length; i++) for (const key of ["thigh", "shin"] as const) {
    while (rows[i][key] - rows[i - 1][key] > 180) rows[i][key] -= 360;
    while (rows[i][key] - rows[i - 1][key] < -180) rows[i][key] += 360;
  }
  const kf = (key: "thigh" | "shin") => rows.map((r, i) => `${((i / STEPS) * 100).toFixed(2)}%{transform:rotate(${r[key].toFixed(2)}deg)}`).join("");
  return `@keyframes loop-thigh{${kf("thigh")}}@keyframes loop-shin{${kf("shin")}}`;
}
const CSS = keyframes();

function Leg({ far = false }: { far?: boolean }) {
  const pants = far ? "#3f4862" : "#4f5a78", shoe = far ? "#2c2f37" : "#3a3d45";
  return (
    <g transform={`translate(${HIP.x} ${HIP.y})`}>
      <g className={`thigh${far ? " far" : ""}`}>
        <rect x="-5" y="-5.5" width={THIGH + 10} height="11" rx="5.5" fill={pants} />
        <g transform={`translate(${THIGH} 0)`}>
          <g className={`shin${far ? " far" : ""}`}>
            <rect x="-4.5" y="-4.5" width={SHIN + 7} height="9" rx="4.5" fill={pants} />
            <path d={`M${SHIN - 3} -4.5h9q4 0 4 4.5v1q0 3.5-3.5 3.5H${SHIN - 3}Z`} fill={shoe} />
          </g>
        </g>
      </g>
    </g>
  );
}

function Wheel({ x }: { x: number }) {
  return (
    <g className="cy-wheel">
      <circle cx={x} cy={C.y} r="29" fill="none" stroke="#3f434b" strokeWidth="5" />
      <circle cx={x} cy={C.y} r="25.5" fill="none" stroke="#c8ccd2" strokeWidth="1" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <line key={i} x1={x} y1={C.y} x2={x + 25 * Math.cos(a)} y2={C.y + 25 * Math.sin(a)} stroke="#b8bcc3" strokeWidth="1" />;
      })}
      <circle cx={x} cy={C.y} r="3.4" fill="#8c9098" />
    </g>
  );
}

export default function Cyclist() {
  const frame = "#6fb8a3", dark = "#4f8f7f";
  return (
    <div className="cyclist" aria-hidden="true">
      <style>{CSS}</style>
      <div className="cy-shadow" />
      <svg viewBox="0 0 200 150" className="cy">
        <Leg far />
        <g className="cy-crank far"><rect x="-1.8" y="-1.8" width={CRANK + 3.6} height="3.6" rx="1.8" fill="#7b8088" transform={`translate(${C.x} ${C.y})`} /></g>
        <Wheel x={46} />
        <Wheel x={154} />
        {/* frame */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M46 ${C.y}L${C.x} ${C.y}L87 70L46 ${C.y}`} stroke={dark} strokeWidth="4" />
          <path d={`M87 70L137 64L${C.x} ${C.y}M137 64L141 76L154 ${C.y}`} stroke={frame} strokeWidth="4.6" />
          <path d="M137 64L134 54Q133 50 138 49L148 48" stroke="#5b5f66" strokeWidth="3" />
          <path d="M87 70L85 63" stroke="#5b5f66" strokeWidth="3" />
        </g>
        <path d="M75 60.5Q85 57 95 60.5L94 63.5H77Z" fill="#3a3d45" />
        <circle cx={C.x} cy={C.y} r="6" fill="#8c9098" />
        {/* the rider */}
        <g className="cy-body">
          <path d="M80 62Q84 44 103 30L113 36Q100 49 94 64Z" fill="#ee8f86" />
          <path d="M99 33Q104 30 109 31L104 39Z" fill="#d97a72" />
          <path d="M108 34Q121 40 128 47Q133 50 139 49" fill="none" stroke="#ee8f86" strokeWidth="7.5" strokeLinecap="round" />
          <circle cx="139.5" cy="49" r="3.6" fill="#c98f6d" />
          <circle cx="116" cy="22" r="9" fill="#c98f6d" />
          <path d="M106.5 20Q107 10 117 10.5Q126 11 125.5 19Q120 16 113 17Q109 18 106.5 20Z" fill="#2f2a2a" />
          <path d="M104 18Q106 6 118 6.5Q129 7.5 127.5 18L125 18Q122 12 115 12.5Q108 13 106.5 18Z" fill="#f6c64a" />
          <path d="M84 40Q80 30 88 26L98 31Q92 36 92 44Z" fill="#7cbfae" />
        </g>
        <Leg />
        <g className="cy-crank"><rect x="-1.8" y="-1.8" width={CRANK + 3.6} height="3.6" rx="1.8" fill="#9aa0a8" transform={`translate(${C.x} ${C.y})`} /></g>
      </svg>
    </div>
  );
}
