"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { tq, tqDate, tqWindow } from "@/data/talentquest";
import { site, wa } from "@/data/site";
import { Reveal, SectionHead, TrackedLink } from "@/components/ui/bits";
import { Footer } from "@/components/sections/Footer";
import { track } from "@/lib/track";
import { ASSETS } from "@/lib/assets";

// Same look as the rest of faangtechlab.com: white, brand blue, Plus Jakarta / Inter, the site's buttons and cards.

const registerHref = tq.registerUrl || wa(`Hi, I want to register for ${tq.name}. My name is `);

function Register({ where, className = "", children = "Register now" }: { where: string; className?: string; children?: ReactNode }) {
  return (
    <a
      href={registerHref}
      target="_blank"
      rel="noopener"
      onClick={() => track("tq_register", { where, via: tq.registerUrl ? "form" : "whatsapp" })}
      className={`btn ${className}`}
    >
      {children}
    </a>
  );
}

const NAV = [
  ["#about", "About"],
  ["#how", "How it works"],
  ["#syllabus", "The test"],
  ["#rules", "Rules"],
  ["#tq-faq", "FAQ"],
] as const;

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 8);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`sticky top-0 z-50 bg-white/90 backdrop-blur-md backdrop-saturate-150 border-b transition-colors ${scrolled ? "border-line" : "border-transparent"}`}>
      <div className="wrap flex items-center justify-between gap-4 h-[var(--nav-h)]">
        <a href="/" aria-label="FAANG Tech Lab home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ASSETS.img.logo} alt="FAANG tech lab, The Coding School" className="h-[42px] md:h-[52px] w-auto" />
        </a>
        <nav aria-label="TalentQuest" className="hidden lg:block">
          <ul className="flex gap-7 text-[15px] font-medium text-ink2">
            {NAV.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="hover:text-blue">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex gap-2.5 items-center">
          <a href="/" className="btn btn-out btn-sm hidden md:inline-flex">
            faangtechlab.com
          </a>
          <Register where="nav" className="btn-sm">
            Register
          </Register>
        </div>
      </div>
    </header>
  );
}

/** Live countdown. Hidden until a date is set, and after it passes. */
function Countdown({ iso, label }: { iso: string; label: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (!iso || now === null) return null;
  const end = new Date(iso.length === 10 ? `${iso}T00:00:00+05:30` : `${iso}+05:30`).getTime();
  const left = end - now;
  if (!(left > 0)) return null;
  const parts = [
    [Math.floor(left / 864e5), "days"],
    [Math.floor(left / 36e5) % 24, "hrs"],
    [Math.floor(left / 6e4) % 60, "min"],
    [Math.floor(left / 1e3) % 60, "sec"],
  ] as const;
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm font-semibold text-muted">{label}</span>
      <div className="flex gap-1.5">
        {parts.map(([v, u]) => (
          <span key={u} className="min-w-[54px] rounded-[10px] border border-line bg-paper px-2 py-1.5 text-center">
            <b className="block font-display text-lg tabular-nums leading-none">{String(v).padStart(2, "0")}</b>
            <small className="text-[10.5px] uppercase tracking-wider text-muted">{u}</small>
          </span>
        ))}
      </div>
    </div>
  );
}

