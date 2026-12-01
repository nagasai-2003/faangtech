import { faq } from "@/data/content";
import { wa } from "@/data/site";
import { TrackedLink } from "@/components/ui/bits";
import { sections as S } from "@/data/site";

export function Faq() {
  return (
    <section id="faq" className="section">
      <div className="wrap grid md:grid-cols-[1fr_1.6fr] gap-[clamp(24px,5vw,64px)]">
        <div className="grid gap-3.5 content-start">
          <span className="eyebrow">{S.faq.eyebrow}</span>
          <h2 className="h2">{S.faq.title}</h2>
          <p className="lead">{S.faq.lead}</p>
          <TrackedLink event="contact_whatsapp" params={{ where: "faq" }} className="btn btn-wa justify-self-start" href={wa("Hi, I have a question about FAANG Tech Lab")} target="_blank" rel="noopener">
            Ask on WhatsApp
          </TrackedLink>
        </div>
        <div className="faq">
          {faq.map((f, i) => (
            <details key={f.q} open={i === 0} className="border-b border-line">
              <summary className="cursor-pointer flex justify-between gap-4 py-5 font-display font-bold text-lg tracking-[-0.01em]">{f.q}</summary>
              <p className="pb-5 text-muted max-w-[62ch]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
