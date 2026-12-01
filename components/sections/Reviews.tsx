import { rating, reviews } from "@/data/content";
import { site } from "@/data/site";
import { SectionHead, Sample } from "@/components/ui/bits";
import { sections as S } from "@/data/site";
import { ReviewColumns } from "@/components/sections/ReviewColumns";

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
        <ReviewColumns reviews={reviews} />
      </div>
    </section>
  );
}
