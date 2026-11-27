"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Modal } from "@/components/ui/Modal";
import { track } from "@/lib/track";
import type { Placement } from "@/data/placements";
import { gradientFor, initials, lpa } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export type VideoItem = { title: string; youtubeId?: string; src?: string; poster?: string; vertical?: boolean };

type Ctx = {
  openVideo: (v: VideoItem) => void;
  openStudent: (p: Placement) => void;
  lenis: React.RefObject<Lenis | null>;
};
const UiContext = createContext<Ctx | null>(null);
export const useUi = () => {
  const c = useContext(UiContext);
  if (!c) throw new Error("useUi must be used inside <Providers>");
  return c;
};

export function Providers({ children }: { children: ReactNode }) {
  const lenis = useRef<Lenis | null>(null);
  const [video, setVideo] = useState<VideoItem | null>(null);
  const [student, setStudent] = useState<Placement | null>(null);

  // Smooth scroll, synced with GSAP ScrollTrigger. Skipped for people who prefer reduced motion.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.11, anchors: { offset: -80 } });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  // Pinned sections (campus tour) measure their scroll positions once. When content above them changes height
  // (placement filters, "See all", images loading), measure again so the next section never slides over them.
  useEffect(() => {
    let last = document.body.scrollHeight;
    let timer = 0;
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - last) < 2) return;
      last = h;
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        last = document.body.scrollHeight;
      }, 120);
    });
    ro.observe(document.body);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      ro.disconnect();
      clearTimeout(timer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  useEffect(() => {
    if (video || student) lenis.current?.stop();
    else lenis.current?.start();
  }, [video, student]);

  const openVideo = useCallback((v: VideoItem) => {
    track("view_video", { video_title: v.title });
    setVideo(v);
  }, []);
  const openStudent = useCallback((p: Placement) => {
    track("view_placement", { student: p.name, company: p.company });
    setStudent(p);
  }, []);

  return (
    <UiContext.Provider value={{ openVideo, openStudent, lenis }}>
      {children}

      <Modal open={!!video} onClose={() => setVideo(null)} label={video?.title ?? "Video"} wide={!video?.vertical} dark>
        {video &&
          (video.src ? (
            <div className="grid place-items-center bg-black">
              <video
                key={video.src}
                src={video.src}
                poster={video.poster}
                controls
                autoPlay
                playsInline
                preload="auto"
                className={video.vertical ? "block h-[min(82vh,860px)] max-w-full aspect-[9/16] bg-black" : "block w-full aspect-video bg-black"}
              />
            </div>
          ) : video.youtubeId ? (
            <div className={video.vertical ? "aspect-[9/16] max-h-[80vh] mx-auto" : "aspect-video"}>
              <iframe
                className="w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                title={video.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="aspect-video grid place-items-center text-center text-white p-6 bg-[radial-gradient(circle_at_50%_40%,#1b2a55,#060a18)]">
              <div className="grid gap-2">
                <b className="font-display text-[22px]">{video.title}</b>
                <span className="text-[#b8c2da] text-sm">Video coming soon. Add its YouTube id in the data file and it plays here.</span>
              </div>
            </div>
          ))}
      </Modal>

      <Modal wide open={!!student} onClose={() => setStudent(null)} label={student ? `${student.name}, placed` : "Student"}>
        {student && (
          <div className="grid sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div
              className="aspect-[4/5] max-sm:max-h-[42vh] max-sm:w-full grid place-items-center text-white font-display font-extrabold text-6xl relative bg-[#f4f6fa]"
              style={{ background: student.photo ? undefined : gradientFor(student.name) }}
            >
              {student.offer ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={student.offer} alt={`Offer letter for ${student.name}`} className="absolute inset-0 w-full h-full object-contain bg-soft" />
              ) : student.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={student.photo} alt={student.name} className="absolute inset-0 w-full h-full object-cover object-top" />
              ) : (
                initials(student.name)
              )}
            </div>
            <div className="p-6 sm:p-9 grid gap-3 content-center">
              <span className="eyebrow">{[student.course, student.year].filter(Boolean).join(" · ") || "Placed through FAANG Tech Lab"}</span>
              <h3 className="text-[28px] sm:text-[34px] font-extrabold tracking-[-0.02em]">{student.name}</h3>
              <p className="pkg text-[30px] sm:text-[40px] leading-none">{lpa(student.package)}</p>
              <p className="font-semibold text-ink2">at {student.company}</p>
              {student.companyLogo && (
                // eslint-disable-next-line @next/next/no-img-element
                <span className="justify-self-start flex items-center px-3 py-2 rounded-xl border border-line bg-white">
                  <img src={student.companyLogo} alt="" className="block h-10 w-auto max-w-[180px] object-contain" />
                </span>
              )}
              <p className="text-muted">
                {student.story ??
                  [student.degree && `${student.degree}.`, student.course ? `Finished the ${student.course} course and was placed through our placement team.` : "Trained with us and placed through our placement team."]
                    .filter(Boolean)
                    .join(" ")}
              </p>
              <div className="flex gap-2.5 flex-wrap mt-2">
                {student.video && (
                  <button className="btn btn-out" onClick={() => { setStudent(null); openVideo({ title: `${student.name}'s story`, youtubeId: student.video, vertical: true }); }}>
                    ▶ Watch their story
                  </button>
                )}
                <a className="btn" href="#demo" onClick={() => setStudent(null)}>
                  I want to be next
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </UiContext.Provider>
  );
}
