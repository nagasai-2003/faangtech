"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { demoVideo, site, wa } from "@/data/site";
import { courses } from "@/data/content";
import { Reveal, SectionHead } from "@/components/ui/bits";
import { useUi } from "@/components/Providers";
import { VideoPoster } from "@/components/sections/CeoMessage";
import { track } from "@/lib/track";
import { sections as S } from "@/data/site";

// Where bookings go: POST JSON to this endpoint when it is set (Web3Forms, Formspree, Apps Script, LMS…).
// Without it, the booking is handed to WhatsApp, prefilled.
const ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
const ACCESS_KEY = process.env.NEXT_PUBLIC_LEAD_ACCESS_KEY;
// Booking-form courses (admin: Section headings → Demo class); falls back to the Courses section's names.
const DEMO_COURSES = ((S.demo as { courses?: string[] }).courses ?? []).map((c) => c.trim()).filter(Boolean);
const COURSE_CHIPS = DEMO_COURSES.length ? DEMO_COURSES : courses.map((c) => c.name);
const MODES = [
  { value: "At campus", hint: "Lakshmipuram, Guntur" },
  { value: "Online", hint: "Live, from home" },
] as const;

type Lead = { name: string; phone: string; course: string; mode: string };
type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "done"; lead: Lead; saved: boolean }
  | { kind: "error"; lead: Lead };
type Errors = Partial<Record<"name" | "phone", string>>;

const waText = (l: Lead) => `Hi, I am ${l.name} (+91 ${l.phone}). I'd like a free ${l.course} demo class (${l.mode}).`;

function validateName(v: string) {
  const name = v.trim().replace(/\s+/g, " ");
  if (!name) return "Please enter your name.";
  if (!/^[\p{L}][\p{L} .'-]*$/u.test(name)) return "Use letters only (spaces, dots and hyphens are fine).";
  if (name.replace(/[^\p{L}]/gu, "").length < 2) return "Please enter at least 2 letters.";
  if (name.length > 60) return "That name is too long.";
  return "";
}
function validatePhone(digits: string) {
  if (!digits) return "Please enter your mobile number.";
  if (digits.length !== 10) return "Mobile number must be 10 digits.";
  if (!/^[6-9]/.test(digits)) return "Indian mobile numbers start with 6, 7, 8 or 9.";
  return "";
}

async function sendLead(lead: Lead) {
  if (!ENDPOINT) return false; // no endpoint configured: WhatsApp is the backend
  const r = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      ...(ACCESS_KEY ? { access_key: ACCESS_KEY, subject: `Demo booking: ${lead.name} (${lead.course})` } : {}),
      ...lead, // name, phone (10 digits), course, mode — same fields as before
      source: "faangtechlab.com",
      page: location.href,
    }),
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return true;
}

function Req() {
  return (
    <span className="text-red" aria-hidden>
      {" "}*
    </span>
  );
}

