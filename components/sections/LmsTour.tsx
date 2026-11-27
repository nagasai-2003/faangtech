"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { lmsFeatures } from "@/data/content";
import { SectionHead } from "@/components/ui/bits";
import { LmsScreen, Window } from "@/components/sections/LmsScreens";
import { pad2 } from "@/lib/utils";

export function LmsTour() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLDivElement | null)[]>([]);

  // The feature in the middle of the screen becomes active; the sticky window on the right follows it.
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.k))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="lms" className="section">
      <div className="wrap">
        <SectionHead
          eyebrow="Built in-house"
          title="A learning platform most institutes don't have"
          lead="Every student gets our LMS from day one. This is where daily practice happens, and where we see who is ready for interviews."
        />
        <div className="grid lg:grid-cols-[1fr_1.25fr] gap-[clamp(28px,5vw,72px)]">
          <div>
            {lmsFeatures.map((f, i) => (
              <div
                key={f.title}
                data-k={i}
                ref={(el) => {
                  items.current[i] = el;
                }}
                className={`grid content-center gap-3 py-[18px] border-t border-line lg:border-0 lg:py-0 lg:min-h-[62vh] transition-opacity duration-400 ${active === i ? "lg:opacity-100" : "lg:opacity-35"}`}
              >
                <span className="font-mono text-[13px] text-blue">
                  {pad2(i + 1)} / {pad2(lmsFeatures.length)}
                </span>
                <h3 className="text-[clamp(24px,2.6vw,32px)]">{f.title}</h3>
                <p className="text-muted max-w-[44ch]">{f.text}</p>
                <Window className="lg:hidden mt-2 h-[330px]">
                  <LmsScreen f={f} />
                </Window>
              </div>
            ))}
          </div>
          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-220px)] h-[440px]">
              <Window url="lms.faangtechlab.com" className="h-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    className="absolute inset-0"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                  >
                    <LmsScreen f={lmsFeatures[active]} />
                  </motion.div>
                </AnimatePresence>
              </Window>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
