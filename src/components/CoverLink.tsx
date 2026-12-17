"use client";

import { useRef } from "react";

/**
 * A project cover that links out. On a mouse, a small "View code" pill trails the cursor
 * with a little spring, so it feels carried rather than glued on.
 */
export default function CoverLink({ href, label, tone, children }: { href: string; label: string; tone: string; children: React.ReactNode }) {
  const pill = useRef<HTMLSpanElement>(null);
  const s = useRef({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, raf: 0, on: false });

  const tick = () => {
    const st = s.current;
    // critically damped-ish spring: stiffness 0.16, damping 0.72
    st.vx = (st.vx + (st.tx - st.x) * 0.16) * 0.72;
    st.vy = (st.vy + (st.ty - st.y) * 0.16) * 0.72;
    st.x += st.vx; st.y += st.vy;
    if (pill.current) pill.current.style.transform = `translate3d(${st.x}px, ${st.y}px, 0)`;
    const still = Math.abs(st.tx - st.x) < 0.3 && Math.abs(st.ty - st.y) < 0.3 && Math.abs(st.vx) < 0.3;
    st.raf = still ? 0 : requestAnimationFrame(tick);
  };
  const aim = (e: React.PointerEvent<HTMLAnchorElement>, jump = false) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect(), st = s.current;
    st.tx = e.clientX - r.left + 14; st.ty = e.clientY - r.top + 14;
    if (jump) { st.x = st.tx; st.y = st.ty - 6; st.vx = st.vy = 0; }
    st.raf ||= requestAnimationFrame(tick);
  };

  return (
    <a
      className={`cover cover-link tone-${tone}`}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      onPointerEnter={(e) => { aim(e, true); e.currentTarget.dataset.hover = String(e.pointerType === "mouse"); }}
      onPointerMove={(e) => aim(e)}
      onPointerLeave={(e) => { e.currentTarget.dataset.hover = "false"; }}
    >
      {children}
      <span ref={pill} className="cover-pill" aria-hidden="true">
        <b>View code<svg viewBox="0 0 12 12"><path d="M3 9l6-6M4.5 3H9v4.5" /></svg></b>
      </span>
    </a>
  );
}
