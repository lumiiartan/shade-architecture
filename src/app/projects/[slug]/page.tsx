import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Art } from "@/components/Art";
import { Blocks } from "@/components/Blocks";
import { Go } from "@/components/Go";
import { L } from "@/components/L";
import { T } from "@/components/T";
import { SectionHead } from "@/components/SectionHead";
import { LightHero } from "@/components/LightHero";
import { ProjectCard } from "@/components/ProjectCard";
import { Shot } from "@/components/Shot";
import { bySlug, coverImage, placeOf, projects, related } from "@/content/projects";
import { tr, trJoin } from "@/content/sq";
import { serviceBySlug, serviceSq, studio } from "@/content/studio";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = bySlug((await params).slug);
  if (!p) return {};
  const img = coverImage(p.cover);
  const description = `${p.text.lead} ${p.type} in ${placeOf(p)}, ${p.year}${p.area ? `, ${p.area}` : ""}.`;
  return {
    title: `${p.name}, ${p.place}`,
    description,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.name}, ${p.place}`, description, type: "article", images: [{ url: img.src, width: img.width, height: img.height, alt: p.cover.alt }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const facts: [React.ReactNode, React.ReactNode][] = [
    [<T key="t" en="Type" sq="Lloji" />, <L key="v">{p.type}</L>],
    [<T key="t" en="Location" sq="Vendndodhja" />, <T key="v" {...trJoin([p.place, p.country])} />],
    [<T key="t" en="Year" sq="Viti" />, p.year],
    ...(p.area ? [[<T key="t" en="Area" sq="Sipërfaqja" />, <L key="v">{p.area}</L>] as [React.ReactNode, React.ReactNode]] : []),
    ...(p.status ? [[<T key="t" en="Status" sq="Statusi" />, <L key="v">{p.status}</L>] as [React.ReactNode, React.ReactNode]] : []),
    [<T key="t" en="Scope" sq="Fusha e punës" />, <T key="v" {...trJoin(p.scope)} />],
    ...(p.credits ?? []).map((c) => [<L key="t">{c.role}</L>, c.href ? <a key={c.name} className="link quiet" href={c.href} target="_blank" rel="noopener">{c.name}</a> : c.name] as [React.ReactNode, React.ReactNode]),
  ];
  const title = (
    <>
      <h1 className={p.small ? "t1 !text-[clamp(2.7rem,5vw,6rem)]" : "t1"}><L>{p.name}</L></h1>
      <p className="label mt-4 opacity-85">{p.official === p.name ? "" : <><L>{p.official}</L> · </>}<L>{p.place}</L> · <span className="num">{p.year}</span></p>
    </>
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${p.name}, ${p.place}`,
    description: p.text.lead,
    dateCreated: String(p.year),
    url: `${studio.url}/projects/${p.slug}`,
    image: `${studio.url}${coverImage(p.cover).src}`,
    creator: { "@type": "Organization", name: studio.name, url: studio.url },
    locationCreated: { "@type": "Place", name: placeOf(p) },
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {p.small ? (
        <header className="wrap grid12 items-end gap-y-8 pt-[var(--top)]">
          <div className="col-span-12 lg:col-span-4">{title}</div>
          <div className="col-span-12 lg:col-span-8" data-vt style={{ viewTransitionName: "project" }}>
            <Shot shot={p.cover} reveal={false} priority sizes="(min-width:1024px) 66vw, 100vw" />
          </div>
        </header>
      ) : "pair" in p.cover ? (
        <LightHero wide={p.cover.pair} tall={p.coverTall && "pair" in p.coverTall ? p.coverTall.pair : undefined} alt={p.cover.alt} altSq={tr(p.cover.alt)}>{title}</LightHero>
      ) : (
        <header data-over className="relative h-svh min-h-[560px] overflow-hidden bg-[#0d1216] text-white">
          <div className="shot !absolute inset-0" data-vt style={{ viewTransitionName: "project" }}>
<Art wide={p.cover.image} tall={p.coverTall && "image" in p.coverTall ? p.coverTall.image : undefined} wideSizes="(max-aspect-ratio: 3/2) 150vh, 100vw" tallSizes="max(100vw, 90vh)" alt={p.cover.alt} altSq={tr(p.cover.alt)} first />
          </div>
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(rgb(8_14_20/0.45),transparent_22%,transparent_48%,rgb(6_10_14/0.8))]" />
          <div className="wrap absolute inset-x-0 bottom-0 pb-[clamp(18px,2.4vw,36px)]">{title}</div>
        </header>
      )}

      <section className="wrap pt-[var(--space-s)] pb-[var(--space)]" aria-labelledby="about">
        <SectionHead en="The project" sq="Projekti" id="about"><span className="num text-mute"><L>{p.type}</L>, {p.year}</span></SectionHead>
        <div className="grid12 mt-[clamp(28px,3.4vw,56px)] gap-y-12">
          <p className="t2 col-span-12 lg:col-span-9"><L>{p.text.lead}</L></p>
          <dl className="small col-span-12 grid grid-cols-2 content-start gap-x-[var(--gap)] gap-y-4 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-2">
            {facts.map(([k, v], i) => (
              <div key={i} className="border-t border-line pt-2.5"><dt className="label text-mute">{k}</dt><dd className="mt-0.5">{v}</dd></div>
            ))}
          </dl>
          <div className="col-span-12 space-y-5 md:col-span-9 lg:col-span-6 lg:col-start-7">
            {p.text.body?.map((t, i) => <p key={i} className="max-w-[60ch]"><L>{t}</L></p>)}
          </div>
        </div>
      </section>

      <Blocks blocks={p.blocks} small={p.small} />

      {p.materials && (
        <section className="wrap grid12 mt-[var(--space)] gap-y-5" aria-labelledby="materials">
          <h2 id="materials" className="label col-span-12 border-t border-line pt-3.5 font-normal md:col-span-3"><T en="Materials" sq="Materialet" /></h2>
          <ul className="t2 col-span-12 md:col-span-9">{p.materials.map((m, i) => <li key={m} className="flex items-baseline gap-[clamp(16px,2.2vw,40px)] border-t border-line py-3 last:border-b"><span className="label num text-mute">{String(i + 1).padStart(2, "0")}</span><L>{m}</L></li>)}</ul>
        </section>
      )}

      <section className="wrap mt-[var(--space)]" aria-labelledby="related">
        <SectionHead en="Related projects" sq="Projekte të ngjashme" id="related" heading className="mb-[clamp(24px,2.6vw,40px)]">
          <p className="flex flex-wrap justify-end gap-x-5">
            {p.services.map((s) => <Go key={s} href={`/services/${s}`} className="link quiet"><T en={serviceBySlug(s)?.name ?? s} sq={serviceSq[s] ?? s} /></Go>)}
          </p>
        </SectionHead>
        <div className="grid gap-x-[var(--gap)] gap-y-10 sm:grid-cols-3">
          {related(p).map((r) => <ProjectCard key={r.slug} p={r} ratio="4 / 5" sizes="(min-width:640px) 60vw, 100vw" />)}
        </div>
      </section>

      <Go href={`/projects/${next.slug}`} carry className="relative mt-[var(--space)] block h-[max(64svh,440px)] overflow-hidden bg-[#0d1216] text-white">
        <Shot shot={next.cover} reveal={false} sizes="(max-aspect-ratio: 3/2) 120vh, 100vw" className="!absolute inset-0" ratio="auto" />
        <span aria-hidden className="absolute inset-0 bg-[linear-gradient(transparent_35%,rgb(6_10_14/0.8))]" />
        <span className="wrap absolute inset-x-0 bottom-0 block pb-[clamp(20px,2.6vw,40px)]">
          <span className="label flex items-center justify-between border-b border-white/30 pb-3"><span><T en="Next project" sq="Projekti tjetër" /></span><span className="arrow text-base" aria-hidden>→</span></span>
          <span className="t1 mt-4 block"><L>{next.name}</L></span>
        </span>
      </Go>
    </article>
  );
}
