import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Closing } from "@/components/Closing";
import { Go } from "@/components/Go";
import { L } from "@/components/L";
import { T } from "@/components/T";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHead } from "@/components/SectionHead";
import { ServiceImage } from "@/components/ServiceImage";
import { bySlug, type Project } from "@/content/projects";
import { serviceBySlug, serviceSq, serviceSqAcc, services, studio } from "@/content/studio";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = serviceBySlug((await params).slug);
  return s ? { title: s.name, description: `${s.line} ${s.name} by SHADE Architecture, Prishtinë, Kosovo.`, alternates: { canonical: `/services/${s.slug}` } } : {};
}

export default async function ServicePage({ params }: Props) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  const work = s.projects.map((x) => bySlug(x)).filter(Boolean) as Project[];
  const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.lead, provider: { "@type": "ProfessionalService", name: studio.name, url: studio.url }, areaServed: "Kosovo" };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="wrap grid12 items-end gap-y-10 pt-[var(--top)]">
        <div className="col-span-12 lg:col-span-7">
          <h1 className="t1"><T en={s.name} sq={serviceSq[s.slug] ?? s.name} /></h1>
          <p className="t2 mt-[clamp(28px,4vw,64px)] max-w-[20ch]"><L>{s.lead}</L></p>
        </div>
        <div className="col-span-10 col-start-3 sm:col-span-7 sm:col-start-6 lg:col-span-5 lg:col-start-8"><ServiceImage slug={s.slug} sizes="(min-width:1024px) 40vw, 80vw" priority /></div>
      </header>

      <section className="wrap grid12 mt-[var(--space)] gap-y-12">
        <div className="col-span-12 space-y-5 lg:col-span-5">
          {s.body.map((b, i) => <p key={i} className="max-w-[56ch]"><L>{b}</L></p>)}
          <p className="pt-4"><Go href={`/contact?service=${s.slug}`} className="btn"><T en={`Ask about ${s.name.toLowerCase()}`} sq={`Pyesni për ${serviceSqAcc[s.slug]}`} /><span className="arrow" aria-hidden>→</span></Go></p>
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-3 lg:col-start-7">
          <h2 className="label mb-4 font-normal text-mute"><T en="Hire us for" sq="Na angazhoni për" /></h2>
          <ul>{s.hire.map((h) => <li key={h} className="border-t border-line py-3 last:border-b"><L>{h}</L></li>)}</ul>
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-3 lg:col-start-10">
          <h2 className="label mb-4 font-normal text-mute"><T en="Good to have ready" sq="Mirë është të keni gati" /></h2>
          <ul>{s.bring.map((h) => <li key={h} className="border-t border-line py-3 last:border-b"><L>{h}</L></li>)}</ul>
        </div>
      </section>

      <section className="wrap mt-[var(--space)]" aria-labelledby="work">
        <SectionHead en={work.length > 1 ? "Projects" : "Project"} sq={work.length > 1 ? "Projektet" : "Projekti"} id="work" heading className="mb-[clamp(24px,2.6vw,40px)]" />
        {work.length === 1 ? (
          <ProjectCard p={work[0]} sizes="96vw" />
        ) : (
          <div className="grid gap-x-[var(--gap)] gap-y-10 sm:grid-cols-3">{work.map((p) => <ProjectCard key={p.slug} p={p} ratio="4 / 5" sizes="(min-width:640px) 60vw, 100vw" />)}</div>
        )}
      </section>

      <nav className="wrap mt-[var(--space)]" aria-labelledby="other">
        <p id="other" className="label mb-[clamp(16px,2vw,28px)] text-mute"><T en="Other services" sq="Shërbime të tjera" /></p>
        <ul>
          {services.filter((o) => o !== s).map((o) => (
            <li key={o.slug} className="border-t border-line last:border-b"><Go href={`/services/${o.slug}`} className="t2 flex items-baseline justify-between py-5 text-mute transition-[color,padding] duration-500 ease-[var(--out)] hover:pl-[0.3em] hover:text-ink"><T en={o.name} sq={serviceSq[o.slug] ?? o.name} /><span className="arrow text-[0.5em]" aria-hidden>→</span></Go></li>
          ))}
        </ul>
      </nav>
      <Closing />
    </>
  );
}
