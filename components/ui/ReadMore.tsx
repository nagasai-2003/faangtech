"use client";

import { useEffect, useRef, useState } from "react";

/** Text clamped to `lines` lines, with a "Read more" / "Read less" toggle shown only when it actually overflows. */
export function ReadMore({ text, lines = 6, className = "" }: { text: string; lines?: number; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      if (!open) setOverflows(el.scrollHeight > el.clientHeight + 1);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open, text]);

  return (
    <div className="grid gap-1.5 justify-items-start">
      <p
        ref={ref}
        className={`${className} whitespace-pre-line`}
        style={open ? undefined : { display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: lines, overflow: "hidden" }}
      >
        &ldquo;{text}&rdquo;
      </p>
      {(overflows || open) && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="text-sm font-semibold text-blue hover:underline underline-offset-2 cursor-pointer"
        >
          {open ? "Read less" : "Read more"}
        </button>
      )}
    </div>
  );
}
