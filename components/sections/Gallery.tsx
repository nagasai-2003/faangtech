import { gallery } from "@/data/content";
import { SectionHead } from "@/components/ui/bits";
import { sections as S } from "@/data/site";

export function Gallery() {
  const photos = gallery.filter((g) => g.src).slice(0, 5);
  const few = photos.length <= 3;
  return (
    <section className="section !pt-0">
      <div className="wrap">
        <SectionHead eyebrow={S.gallery.eyebrow} title={S.gallery.title} />
        <div className={`grid grid-cols-2 auto-rows-[150px] ${few ? "md:grid-cols-[2fr_1fr]" : "md:grid-cols-[2fr_1fr_1fr]"} md:auto-rows-[240px] gap-3.5`}>
          {photos.map((g, i) => (
            <figure key={i} className={`group m-0 rounded-[var(--r)] overflow-hidden relative ${i === 0 ? "col-span-2 row-span-1 md:col-span-1 md:row-span-2" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.src} alt={g.caption} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              <figcaption className="absolute left-3 bottom-3 bg-white/95 rounded-[9px] px-2.5 py-1 text-[13px] font-semibold">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
