import { studio } from "@/content/studio";
import { Go } from "./Go";
import { Wordmark } from "./Solids";
import { SunNow } from "./SunNow";
import { T } from "./T";

export function Footer() {
  return (
    <footer className="wrap pt-[clamp(64px,9vw,150px)] pb-8">
      <div className="grid gap-x-[var(--gap)] gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
        <p className="t3 lg:col-span-5"><T en={studio.tagline} sq="Të gjitha hijet e arkitekturës" /></p>
        <div className="lg:col-span-3 lg:col-start-7">
          <a className="t3 link quiet" href={`tel:${studio.tel}`}>{studio.phone}</a>
          <p className="small mt-2 text-mute"><T en={`${studio.city}, ${studio.country}`} sq="Prishtinë, Kosovë" /><br /><T en={studio.hours} sq="09:00 deri 17:00" /></p>
        </div>
        <ul className="small lg:col-span-3 lg:col-start-10">
          <li><a className="inline-block py-1" href={`https://wa.me/${studio.whatsapp}`}><span className="link quiet">WhatsApp</span></a></li>
          {studio.social.map((s) => (
            <li key={s.name}><a className="inline-block py-1" href={s.href} rel="me noopener" target="_blank"><span className="link quiet">{s.name}</span></a></li>
          ))}
          <li><Go className="inline-block py-1" href="/contact"><span className="link quiet"><T en="Start a project brief" sq="Fillo një projekt" /></span></Go></li>
        </ul>
      </div>
      <Wordmark className="mt-[clamp(56px,8vw,130px)] w-full" label="SHADE Architecture" />
      <div className="small mt-8 flex flex-wrap justify-between gap-x-8 gap-y-1 text-mute">
        <SunNow />
        <span>© {new Date().getFullYear()} {studio.name}</span>
      </div>
    </footer>
  );
}
