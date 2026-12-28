import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Art } from "@/components/Art";
import { Blocks } from "@/components/Blocks";
import { Go } from "@/components/Go";
import { LightHero } from "@/components/LightHero";
import { ProjectCard } from "@/components/ProjectCard";
import { Shot } from "@/components/Shot";
import { bySlug, coverImage, placeOf, projects, related } from "@/content/projects";
import { serviceBySlug, studio } from "@/content/studio";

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
  const facts: [string, React.ReactNode][] = [
    ["Type", p.type],
    ["Location", placeOf(p)],
    ["Year", p.year],
    ...(p.area ? [["Area", p.area] as [string, string]] : []),
    ...(p.status ? [["Status", p.status] as [string, string]] : []),
    ["Scope", p.scope.join(", ")],
    ...(p.credits ?? []).map((c) => [c.role, c.href ? <a key={c.name} className="link quiet" href={c.href} target="_blank" rel="noopener">{c.name}</a> : c.name] as [string, React.ReactNode]),
  ];
  const title = (
    <>
      <h1 className={p.small ? "t1 !text-[clamp(2.7rem,5vw,6rem)]" : "t1"}>{p.name}</h1>
      <p className="mt-3">{p.official === p.name ? "" : `${p.official}, `}{p.place}</p>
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
        <header className="wrap grid12 items-end gap-y-8 pt-[clamp(120px,12vw,190px)]">
          <div className="col-span-12 lg:col-span-4">{title}</div>
          <div className="col-span-12 lg:col-span-8" data-vt style={{ viewTransitionName: "project" }}>
            <Shot shot={p.cover} reveal={false} priority sizes="(min-width:1024px) 66vw, 100vw" />
          </div>
        </header>
      ) : "pair" in p.cover ? (
        <LightHero wide={p.cover.pair} tall={p.coverTall && "pair" in p.coverTall ? p.coverTall.pair : undefined} alt={p.cover.alt}>{title}</LightHero>
      ) : (
        <header data-over className="relative h-svh min-h-[560px] overflow-hidden bg-[#0d1216] text-white">
          <div className="shot !absolute inset-0" data-vt style={{ viewTransitionName: "project" }}>
<Art wide={p.cover.image} tall={p.coverTall && "image" in p.coverTall ? p.coverTall.image : undefined} wideSizes="(max-aspect-ratio: 3/2) 150vh, 100vw" tallSizes="max(100vw, 90vh)" alt={p.cover.alt} first />
          </div>
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(rgb(8_14_20/0.45),transparent_22%,transparent_48%,rgb(6_10_14/0.8))]" />
          <div className="wrap absolute inset-x-0 bottom-0 pb-[clamp(18px,2.4vw,36px)]">{title}</div>
        </header>
      )}

      <section className="wrap grid12 gap-y-12 py-[clamp(72px,10vw,170px)]" aria-label="About this project">
        <p className="t2 col-span-12 lg:col-span-9">{p.text.lead}</p>
        <dl className="small col-span-12 grid grid-cols-2 content-start gap-x-[var(--gap)] gap-y-5 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-2">
          {facts.map(([k, v], i) => (
            <div key={i}><dt className="text-mute">{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <div className="col-span-12 space-y-5 md:col-span-9 lg:col-span-6 lg:col-start-7">
          {p.text.body?.map((t, i) => <p key={i} className="max-w-[60ch]">{t}</p>)}
        </div>
      </section>

      <Blocks blocks={p.blocks} small={p.small} />

      {p.materials && (
        <section className="wrap grid12 mt-[var(--space)] gap-y-5" aria-labelledby="materials">
          <h2 id="materials" className="col-span-12 md:col-span-3">Materials</h2>
          <ul className="t2 col-span-12 md:col-span-9">{p.materials.map((m) => <li key={m} className="border-t border-line py-3 last:border-b">{m}</li>)}</ul>
        </section>
      )}

      <section className="wrap mt-[var(--space)]" aria-labelledby="related">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 id="related" className="t2">Related projects</h2>
          <p className="flex flex-wrap gap-x-6">
            {p.services.map((s) => <Go key={s} href={`/services/${s}`} className="link quiet">{serviceBySlug(s)?.name}</Go>)}
          </p>
        </div>
        <div className="grid gap-x-[var(--gap)] gap-y-10 sm:grid-cols-3">
          {related(p).map((r) => <ProjectCard key={r.slug} p={r} ratio="4 / 5" sizes="(min-width:640px) 60vw, 100vw" />)}
        </div>
      </section>

      <Go href={`/projects/${next.slug}`} carry className="relative mt-[var(--space)] block h-[78svh] overflow-hidden bg-[#0d1216] text-white">
        <Shot shot={next.cover} reveal={false} sizes="(max-aspect-ratio: 3/2) 120vh, 100vw" className="!absolute inset-0" ratio="auto" />
        <span aria-hidden className="absolute inset-0 bg-[linear-gradient(transparent_35%,rgb(6_10_14/0.8))]" />
        <span className="wrap absolute inset-x-0 bottom-0 block pb-[clamp(20px,2.6vw,40px)]">
          <span className="block">Next project</span>
          <span className="t1 block">{next.name}</span>
        </span>
      </Go>
    </article>
  );
}
