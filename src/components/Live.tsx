"use client";

import { useEffect, useRef } from "react";

/** Reveals once, and only lets looping illustrations run while they are on screen. */
export default function Live({ children, className = "", as: Tag = "div", ...rest }: { children: React.ReactNode; className?: string; as?: "div" | "article" | "li" | "section" } & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      el.dataset.live = String(e.isIntersecting);
      if (e.isIntersecting) el.dataset.seen = "true";
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    // Already past it (deep link, reload mid-page): show it without a replay.
    if (el.getBoundingClientRect().top < innerHeight * 0.9) el.dataset.seen = "true";
    el.dataset.ready = "true";
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const T = Tag as "div";
  return <T ref={ref as React.RefObject<HTMLDivElement>} className={`live ${className}`} {...rest}>{children}</T>;
}
