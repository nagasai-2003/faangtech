"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { campus } from "@/data/content";
import { pad2 } from "@/lib/utils";
import { sections as S } from "@/data/site";

/** Desktop: the section pins and the photos walk past one by one as you scroll. Phone: swipe. */
export function CampusTour() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(1);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 861px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const dist = () => el.scrollWidth - innerWidth;
        const tween = gsap.to(el, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => "+=" + dist(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (s) => setN(Math.min(campus.length, 1 + Math.round(s.progress * (campus.length - 1)))),
          },
        });
        gsap.utils.toArray<HTMLElement>(".campus-slide img", el).forEach((img) =>
          gsap.fromTo(img, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "center center", scrub: true } }),
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="campus" ref={root} className="section bg-ink text-white overflow-hidden">
      <div className="wrap">
        <div className="grid gap-5 mb-[clamp(28px,4vw,48px)] md:grid-cols-[1fr_auto] md:items-end">
          <div className="grid gap-3">
            <span className="eyebrow !text-[#8fb6ff]">{S.campus.eyebrow}</span>
            <h2 className="h2 text-white">{S.campus.title}</h2>
            <p className="lead !text-[#b8c2da]">{S.campus.lead}</p>
          </div>
          <span className="font-mono text-[#b8c2da]" aria-hidden>
            {pad2(n)} / {pad2(campus.length)}
          </span>
        </div>
      </div>
      <div className="no-scrollbar overflow-x-auto snap-x snap-mandatory min-[861px]:overflow-visible" data-lenis-prevent-horizontal>
        <div ref={track} className="flex gap-6 w-max pl-[max(20px,calc((100vw-var(--max))/2+20px))] pr-5 min-[861px]:pr-[10vw]">
          {campus.map((c, i) => (
            <figure key={c.src + i} className="campus-slide m-0 relative flex-none rounded-[22px] overflow-hidden snap-center w-[84vw] aspect-[4/5] min-[861px]:w-[min(62vw,820px)] min-[861px]:aspect-[16/10]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.src} alt={c.alt} loading="lazy" className="w-full h-full object-cover" />
              <figcaption className="absolute left-5 right-5 bottom-5 flex justify-between items-end gap-3">
                <b className="font-display text-[clamp(18px,2vw,26px)] bg-white/95 text-ink px-3.5 py-2 rounded-xl">{c.title}</b>
                <span className="font-mono text-[13px] bg-ink/70 px-2.5 py-1 rounded-lg">{pad2(i + 1)}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
