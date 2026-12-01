"use client";

import { useEffect, useState } from "react";
import { announcement, site } from "@/data/site";
import { TrackedLink } from "@/components/ui/bits";
import { ASSETS } from "@/lib/assets";

const LINKS = [
  ["#placements", "Placements"],
  ["#stories", "Stories"],
  ["#lms", "Our LMS"],
  ["#courses", "Courses"],
  ["#campus", "Campus"],
  ["#faq", "FAQ"],
] as const;

const TQ_BTN = "btn btn-sm !bg-yellow !text-ink hover:!bg-[#ffd21a] !shadow-[0_8px_18px_-12px_rgba(180,140,0,0.9)]";

function Trophy() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 flex-none" aria-hidden>
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" />
      <path d="M17 6h3v2a3 3 0 0 1-3 3M7 6H4v2a3 3 0 0 0 3 3" />
    </svg>
  );
}

export function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(scrollY > 10);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      {announcement.show && (
        <div className="bg-ink text-white text-[13.5px] leading-snug text-center px-4 py-1.5">
          {announcement.text} · <b className="text-yellow">{announcement.highlight}</b>
          {announcement.cta &&
            (announcement.link ? (
              <TrackedLink
                event="announcement_link"
                params={{ where: "announcement" }}
                href={announcement.link}
                target="_blank"
                rel="noopener"
                className="font-semibold ml-2 underline underline-offset-2 hover:text-yellow"
              >
                {announcement.cta} →
              </TrackedLink>
            ) : (
              <a href="#demo" className="font-semibold ml-2 underline-offset-2 hover:underline">
                {announcement.cta} →
              </a>
            ))}
        </div>
      )}
      <header
        className={`sticky top-0 z-50 bg-white/90 backdrop-blur-md backdrop-saturate-150 border-b transition-colors ${scrolled ? "border-line" : "border-transparent"}`}
        style={{ top: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="wrap flex items-center justify-between gap-4 h-[var(--nav-h)]">
          <a href="#top" aria-label="FAANG Tech Lab home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS.img.logo} alt="FAANG tech lab, The Coding School" className="h-[42px] md:h-[52px] w-auto" />
          </a>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-5 xl:gap-7 text-[15px] font-medium text-ink2">
              {LINKS.map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="hover:text-blue whitespace-nowrap">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex gap-2.5 items-center">
            <TrackedLink event="tq_nav" params={{ where: "nav" }} className={`${TQ_BTN} hidden md:inline-flex`} href="/talent-quest/">
              <Trophy />
              Talent Quest
            </TrackedLink>
            <TrackedLink event="contact_call" className="btn btn-out btn-sm hidden xl:inline-flex" href={site.phoneHref}>
              {site.phone}
            </TrackedLink>
            <TrackedLink event="cta_demo" params={{ where: "nav" }} className="btn btn-sm" href="#demo">
              Free demo class
            </TrackedLink>
            <button
              className="lg:hidden w-[42px] h-[42px] rounded-[10px] border border-line text-xl cursor-pointer"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[70] bg-ink/40 flex justify-end" onClick={() => setOpen(false)}>
          <nav
            aria-label="Mobile"
            className="bg-paper w-[min(320px,86vw)] h-full px-6 pb-6 grid content-start gap-1.5"
            style={{ paddingTop: "calc(24px + env(safe-area-inset-top, 0px))" }}
          >
            {LINKS.map(([href, label]) => (
              <a key={href} href={href} className="font-display text-xl font-bold py-2.5 border-b border-line">
                {label}
              </a>
            ))}
            <a className={`${TQ_BTN} !text-[15px] !py-3 mt-4`} href="/talent-quest/">
              <Trophy />
              FAANG Talent Quest
            </a>
            <a className="btn" href="#demo">
              Book a free demo class
            </a>
            <a className="btn btn-out" href={site.phoneHref}>
              Call {site.phone}
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
