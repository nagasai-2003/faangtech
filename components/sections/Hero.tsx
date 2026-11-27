"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useInView } from "motion/react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { placements } from "@/data/placements";
import { ceo, stats } from "@/data/site";
import { Face, Sample, TrackedLink } from "@/components/ui/bits";
import { useUi } from "@/components/Providers";
import { lpa } from "@/lib/utils";

// Hero cards rotate through students placed at ₹5 LPA or more.
const HERO_MIN_LPA = 5;
const top = placements.filter((p) => p.package >= HERO_MIN_LPA).sort((a, b) => b.package - a.package);

function Counter({ value, prefix = "", suffix = "", decimals = 0 }: { value: number; prefix?: string; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(value);
  useEffect(() => {
    if (!inView || reduce) return;
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - start) / 1400));
      setN(value * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    // Browsers pause animation frames in background tabs; always land on the real number.
    const done = setTimeout(() => {
      cancelAnimationFrame(raf);
      setN(value);
    }, 1600);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
    };
  }, [inView, reduce, value]);
  return (
    <b ref={ref} className="block whitespace-nowrap font-display text-[clamp(22px,2vw,34px)] font-extrabold tracking-[-0.03em] tabular-nums">
      {prefix}
      {n.toFixed(decimals)}
      {suffix}
    </b>
  );
}

export function Hero() {
  const { openVideo } = useUi();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduce || top.length < 2) return;
    const a = setInterval(() => setI((x) => (x + 1) % top.length), 3200);
    return () => {
      clearInterval(a);
    };
  }, [reduce]);

  useGSAP(
    () => {
      if (reduce) return;
      gsap.to(".hero-photo img", { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    },
    { scope: root },
  );

  const faces = [0, 1, 2].map((k) => top[(i + k) % top.length]);

  return (
    <section ref={root} className="hero-bg relative overflow-hidden pt-[clamp(40px,6vw,80px)] pb-[clamp(56px,7vw,96px)]">
      <div className="wrap grid lg:grid-cols-[1fr_1.15fr] gap-[clamp(28px,4vw,56px)] items-center">
        <div>
          <motion.span className="badge" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            100% placement assistance · dedicated placement team
          </motion.span>
          <motion.h1
            className="text-[clamp(30px,8.4vw,60px)] lg:text-[clamp(40px,4.1vw,76px)] font-extrabold tracking-[-0.035em] leading-[1.08] my-[18px]"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
          >
            <span className="block whitespace-nowrap">Walk in a student.</span>
            <span className="block whitespace-nowrap">
              Walk out <span className="mark">placed.</span>
            </span>
          </motion.h1>
          <p className="lead mb-7">
            Live classes in Java, DSA, MERN, Python, AI and Cybersecurity, taught by working engineers at our Guntur campus and online. Our placement
            team stays with you until you have an offer letter.
          </p>
          <div className="flex gap-3 flex-wrap mb-9">
            <TrackedLink event="cta_demo" params={{ where: "hero" }} className="btn" href="#demo">
              Book a free demo class
            </TrackedLink>
            <button className="btn btn-out" onClick={() => openVideo(ceo.video)}>
              ▶ Watch the CEO&apos;s message
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-line border border-line rounded-[var(--r)] card-shadow overflow-hidden" aria-label="Placement numbers">
            {stats.items.map((s) => (
              <div key={s.label} className="bg-paper px-4 py-4 min-w-0">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
                <span className="block text-[13px] leading-snug text-muted">{s.label}</span>
              </div>
            ))}
          </div>
          {stats.sample && (
            <p className="mt-2.5">
              <Sample>sample numbers</Sample>
            </p>
          )}
        </div>

        <div className="relative pl-0 sm:pl-[30px] pt-2.5 pb-0 sm:pb-10">
          <div className="hero-photo relative rounded-[22px] overflow-hidden card-shadow aspect-[4/3.4]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/f3.jpg" alt="A live class in progress at the FAANG Tech Lab campus" className="w-full h-full object-cover scale-110" fetchPriority="high" />
            <span className="live-dot absolute top-3.5 left-3.5 bg-white/95 rounded-full px-3 py-1.5 text-[12.5px] font-semibold flex gap-2 items-center">
              Live class, Guntur campus
            </span>
          </div>

          <div className="relative sm:absolute sm:right-[-12px] sm:bottom-[-10px] flex gap-2.5 justify-center -mt-14 sm:mt-0">
            <AnimatePresence mode="popLayout" initial={false}>
              {faces.map((p, k) => (
                <motion.div
                  key={`${p.name}-${(i + k) % top.length}`}
                  layout
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: k === 1 ? -28 : 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.45 }}
                  className={`w-[clamp(118px,13vw,220px)] max-sm:w-[30vw] bg-paper border border-line rounded-[14px] overflow-hidden card-shadow ${k === 2 ? "hidden sm:block" : ""}`}
                >
                  <Face name={p.name} photo={p.photo} className="aspect-square" />
                  <div className="px-[11px] py-[9px] grid">
                    <span className="pkg text-lg sm:text-2xl">{lpa(p.package)}</span>
                    <small className="text-xs sm:text-sm text-muted truncate">{p.company}</small>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
