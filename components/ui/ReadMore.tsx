"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Text clamped to `lines` lines, with a "Read more" / "Read less" toggle shown only when it actually overflows.
 * Pass `open` + `onToggle` to control it from outside (e.g. to keep duplicated marquee copies in sync).
 */
export function ReadMore({
  text,
  lines = 6,
  className = "",
  open: openProp,
  onToggle,
  tabIndex,
}: {
  text: string;
  lines?: number;
  className?: string;
  open?: boolean;
  onToggle?: () => void;
  tabIndex?: number;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [openState, setOpenState] = useState(false);
  const open = openProp ?? openState;
  const toggle = onToggle ?? (() => setOpenState((o) => !o));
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
          onClick={toggle}
          tabIndex={tabIndex}
          aria-expanded={open}
          className="text-sm font-semibold text-blue hover:underline underline-offset-2 cursor-pointer"
        >
          {open ? "Read less" : "Read more"}
        </button>
      )}
    </div>
  );
}
