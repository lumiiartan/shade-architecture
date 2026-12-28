import type { Metadata } from "next";
import Image from "next/image";
import { Closing } from "@/components/Closing";
import { Go } from "@/components/Go";
import { SectionHead } from "@/components/SectionHead";
import { Shot } from "@/components/Shot";
import { Statement } from "@/components/Statement";
import { images as I } from "@/content/images";
import { coverImage, projects } from "@/content/projects";
import { services, studio } from "@/content/studio";

export const metadata: Metadata = {
  title: "Studio",
  description: `${studio.name} was founded in ${studio.founded} by architect ${studio.founder} in Prishtinë, Kosovo. How the studio thinks and works.`,
  alternates: { canonical: "/studio" },
};

const approach = [
  { title: "Read the ground", body: "Slope, street, neighbours and view come first. House 03 took its shape from the terrain, and House 06 climbs its hill in three terraces.", href: "/projects/house-03", link: "House 03" },
  { title: "Give each material a job", body: "Wood for warmth, stone for the base, metal to protect, glass to open. The palette stays short so that each one can be read.", href: "/projects/mountain-villa", link: "Mountain Villa" },
  { title: "Test it in two lights", body: "The studio renders key views by day and again at dusk. A facade has to work in both, and so does the room behind it.", href: "/projects/house-07", link: "House 07" },
  { title: "Follow it to the site", body: "Supervision is part of the offer, so the person who drew a detail can be there when it is built.", href: "/services/supervision", link: "Supervision" },
];

export default function Studio() {
  const years = [...new Set(projects.map((p) => p.year))].sort((a, b) => b - a);
  return (
    <>
      <header className="wrap grid12 gap-y-8 pt-[var(--top)]">
        <h1 className="t1 step col-span-12"><span>Light, shadow</span><span>and space</span></h1>
        <p className="t3 col-span-12 md:col-span-6 md:col-start-7">
          SHADE takes its name from the thing every building makes, whether it was planned or not. The studio plans it.
        </p>
      </header>
      <div className="mt-[var(--space-s)]"><Shot shot={{ image: I["house-06"].court, alt: "Entrance court of House 06, with light falling through dark louvres" }} sizes="100vw" /></div>

      <section className="wrap grid12 mt-[var(--space)] gap-y-12" aria-label="Philosophy">
        <Statement className="t1 !leading-[1.02] col-span-12" text="From private homes to public buildings, every project is a dialogue between form and function, and a collaboration that starts with what the client sees." />
      </section>

      <section className="wrap grid12 mt-[var(--space)] items-end gap-y-12" aria-labelledby="founder">
        <div className="col-span-9 md:col-span-5"><Shot shot={{ image: I["apartment-prishtina"].corridor, alt: "Corridor of an apartment in Prishtinë, dark timber leading to daylight" }} sizes="(min-width:768px) 40vw, 76vw" /></div>
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <h2 id="founder" className="t1">{studio.founder}</h2>
          <p className="t3 mt-6 max-w-[34ch]">Architect and founder. He studied architecture at the University of Prishtina, where he completed his master&rsquo;s degree in 2022.</p>
          <p className="mt-6 max-w-[54ch]">In practice since 2020, he founded SHADE in {studio.founded}. Projects dated before then began in his own practice and are part of the same archive. He works with other studios and specialists when a project calls for it, and each of them is named on its project page.</p>
        </div>
      </section>

      <section className="wrap mt-[var(--space)]" aria-labelledby="approach">
        <SectionHead en="Approach" sq="Qasja" />
        <h2 id="approach" className="t1 mt-[clamp(28px,3.4vw,56px)] mb-[var(--space-s)]">How we work</h2>
        <div className="grid gap-x-[var(--gap)] gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((a, i) => (
            <div key={a.title} data-rise className={`border-t border-line pt-4 ${["", "lg:mt-[3vw]", "lg:mt-[6vw]", "lg:mt-[9vw]"][i]}`}>
              <p className="label num text-mute">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="t3 mt-6">{a.title}</h3>
              <p className="mt-3 max-w-[36ch]">{a.body}</p>
              <p className="mt-4"><Go href={a.href} className="inline-flex items-center gap-2"><span className="link">{a.link}</span><span className="arrow" aria-hidden>→</span></Go></p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap mt-[var(--space)]" aria-labelledby="years">
        <SectionHead en="Year by year" sq="Vit pas viti" id="years" heading className="mb-[clamp(24px,2.6vw,40px)]"><span className="num text-mute">{years[years.length - 1]} to {years[0]}</span></SectionHead>
        <ol>
          {years.map((y) => (
            <li key={y} className="grid12 gap-y-4 border-t border-line py-[clamp(16px,1.8vw,28px)] first:border-t-0 last:border-b">
              <span className="t2 num col-span-12 md:col-span-3">{y}</span>
              <ul className="col-span-12 flex flex-wrap gap-[var(--gap)] md:col-span-9">
                {projects.filter((p) => p.year === y).map((p) => (
                  <li key={p.slug} className="w-[calc(50%-var(--gap)/2)] sm:w-[calc(33.33%-var(--gap)*2/3)] lg:w-[calc(20%-var(--gap)*4/5)]">
                    <Go href={`/projects/${p.slug}`} carry className="block">
                      <span className="shot aspect-[4/3]"><Image src={coverImage(p.cover)} alt="" sizes="(min-width:1024px) 14vw, (min-width:640px) 22vw, 46vw" quality={72} placeholder="blur" /></span>
                      <span className="small mt-2 block">{p.name}</span>
                    </Go>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap grid12 mt-[var(--space)] gap-y-4" aria-labelledby="offer">
        <h2 id="offer" className="label col-span-12 border-t border-line pt-3.5 font-normal md:col-span-3">Services</h2>
        <ul className="col-span-12 md:col-span-9">
          {services.map((s) => (
            <li key={s.slug} className="border-t border-line last:border-b"><Go href={`/services/${s.slug}`} className="t2 flex items-baseline justify-between py-4"><span className="link quiet">{s.name}</span><span className="arrow text-[0.5em]" aria-hidden>→</span></Go></li>
          ))}
        </ul>
      </section>
      <Closing />
    </>
  );
}
