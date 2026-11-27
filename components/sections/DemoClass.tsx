"use client";

import { useState, type FormEvent } from "react";
import { demoVideo, site, wa } from "@/data/site";
import { courses } from "@/data/content";
import { Reveal, SectionHead } from "@/components/ui/bits";
import { useUi } from "@/components/Providers";
import { VideoPoster } from "@/components/sections/CeoMessage";
import { track } from "@/lib/track";

const ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
const ACCESS_KEY = process.env.NEXT_PUBLIC_LEAD_ACCESS_KEY;
const COURSE_CHIPS = courses.map((c) => c.name);

type State = { kind: "idle" } | { kind: "sending" } | { kind: "done"; name: string; course: string; mode: string; saved: boolean };

export function LeadForm({ idPrefix = "lead" }: { idPrefix?: string }) {
  const [state, setState] = useState<State>({ kind: "idle" });
  const [err, setErr] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const phone = String(f.get("phone") ?? "").replace(/\D/g, "").slice(-10);
    const course = String(f.get("course"));
    const mode = String(f.get("mode"));
    if (!name) return setErr("Please enter your name.");
    if (!/^[6-9]\d{9}$/.test(phone)) return setErr("Please enter a 10-digit mobile number.");
    setErr("");
    setState({ kind: "sending" });

    let saved = false;
    if (ENDPOINT) {
      try {
        const r = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            ...(ACCESS_KEY ? { access_key: ACCESS_KEY, subject: `Demo booking: ${name} (${course})` } : {}),
            name,
            phone,
            course,
            mode,
            source: "faangtechlab.com",
            page: location.href,
          }),
        });
        saved = r.ok;
      } catch {
        saved = false;
      }
    }
    track("generate_lead", { course, mode, saved: saved ? "yes" : "no" });
    setState({ kind: "done", name, course, mode, saved });
  }

  if (state.kind === "done") {
    const first = state.name.split(" ")[0];
    return (
      <div className="text-center grid gap-3 justify-items-center py-5">
        <span className="w-16 h-16 rounded-full bg-green-50 grid place-items-center text-green text-3xl font-extrabold">✓</span>
        <h3 className="text-2xl font-extrabold">Seat requested, {first}!</h3>
        <p className="lead">
          {state.course} demo, {state.mode.toLowerCase()}.{" "}
          {state.saved ? "Our team will call you within 30 minutes." : "Tap below to send it to us on WhatsApp so we can confirm your slot."}
        </p>
        <a
          className="btn btn-wa"
          href={wa(`Hi, I am ${state.name}. I'd like a free ${state.course} demo class (${state.mode}).`)}
          target="_blank"
          rel="noopener"
          onClick={() => track("contact_whatsapp", { where: "form" })}
        >
          {state.saved ? "Message us on WhatsApp" : "Confirm on WhatsApp"}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-3.5">
      <h3 className="text-2xl font-extrabold">Book your free demo seat</h3>
      <label htmlFor={`${idPrefix}-name`} className="grid gap-1.5 text-sm font-semibold text-ink2">
        Your name
        <input id={`${idPrefix}-name`} name="name" autoComplete="name" placeholder="e.g. Ravi Teja" className="field font-normal" required />
      </label>
      <label htmlFor={`${idPrefix}-phone`} className="grid gap-1.5 text-sm font-semibold text-ink2">
        Phone (WhatsApp)
        <input id={`${idPrefix}-phone`} name="phone" type="tel" inputMode="numeric" autoComplete="tel" placeholder="10-digit mobile number" className="field font-normal" required />
      </label>
      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold text-ink2 mb-1.5">Course</legend>
        <div className="flex flex-wrap gap-2">
          {COURSE_CHIPS.map((c, i) => (
            <span key={c}>
              <input type="radio" name="course" id={`${idPrefix}-c${i}`} value={c} defaultChecked={i === 0} className="chip-input" />
              <label htmlFor={`${idPrefix}-c${i}`} className="chip-label">
                {c}
              </label>
            </span>
          ))}
        </div>
      </fieldset>
      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold text-ink2 mb-1.5">Where</legend>
        <div className="flex flex-wrap gap-2">
          {["At campus", "Online"].map((m, i) => (
            <span key={m}>
              <input type="radio" name="mode" id={`${idPrefix}-m${i}`} value={m} defaultChecked={i === 0} className="chip-input" />
              <label htmlFor={`${idPrefix}-m${i}`} className="chip-label">
                {m}
              </label>
            </span>
          ))}
        </div>
      </fieldset>
      <p className="text-red text-[13.5px] min-h-[1.2em]" role="alert">
        {err}
      </p>
      <button className="btn" type="submit" disabled={state.kind === "sending"}>
        {state.kind === "sending" ? "Booking…" : "Book my free seat"}
      </button>
      <p className="fine text-center">
        We call you back within 30 minutes, 9am–8pm. Or call {site.phone}.
      </p>
    </form>
  );
}

export function DemoClass() {
  const { openVideo } = useUi();
  return (
    <section id="demo" className="section bg-soft">
      <div className="wrap">
        <SectionHead eyebrow="Watch before you join" title="See a real class. Then sit in the next one free." />
        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-[clamp(24px,4vw,48px)] items-center">
          <Reveal>
            <VideoPoster title={demoVideo.title} poster={demoVideo.poster} length={demoVideo.length} onPlay={() => openVideo(demoVideo)} />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="bg-paper border border-line rounded-[22px] p-[clamp(22px,3vw,32px)] card-shadow">
              <LeadForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
