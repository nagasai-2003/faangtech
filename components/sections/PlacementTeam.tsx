import { assistance, assistanceFinePrint } from "@/data/content";
import { Reveal } from "@/components/ui/bits";

export function PlacementTeam() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal>
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <span className="badge">100% placement assistance</span>
              <h2 className="h2 mt-4">A team whose only job is getting you hired</h2>
            </div>
            <p className="fine lg:max-w-[380px]">{assistanceFinePrint}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-8">
            {assistance.map((a) => (
              <div key={a.title} className="border border-line rounded-[14px] p-5 grid gap-1.5 bg-paper">
                <b className="check font-display text-base tracking-[-0.01em] flex gap-2 items-center">{a.title}</b>
                <span className="text-sm text-muted">{a.text}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
