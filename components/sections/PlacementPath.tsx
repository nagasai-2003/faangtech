"use client";

import { useRef, useState, type MouseEvent } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { path, type PathStep } from "@/data/content";
import { SectionHead } from "@/components/ui/bits";
import { useUi } from "@/components/Providers";

const TINTS = ["#e8f0ff", "#e6f6ff", "#e9f8ef", "#fff4e0", "#f3ecff", "#e6f7f1"];

/** Image (or a styled panel until one is added). Tilts toward the mouse on desktop. */
function StepImage({ s, i }: { s: PathStep; i: number }) {
  const card = useRef<HTMLDivElement>(null);
  const tilt = (e: MouseEvent<HTMLDivElement>) => {
    const el = card.current;
    if (!el || !matchMedia("(hover: hover)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, { rotateY: x * 10, rotateX: -y * 8, duration: 0.4, ease: "power2.out" });
  };
  const reset = () => card.current && gsap.to(card.current, { rotateY: 0, rotateX: 0, duration: 0.6, ease: "power3.out" });

  return (
    <div className="[perspective:900px]">
      <div
        ref={card}
        onMouseMove={tilt}
        onMouseLeave={reset}
        className="path-img relative aspect-[4/3] rounded-[20px] overflow-hidden border border-line card-shadow [transform-style:preserve-3d] will-change-transform"
        style={{ background: TINTS[i % TINTS.length] }}
      >
        {s.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={s.image} alt={s.title} loading="lazy" className="path-zoom absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="path-zoom absolute inset-0 grid place-items-center">
            <span aria-hidden className="font-display font-extrabold text-[clamp(80px,10vw,140px)] leading-none text-blue/15">
              {i + 1}
            </span>
            <span className="absolute left-4 bottom-4 font-mono text-[11.5px] tracking-[0.1em] uppercase text-blue/70">Step {i + 1}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Vertical path. As you scroll: the centre line fills with a glowing dot at its tip, each step slides in from its
 * side, images zoom from 115% to 100%, the current step pulses and finished steps turn into ticks.
 * Tap a number to jump to that step.
 */
export function PlacementPath() {
  const root = useRef<HTMLDivElement>(null);
  const { lenis } = useUi();
  const [p, setP] = useState(1);
  const [active, setActive] = useState(path.length);

  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setP(0);
      setActive(0);
      ScrollTrigger.create({ trigger: root.current, start: "top 55%", end: "bottom 55%", scrub: true, onUpdate: (s) => setP(s.progress) });

      const rows = gsap.utils.toArray<HTMLElement>("[data-path-row]");
      const desktop = matchMedia("(min-width: 768px)").matches;
      rows.forEach((row, i) => {
        // a step lights up the moment the line's tip (55% down the screen) reaches its number
        ScrollTrigger.create({
          trigger: row.querySelector("button"),
          start: "center 55%",
          onEnter: () => setActive((a) => Math.max(a, i + 1)),
          onLeaveBack: () => setActive(i),
        });
        const fromX = desktop ? (i % 2 ? 60 : -60) : 0;
        gsap.from(row.querySelector(".path-text"), { x: fromX, y: desktop ? 0 : 24, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 80%" } });
        gsap.from(row.querySelector(".path-img"), { x: -fromX, y: desktop ? 0 : 24, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 80%" } });
        gsap.fromTo(row.querySelector(".path-zoom"), { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: row, start: "top bottom", end: "center center", scrub: true } });
      });
    },
    { scope: root },
  );

  const jump = (i: number) => {
    const row = root.current?.querySelectorAll<HTMLElement>("[data-path-row]")[i];
    if (!row) return;
    const y = row.getBoundingClientRect().top + scrollY - innerHeight * 0.3;
    if (lenis.current) lenis.current.scrollTo(y, { duration: 1.1 });
    else scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section id="process" className="section bg-soft overflow-hidden">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="The path"
          title="From day one to offer letter"
          lead="Six steps. Every student goes through all of them, and the placement team joins from day one."
        />

        <div ref={root} className="relative max-w-[1100px] mx-auto">
          {/* the line: left edge on phones, centre on desktop */}
          <div className="absolute top-2 bottom-2 left-[27px] md:left-1/2 md:-translate-x-1/2 w-[3px] rounded bg-soft2" aria-hidden>
            <i className="absolute inset-0 rounded bg-gradient-to-b from-blue to-green origin-top" style={{ transform: `scaleY(${p.toFixed(3)})` }} />
            <i
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-green shadow-[0_0_0_6px_rgba(25,163,95,.18),0_0_24px_6px_rgba(25,163,95,.45)] transition-opacity"
              style={{ top: `${(p * 100).toFixed(2)}%`, opacity: p > 0.005 && p < 0.995 ? 1 : 0 }}
            />
          </div>

          <ol className="relative grid gap-[clamp(40px,7vw,96px)]">
            {path.map((s, i) => {
              const done = i < active - 1;
              const current = i === active - 1;
              const flip = i % 2 === 1;
              return (
                <li key={s.title} data-path-row className="relative grid grid-cols-[56px_1fr] gap-x-5 md:grid-cols-[1fr_72px_1fr] md:gap-x-8 items-center">
                  <button
                    onClick={() => jump(i)}
                    aria-label={`Go to step ${i + 1}: ${s.title}`}
                    className={`relative z-[1] self-start md:self-center md:col-start-2 md:row-start-1 md:mx-auto w-14 h-14 rounded-full grid place-items-center font-display font-extrabold text-lg border-[3px] cursor-pointer transition-all duration-500 hover:scale-110 ${
                      done || current ? "bg-blue border-blue text-white shadow-[0_8px_20px_-8px_rgba(31,95,214,.9)]" : "bg-paper border-soft2 text-muted hover:border-blue hover:text-blue"
                    } ${current ? "scale-110" : ""}`}
                  >
                    {current && <span aria-hidden className="absolute -inset-[7px] rounded-full border-2 border-blue/40 animate-ping [animation-duration:1.8s]" />}
                    {done ? (
                      <svg viewBox="0 0 20 20" className="w-6 h-6" aria-hidden>
                        <path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      i + 1
                    )}
                  </button>

                  <div className={`path-text col-start-2 md:row-start-1 ${flip ? "md:col-start-3" : "md:col-start-1 md:text-right"}`}>
                    <div className={`grid gap-2 transition-opacity duration-500 ${done || current ? "opacity-100" : "md:opacity-55"}`}>
                      <span className={`font-mono text-[12px] tracking-[0.12em] uppercase ${done ? "text-green" : "text-blue"}`}>
                        Step {i + 1}
                        {done ? " · done" : current ? " · you are here" : ""}
                      </span>
                      <h3 className="text-[clamp(22px,2.4vw,30px)] font-extrabold tracking-[-0.02em] leading-tight">{s.title}</h3>
                      <p className="text-[15.5px] text-ink2 font-medium">{s.text}</p>
                      <p className={`text-[15px] text-muted leading-relaxed max-w-[440px] ${flip ? "" : "md:ml-auto"}`}>{s.detail}</p>
                    </div>
                  </div>

                  <div className={`col-start-2 mt-4 md:mt-0 md:row-start-1 ${flip ? "md:col-start-1" : "md:col-start-3"}`}>
                    <StepImage s={s} i={i} />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
