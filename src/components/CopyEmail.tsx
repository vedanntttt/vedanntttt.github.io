"use client";

import { useRef, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setState("copied"); } catch { setState("failed"); }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2200);
  };
  return (
    <button type="button" className="btn btn-line copy" onClick={copy} data-state={state}>
      <span data-on={state === "idle"}>Copy email</span>
      <span data-on={state === "copied"}>Copied</span>
      <span data-on={state === "failed"}>Select it above</span>
      <span className="sr" aria-live="polite">{state === "copied" ? "Email copied" : ""}</span>
    </button>
  );
}
