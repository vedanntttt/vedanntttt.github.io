"use client";

import { useEffect, useState } from "react";

/** Nav links in quiet grey; the section you are reading turns dark. */
export default function NavLinks({ items }: { items: { id: string; label: string }[] }) {
  const [on, setOn] = useState(items[0]?.id);
  useEffect(() => {
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) seen.set(e.target.id, e.isIntersecting);
        const first = items.find((i) => seen.get(i.id));
        if (first) setOn(first.id);
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );
    for (const i of items) { const el = document.getElementById(i.id); if (el) io.observe(el); }
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="Main">
      {items.map((n) => (
        <a key={n.id} href={`#${n.id}`} aria-current={n.id === on ? "true" : undefined}>{n.label}</a>
      ))}
    </nav>
  );
}
