"use client";

import { useEffect, useRef, useState } from "react";
import { ceo } from "@/data/site";
import { Reveal, TrackedLink } from "@/components/ui/bits";
import { useUi } from "@/components/Providers";
import { sections as S } from "@/data/site";

export function VideoPoster({ title, poster, length, onPlay }: { title: string; poster: string; length: string; onPlay: () => void }) {
  return (
    <button onClick={onPlay} className="group relative block w-full rounded-[22px] overflow-hidden aspect-video cursor-pointer card-shadow bg-soft2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,21,51,.05),rgba(11,21,51,.45))]" />
      <span className="playbtn" />
      <span className="absolute left-4 bottom-4 z-[2] bg-white/95 text-ink rounded-[10px] px-3 py-[7px] text-[13.5px] font-semibold">
        {title} · {length}
      </span>
    </button>
  );
}

/** Vertical CEO clip: plays silently in place while on screen; tap opens it with sound. */
function CeoVideo() {
  const { openVideo } = useUi();
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = v.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().then(() => setPlaying(true)).catch(() => {});
        else el.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <button
      onClick={() => {
        v.current?.pause();
        openVideo(ceo.video);
      }}
      aria-label="Play the CEO's message with sound"
      className="group relative block w-[min(78vw,360px)] mx-auto aspect-[9/16] rounded-[28px] overflow-hidden cursor-pointer card-shadow bg-ink ring-8 ring-white"
    >
      <video
        ref={v}
        src={ceo.video.src}
        poster={ceo.video.poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,21,51,0)_55%,rgba(11,21,51,.7))]" />
      <span className="absolute left-4 right-4 bottom-4 z-[2] flex items-center justify-between gap-2 text-white">
        <span className="text-[14px] font-semibold leading-tight">
          {ceo.video.title}
          <span className="block text-[12.5px] font-normal opacity-85">{playing ? "Tap for sound" : ceo.video.length}</span>
        </span>
        <span aria-hidden className="w-9 h-9 rounded-full bg-white/20 backdrop-blur grid place-items-center text-base">🔊</span>
      </span>
    </button>
  );
}

export function CeoMessage() {
  return (
    <section className="section">
      <div className="wrap grid lg:grid-cols-[auto_1fr] gap-[clamp(32px,6vw,88px)] items-center lg:max-w-[1100px]">
        <Reveal>
          <CeoVideo />
        </Reveal>
        <Reveal delay={0.1}>
          <span className="eyebrow">{S.ceo.eyebrow}</span>
          <p className="mt-3.5 font-display text-[clamp(24px,2.8vw,34px)] font-bold leading-tight tracking-[-0.02em]">
            <span aria-hidden className="block text-[72px] leading-[.6] text-blue mb-2.5">&ldquo;</span>
            {ceo.quote}
          </p>
          <div className="flex gap-3.5 items-center my-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ceo.photo} alt={ceo.name} className="w-14 h-14 rounded-full object-cover" />
            <div>
              <b className="block">{ceo.name}</b>
              <span className="text-sm text-muted">{ceo.role}</span>
            </div>
          </div>
          <TrackedLink event="cta_demo" params={{ where: "ceo" }} className="btn" href="#demo">
            {S.ceo.cta}
          </TrackedLink>
        </Reveal>
      </div>
    </section>
  );
}
