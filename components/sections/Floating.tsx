"use client";

import { useEffect, useRef, useState } from "react";
import { site, wa } from "@/data/site";
import { TrackedLink } from "@/components/ui/bits";
import { track } from "@/lib/track";

/** Phone-only action bar that appears after the first screen. */
export function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(scrollY > 500);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <nav
      aria-label="Quick actions"
      className={`md:hidden fixed inset-x-0 bottom-0 z-[55] grid grid-cols-[1fr_1fr_1.5fr] gap-2 bg-white/95 backdrop-blur-md border-t border-line transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-[110%]"}`}
      style={{ padding: "10px max(12px, env(safe-area-inset-right, 0px)) calc(10px + env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px))" }}
    >
      <TrackedLink event="contact_call" params={{ where: "mobile_bar" }} href={site.phoneHref} className="font-display font-bold text-sm text-center py-3 rounded-xl border border-line">
        Call
      </TrackedLink>
      <TrackedLink event="contact_whatsapp" params={{ where: "mobile_bar" }} href={wa("Hi, I'd like to know more about your courses")} target="_blank" rel="noopener" className="font-display font-bold text-sm text-center py-3 rounded-xl border border-line">
        WhatsApp
      </TrackedLink>
      <TrackedLink event="cta_demo" params={{ where: "mobile_bar" }} href="#demo" className="font-display font-bold text-sm text-center py-3 rounded-xl bg-blue text-white">
        Free demo
      </TrackedLink>
    </nav>
  );
}

/**
 * One gentle prompt per visit, only when someone deep in the page scrolls back up fast
 * (on phones) or moves the mouse out of the top of the window (on desktop). Never on landing.
 */
export function ExitNudge() {
  const [open, setOpen] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("ftl-nudge")) done.current = true;
    } catch {}
    const fire = () => {
      if (done.current) return;
      done.current = true;
      try {
        sessionStorage.setItem("ftl-nudge", "1");
      } catch {}
      track("exit_nudge_shown");
      setOpen(true);
    };
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      if (last - y > 140 && y > 1600) fire();
      last = y;
    };
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && scrollY > 1200) fire();
    };
    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);
    return () => {
      removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
    };
  }, []);

  if (!open) return null;
  return (
    <aside
      role="dialog"
      aria-label="Get the syllabus on WhatsApp"
      className="fixed z-[65] w-[min(360px,calc(100vw-40px))] bg-paper border border-line rounded-[18px] p-5 grid gap-2.5 shadow-[0_24px_60px_-20px_rgba(11,21,51,.45)] animate-[rise_.4s_ease] right-[max(20px,env(safe-area-inset-right,0px))] bottom-[calc(90px+env(safe-area-inset-bottom,0px))] md:bottom-[calc(20px+env(safe-area-inset-bottom,0px))]"
    >
      <button onClick={() => setOpen(false)} aria-label="Close" className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-soft cursor-pointer">
        ×
      </button>
      <h4 className="text-[19px] pr-8">Before you go: get the syllabus on WhatsApp</h4>
      <p className="text-sm text-muted">Course syllabus, fees and our latest placement list, sent to your phone.</p>
      <TrackedLink event="contact_whatsapp" params={{ where: "exit_nudge" }} className="btn btn-wa" href={wa("Please send me the syllabus, fees and placement list")} target="_blank" rel="noopener" onClick={() => setOpen(false)}>
        Send it to me
      </TrackedLink>
    </aside>
  );
}
