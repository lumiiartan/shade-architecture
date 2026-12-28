import wideDay from "@/assets/hero/wide-day.jpg";
import wideDusk from "@/assets/hero/wide-dusk.jpg";
import wideMask from "@/assets/hero/wide-mask.webp";
import tallDay from "@/assets/hero/tall-day.jpg";
import tallDusk from "@/assets/hero/tall-dusk.jpg";
import tallMask from "@/assets/hero/tall-mask.webp";
import { Closing } from "@/components/Closing";
import { Compare } from "@/components/Compare";
import { Go } from "@/components/Go";
import { Hero } from "@/components/Hero";
import { IndexList } from "@/components/IndexList";
import { LightStudy } from "@/components/LightStudy";
import { ServiceMorph } from "@/components/ServiceMorph";
import { Shot } from "@/components/Shot";
import { Statement } from "@/components/Statement";
import { Strip } from "@/components/Strip";
import { images as I } from "@/content/images";
import { bySlug, coverImage, projects, type Project } from "@/content/projects";
import { services, studio } from "@/content/studio";
import { silhouette } from "@/lib/solids";

const get = (slug: string) => bySlug(slug) as Project;

function Caption({ p, className = "" }: { p: Project; className?: string }) {
  return (
    <div className={className}>
      <h3 className="t2">{p.name}</h3>
      <p className="t3 mt-4 max-w-[26ch]">{p.text.lead}</p>
      <p className="small mt-5 text-mute">{[p.type, p.place, p.area, p.year].filter(Boolean).join(", ")}</p>
      {p.status && <p className="small text-mute">{p.status}</p>}
    </div>
  );
}

