import { companies, type Company } from "@/data/content";
import { Sample } from "@/components/ui/bits";
import { BRAND_COLORS } from "@/lib/utils";
import { sections as S } from "@/data/site";

function Logo({ c, i }: { c: Company; i: number }) {
  return (
    <span
      className="h-[76px] min-w-[170px] px-4 rounded-xl bg-paper border border-line flex items-center justify-center gap-2.5 font-display font-extrabold text-[17px] text-[#3c465e] tracking-[-0.02em]"
      title={c.students ? `${c.students} students placed here` : c.name}
    >
      {c.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={c.logo} alt={c.name} className="max-h-14 max-w-[160px] w-auto object-contain" loading="lazy" />
      ) : (
        <>
          <i className="w-[22px] h-[22px] rounded-md block" style={{ background: BRAND_COLORS[i % BRAND_COLORS.length] }} />
          {c.name}
        </>
      )}
    </span>
  );
}

export function LogoStrip() {
  const half = Math.ceil(companies.length / 2);
  const rows = [companies.slice(0, half), companies.slice(half)].filter((r) => r.length);
  const isSample = companies.some((c) => c.sample);
  return (
    <div className="py-11 border-y border-line bg-soft" aria-label="Companies our students work at">
      <p className="text-center font-semibold text-muted text-sm mb-[22px]">
        {S.logoStrip.label} <Sample show={isSample}>logos are placeholders</Sample>
      </p>
      <div className="grid gap-3.5">
        {rows.map((row, r) => (
          <div className="marq" key={r}>
            <div className={`track ${r % 2 ? "track-rev" : ""}`}>
              {[...row, ...row].map((c, i) => (
                <Logo key={`${c.name}-${i}`} c={c} i={i + r * half} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
