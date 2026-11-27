import { courses } from "@/data/content";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-paper border-t border-line pt-12 pb-[calc(100px+env(safe-area-inset-bottom,0px))] md:pb-[calc(36px+env(safe-area-inset-bottom,0px))]">
      <div className="wrap grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-8">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo.jpg" alt="FAANG tech lab" className="h-[38px] w-auto mb-3" />
          <p className="text-muted text-[14.5px] max-w-[40ch]">The coding school in Guntur. Live classes, our own LMS, and a placement team that works with you until you&apos;re hired.</p>
        </div>
        <div>
          <h4 className="text-[15px] mb-3">Courses</h4>
          <ul className="grid gap-2 text-muted text-[14.5px]">
            {courses.map((c) => (
              <li key={c.name}>
                <a href="#courses" className="hover:text-blue">
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-[15px] mb-3">Visit us</h4>
          <p className="text-muted text-[14.5px]">{site.address}</p>
          <a href={site.mapsUrl} target="_blank" rel="noopener" className="inline-block mt-2.5 text-blue font-semibold text-[14.5px]">
            Get directions →
          </a>
        </div>
        <div>
          <h4 className="text-[15px] mb-3">Contact</h4>
          <ul className="grid gap-2 text-muted text-[14.5px]">
            <li>
              <a href={site.phoneHref} className="hover:text-blue">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-blue">
                {site.email}
              </a>
            </li>
            <li>{site.hours}</li>
            <li>
              <a href={site.lmsUrl} className="hover:text-blue">
                Student LMS login →
              </a>
            </li>
          </ul>
        </div>
        <div className="md:col-span-4 border-t border-line pt-5 text-[13px] text-muted flex justify-between gap-3 flex-wrap">
          <span>
            © {new Date().getFullYear()} {site.legalName}
          </span>
          <span>100% placement assistance applies to students who complete the course and its assessments.</span>
        </div>
      </div>
    </footer>
  );
}