/** The registration card students receive, drawn in the site's style. */
function RegCard() {
  const rows = ["Student name", "College name", "Registration ID", "Contact number"];
  return (
    <div className="relative bg-paper border border-line rounded-[22px] card-shadow overflow-hidden">
      <div className="px-6 pt-6 pb-5 grid gap-4">
        <div className="flex items-center justify-between gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ASSETS.img.logo} alt="" className="h-9 w-auto" />
        </div>
        <div>
          <b className="block font-display text-[26px] font-extrabold tracking-[-0.03em] leading-none">
            FAANG Talent<span className="text-blue">Quest</span>
          </b>
          <span className="text-[13px] text-muted">National-level talent & scholarship examination</span>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-green-50 text-green px-3 py-1.5 text-[13px] font-bold">
          <svg viewBox="0 0 20 20" className="w-4 h-4" aria-hidden>
            <circle cx="10" cy="10" r="10" fill="currentColor" />
            <path d="M5.5 10.5l3 3 6-7" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Registration confirmed
        </span>
        <dl className="grid gap-2.5 rounded-[14px] border border-line p-4">
          {rows.map((r) => (
            <div key={r} className="grid grid-cols-[120px_1fr] items-end gap-3 text-[13.5px]">
              <dt className="text-muted">{r}</dt>
              <dd className="m-0 h-[1px] bg-line mb-1.5" />
            </div>
          ))}
        </dl>
      </div>
      <div className="flex gap-3 items-center px-6 py-4 bg-[#fff8d6] border-t border-[#f5e6a3]">
        <span aria-hidden className="text-xl">🎁</span>
        <p className="text-[13.5px] text-ink2 leading-snug">
          <b>Keep this card after the test.</b> Claim your rewards at FAANG Tech Lab.
        </p>
      </div>
    </div>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const facts = [
    { v: tqDate(tq.examDate), k: "exam date" },
    tq.registrationOpens
      ? { v: tqWindow(tq.registrationOpens, tq.registrationCloses), k: "registration" }
      : { v: tqDate(tq.registrationCloses), k: "register by" },
    { v: tq.mode, k: "mode" },
    { v: `Up to ${tq.scholarshipPool}`, k: "in scholarships" },
  ];
  return (
    <section id="about" className="hero-bg relative overflow-hidden pt-[clamp(40px,6vw,80px)] pb-[clamp(56px,7vw,96px)]">
      <div className="wrap grid lg:grid-cols-[1.1fr_0.9fr] gap-[clamp(36px,5vw,72px)] items-center">
        <div>
          <motion.span className="badge" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {tq.tagline}
          </motion.span>
          <motion.h1
            className="text-[clamp(40px,6.4vw,80px)] font-extrabold tracking-[-0.035em] leading-[1.02] my-[18px]"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
          >
            FAANG Talent<span className="text-blue">Quest</span>
          </motion.h1>
          <p className="font-display font-bold text-[clamp(20px,2.4vw,28px)] tracking-[-0.02em] leading-snug mb-3">
            Win a scholarship worth up to <span className="mark whitespace-nowrap">{tq.scholarshipPool}</span>.
          </p>
          <p className="lead mb-7">{tq.promise} Open to {tq.eligibility.charAt(0).toLowerCase() + tq.eligibility.slice(1)}.</p>
          <div className="flex gap-3 flex-wrap mb-6">
            <Register where="hero" className="!text-[17px] !px-7 !py-4">
              Register now, it&apos;s quick
            </Register>
            <a href="#test" className="btn btn-out !py-4">
              Already registered? Test link
            </a>
          </div>
          <div className="mb-8">
            <Countdown iso={tq.registrationCloses || tq.examDate} label={tq.registrationCloses ? "Registration closes in" : "Test starts in"} />
          </div>
          <div className="grid grid-cols-2 2xl:grid-cols-4 gap-px bg-line border border-line rounded-[var(--r)] card-shadow overflow-hidden max-w-[560px]">
            {facts.map((f) => (
              <div key={f.k} className="bg-paper px-[18px] py-4 min-w-0">
                <b className="block font-display text-[clamp(16px,1.6vw,20px)] font-extrabold tracking-[-0.02em] leading-snug">{f.v}</b>
                <span className="text-[13px] text-muted">{f.k}</span>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          className="relative max-w-[440px] w-full mx-auto lg:mx-0 lg:justify-self-end"
          initial={reduce ? false : { opacity: 0, y: 24, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: reduce ? 0 : 1.5 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <RegCard />
          <div className="absolute -right-3 sm:-right-8 -top-7 bg-paper border border-line rounded-[14px] card-shadow px-4 py-3 rotate-3">
            <span className="block text-[12px] font-semibold text-muted">Scholarships worth</span>
            <b className="pkg text-[26px] leading-none">{tq.scholarshipPool}</b>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TestLink() {
  const live = Boolean(tq.testUrl);
  return (
    <section id="test" className="wrap scroll-mt-24">
      <Reveal>
        <div
          className={`rounded-[22px] p-[clamp(22px,4vw,36px)] grid gap-5 md:grid-cols-[1fr_auto] md:items-center ${
            live ? "bg-green-50 border border-[#bfe5cf]" : "bg-soft border border-dashed border-[#cfd6e4]"
          }`}
        >
          <div className="grid gap-1.5">
            <span className={`eyebrow ${live ? "!text-green" : ""}`}>{live ? "● The test is live" : "Test link"}</span>
            <h2 className="text-[clamp(22px,2.6vw,30px)] font-extrabold tracking-[-0.02em]">
              {live ? "Ready? Start your FAANG TalentQuest" : `The test link will appear here on ${tqDate(tq.examDate, "exam day")}`}
            </h2>
            <p className="text-muted">
              {live ? "Use the same name and phone number you registered with. Keep your registration ID ready." : "We'll also send it to you on WhatsApp. Register now so you don't miss it."}
            </p>
          </div>
          {live ? (
            <a href={tq.testUrl} target="_blank" rel="noopener" onClick={() => track("tq_start_test", { where: "test_card" })} className="btn btn-wa !text-[17px] !px-7 !py-4">
              Start the test →
            </a>
          ) : (
            <Register where="test_card" />
          )}
        </div>
        {tq.resultsUrl && (
          <p className="mt-3 text-center">
            <a href={tq.resultsUrl} target="_blank" rel="noopener" className="font-semibold text-blue underline underline-offset-4">
              See the results →
            </a>
          </p>
        )}
      </Reveal>
    </section>
  );
}

// Line icons (stroke = currentColor). Chosen by the card title, falling back to position.
const BENEFIT_ICONS: Record<string, ReactNode> = {
  cap: (
    <>
      <path d="m2 9 10-5 10 5-10 5-10-5Z" />
      <path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 9v5" />
    </>
  ),
  laptop: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="1.5" />
      <path d="M2 19h20M9.5 9.5 8 11l1.5 1.5M14.5 9.5 16 11l-1.5 1.5" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  handshake: (
    <>
      <path d="m11 17 2 2a1.4 1.4 0 0 0 2-2" />
      <path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2L15 11l-3 1.5a1.8 1.8 0 0 1-2.2-2.7L12.5 7l3-1 4.5 4" />
      <path d="M21 13 17 9M3 11l4-4 4 1M5 13l2.5 2.5a1.4 1.4 0 0 0 2-2" />
    </>
  ),
};
const BENEFIT_ORDER = ["cap", "laptop", "compass", "handshake"];
function benefitIcon(title: string, i: number) {
  const t = title.toLowerCase();
  const key = /scholar|fee|lakh|prize/.test(t)
    ? "cap"
    : /train|class|learn|course/.test(t)
      ? "laptop"
      : /mentor|guid|career/.test(t)
        ? "compass"
        : /placement|job|referr|interview/.test(t)
          ? "handshake"
          : BENEFIT_ORDER[i % BENEFIT_ORDER.length];
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px]" aria-hidden>
      {BENEFIT_ICONS[key]}
    </svg>
  );
}

function Benefits() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="What you win" title="More than a test" lead="Every registered student gets a registration card. Top scorers win scholarships." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tq.benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.05}>
              <div className={`h-full rounded-[var(--r)] p-5 grid gap-2 content-start border transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow)] ${i === 0 ? "bg-blue-50 border-[#cddcfb]" : "bg-paper border-line"}`}>
                <span aria-hidden className={`w-11 h-11 rounded-xl grid place-items-center text-blue ${i === 0 ? "bg-paper" : "bg-blue-50"}`}>
                  {benefitIcon(b.title, i)}
                </span>
                <b className="font-display text-[18px] leading-snug tracking-[-0.01em]">{b.title}</b>
                <span className="text-[14.5px] text-muted">{b.text}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 grid gap-3">
          <span className="text-sm font-semibold text-muted">Scholarships apply to</span>
          <div className="flex flex-wrap gap-2.5">
            {tq.tracks.map((t) => (
              <span key={t.title} className="pill !cursor-default">
                {t.title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="section bg-soft scroll-mt-16">
      <div className="wrap">
        <SectionHead center eyebrow="How it works" title="Four steps to your scholarship" />
        <div role="list" className="relative grid gap-5 md:grid-cols-4 md:gap-4">
          <span aria-hidden className="hidden md:block absolute left-[12.5%] right-[12.5%] top-7 h-[3px] rounded bg-gradient-to-r from-blue to-green" />
          {tq.steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="relative">
              <div role="listitem" className="grid grid-cols-[56px_1fr] gap-x-4 md:grid-cols-1 md:justify-items-center md:text-center md:gap-3">
                <span className="row-span-2 md:row-span-1 w-14 h-14 rounded-full grid place-items-center font-display font-extrabold text-lg bg-blue text-white border-4 border-soft shadow-[0_8px_20px_-8px_rgba(31,95,214,.9)]">
                  {i + 1}
                </span>
                <b className="font-display text-[17px] tracking-[-0.01em] self-center md:self-auto">{s.title}</b>
                <span className="text-[14.5px] text-muted md:max-w-[26ch]">{s.text}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="flex justify-center mt-10">
          <Register where="how" />
        </div>
      </div>
    </section>
  );
}

function Syllabus() {
  return (
    <section id="syllabus" className="section scroll-mt-16">
      <div className="wrap">
        <SectionHead eyebrow="The test" title="What the test covers" lead="No coding background needed for most of it. Basic programming logic helps." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tq.topics.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.05}>
              <div className="h-full rounded-[var(--r)] border border-line bg-paper p-5 grid gap-1.5 content-start">
                <span className="font-mono text-[12px] text-blue">0{i + 1}</span>
                <b className="font-display text-[17px] tracking-[-0.01em]">{t.title}</b>
                <span className="text-[14.5px] text-muted">{t.text}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-px bg-line border border-line rounded-[var(--r)] overflow-hidden text-[14.5px]">
          {[
            ["Duration", tq.duration || "Announced with the test link"],
            ["Mode", tq.mode],
            ["Device", "Laptop or phone with a stable connection"],
          ].map(([k, v]) => (
            <div key={k} className="bg-paper px-5 py-3.5">
              <span className="block text-[12.5px] text-muted">{k}</span>
              <b className="font-semibold">{v}</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Rules() {
  const [tab, setTab] = useState<"rules" | "terms">("rules");
  const items = tab === "rules" ? tq.rules : tq.terms;
  return (
    <section id="rules" className="section bg-soft scroll-mt-16">
      <div className="wrap max-w-[960px]">
        <SectionHead
          eyebrow="Read before you register"
          title="Rules, terms and conditions"
          aside={
            <div className="flex gap-2" role="tablist" aria-label="Rules or terms">
              <button role="tab" aria-selected={tab === "rules"} className="pill" onClick={() => setTab("rules")}>
                Test rules
              </button>
              <button role="tab" aria-selected={tab === "terms"} className="pill" onClick={() => setTab("terms")}>
                Terms & conditions
              </button>
            </div>
          }
        />
        <ol role="tabpanel" className="bg-paper border border-line rounded-[var(--r)] divide-y divide-line">
          {items.map((t, i) => (
            <li key={tab + i} className="grid grid-cols-[36px_1fr] gap-3 px-5 py-4 text-[15px] text-ink2 leading-relaxed">
              <span className="font-mono text-[13px] text-blue pt-0.5">{String(i + 1).padStart(2, "0")}</span>
              <span>{t}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TqFaq() {
  return (
    <section id="tq-faq" className="section scroll-mt-16">
      <div className="wrap grid md:grid-cols-[1fr_1.6fr] gap-[clamp(24px,5vw,64px)]">
        <div className="grid gap-3.5 content-start">
          <span className="eyebrow">FAQ</span>
          <h2 className="h2">Questions students ask</h2>
          <p className="lead">Still unsure? Ask us on WhatsApp and we&apos;ll reply the same day.</p>
          <TrackedLink
            event="contact_whatsapp"
            params={{ where: "tq_faq" }}
            className="btn btn-wa justify-self-start"
            href={wa(`Hi, I have a question about ${tq.name}.`)}
            target="_blank"
            rel="noopener"
          >
            Ask on WhatsApp
          </TrackedLink>
        </div>
        <div className="faq">
          {tq.faq.map((f, i) => (
            <details key={f.q} open={i === 0} className="border-b border-line">
              <summary className="cursor-pointer flex justify-between gap-4 py-5 font-display font-bold text-lg tracking-[-0.01em]">{f.q}</summary>
              <p className="pb-5 text-muted max-w-[62ch]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative text-white overflow-hidden py-[clamp(72px,10vw,120px)] bg-ink">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(800px_400px_at_85%_0%,rgba(31,95,214,.55),transparent_70%)]" />
      <div className="wrap relative grid gap-[22px] justify-items-start">
        <span className="eyebrow !text-[#8fb6ff]">{tq.name}</span>
        <h2 className="text-white text-[clamp(32px,5vw,56px)] font-extrabold max-w-[18ch]">Your scholarship starts with one form.</h2>
        <p className="text-[#cdd6ea] max-w-[52ch]">Registration takes under two minutes. Scholarships worth up to {tq.scholarshipPool} for top scorers.</p>
        <div className="flex gap-3 flex-wrap">
          <Register where="final" className="!text-[17px] !px-7 !py-4" />
          <TrackedLink event="contact_call" params={{ where: "tq_final" }} className="btn btn-out !bg-transparent !text-white !border-white/30 hover:!border-white" href={site.phoneHref}>
            Call {site.phone}
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}

function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(scrollY > 400);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <nav
      aria-label="Quick actions"
      className={`md:hidden fixed inset-x-0 bottom-0 z-[55] grid grid-cols-[1fr_1.8fr] gap-2 bg-white/95 backdrop-blur-md border-t border-line transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-[110%]"}`}
      style={{ padding: "10px max(12px, env(safe-area-inset-right, 0px)) calc(10px + env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px))" }}
    >
      <TrackedLink
        event="contact_whatsapp"
        params={{ where: "tq_mobile_bar" }}
        href={wa(`Hi, I have a question about ${tq.name}.`)}
        target="_blank"
        rel="noopener"
        className="font-display font-bold text-sm text-center py-3 rounded-xl border border-line"
      >
        WhatsApp
      </TrackedLink>
      <a
        href={registerHref}
        target="_blank"
        rel="noopener"
        onClick={() => track("tq_register", { where: "mobile_bar", via: tq.registerUrl ? "form" : "whatsapp" })}
        className="font-display font-bold text-sm text-center py-3 rounded-xl bg-blue text-white"
      >
        Register now
      </a>
    </nav>
  );
}

export function TalentQuest() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TestLink />
        <Benefits />
        <HowItWorks />
        <Syllabus />
        <Rules />
        <TqFaq />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
