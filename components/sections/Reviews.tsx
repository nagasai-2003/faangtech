import { rating, reviews } from "@/data/content";
import { site } from "@/data/site";
import { Face, Reveal, Sample, SectionHead } from "@/components/ui/bits";
import { sections as S } from "@/data/site";
import { ReadMore } from "@/components/ui/ReadMore";

export function Reviews() {
  return (
    <section className="section bg-soft">
      <div className="wrap">
        <SectionHead
          eyebrow={S.reviews.eyebrow}
          title={S.reviews.title}
          aside={
            <a href={site.googleReviewsUrl} target="_blank" rel="noopener" className="flex gap-4 items-center group">
              <b className="font-display text-[52px] font-extrabold tracking-[-0.04em] leading-none">{Number(rating.score).toFixed(1)}</b>
              <span>
                <span className="text-[#f5a524] tracking-[2px]" aria-label={`${rating.score} out of 5`}>★★★★★</span>
                <br />
                <span className="fine group-hover:text-blue">
                  {rating.count} reviews on Google → <Sample show={rating.sample}>sample</Sample>
                </span>
              </span>
            </a>
          }
        />
        <div className="grid md:grid-cols-3 gap-4">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <article className="bg-paper border border-line rounded-[var(--r)] p-[22px] grid gap-3.5 content-start h-full">
                <span className="text-[#f5a524] tracking-[2px]">★★★★★</span>
                <ReadMore text={r.text} className="text-ink2 text-[15.5px]" />
                <footer className="flex gap-2.5 items-center text-sm mt-auto">
                  <Face name={r.name + r.meta} className="w-[38px] h-[38px] rounded-full" textClass="text-sm" />
                  <div>
                    <b>{r.name}</b>
                    <span className="block text-muted text-[13px]">{r.meta}</span>
                  </div>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
