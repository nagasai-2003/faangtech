import { team, type Member, type TeamGroup } from "@/data/content";
import { Face, Reveal, SectionHead } from "@/components/ui/bits";

const ORDER: TeamGroup[] = ["Leadership", "Trainers", "Operations & marketing", "AI research interns", "Campus ambassadors"];

function Card({ m, big, i }: { m: Member; big?: boolean; i: number }) {
  return (
    <Reveal delay={Math.min(i, 6) * 0.05}>
      <article className="rounded-[var(--r)] overflow-hidden border border-line bg-paper transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow)] h-full">
        <Face name={m.name} photo={m.photo} className="aspect-[4/5]" textClass={big ? "text-6xl" : "text-4xl"} />
        <div className={big ? "px-5 py-4 grid gap-0.5" : "px-3.5 py-3 grid gap-0.5"}>
          <b className={big ? "text-lg leading-snug" : "text-[14.5px] leading-snug"}>{m.name}</b>
          <span className={big ? "text-[14.5px] font-semibold text-blue" : "text-[13px] text-muted"}>{m.role}</span>
          {m.note && <span className="text-[12.5px] text-muted">{m.note}</span>}
        </div>
      </article>
    </Reveal>
  );
}

/** Our team: leadership and trainers large, everyone else in a compact grid, grouped by role. */
export function Mentors() {
  const groups = ORDER.map((g) => ({ g, people: team.filter((m) => m.group === g) })).filter((x) => x.people.length);
  const [lead, trainers, ...rest] = groups;
  return (
    <section id="team" className="section">
      <div className="wrap">
        <SectionHead eyebrow="Our team" title="The people behind your placement" lead={`${team.length} people who teach, mentor and stay with you until you're placed.`} />

        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {[lead, trainers].filter(Boolean).flatMap(({ people }) => people).map((m, i) => (
            <Card key={m.name} m={m} big i={i} />
          ))}
        </div>

        {rest.map(({ g, people }) => (
          <div key={g} className="mt-10">
            <h3 className="font-mono text-[12px] tracking-[0.12em] uppercase text-muted mb-3.5">{g}</h3>
            <div className="grid gap-3.5 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {people.map((m, i) => (
                <Card key={m.name} m={m} i={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
