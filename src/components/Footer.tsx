import { serviceSq, services, studio } from "@/content/studio";
import { Go } from "./Go";
import { Lockup } from "./Nav";
import { SunNow } from "./SunNow";
import { T } from "./T";

const pages = [
  { href: "/", en: "Home", sq: "Ballina" },
  { href: "/projects", en: "Projects", sq: "Projektet" },
  { href: "/services", en: "Services", sq: "Shërbimet" },
  { href: "/studio", en: "Studio", sq: "Studioja" },
  { href: "/contact", en: "Contact", sq: "Kontakti" },
];

function Col({ en, sq, className = "", children }: { en: string; sq: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h2 className="label mb-4 text-mute"><T en={en} sq={sq} /></h2>
      {children}
    </div>
  );
}

const item = "inline-flex min-h-8 items-center";

export function Footer() {
  return (
    <footer className="wrap pt-[clamp(48px,5.6vw,96px)]">
      <div className="grid12 gap-y-12 border-t border-line pt-[clamp(28px,3vw,48px)]">
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <Go href="/" aria-label="SHADE Architecture, home" className="inline-block"><Lockup /></Go>
          <p className="t3 mt-7 max-w-[20ch]"><T en={studio.tagline} sq="Të gjitha hijet e arkitekturës" /></p>
          <p className="small mt-4 max-w-[38ch] text-mute">
            <T en={`Architecture studio in ${studio.city}, ${studio.country}, led by architect ${studio.founder}.`} sq={`Studio arkitekture në Prishtinë, Kosovë, e udhëhequr nga arkitekti ${studio.founder}.`} />
          </p>
          <address className="small mt-6 grid max-w-[340px] grid-cols-2 gap-x-[var(--gap)] border-t border-line pt-3.5 not-italic">
            <span><span className="label block text-mute"><T en="Studio" sq="Studioja" /></span><T en={`${studio.city}, ${studio.country}`} sq="Prishtinë, Kosovë" /></span>
            <span><span className="label block text-mute"><T en="Hours" sq="Orari" /></span><span className="num"><T en={studio.hours} sq="09:00–17:00" /></span></span>
          </address>
        </div>

        <Col en="Navigation" sq="Navigimi" className="col-span-6 md:col-span-3 lg:col-span-2 lg:col-start-6">
          <ul className="small">
            {pages.map((p) => <li key={p.href}><Go className={item} href={p.href}><span className="link quiet"><T en={p.en} sq={p.sq} /></span></Go></li>)}
          </ul>
        </Col>

        <Col en="Services" sq="Shërbimet" className="col-span-6 md:col-span-3 lg:col-span-2">
          <ul className="small">
            {services.map((s) => <li key={s.slug}><Go className={item} href={`/services/${s.slug}`}><span className="link quiet"><T en={s.name} sq={serviceSq[s.slug] ?? s.name} /></span></Go></li>)}
          </ul>
        </Col>

        <Col en="Contact" sq="Kontakti" className="col-span-12 md:col-span-6 md:col-start-7 lg:col-span-3 lg:col-start-10">
          <a className="t3 num link quiet" href={`tel:${studio.tel}`}>{studio.phone}</a>
          <ul className="small mt-3 flex flex-wrap gap-x-5">
            <li><a className={item} href={`https://wa.me/${studio.whatsapp}`}><span className="link quiet">WhatsApp</span></a></li>
            {studio.social.map((s) => (
              <li key={s.name}><a className={item} href={s.href} rel="me noopener" target="_blank"><span className="link quiet">{s.name}</span></a></li>
            ))}
          </ul>
          <Go href="/contact" className="btn ghost sm mt-6"><T en="Start a project brief" sq="Filloni një projekt" /><span className="arrow" aria-hidden>→</span></Go>
        </Col>
      </div>

      <div className="label mt-[clamp(40px,4.4vw,72px)] flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line py-5 text-mute">
        <SunNow />
        <span className="num">© {new Date().getFullYear()} {studio.name}</span>
      </div>
    </footer>
  );
}