export function LeadForm({ idPrefix = "lead" }: { idPrefix?: string }) {
  const [state, setState] = useState<State>({ kind: "idle" });
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState(COURSE_CHIPS[0] ?? "");
  const [mode, setMode] = useState<string>(MODES[0].value);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const id = (k: string) => `${idPrefix}-${k}`;
  const showErr = (k: keyof Errors) => (touched[k] ? errors[k] : "");

  function check(next: { name?: string; phone?: string } = {}) {
    const e: Errors = {
      name: validateName(next.name ?? name) || undefined,
      phone: validatePhone(next.phone ?? phone) || undefined,
    };
    setErrors(e);
    return e;
  }

  async function submit(lead: Lead) {
    setState({ kind: "sending" });
    try {
      const saved = await sendLead(lead);
      track("generate_lead", { course: lead.course, mode: lead.mode, saved: saved ? "yes" : "no" });
      setState({ kind: "done", lead, saved });
    } catch {
      track("lead_error", { course: lead.course });
      setState({ kind: "error", lead });
    }
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.kind === "sending") return;
    setTouched({ name: true, phone: true });
    const errs = check();
    if (errs.name || errs.phone) {
      document.getElementById(id(errs.name ? "name" : "phone"))?.focus();
      return;
    }
    const lead = { name: name.trim().replace(/\s+/g, " "), phone, course, mode };
    if (!ENDPOINT) {
      // No email/endpoint: open WhatsApp straight away with the booking prefilled (in the click, so it isn't blocked).
      track("generate_lead", { course: lead.course, mode: lead.mode, saved: "whatsapp" });
      track("contact_whatsapp", { where: "form_submit" });
      const url = wa(waText(lead));
      const tab = window.open(url, "_blank");
      if (tab) tab.opener = null;
      else location.href = url;
      setState({ kind: "done", lead, saved: false });
      return;
    }
    submit(lead);
  }

  if (state.kind === "done") {
    const { lead, saved } = state;
    const first = lead.name.split(" ")[0];
    return (
      <div className="text-center grid gap-3 justify-items-center content-center h-full py-6" role="status" aria-live="polite">
        <span className="w-16 h-16 rounded-full bg-green-50 grid place-items-center text-green text-3xl font-extrabold" aria-hidden>
          ✓
        </span>
        <h3 className="text-2xl font-extrabold">{saved ? `Seat booked, ${first}!` : `Almost done, ${first}!`}</h3>
        <p className="text-muted max-w-[40ch]">
          {lead.course} demo · {lead.mode.toLowerCase()} · +91 {lead.phone.replace(/(\d{5})(\d{5})/, "$1 $2")}
        </p>
        <p className="text-ink2 max-w-[42ch]">
          {saved
            ? "Our team will call you within 30 minutes (9am–8pm) to fix your demo slot."
            : "WhatsApp opened with your booking. Just press send and we'll confirm your demo slot there. Didn't open? Tap below."}
        </p>
        <a
          className="btn btn-wa mt-1"
          href={wa(waText(lead))}
          target="_blank"
          rel="noopener"
          onClick={() => track("contact_whatsapp", { where: "form" })}
        >
          {saved ? "Message us on WhatsApp" : "Confirm on WhatsApp"}
        </a>
        <button type="button" className="text-sm font-semibold text-blue hover:underline cursor-pointer" onClick={() => setState({ kind: "idle" })}>
          Book for someone else
        </button>
      </div>
    );
  }

  const sending = state.kind === "sending";
  const nameErr = showErr("name");
  const phoneErr = showErr("phone");

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5 h-full" aria-busy={sending}>
      <div className="grid gap-1">
        <h3 className="text-[clamp(22px,2.2vw,26px)] font-extrabold">{S.demo.formTitle}</h3>
        <p className="fine">
          Takes 30 seconds. Fields marked <span className="text-red">*</span> are required.
        </p>
      </div>

      {state.kind === "error" && (
        <div role="alert" className="rounded-xl border border-red/30 bg-red/5 px-4 py-3 text-[14px] text-ink2 grid gap-2">
          <b className="text-red">We couldn&apos;t save your booking.</b>
          <span>Please check your internet and try again, or send it to us on WhatsApp.</span>
          <span className="flex flex-wrap gap-x-4 gap-y-1.5">
            <button type="button" className="font-semibold text-blue hover:underline cursor-pointer" onClick={() => submit(state.lead)}>
              Try again
            </button>
            <a className="font-semibold text-green hover:underline" href={wa(waText(state.lead))} target="_blank" rel="noopener" onClick={() => track("contact_whatsapp", { where: "form_error" })}>
              Send on WhatsApp instead
            </a>
          </span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor={id("name")} error={nameErr} errorId={id("name-err")}>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            placeholder="e.g. Ravi Teja"
            className="field"
            required
            maxLength={60}
            value={name}
            aria-invalid={Boolean(nameErr)}
            aria-describedby={nameErr ? id("name-err") : undefined}
            onChange={(e) => {
              setName(e.target.value);
              if (touched.name) check({ name: e.target.value });
            }}
            onBlur={() => {
              setTouched((t) => ({ ...t, name: true }));
              check();
            }}
          />
        </Field>
        <Field label="WhatsApp number" htmlFor={id("phone")} error={phoneErr} errorId={id("phone-err")}>
          <div className={`field flex items-center gap-2 p-0 overflow-hidden focus-within:border-blue focus-within:shadow-[0_0_0_4px_var(--color-blue-50)] ${phoneErr ? "border-red" : ""}`}>
            <span className="pl-3.5 pr-2.5 py-[13px] bg-soft border-r border-line text-ink2 font-semibold select-none" aria-hidden>
              +91
            </span>
            <input
              id={id("phone")}
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="98765 43210"
              className="flex-1 min-w-0 py-[13px] pr-3.5 bg-transparent outline-none"
              required
              aria-label="WhatsApp number, 10 digits, India +91"
              value={phone.replace(/(\d{5})(\d{1,5})/, "$1 $2")}
              aria-invalid={Boolean(phoneErr)}
              aria-describedby={phoneErr ? id("phone-err") : undefined}
              onChange={(e) => {
                // Digits only, max 10. "+91" (typed or pasted) and leading 0s are dropped, since +91 is shown already.
                let d = e.target.value.replace(/^\s*\+\s*9\s*1/, "").replace(/\D/g, "").replace(/^0+/, "");
                if (d.length === 12 && d.startsWith("91")) d = d.slice(2); // pasted "919876543210"
                d = d.slice(0, 10);
                setPhone(d);
                if (touched.phone) check({ phone: d });
              }}
              onBlur={() => {
                setTouched((t) => ({ ...t, phone: true }));
                check();
              }}
            />
          </div>
        </Field>
      </div>

      <fieldset className="grid gap-2.5">
        <legend className="text-sm font-semibold text-ink2 mb-2.5">
          Course you want to try<Req />
          <span className="font-normal text-muted"> · choose one</span>
        </legend>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {COURSE_CHIPS.map((c, i) => (
            <span key={c} className="relative">
              <input type="radio" name="course" id={id(`c${i}`)} value={c} checked={course === c} onChange={() => setCourse(c)} className="chip-input" />
              <label htmlFor={id(`c${i}`)} className="chip-label w-full justify-center text-center">
                {c}
              </label>
            </span>
          ))}
        </div>
      </fieldset>

      <fieldset className="grid gap-2.5">
        <legend className="text-sm font-semibold text-ink2 mb-2.5">
          Where would you like to attend?<Req />
        </legend>
        <div className="grid grid-cols-2 gap-2">
          {MODES.map((m, i) => (
            <span key={m.value} className="relative">
              <input type="radio" name="mode" id={id(`m${i}`)} value={m.value} checked={mode === m.value} onChange={() => setMode(m.value)} className="chip-input" />
              <label htmlFor={id(`m${i}`)} className="mode-label">
                <span className="mode-dot" aria-hidden />
                <span className="grid leading-tight">
                  <b className="text-[15px]">{m.value}</b>
                  <span className="text-[12.5px] text-muted">{m.hint}</span>
                </span>
              </label>
            </span>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-3 mt-auto pt-1">
        <button className="btn w-full disabled:opacity-80 disabled:cursor-wait disabled:translate-y-0" type="submit" disabled={sending}>
          {sending ? (
            <>
              <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" aria-hidden />
              Booking your seat…
            </>
          ) : (
            "Confirm My Free Demo Seat"
          )}
        </button>
        <p className="fine text-center text-[12.5px] leading-relaxed">
          🔒 By booking, you agree that FAANG Tech Lab may call you and message you on WhatsApp about your demo. We never share your number.
        </p>
      </div>
    </form>
  );
}

function Field({ label, htmlFor, error, errorId, children }: { label: string; htmlFor: string; error?: string; errorId: string; children: ReactNode }) {
  return (
    <div className="grid gap-1.5 content-start">
      <label htmlFor={htmlFor} className="text-sm font-semibold text-ink2">
        {label}
        <Req />
      </label>
      {children}
      {error && (
        <p id={errorId} className="text-red text-[13px] leading-snug">
          {error}
        </p>
      )}
    </div>
  );
}

// ───────────── Why FAANG Tech Lab ─────────────

const ic = "w-[22px] h-[22px]";
const svg = (path: ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={ic} aria-hidden>
    {path}
  </svg>
);
const WHY: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "Industry-focused training",
    text: "Python and Java Full Stack, Data Analytics, Data Science and DSA, built around what companies hire for.",
    icon: svg(<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" /></>),
  },
  {
    title: "Experienced trainers",
    text: "Taught by working engineers who explain every concept clearly.",
    icon: svg(<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>),
  },
  {
    title: "Practical projects",
    text: "Daily practice and real projects on our own LMS from day one.",
    icon: svg(<><path d="m8 9-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" /></>),
  },
  {
    title: "Live classes at our Guntur campus",
    text: "Lakshmipuram classrooms, or join the same live class online.",
    icon: svg(<><path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></>),
  },
  {
    title: "Placement assistance",
    text: "Mock interviews, company prep and a placement team that stays with you until your offer.",
    icon: svg(<><path d="m9 12 2 2 4-4" /><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /></>),
  },
  {
    title: "Free demo class",
    text: "Sit in a real class before you decide. No fee, no commitment.",
    icon: svg(<><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4" /></>),
  },
];

function WhyPanel() {
  return (
    <aside aria-labelledby="why-title" className="relative overflow-hidden bg-paper border border-line rounded-[22px] p-[clamp(22px,3vw,32px)] card-shadow h-full grid content-start gap-5">
      {/* subtle corner illustration: dotted grid in brand blue */}
      <svg className="absolute -top-2 -right-2 w-36 h-36 text-blue/[0.09]" viewBox="0 0 100 100" aria-hidden>
        <defs>
          <pattern id="why-dots" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.6" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#why-dots)" />
      </svg>
      <div className="relative grid gap-1">
        <span className="eyebrow">Why FAANG Tech Lab</span>
        <h3 id="why-title" className="text-[clamp(20px,2vw,24px)] font-extrabold">
          Learn the skills companies hire for
        </h3>
      </div>
      <ul className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-1 lg:gap-[18px]">
        {WHY.map((w) => (
          <li key={w.title} className="flex gap-3.5 items-start">
            <span className="flex-none w-11 h-11 rounded-xl bg-blue-50 text-blue grid place-items-center">{w.icon}</span>
            <span className="grid gap-0.5">
              <b className="text-[15.5px] text-ink leading-snug">{w.title}</b>
              <span className="text-[14px] text-muted leading-snug">{w.text}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="relative mt-auto pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3 text-[14px]">
        <span className="text-muted">Prefer to talk? We&apos;re open every day.</span>
        <a href={site.phoneHref} className="font-semibold text-blue hover:underline" onClick={() => track("contact_call", { where: "demo_panel" })}>
          Call {site.phone}
        </a>
      </div>
    </aside>
  );
}

export function DemoClass() {
  const { openVideo } = useUi();
  // Only show the demo-class video card when a real video (YouTube id or MP4) is set in the admin.
  const hasVideo = Boolean(demoVideo.youtubeId || demoVideo.src);
  return (
    <section id="demo" className="section bg-soft">
      <div className="wrap">
        <div className="max-w-[1120px] mx-auto">
          <SectionHead eyebrow={S.demo.eyebrow} title={S.demo.title} />
          {hasVideo && (
            <Reveal className="mb-[clamp(24px,4vw,40px)]">
              <VideoPoster title={demoVideo.title} poster={demoVideo.poster} length={demoVideo.length} onPlay={() => openVideo(demoVideo)} />
            </Reveal>
          )}
          <div className="grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] gap-[clamp(20px,3vw,32px)] items-stretch">
            <Reveal className="h-full">
              <div className="bg-paper border border-line rounded-[22px] p-[clamp(20px,3vw,36px)] card-shadow h-full">
                <LeadForm />
              </div>
            </Reveal>
            <Reveal delay={0.08} className="h-full">
              <WhyPanel />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