export default function Home() {
  const ba = get("ba-house");
  const care = get("elderly-care-home");
  const h11 = get("house-11");
  const couture = get("anna-veseli-couture");
  const h06 = get("house-06");
  const featured = [ba, care, h11, couture, h06];
  const site = h06.blocks.find((b) => b.type === "compare");
  const C = I["anna-veseli-couture"];
  const M = I["mountain-villa"];

  return (
    <>
      <Hero wide={{ day: wideDay, dusk: wideDusk, mask: wideMask }} tall={{ day: tallDay, dusk: tallDusk, mask: tallMask }} />

      <section className="wrap grid12 gap-y-14 py-[var(--space)]" aria-label="Introduction">
        <Statement
          className="col-span-12 text-[clamp(2.1rem,5.4vw,6.2rem)] leading-[1.02] font-light tracking-[-0.05em] lg:col-span-11"
          text="Architecture is more than structures. It is the interplay of light, shadow and space that shapes human experience."
        />
        <div className="col-span-7 sm:col-span-5 lg:col-span-4 lg:mt-[4vw]">
          <Shot shot={h11.blocks[0].type === "duo" ? h11.blocks[0].shots[0] : h11.cover} sizes="(min-width:1024px) 32vw, 58vw" />
        </div>
        <div className="col-span-12 self-end sm:col-span-7 lg:col-span-5 lg:col-start-7" data-rise>
          <p className="t3">
            SHADE is an architecture studio in {studio.city}, led by {studio.founder}. It designs houses, interiors and public buildings, and shows them the way they will be lived in: by day and at dusk.
          </p>
          <p className="mt-8"><Go href="/studio" className="link">About the studio</Go></p>
        </div>
      </section>

      <section aria-labelledby="work">
        <h2 id="work" className="sr-only">Selected projects</h2>

        <Go href="/projects/ba-house" carry className="block">
          <Shot shot={ba.cover} sizes="100vw" className="max-sm:!aspect-[4/5]" position="38% 50%" />
          <div className="wrap grid12 mt-7 gap-y-10">
            <Caption p={ba} className="col-span-12 md:col-span-5" />
            <div className="col-span-7 md:col-span-4 md:col-start-6"><Shot shot={{ image: I["ba-house"].living, alt: "Timber-clad kitchen and living room of BA House under its skylights" }} sizes="(min-width:768px) 33vw, 56vw" ratio="4 / 5" position="70% 50%" /></div>
            <div className="col-span-5 mt-[14vw] md:col-span-3 md:col-start-10"><Shot shot={{ image: I["ba-house"]["guest-bath"], alt: "Pale stone washbasin framed by timber" }} sizes="(min-width:768px) 24vw, 40vw" /></div>
          </div>
        </Go>

        <Go href="/projects/elderly-care-home" carry className="wrap grid12 mt-[var(--space)] items-end gap-y-8">
          <div className="col-span-12 md:col-span-8"><Shot shot={care.cover} sizes="(min-width:768px) 66vw, 100vw" /></div>
          <Caption p={care} className="col-span-12 row-start-2 md:col-span-4 md:col-start-9 md:row-start-1" />
          <div className="col-span-8 col-start-5 md:col-span-4 md:col-start-9 md:-mt-[2vw]"><Shot shot={{ image: I["elderly-care-home"].ramp, alt: "Residents on the ramp beneath the timber canopy" }} sizes="(min-width:768px) 33vw, 64vw" /></div>
        </Go>

        <Go href="/projects/house-11" carry className="wrap grid12 mt-[var(--space)] gap-y-8">
          <Caption p={h11} className="col-span-12 self-end md:col-span-4" />
          <div className="col-span-12 row-start-1 md:col-span-7 md:col-start-6"><Shot shot={h11.cover} sizes="(min-width:768px) 58vw, 100vw" /></div>
        </Go>
      </section>

      <section className="mt-[var(--space)]" aria-label={couture.name}>
        <Strip label="Photographs of Anna Veseli Couture">
          <div className="w-[82vw] shrink-0 md:w-[34vw] md:pr-[4vw]">
            <Caption p={couture} />
            <p className="mt-8"><Go href="/projects/anna-veseli-couture" className="link">See the showroom</Go></p>
            <p className="small mt-6 text-mute">Photography <a href="https://www.instagram.com/redi.3r/" className="link quiet">@redi.3r</a></p>
          </div>
          {(
            [
              [C.podium, "Gowns on a round plinth beneath a ring of light", "h-[74svh]"],
              [C.glow, "The glowing curve of a mirror against dark timber", "h-[52svh] self-end"],
              [C.reception, "Sculpted plaster reception desk with a visitor passing", "h-[62svh] self-start"],
              [C.dress, "A single gown centred under a round light", "h-[80svh]"],
              [C.desk, "Plaster relief desk and round sculpted panel", "h-[50svh] self-end"],
              [C.lace, "Lace gown beside the street window", "h-[68svh]"],
              [C.arch, "Backlit arched mirror at the end of the showroom", "h-[58svh] self-start"],
            ] as const
          ).map(([img, alt, cls]) => (
            <Shot key={alt} reveal={false} shot={{ image: img, alt }} sizes="(min-width:900px) 70vh, 84vw" className={`shrink-0 max-md:!h-[56svh] max-md:!self-center ${cls}`} />
          ))}
        </Strip>
      </section>

      {site?.type === "compare" && (
        <section className="wrap mt-[var(--space)]" aria-labelledby="site">
          <div className="grid12 mb-10 items-end gap-y-5">
            <h2 id="site" className="t1 col-span-12 md:col-span-7">Taking shape</h2>
            <div className="col-span-12 md:col-span-4 md:col-start-9">
              <p>House 06 in Prizren, 750 m² on a hillside. Drag to move between the concrete frame on site and the design.</p>
              <p className="mt-4"><Go href="/projects/house-06" className="link">See House 06</Go></p>
            </div>
          </div>
          <Compare before={site.before} after={site.after} beforeLabel={site.beforeLabel} afterLabel={site.afterLabel} alt="House 06" sizes="96vw" />
        </section>
      )}

      <section className="wrap mt-[var(--space)]" aria-labelledby="more">
        <div className="mb-8 flex items-end justify-between gap-6">
          <h2 id="more" className="t2">More projects</h2>
          <Go href="/projects" className="link mb-2 shrink-0">All {projects.length} projects</Go>
        </div>
        <IndexList rows={projects.filter((p) => !featured.includes(p)).map((p) => ({ slug: p.slug, name: p.name, type: p.type, place: p.place, year: p.year, area: p.area, image: coverImage(p.cover) }))} />
      </section>

      <section className="wrap mt-[var(--space)]" aria-labelledby="services">
        <h2 id="services" className="t1 step mb-[clamp(40px,6vw,100px)]"><span>What you can</span><span>hire us for</span></h2>
        <ServiceMorph
          items={services.map((s, i) => ({
            slug: s.slug, name: s.name, line: s.line,
            shape: silhouette((["H", "S", "D", "E"] as const)[i]),
            ...[
              { image: I["house-11"].canopy, alt: "Entrance canopy of House 11" },
              { image: I["ba-house"].hall, alt: "Entrance hall of BA House" },
              { image: I["house-07"]["tree-dusk"], alt: "House 07 at dusk, rendered by the studio" },
              { image: I["house-06"].site, alt: "Concrete frame of House 06 on site" },
            ][i],
          }))}
        />
      </section>

      <section className="mt-[var(--space)]" aria-labelledby="light">
        <div className="wrap grid12 gap-y-6">
          <h2 id="light" className="t1 step col-span-12"><span>The building stays.</span><span>The shade moves.</span></h2>
          <p className="col-span-12 sm:col-span-8 lg:col-span-4 lg:col-start-9">
            Our name, built as five small houses under today&rsquo;s real sun over Prishtinë. Drag through the hours and watch every edge draw a different line.
          </p>
        </div>
        <LightStudy />
      </section>

      <section className="wrap grid12 mt-[var(--space)] items-end gap-y-10" aria-labelledby="matter">
        <div className="col-span-12 md:col-span-6"><Shot shot={{ image: M.terrace, alt: "Mountain Villa on its stone base among tall pines" }} sizes="(min-width:768px) 48vw, 100vw" /></div>
        <div className="col-span-12 md:col-span-5 md:col-start-8">
          <h2 id="matter" className="t2">Wood for warmth. Stone for foundation. Metal for shelter. Glass for the view.</h2>
          <p className="mt-6 max-w-[44ch]">The first villa in the archive stands above the village of Delloc. Its materials come from the landscape around it, and each one says what its part of the house is for.</p>
          <p className="mt-6"><Go href="/projects/mountain-villa" className="link">See the Mountain Villa</Go></p>
        </div>
      </section>

      <section className="wrap grid12 mt-[var(--space)] gap-y-10" aria-labelledby="studio">
        <h2 id="studio" className="t1 step col-span-12"><span>Led by</span><span>{studio.founder}</span></h2>
        <p className="t3 col-span-12 md:col-span-6 md:col-start-2">
          An architect trained at the University of Prishtina and in practice since 2020, he founded SHADE in {studio.founded}. The archive on this site runs from a mountain villa in 2021 to four houses dated 2026.
        </p>
        <div className="col-span-12 self-end md:col-span-3 md:col-start-10"><Go href="/studio" className="btn ghost w-full">Meet the studio</Go></div>
      </section>

      <Closing />
    </>
  );
}
