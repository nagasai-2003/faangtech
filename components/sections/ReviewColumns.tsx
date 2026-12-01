"use client";

import { useState } from "react";
import { Face } from "@/components/ui/bits";
import { ReadMore } from "@/components/ui/ReadMore";

type Review = { text: string; name: string; meta?: string };

// Column layout: 1 column on phones, 2 on tablets, 3 on desktop.
// Columns 1 and 3 drift up, column 2 drifts down; hover (or keyboard focus) pauses a column.
const COLUMNS = [
  // ~18–20px per second on desktop: slow enough to read while it moves.
  { show: "", reverse: false, duration: "84s" },
  { show: "hidden md:block", reverse: true, duration: "96s" },
  { show: "hidden lg:block", reverse: false, duration: "90s" },
];

export function ReviewColumns({ reviews }: { reviews: Review[] }) {
  if (!reviews.length) return null;
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {COLUMNS.map((col, c) => {
        // Every column shows every review, each starting at a different one so neighbours don't line up.
        const offset = (c * 2) % reviews.length;
        const list = reviews.map((_, i) => reviews[(i + offset) % reviews.length]);
        return <Column key={c} list={list} className={col.show} reverse={col.reverse} duration={col.duration} />;
      })}
    </div>
  );
}

function Column({ list, className, reverse, duration }: { list: Review[]; className: string; reverse: boolean; duration: string }) {
  // Shared by both copies of the loop, so an opened review stays the same height in each and the loop never jumps.
  const [open, setOpen] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  const group = (copy: 0 | 1) => (
    <div className={`grid gap-4 pb-4 ${copy ? "vdup" : ""}`} aria-hidden={copy ? true : undefined}>
      {list.map((r, i) => (
        <article key={i} className="bg-paper border border-line rounded-[var(--r)] p-[22px] grid gap-3.5 content-start">
          <span className="text-[#f5a524] tracking-[2px]">★★★★★</span>
          <ReadMore text={r.text} className="text-ink2 text-[15.5px]" open={open.has(i)} onToggle={() => toggle(i)} tabIndex={copy ? -1 : undefined} />
          <footer className="flex gap-2.5 items-center text-sm">
            <Face name={r.name + (r.meta ?? "")} className="w-[38px] h-[38px] rounded-full" textClass="text-sm" />
            <div>
              <b>{r.name}</b>
              <span className="block text-muted text-[13px]">{r.meta}</span>
            </div>
          </footer>
        </article>
      ))}
    </div>
  );

  return (
    <div className={`vmarq ${className}`}>
      <div className={`vtrack ${reverse ? "vtrack-rev" : ""}`} style={{ animationDuration: duration }}>
        {group(0)}
        {group(1)}
      </div>
    </div>
  );
}
