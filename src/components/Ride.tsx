"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { chapters, type Chapter } from "@/content";
import Cyclist from "./Cyclist";

const STAY_MS = 9000; // time in each chapter while the hero rides on its own
const EXIT_MS = 1900; // must outlast the .sink animation plus its delays

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

/** One endlessly sliding strip. Paint and pencil share the same transform, so they always line up. */
export function Strip({ art, kind, sketchOnly, paintOnly, h }: { art: string; kind: string; sketchOnly?: boolean; paintOnly?: boolean; h?: number }) {
  return (
    <div className={`pan pan-${kind}`} style={h ? ({ "--h": h } as React.CSSProperties) : undefined}>
      {!sketchOnly && <i className="paint" style={{ backgroundImage: `url(/world/${art}.webp)` }} />}
      {!paintOnly && <i className="pencil" style={{ backgroundImage: `url(/world/${art}-sk.webp)` }} />}
    </div>
  );
}

/** A paper kite flown from somewhere in town: it drifts with the town layer and sways on its string. */
function Kite() {
  return (
    <div className="depth depth-kite">
      <div className="kite-run">
        <svg className="kite" viewBox="0 0 120 300">
          <path className="kite-string" d="M58 74C70 140 40 200 66 300" />
          <g className="kite-sway">
            <path d="M58 8L92 44L58 92L24 44Z" fill="#f7b9c4" />
            <path d="M58 8L92 44L58 50Z" fill="#fbd6dc" />
            <path d="M24 44L58 50L58 92Z" fill="#f29fb0" />
            <path d="M58 8V92M24 44H92" stroke="#c9707f" strokeWidth="1.6" />
            <path d="M58 92c-8 12 10 18 0 30s10 18 0 30" fill="none" stroke="#9fc8e8" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Birds() {
  const bird = <svg viewBox="0 0 40 16"><path d="M2 12C8 4 14 4 20 11C26 4 32 4 38 12" /></svg>;
  return (
    <div className="birds" aria-hidden="true">
      <div className="flock">
        <i style={{ top: "0%", left: "0%" }}>{bird}</i>
        <i style={{ top: "38%", left: "16%", animationDelay: "-0.2s" }}>{bird}</i>
        <i style={{ top: "12%", left: "34%", animationDelay: "-0.45s" }}>{bird}</i>
      </div>
    </div>
  );
}

function Place({ ch, state }: { ch: Chapter; state: "on" | "off" }) {
  return (
    <div className={`place ${state === "on" ? "rise" : "sink"}`}>
      {(["far", "mid", "near"] as const).map((k) => (
        <Fragment key={k}>
          {k === "mid" && ch.kite && <Kite />}
          <div className={`depth depth-${k}`}>
            <Strip art={ch.layers[k]} kind={k} paintOnly h={k === "near" ? undefined : ch.heights?.[k]} />
          </div>
        </Fragment>
      ))}
    </div>
  );
}

/** Chapter picker. The active pill is a clipped copy of the row, so text colour and pill move as one. */
function Picker({ cur, onPick }: { cur: number; onPick: (i: number) => void }) {
  const row = useRef<HTMLDivElement>(null);
  const [clip, setClip] = useState<string>();
  useEffect(() => {
    const el = row.current!;
    const fit = () => {
      const b = el.querySelectorAll<HTMLButtonElement>(".pl-base button")[cur];
      if (!b) return;
      const right = el.offsetWidth - b.offsetLeft - b.offsetWidth;
      setClip(`inset(0 ${right}px 0 ${b.offsetLeft}px round 999px)`);
    };
    fit();
    document.fonts?.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, [cur]);
  return (
    <div className="places">
      <p className="places-label">Riding through</p>
      <div className="pl" ref={row}>
        <div className="pl-base">
          {chapters.map((c, i) => (
            <button key={c.id} type="button" onClick={() => onPick(i)} aria-pressed={i === cur}>{c.name}</button>
          ))}
        </div>
        <div className="pl-on" aria-hidden="true" style={{ clipPath: clip }}>
          {chapters.map((c) => <span key={c.id}>{c.name}</span>)}
        </div>
      </div>
      <p className="places-why" key={cur}>{chapters[cur].why}</p>
    </div>
  );
}

/** Ease every looping animation under `root` to a new speed, so the ride slows and starts like a real one. */
function useThrottle(root: React.RefObject<HTMLElement | null>) {
  const rate = useRef(1);
  const raf = useRef(0);
  const loops = useCallback(
    () => (root.current?.getAnimations({ subtree: true }) ?? []).filter((a) => a instanceof CSSAnimation && a.animationName.startsWith("loop-")),
    [root],
  );
  const apply = useCallback(
    (r: number) => {
      rate.current = r;
      for (const a of loops()) {
        if (r === 0) { a.pause(); a.playbackRate = 1; }
        else {
          a.playbackRate = r;
          if (a.playState === "paused") a.play();
        }
      }
    },
    [loops],
  );
  const go = useCallback(
    (target: number, ms = 1100) => {
      cancelAnimationFrame(raf.current);
      const from = rate.current;
      if (from === target) return apply(target);
      const t0 = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / ms);
        const r = lerp(from, target, 1 - Math.pow(1 - t, 3));
        apply(t === 1 ? target : Math.max(0.02, r));
        if (t < 1) raf.current = requestAnimationFrame(step);
      };
      raf.current = requestAnimationFrame(step);
    },
    [apply],
  );
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const sync = useCallback(() => apply(rate.current), [apply]);
  // Stable identity: effects that depend on it must not restart (and lose their timers) on every render.
  return useMemo(() => ({ go, sync }), [go, sync]);
}

export default function Ride() {
  const stage = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [trip, setTrip] = useState(0); // increments on every arrival, so one-shot pieces replay
  const [userPaused, setUserPaused] = useState(false);
  const [docked, setDocked] = useState(false);
  const [still, setStill] = useState(false); // prefers-reduced-motion
  const [away, setAway] = useState(false); // tab hidden, or scene scrolled off on phones
  const throttle = useThrottle(stage);
  const curRef = useRef(0);

  const ridesItself = !userPaused && !still && !away && !docked;

  const travel = useCallback((to: number) => {
    if (to === curRef.current || to < 0) return;
    setLeaving(curRef.current);
    curRef.current = to;
    setCur(to);
    setTrip((t) => t + 1);
  }, []);

  useEffect(() => {
    if (leaving === null) return;
    const t = setTimeout(() => setLeaving(null), EXIT_MS);
    return () => clearTimeout(t);
  }, [leaving, trip]);

  // Warm the next chapter's art so it is decoded before it rises.
  useEffect(() => {
    const t = setTimeout(() => {
      const n = chapters[(cur + 1) % chapters.length].layers;
      for (const src of [n.far, n.mid, n.near]) { const im = new Image(); im.src = `/world/${src}.webp`; im.decode?.().catch(() => {}); }
    }, 2500);
    return () => clearTimeout(t);
  }, [cur]);

  // In the hero the rider tours the chapters on their own.
  useEffect(() => {
    if (!ridesItself) return;
    const t = setTimeout(() => travel((curRef.current + 1) % chapters.length), STAY_MS);
    return () => clearTimeout(t);
  }, [ridesItself, cur, travel]);

  useEffect(() => { throttle.go(ridesItself ? 1 : 0); }, [ridesItself, throttle]);
  useEffect(() => { throttle.sync(); }, [cur, throttle]);
  useEffect(() => { document.querySelector(".side")?.classList.toggle("docked", docked); }, [docked]);

  // Docked: the card shows the chapter you are reading, and you pedal by scrolling.
  useEffect(() => {
    if (!docked) return;
    const onChapter = (e: Event) => travel(chapters.findIndex((c) => c.id === (e as CustomEvent<string>).detail));
    addEventListener("chapter", onChapter);
    const current = document.querySelector<HTMLElement>(".route [aria-current]")?.dataset.id;
    if (current) travel(chapters.findIndex((c) => c.id === current));
    if (userPaused || still) return () => removeEventListener("chapter", onChapter);
    let idle: ReturnType<typeof setTimeout>, lastY = scrollY, lastT = performance.now();
    const onScroll = () => {
      const now = performance.now(), v = Math.abs(scrollY - lastY) / Math.max(8, now - lastT);
      lastY = scrollY; lastT = now;
      throttle.go(Math.min(1.8, 0.55 + v * 0.9), 260);
      clearTimeout(idle);
      idle = setTimeout(() => throttle.go(0, 1300), 140); // coast to a stop
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(idle); throttle.go(0, 600); removeEventListener("scroll", onScroll); removeEventListener("chapter", onChapter); };
  }, [docked, userPaused, still, travel, throttle]);

  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setStill(m.matches);
    const vis = () => setAway(document.hidden);
    on(); m.addEventListener("change", on); document.addEventListener("visibilitychange", vis);
    return () => { m.removeEventListener("change", on); document.removeEventListener("visibilitychange", vis); };
  }, []);

  // Scroll morph: full-width scene -> small card in the sidebar. One rAF per scroll event, transform and clip only.
  useEffect(() => {
    const el = stage.current!;
    const wide = matchMedia("(min-width: 960px)");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const intro = document.querySelector<HTMLElement>(".intro")!;
    const slot = document.querySelector<HTMLElement>(".slot")!;
    const extras = document.querySelector<HTMLElement>(".extras")!;
    const cue = document.querySelector<HTMLElement>(".cue");
    let raf = 0, W = 0, H = 0, R = 1, x0 = 0, sw = 0, sh = 0, sy = 0, iy = 0, heroGap = 0, last = -1;

    const measure = () => {
      W = document.documentElement.clientWidth;
      H = el.offsetHeight;
      R = innerHeight * 0.85;
      const css = getComputedStyle(document.documentElement);
      sy = parseFloat(css.getPropertyValue("--dock-top"));
      sw = slot.offsetWidth; sh = slot.offsetHeight;
      x0 = slot.getBoundingClientRect().left;
      iy = sy + sh + parseFloat(css.getPropertyValue("--dock-gap"));
      heroGap = parseFloat(css.getPropertyValue("--hero-gap"));
      last = -1;
    };
    const draw = () => {
      raf = 0;
      if (!wide.matches || calm.matches) {
        if (last !== -2) { last = -2; for (const n of [el, intro, extras, cue]) n?.removeAttribute("style"); setDocked(false); }
        setAway(document.hidden || scrollY > H);
        return;
      }
      const p = Math.min(1, Math.max(0, scrollY / R));
      // Once docked, follow the sidebar's real position: it scrolls away at the end of the page.
      const top = p === 1 ? slot.getBoundingClientRect().top : sy;
      if (p === last && p < 1) return;
      last = p;
      const e = smooth(p), s = sh / H, S = lerp(1, s, e);
      const vis = lerp(W, sw / s, e), cut = (W - vis) / 2;
      el.style.transform = `translate3d(${lerp(0, x0, e) - cut * S}px, ${lerp(0, top, e)}px, 0) scale(${S})`;
      el.style.clipPath = p === 0 ? "" : `inset(0 ${cut}px round ${(18 * e) / S}px)`;
      intro.style.transform = p === 1 ? "none" : `translate3d(0, ${lerp(H + heroGap - iy, 0, e)}px, 0) scale(${lerp(2, 1, e)})`;
      extras.style.opacity = String(Math.max(0, (p - 0.75) * 4));
      extras.style.visibility = p < 0.75 ? "hidden" : "visible";
      if (cue) cue.style.opacity = String(Math.max(0, 1 - p * 5));
      setDocked((d) => (d ? p > 0.8 : p > 0.94));
    };
    const ask = () => { raf ||= requestAnimationFrame(draw); };
    const re = () => { measure(); ask(); };
    measure(); draw();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", re);
    wide.addEventListener("change", re); calm.addEventListener("change", re);
    document.fonts?.ready.then(re);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", ask); removeEventListener("resize", re);
      wide.removeEventListener("change", re); calm.removeEventListener("change", re);
    };
  }, []);

  const here = chapters[cur];
  return (
    <>
      <div
        ref={stage}
        className="stage"
        data-chapter={here.id}
        data-docked={docked}
        onClick={() => docked && scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
        aria-hidden="true"
      >
        {chapters.map((c) => <div key={c.id} className={`sky sky-${c.id}`} data-on={c.id === here.id}><b /></div>)}
        <div className="cloudband"><Strip art="clouds" kind="clouds" paintOnly /></div>
        <Birds />
        {leaving !== null && <Place key={`${trip - 1}-${chapters[leaving].id}`} ch={chapters[leaving]} state="off" />}
        <Place key={`${trip}-${here.id}`} ch={here} state="on" />
        <div className="depth depth-road"><Strip art="road" kind="road" paintOnly /></div>
        <div key={`s${trip}`} className="sign">
          <b>{here.name}</b>
          <span>{here.sign}</span>
        </div>
        <Cyclist />
        <div className="haze" />
      </div>

      <Picker cur={cur} onPick={travel} />

      {!still && (
        <button type="button" className="throttle" onClick={() => setUserPaused((v) => !v)} aria-pressed={userPaused} aria-label={userPaused ? "Resume the moving scene" : "Pause the moving scene"}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            {userPaused ? <path d="M5 3.2v9.6L12.6 8z" /> : <path d="M4.4 3.4h2.6v9.2H4.4zM9 3.4h2.6v9.2H9z" />}
          </svg>
          {userPaused ? "Ride" : "Pause"}
        </button>
      )}
    </>
  );
}
