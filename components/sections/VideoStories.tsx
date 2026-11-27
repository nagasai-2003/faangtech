"use client";

import { useRef } from "react";
import { stories, type Story } from "@/data/content";
import { SectionHead } from "@/components/ui/bits";
import { useUi } from "@/components/Providers";
import { gradientFor, initials } from "@/lib/utils";

/** One vertical story card. On a mouse, hovering plays a silent preview; tapping opens the full video with sound. */
function StoryCard({ s }: { s: Story }) {
  const { openVideo } = useUi();
  const prev = useRef<HTMLVideoElement>(null);
  const canHover = () => typeof window !== "undefined" && matchMedia("(hover: hover)").matches;

  return (
    <button
      onClick={() => {
        prev.current?.pause();
        openVideo({ title: `${s.name}'s story`, src: s.src, poster: s.poster, youtubeId: s.youtubeId, vertical: true });
      }}
      onMouseEnter={() => {
        if (!canHover() || !prev.current) return;
        prev.current.currentTime = 0;
        prev.current.play().catch(() => {});
      }}
      onMouseLeave={() => prev.current?.pause()}
      className="group snap-start rounded-[20px] overflow-hidden cursor-pointer text-left bg-paper border border-line card-shadow grid grid-rows-[auto_1fr] transition-[translate,box-shadow] hover:-translate-y-1"
      aria-label={`Play ${s.name}'s story`}
    >
      <span className="relative block aspect-[9/16] overflow-hidden" style={{ background: gradientFor(s.name) }}>
        {s.poster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={s.poster} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <span aria-hidden className="absolute inset-0 grid place-items-center font-display font-extrabold text-[64px] text-white/90">
          {initials(s.name)}
        </span>
      )}
      {s.src && (
        <video
          ref={prev}
          src={s.src}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      <span className="playbtn transition-[transform,opacity] group-hover:scale-110 group-hover:opacity-0" />
      </span>
      <span className="px-4 pt-3.5 pb-4 grid gap-1 content-start">
        {s.quote && <b className="font-display text-[16px] leading-snug tracking-[-0.01em] text-ink">&ldquo;{s.quote}&rdquo;</b>}
        <span className="font-semibold text-[14.5px] leading-snug text-ink">{s.name}</span>
        {s.note && <span className="text-[12.5px] text-muted">{s.note}</span>}
      </span>
    </button>
  );
}

export function VideoStories() {
  const rail = useRef<HTMLDivElement>(null);
  const move = (dir: number) => {
    const el = rail.current;
    const card = el?.querySelector("button");
    if (el && card) el.scrollBy({ left: dir * (card.clientWidth + 18) * 2, behavior: "smooth" });
  };

  return (
    <section id="stories" className="section bg-soft">
      <div className="wrap">
        <SectionHead
          eyebrow="In their words"
          title="Hear it from our students"
          lead={`${stories.length} students on what changed for them. Tap any card to watch with sound.`}
          aside={
            <div className="flex gap-2">
              {[-1, 1].map((d) => (
                <button key={d} onClick={() => move(d)} aria-label={d < 0 ? "Previous stories" : "Next stories"} className="w-[46px] h-[46px] rounded-full border border-line bg-paper text-lg cursor-pointer hover:border-ink">
                  {d < 0 ? "←" : "→"}
                </button>
              ))}
            </div>
          }
        />
        <div
          ref={rail}
          className="no-scrollbar grid grid-flow-col auto-cols-[clamp(220px,23%,280px)] gap-[18px] overflow-x-auto snap-x snap-mandatory pb-3"
          data-lenis-prevent-horizontal
        >
          {stories.map((s) => (
            <StoryCard key={s.name + (s.src ?? s.youtubeId)} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
