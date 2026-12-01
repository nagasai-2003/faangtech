"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { courses } from "@/data/content";
import { wa } from "@/data/site";
import { SectionHead, TrackedLink } from "@/components/ui/bits";
import { sections as S } from "@/data/site";

export function Courses() {
  const [i, setI] = useState(0);
  const c = courses[i];
  return (
    <section id="courses" className="section bg-soft">
      <div className="wrap">
        <SectionHead eyebrow={S.courses.eyebrow} title={S.courses.title} />
        <div role="tablist" aria-label="Courses" className="no-scrollbar flex gap-2 overflow-x-auto pb-1.5 mb-[22px]" data-lenis-prevent-horizontal>
          {courses.map((x, k) => (
            <button key={x.name} role="tab" id={`tab-${k}`} aria-controls="course-panel" aria-selected={i === k} className="pill" onClick={() => setI(k)}>
              {x.name}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={c.name}
            id="course-panel"
            role="tabpanel"
            aria-labelledby={`tab-${i}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-[1.2fr_1fr] gap-[clamp(20px,4vw,48px)] border border-line rounded-[22px] p-[clamp(22px,3.5vw,40px)] bg-paper card-shadow"
          >
            <div>
              <span className="eyebrow">You become</span>
              <h3 className="text-[clamp(26px,3vw,36px)] mt-2 mb-3">{c.role}</h3>
              <p className="lead">{c.name}: live classes, daily LMS practice, projects and placement support until you&apos;re hired.</p>
              <ul className="mt-[18px] grid sm:grid-cols-2 gap-x-[18px] gap-y-2.5 text-[15px]">
                {c.learn.map((l) => (
                  <li key={l} className="flex gap-2">
                    <span className="text-blue font-bold">→</span>
                    {l}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-3 content-start">
              {[
                ["Duration", c.duration],
                ["Mode", c.mode],
                ["You need", c.needs],
              ].map(([k, v]) => (
                <div key={k} className="border border-line rounded-[14px] px-4 py-3.5">
                  <span className="font-mono text-[11.5px] tracking-[0.08em] uppercase text-muted">{k}</span>
                  <b className="block font-display text-xl tracking-[-0.01em]">{v}</b>
                </div>
              ))}
              <div className="flex gap-2.5 flex-wrap">
                <TrackedLink event="contact_whatsapp" params={{ where: "syllabus", course: c.name }} className="btn btn-wa" href={wa(`Please send me the ${c.name} syllabus and fees`)} target="_blank" rel="noopener">
                  Syllabus on WhatsApp
                </TrackedLink>
                <a className="btn btn-out" href="#demo">
                  Book a demo
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
