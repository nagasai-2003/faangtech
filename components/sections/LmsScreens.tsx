import type { LmsFeature } from "@/data/content";

// Mock LMS screens drawn in HTML. Swap any of them for a real screenshot by setting `image` in data/content.ts.

const bar = (w: number) => (
  <div className="h-2 rounded bg-soft2 overflow-hidden">
    <i className="block h-full bg-blue rounded" style={{ width: `${w}%` }} />
  </div>
);

function Code() {
  return (
    <>
      <h4 className="text-lg">Two Sum · Easy</h4>
      <div className="code">
        <span className="c">{"// Java\n"}</span>
        <span className="k">public int</span>
        {"[] twoSum("}
        <span className="k">int</span>
        {"[] a, "}
        <span className="k">int</span>
        {" t) {\n  Map<Integer,Integer> seen = "}
        <span className="k">new</span>
        {" HashMap<>();\n  "}
        <span className="k">for</span>
        {" ("}
        <span className="k">int</span>
        {" i = 0; i < a.length; i++) {\n    "}
        <span className="k">if</span>
        {" (seen.containsKey(t - a[i]))\n      "}
        <span className="k">return new int</span>
        {"[]{seen.get(t - a[i]), i};\n    seen.put(a[i], i);\n  }\n}"}
      </div>
      <div className="flex flex-wrap gap-2">
        {["✓ Test 1", "✓ Test 2", "✓ Hidden 1", "✓ Hidden 2", "Runtime 2 ms"].map((t) => (
          <span key={t} className="font-mono text-xs px-2.5 py-1 rounded-lg bg-green-50 text-green font-medium">
            {t}
          </span>
        ))}
      </div>
    </>
  );
}

function Company() {
  const v = [82, 64, 45, 90, 30, 71];
  return (
    <>
      <h4 className="text-lg">Company prep</h4>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {v.map((n, i) => (
          <div key={i} className="border border-line rounded-xl p-3 grid gap-1.5 text-[13px]">
            <b className="font-display">Company {String.fromCharCode(65 + i)}</b>
            <span className="fine">{n}% ready</span>
            {bar(n)}
          </div>
        ))}
      </div>
    </>
  );
}

function Test() {
  return (
    <>
      <h4 className="text-lg">Aptitude test · 18:42 left</h4>
      <div className="grid sm:grid-cols-[1.4fr_1fr] gap-3">
        <div className="border border-line rounded-xl p-3.5 grid gap-2 text-sm">
          <b>Q7. A train 240 m long passes a pole in 12 s. Its speed is</b>
          {["72 km/h", "60 km/h", "80 km/h"].map((o, i) => (
            <span key={o} className={`flex gap-2 items-center border rounded-lg px-2.5 py-2 text-[13px] ${i === 0 ? "border-blue bg-blue-50" : "border-line"}`}>
              <i className={`w-3.5 h-3.5 rounded-full border-2 ${i === 0 ? "border-blue bg-blue" : "border-line"}`} />
              {o}
            </span>
          ))}
        </div>
        <div className="grid gap-2 content-start text-[12.5px]">
          {["● Full screen on", "● Tab switches: 0", "● Plagiarism check on"].map((t) => (
            <span key={t} className="rounded-lg px-2.5 py-2 bg-soft">
              {t}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

function Readiness() {
  return (
    <>
      <h4 className="text-lg">Your readiness</h4>
      <div className="w-[150px] h-[150px] rounded-full grid place-items-center mx-auto my-1.5" style={{ background: "conic-gradient(var(--color-green) 0 78%, var(--color-soft2) 78%)" }}>
        <div className="w-[118px] h-[118px] rounded-full bg-paper grid place-items-center text-center font-display font-extrabold text-[34px] leading-none">
          <span>
            78
            <small className="block font-sans text-xs font-medium text-muted mt-1">Ready for interviews</small>
          </span>
        </div>
      </div>
      <div className="grid gap-2 text-[13px]">
        {(
          [
            ["Coding", 84],
            ["Aptitude", 72],
            ["Communication", 76],
          ] as const
        ).map(([k, v]) => (
          <div key={k} className="grid grid-cols-[110px_1fr_36px] gap-2.5 items-center">
            <span>{k}</span>
            {bar(v)}
            <b>{v}</b>
          </div>
        ))}
      </div>
    </>
  );
}

function Dsa() {
  const h = [30, 55, 42, 70, 88, 95, 100];
  return (
    <>
      <h4 className="text-lg">Bubble sort · pass 3</h4>
      <div className="flex gap-1.5 items-end h-[150px] p-2.5 bg-soft rounded-xl">
        {h.map((v, i) => (
          <i
            key={i}
            className={`flex-1 rounded-t-md block border ${i === 2 || i === 3 ? "bg-orange border-orange" : i > 4 ? "bg-green border-green" : "bg-blue-50 border-[#c5d6fb]"}`}
            style={{ height: `${v}%` }}
          />
        ))}
      </div>
      <p className="fine">Comparing 42 and 70 · no swap needed</p>
    </>
  );
}

function Speaking() {
  return (
    <>
      <h4 className="text-lg">Speaking task · &ldquo;Tell me about yourself&rdquo;</h4>
      <div className="flex items-center gap-[3px] h-16">
        {Array.from({ length: 40 }, (_, i) => (
          <i key={i} className="flex-1 bg-blue rounded-[3px] block opacity-75" style={{ height: `${20 + Math.round(Math.abs(Math.sin(i * 0.7)) * 70)}%` }} />
        ))}
      </div>
      <div className="flex gap-1.5">
        {["A1", "A2", "B1", "B2", "C1", "C2"].map((l) => (
          <span key={l} className={`flex-1 text-center font-mono text-xs py-2 rounded-lg ${l === "B2" ? "bg-ink text-white" : "bg-soft text-muted"}`}>
            {l}
          </span>
        ))}
      </div>
      <p className="fine">Fluency 7.5 · Pronunciation 7 · Grammar 8</p>
    </>
  );
}

const SCREENS = { code: Code, company: Company, test: Test, readiness: Readiness, dsa: Dsa, speaking: Speaking };

export function LmsScreen({ f }: { f: LmsFeature }) {
  if (f.image)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={f.image} alt={`${f.title} screen in the FAANG Tech Lab LMS`} className="w-full h-full object-cover object-top" loading="lazy" />;
  const S = SCREENS[f.screen];
  return (
    <div className="p-[22px] grid gap-3.5 content-start">
      <S />
    </div>
  );
}

export function Window({ children, url, className = "" }: { children: React.ReactNode; url?: string; className?: string }) {
  return (
    <div className={`rounded-[18px] border border-line bg-paper card-shadow overflow-hidden grid grid-rows-[38px_1fr] ${className}`}>
      <div className="bg-soft border-b border-line flex items-center gap-[7px] px-3.5">
        {[0, 1, 2].map((i) => (
          <i key={i} className="w-2.5 h-2.5 rounded-full bg-[#d5dae4]" />
        ))}
        {url && <em className="ml-3 not-italic font-mono text-xs text-muted bg-paper border border-line rounded-md px-3">{url}</em>}
      </div>
      <div className="relative overflow-hidden">{children}</div>
    </div>
  );
}
