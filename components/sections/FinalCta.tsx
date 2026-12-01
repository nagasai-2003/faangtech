import { announcement, wa } from "@/data/site";
import { TrackedLink } from "@/components/ui/bits";
import { Honeycomb } from "@/components/ui/Honeycomb";
import { tq } from "@/data/talentquest";
import { sections as S } from "@/data/site";

export function FinalCta() {
  return (
    <section className="relative text-white overflow-hidden bg-ink">
      {/* Phones/tablets: comb as a band above the text. Desktop: comb fills the right side behind everything. */}
      <div className="comb-wrap">
        <Honeycomb next className="comb-dim" />
      </div>
      <div className="wrap relative z-[2] grid gap-[22px] justify-items-start pt-[clamp(28px,5vw,60px)] lg:pt-[clamp(80px,11vw,140px)] pb-[clamp(64px,10vw,140px)]">
        {announcement.show && <span className="eyebrow !text-[#8fb6ff]">{announcement.text}</span>}
        <h2 className="text-white text-[clamp(34px,5vw,60px)] font-extrabold max-w-[16ch]">{S.finalCta.title}</h2>
        <p className="text-[#cdd6ea] max-w-[52ch]">{S.finalCta.text}</p>
        <div className="flex gap-3 flex-wrap">
          <TrackedLink event="cta_demo" params={{ where: "final" }} className="btn" href="#demo">
            {S.finalCta.ctaPrimary}
          </TrackedLink>
          <TrackedLink event="contact_whatsapp" params={{ where: "final" }} className="btn btn-wa" href={wa("Hi, I'd like to book a free demo class")} target="_blank" rel="noopener">
            {S.finalCta.ctaWhatsapp}
          </TrackedLink>
          {tq.registerUrl && (
            <TrackedLink
              event="tq_register"
              params={{ where: "home_final", via: "form" }}
              className="btn !bg-yellow !text-ink hover:!bg-[#ffd21a] !shadow-[0_10px_22px_-12px_rgba(255,225,77,0.8)]"
              href={tq.registerUrl}
              target="_blank"
              rel="noopener"
            >
              Register for Talent Quest →
            </TrackedLink>
          )}
        </div>
      </div>
    </section>
  );
}
