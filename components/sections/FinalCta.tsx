import { announcement, wa } from "@/data/site";
import { TrackedLink } from "@/components/ui/bits";

export function FinalCta() {
  return (
    <section className="relative text-white overflow-hidden py-[clamp(80px,11vw,140px)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/f4.jpg" alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(11,21,51,.94)_30%,rgba(11,21,51,.55))]" />
      <div className="wrap relative grid gap-[22px] justify-items-start">
        {announcement.show && <span className="eyebrow !text-[#8fb6ff]">{announcement.text}</span>}
        <h2 className="text-white text-[clamp(34px,5vw,60px)] font-extrabold max-w-[16ch]">Your photo could be on our placement wall next.</h2>
        <p className="text-[#cdd6ea] max-w-[52ch]">Sit in a free class this week. If it&apos;s not for you, no pressure.</p>
        <div className="flex gap-3 flex-wrap">
          <TrackedLink event="cta_demo" params={{ where: "final" }} className="btn" href="#demo">
            Book a free demo class
          </TrackedLink>
          <TrackedLink event="contact_whatsapp" params={{ where: "final" }} className="btn btn-wa" href={wa("Hi, I'd like to book a free demo class")} target="_blank" rel="noopener">
            WhatsApp us
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
