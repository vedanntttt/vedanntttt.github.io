"use client";

import { useEffect, useRef, useState } from "react";

type Stop = { id: string; label: string };

/**
 * The page as a route. A small bicycle wheel rolls down a dotted line, waits at each chapter
 * while you read it, then rolls on to the next. It trails the scroll on a soft spring and turns
 * by exactly the distance it travels. It also tells the ride which chapter you are in.
 */
export default function Route({ stops }: { stops: Stop[] }) {
  const list = useRef<HTMLOListElement>(null);
  const wheel = useRef<HTMLSpanElement>(null);
  const trail = useRef<HTMLSpanElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const ol = list.current!, b = wheel.current!, tr = trail.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let ys: number[] = [], tops: number[] = [], raf = 0, y = 0, v = 0, target = 0, lastAt = -1;

    const measure = () => {
      ys = [...ol.querySelectorAll<HTMLElement>("li")].map((li) => li.offsetTop + li.offsetHeight / 2);
      tops = stops.map((s) => {
        const el = document.getElementById(s.id);
        return el ? el.getBoundingClientRect().top + scrollY : 0;
      });
    };
    const aim = () => {
      const a = scrollY + innerHeight * 0.4;
      const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      let pos = 0;
      if (end) pos = stops.length - 1;
      else {
        let i = 0;
        while (i < tops.length - 1 && a >= tops[i + 1]) i++;
        const span = (tops[i + 1] ?? tops[i]) - tops[i];
        const t = span > 0 ? Math.min(1, Math.max(0, (a - tops[i]) / span)) : 0;
        // wait at the stop for the first 60% of the section, then drift to the next
        const u = Math.min(1, Math.max(0, (t - 0.6) / 0.4));
        pos = a < tops[0] ? 0 : i + (i < stops.length - 1 ? u * u * (3 - 2 * u) : 0);
      }
      const i = Math.floor(pos), f = pos - i;
      target = ys[i] + ((ys[i + 1] ?? ys[i]) - ys[i]) * f;
      const near = Math.round(pos);
      if (near !== lastAt) { lastAt = near; setAt(near); dispatchEvent(new CustomEvent("chapter", { detail: stops[near].id })); }
    };
    const draw = (y0: number) => {
      // a wheel rolls: it turns by exactly the distance it travels
      b.style.transform = `translate3d(0, ${y0}px, 0) rotate(${(y0 / 11) * (180 / Math.PI)}deg)`;
      const span = ys.length ? ys[ys.length - 1] - ys[0] : 0;
      tr.style.transform = `scaleY(${span > 0 ? Math.max(0, (y0 - ys[0]) / span) : 0})`;
    };
    const tick = () => {
      v = (v + (target - y) * 0.06) * 0.8; // soft spring: slow to start, gentle to settle
      y += v;
      draw(y);
      raf = Math.abs(target - y) < 0.2 && Math.abs(v) < 0.05 ? 0 : requestAnimationFrame(tick);
      if (!raf) draw(target);
    };
    const onScroll = () => {
      aim();
      if (calm.matches) { y = target; v = 0; draw(y); return; }
      raf ||= requestAnimationFrame(tick);
    };
    const re = () => { measure(); onScroll(); };
    measure(); aim(); y = target; draw(y);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", re);
    document.fonts?.ready.then(re);
    const late = setTimeout(re, 1500); // after images and reveals settle
    return () => { cancelAnimationFrame(raf); clearTimeout(late); removeEventListener("scroll", onScroll); removeEventListener("resize", re); };
  }, [stops]);

  return (
    <nav className="route" aria-label="Sections">
      <span className="route-line" aria-hidden="true"><span ref={trail} /></span>
      <ol ref={list}>
        {stops.map((s, i) => (
          <li key={s.id} data-state={i < at ? "past" : i === at ? "here" : "ahead"}>
            <a href={`#${s.id}`} data-id={s.id} aria-current={i === at ? "location" : undefined}>{s.label}</a>
          </li>
        ))}
      </ol>
      <span ref={wheel} className="route-wheel" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" fill="#fbf6ea" stroke="#3f434b" strokeWidth="2.6" />
          <path d="M12 3.5V20.5M3.5 12H20.5M6 6l12 12M18 6L6 18" stroke="#b8bcc3" strokeWidth="1" />
          <circle cx="12" cy="12" r="2.4" fill="#6fb8a3" />
        </svg>
      </span>
    </nav>
  );
}
