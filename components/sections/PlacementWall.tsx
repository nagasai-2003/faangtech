"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { placements } from "@/data/placements";
import { Face, Sample, SectionHead, TrackedLink } from "@/components/ui/bits";
import { useUi } from "@/components/Providers";
import { lpa } from "@/lib/utils";
import { track } from "@/lib/track";
import { ASSETS, assetUrl } from "@/lib/assets";
import { sections as S, fill } from "@/data/site";

const PAGE = 9;

export function PlacementWall() {
  const { openStudent } = useUi();
  const filters = useMemo(() => {
    const courses = [...new Set(placements.flatMap((p) => (p.course ? [p.course] : [])))];
    const years = [...new Set(placements.flatMap((p) => (p.year ? [String(p.year)] : [])))].sort().reverse();
    // Until course/year are filled in, filter by companies that hired more than one student.
    const counts = new Map<string, number>();
    placements.forEach((p) => counts.set(p.company, (counts.get(p.company) ?? 0) + 1));
    const firms = courses.length || years.length ? [] : [...counts].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).map(([c]) => c);
    return ["All", ...courses, ...years, ...firms];
  }, []);
  const [cur, setCur] = useState("All");
  const [all, setAll] = useState(false);
  const [nextImg, setNextImg] = useState(true);

  const list = placements.filter((p) => cur === "All" || p.course === cur || String(p.year) === cur || p.company === cur).sort((a, b) => b.package - a.package);
  const shown = all ? list : list.slice(0, PAGE);
  const isSample = placements.some((p) => p.sample);

  return (
    <section id="placements" className="section">
      <div className="wrap">
        <SectionHead
          eyebrow={S.placements.eyebrow}
          title={S.placements.title}
          lead={
            <>
              {S.placements.lead} <Sample show={isSample} />
            </>
          }
          aside={
            <div className="flex gap-2 flex-wrap" role="group" aria-label="Filter placements">
              {filters.map((f) => (
                <button key={f} className="pill" aria-pressed={cur === f} onClick={() => { setCur(f); setAll(false); }}>
                  {f}
                </button>
              ))}
            </div>
          }
        />

        <div key={cur + String(all)} className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
            {shown.map((p, i) => {
              const feat = i === 0;
              return (
                <motion.button
                  key={p.name + p.company}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(i, 8) * 0.04 }}
                  onClick={() => openStudent(p)}
                  className={`group text-left bg-paper border rounded-[var(--r)] overflow-hidden cursor-pointer grid ${feat ? "relative aspect-[4/5] md:aspect-auto md:min-h-[440px]" : "grid-rows-[auto_1fr]"} transition-[box-shadow,border-color,translate] hover:-translate-y-1 hover:shadow-[var(--shadow)] ${feat ? "col-span-2 md:row-span-2 border-[#bfe5cf]" : "border-line hover:border-[#cfd6e4]"}`}
                >
                  <div className={feat ? "absolute inset-0" : "relative"}>
                    <Face name={p.name} photo={p.photo} className={feat ? "h-full w-full" : "aspect-square"} textClass={feat ? "text-7xl" : "text-[clamp(28px,3vw,42px)]"} />
                    {p.course && <span className="absolute top-2.5 left-2.5 text-[11.5px] font-semibold bg-white/90 text-ink rounded-full px-2.5 py-0.5">{p.course}</span>}
                  </div>
                  <div className={`grid gap-0.5 ${feat ? "relative self-end px-4 pb-4 pt-10 md:px-7 md:pb-6 md:pt-24 gap-1 bg-gradient-to-t from-white from-60% to-transparent" : "px-3.5 pt-3 pb-3.5 content-start"}`}>
                    {feat && <span className="font-mono text-[11.5px] tracking-[0.1em] uppercase text-green">Highest package{p.year ? ` · ${p.year}` : ""}</span>}
                    <span className={`pkg ${feat ? "text-[clamp(28px,3.6vw,52px)] leading-none" : "text-lg"}`}>{lpa(p.package)}</span>
                    <span className={`font-semibold ${feat ? "text-xl" : "text-[15px]"}`}>{p.name}</span>
                    <span className="text-[13px] text-muted block">
                      {feat && p.degree && `${p.degree} · `}
                      {p.companyLogo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.companyLogo} alt={p.company} title={p.company} className={`block mt-1.5 w-auto max-w-full object-contain object-left ${feat ? "h-10 md:h-12" : "h-8"}`} loading="lazy" />
                      ) : (
                        <b className="text-ink2 font-semibold">{p.company}</b>
                      )}
                    </span>
                  </div>
                </motion.button>
              );
            })}
            <motion.a
              href="#demo"
              onClick={() => track("cta_demo", { where: "wall_next_card" })}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(shown.length, 8) * 0.04 }}
              className="group bg-[#f3f7ff] border-2 border-dashed border-blue/40 rounded-[var(--r)] overflow-hidden grid grid-rows-[auto_1fr] transition-[box-shadow,border-color,translate] hover:-translate-y-1 hover:border-blue hover:shadow-[var(--shadow)]"
            >
              <div className="aspect-square grid place-items-center relative overflow-hidden">
                {/* Square image from Cloudinary (lib/assets.js → ASSETS.nextYou) covers the silhouette; if it fails to load it hides itself. */}
                {nextImg && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={assetUrl(S.placements.nextCardImage, ASSETS.nextYou)}
                    alt=""
                    loading="lazy"
                    onError={() => setNextImg(false)}
                    className="absolute inset-0 z-[1] w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                )}
                <svg viewBox="0 0 100 100" className="w-[62%] h-auto text-blue/35 transition-colors group-hover:text-blue/60" aria-hidden>
                  <circle cx="50" cy="34" r="20" fill="currentColor" />
                  <path d="M12 100c0-24 17-38 38-38s38 14 38 38z" fill="currentColor" />
                  <text x="50" y="43" textAnchor="middle" fontSize="26" fontWeight="800" fill="#fff" fontFamily="var(--font-jakarta)">?</text>
                </svg>
                <span className="absolute z-[2] top-2.5 left-2.5 text-[11.5px] font-semibold bg-blue text-white rounded-full px-2.5 py-0.5">{S.placements.nextCardBadge}</span>
              </div>
              <div className="px-3.5 pt-3 pb-3.5 grid gap-1 content-start">
                <span className="pkg text-lg">₹__ LPA</span>
                <span className="font-semibold text-[15px]">{S.placements.nextCardTitle}</span>
                <span className="text-[13px] font-semibold text-blue">{S.placements.nextCardCta}</span>
              </div>
            </motion.a>
        </div>

        <div className="flex justify-center flex-wrap gap-3 mt-8">
          {list.length > PAGE && (
            <button className="btn btn-out" onClick={() => setAll((a) => !a)}>
              {all ? "Show fewer" : `See all ${list.length} placements`}
            </button>
          )}
          <TrackedLink event="cta_demo" params={{ where: "wall" }} className="btn" href="#demo">
            {S.placements.cta}
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
