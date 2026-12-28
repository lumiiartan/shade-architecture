import wideDay from "@/assets/hero/wide-day.jpg";
import wideDusk from "@/assets/hero/wide-dusk.jpg";
import tallDay from "@/assets/hero/tall-day.jpg";
import tallDusk from "@/assets/hero/tall-dusk.jpg";
import { Closing } from "@/components/Closing";
import { Compare } from "@/components/Compare";
import { Go } from "@/components/Go";
import { Hero } from "@/components/Hero";
import { L } from "@/components/L";
import { IndexList } from "@/components/IndexList";
import { LightStudy } from "@/components/LightStudy";
import { SectionHead } from "@/components/SectionHead";
import { ServiceMorph } from "@/components/ServiceMorph";
import { Shot } from "@/components/Shot";
import { Spec } from "@/components/Spec";
import { Statement } from "@/components/Statement";
import { Strip } from "@/components/Strip";
import { T } from "@/components/T";
import { images as I } from "@/content/images";
import { bySlug, coverImage, projects, type Project } from "@/content/projects";
import { tr } from "@/content/sq";
import { serviceSq, services, studio } from "@/content/studio";
import { silhouette } from "@/lib/solids";

const get = (slug: string) => bySlug(slug) as Project;

function Caption({ p, more = true, className = "" }: { p: Project; more?: boolean; className?: string }) {
  return (
    <div className={className}>
      <h3 className="t2"><L>{p.name}</L></h3>
      <p className="t3 mt-3 max-w-[26ch]"><L>{p.text.lead}</L></p>
      <Spec p={p} className="mt-7" />
      {more && (
        <span className="small mt-6 inline-flex items-center gap-2">
          <span className="link quiet"><T en="See the project" sq="Shikoni projektin" /></span><span className="arrow" aria-hidden>→</span>
        </span>
      )}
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
  const villa = get("mountain-villa");
  const coutureCaption = (
    <>
      <Caption p={couture} more={false} />
      <p className="mt-7"><Go href="/projects/anna-veseli-couture" className="inline-flex items-center gap-2"><span className="link"><T en="See the showroom" sq="Shikoni sallonin" /></span><span className="arrow" aria-hidden>→</span></Go></p>
      <p className="label mt-5 text-mute"><T en="Photography" sq="Fotografia" /> <a href="https://www.instagram.com/redi.3r/" className="link quiet normal-case tracking-normal">@redi.3r</a></p>
    </>
  );
  const couturePhotos = [
    [C.podium, "Gowns on a round plinth beneath a ring of light", "h-[72svh]"],
    [C.glow, "The glowing curve of a mirror against dark timber", "h-[52svh] self-end"],
    [C.reception, "Sculpted plaster reception desk with a visitor passing", "h-[60svh] self-start"],
    [C.dress, "A single gown centred under a round light", "h-[76svh]"],
    [C.desk, "Plaster relief desk and round sculpted panel", "h-[50svh] self-end"],
    [C.lace, "Lace gown beside the street window", "h-[66svh]"],
    [C.arch, "Backlit arched mirror at the end of the showroom", "h-[56svh] self-start"],
  ] as const;
  const all = (
    <Go href="/projects" className="inline-flex items-center gap-2">
      <span className="link quiet"><T en={`All ${projects.length} projects`} sq={`Të ${projects.length} projektet`} /></span><span className="arrow" aria-hidden>→</span>
    </Go>
  );

  return (
    <>
      <Hero wide={{ day: wideDay, dusk: wideDusk }} tall={{ day: tallDay, dusk: tallDusk }} feature={{ href: "/projects/house-06", name: h06.name, place: h06.place, area: h06.area, year: h06.year, sq: { name: tr(h06.name), place: tr(h06.place) } }} />

      <section className="wrap pt-[var(--space-s)]" aria-labelledby="intro">
        <SectionHead en="The studio" sq="Studioja" id="intro"><span className="num text-mute">{studio.city}, {studio.founded}</span></SectionHead>
        <div className="grid12 mt-[clamp(28px,3.4vw,56px)] gap-y-12">
          <Statement
            className="col-span-12 text-[clamp(2rem,4.9vw,5.6rem)] leading-[1.03] font-light tracking-[-0.05em] lg:col-span-11"
            text="Architecture is more than structures. It is the interplay of light, shadow and space that shapes human experience."
            sq="Arkitektura është më shumë se ndërtime. Është ndërthurja e dritës, e hijes dhe e hapësirës, që i jep formë përvojës njerëzore."
          />
          <div className="col-span-7 sm:col-span-5 lg:col-span-4">
            <Shot shot={h11.blocks[0].type === "duo" ? h11.blocks[0].shots[0] : h11.cover} sizes="(min-width:1024px) 32vw, 58vw" ratio="4 / 5" />
          </div>
          <div className="col-span-12 self-end sm:col-span-7 lg:col-span-5 lg:col-start-7" data-rise>
            <p className="t3">
              <T
                en={`SHADE is an architecture studio in ${studio.city}, led by ${studio.founder}. It designs houses, interiors and public buildings, and shows them the way they will be lived in: by day and at dusk.`}
                sq={`SHADE është studio arkitekture në Prishtinë, e udhëhequr nga ${studio.founder}. Projekton shtëpi, enterierë dhe ndërtesa publike, dhe i paraqet ashtu siç do të jetohen: ditën dhe në muzg.`}
              />
            </p>
            <p className="mt-7">
              <Go href="/studio" className="inline-flex items-center gap-2"><span className="link"><T en="About the studio" sq="Rreth studios" /></span><span className="arrow" aria-hidden>→</span></Go>
            </p>
          </div>
        </div>
      </section>

      <section className="mt-[var(--space)]" aria-labelledby="work">
        <div className="wrap mb-[clamp(24px,2.6vw,40px)]"><SectionHead n="01" en="Selected work" sq="Projekte të përzgjedhura" id="work" heading>{all}</SectionHead></div>

        <Go href="/projects/ba-house" carry className="block">
          <Shot shot={ba.cover} sizes="100vw" className="max-sm:!aspect-[4/5]" position="38% 50%" />
          <div className="wrap grid12 mt-[clamp(24px,2.6vw,40px)] gap-y-10">
            <Caption p={ba} className="col-span-12 md:col-span-5" />
            <div className="col-span-7 md:col-span-4 md:col-start-6"><Shot shot={{ image: I["ba-house"].living, alt: "Timber-clad kitchen and living room of BA House under its skylights" }} sizes="(min-width:768px) 33vw, 56vw" ratio="4 / 5" position="70% 50%" /></div>
            <div className="col-span-5 mt-[18vw] md:col-span-3 md:col-start-10 md:mt-[7vw]"><Shot shot={{ image: I["ba-house"]["guest-bath"], alt: "Pale stone washbasin framed by timber" }} sizes="(min-width:768px) 24vw, 40vw" ratio="4 / 5" /></div>
          </div>
        </Go>

        <Go href="/projects/elderly-care-home" carry className="wrap grid12 mt-[var(--space)] items-end gap-y-8">
          <div className="col-span-12 md:col-span-8"><Shot shot={care.cover} sizes="(min-width:768px) 66vw, 100vw" /></div>
          <div className="col-span-12 row-start-2 grid content-end gap-y-[var(--gap)] md:col-span-4 md:col-start-9 md:row-start-1">
            <div className="col-start-1 max-md:w-2/3 max-md:justify-self-end"><Shot shot={{ image: I["elderly-care-home"].ramp, alt: "Residents on the ramp beneath the timber canopy" }} sizes="(min-width:768px) 33vw, 64vw" /></div>
            <Caption p={care} className="max-md:row-start-1 md:mt-[clamp(16px,2vw,32px)]" />
          </div>
        </Go>

        <Go href="/projects/house-11" carry className="wrap grid12 mt-[var(--space)] items-end gap-y-8">
          <Caption p={h11} className="col-span-12 md:col-span-4" />
          <div className="col-span-12 row-start-1 md:col-span-7 md:col-start-6"><Shot shot={h11.cover} sizes="(min-width:768px) 58vw, 100vw" /></div>
        </Go>
      </section>

      <section className="mt-[var(--space)]" aria-label={couture.name}>
        {/* On phones the caption sits above the gallery, so the photographs start at the edge and the row reads as swipeable. */}
        <div className="wrap mb-[clamp(24px,6vw,40px)] md:hidden">{coutureCaption}</div>
        <Strip label="Photographs of Anna Veseli Couture" labelSq="Fotografi nga Anna Veseli Couture">
          <div className="hidden w-[34vw] shrink-0 pr-[4vw] md:block">{coutureCaption}</div>
          {couturePhotos.map(([img, alt, cls]) => (
            <Shot key={alt} reveal={false} shot={{ image: img, alt }} sizes="(min-width:900px) 70vh, 84vw" className={`shrink-0 max-md:!h-[min(62svh,118vw)] max-md:!self-center ${cls}`} />
          ))}
        </Strip>
        <p className="wrap label mt-4 flex items-center justify-between text-mute md:hidden" aria-hidden>
          <span><T en="Swipe" sq="Rrëshqitni" /> <span className="arrow">→</span></span>
          <span className="num"><T en={`${couturePhotos.length} photographs`} sq={`${couturePhotos.length} fotografi`} /></span>
        </p>
      </section>

      {site?.type === "compare" && (
        <section className="wrap mt-[var(--space)]" aria-labelledby="site">
          <SectionHead n="02" en="On site" sq="Në kantier"><span className="num text-mute"><L>{h06.name}</L>, {h06.place}</span></SectionHead>
          <div className="grid12 mt-[clamp(28px,3.4vw,56px)] mb-[clamp(24px,2.6vw,40px)] items-end gap-y-5">
            <h2 id="site" className="t1 col-span-12 md:col-span-7"><T en="Taking shape" sq="Duke marrë formë" /></h2>
            <div className="col-span-12 md:col-span-4 md:col-start-9">
              <p className="max-w-[44ch]"><T en="House 06 in Prizren, 750 m² on a hillside. Drag to move between the concrete frame on site and the design." sq="Shtëpia 06 në Prizren, 750 m² në një shpat kodre. Tërhiqni për të kaluar nga skeleti i betonit në kantier te projekti." /></p>
              <p className="mt-4"><Go href="/projects/house-06" className="inline-flex items-center gap-2"><span className="link"><T en="See House 06" sq="Shikoni Shtëpinë 06" /></span><span className="arrow" aria-hidden>→</span></Go></p>
            </div>
          </div>
          <Compare before={site.before} after={site.after} beforeLabel={site.beforeLabel} afterLabel={site.afterLabel} labelsSq={[tr(site.beforeLabel), tr(site.afterLabel)]} alt="House 06" altSq={tr("House 06")} sizes="96vw" />
        </section>
      )}

      <section className="wrap mt-[var(--space)]" aria-labelledby="more">
        <SectionHead n="03" en="More projects" sq="Më shumë projekte" id="more" heading className="mb-[clamp(20px,2.4vw,36px)]">{all}</SectionHead>
        <IndexList rows={projects.filter((p) => !featured.includes(p)).map((p) => ({ slug: p.slug, name: p.name, type: p.type, place: p.place, year: p.year, area: p.area, image: coverImage(p.cover), sq: { name: tr(p.name), type: tr(p.type), place: tr(p.place) } }))} />
      </section>

      <section className="wrap mt-[var(--space)]" aria-labelledby="services">
        <SectionHead n="04" en="Services" sq="Shërbimet">
          <Go href="/services" className="inline-flex items-center gap-2"><span className="link quiet"><T en="All services" sq="Të gjitha shërbimet" /></span><span className="arrow" aria-hidden>→</span></Go>
        </SectionHead>
        <h2 id="services" className="t1 step mt-[clamp(28px,3.4vw,56px)] mb-[var(--space-s)]"><span><T en="What you can" sq="Për çfarë mund" /></span><span><T en="hire us for" sq="të na angazhoni" /></span></h2>
        <ServiceMorph
          items={services.map((s, i) => ({
            slug: s.slug, name: s.name, line: s.line, sq: { name: serviceSq[s.slug] ?? s.name, line: tr(s.line), alt: tr(["Entrance canopy of House 11", "Entrance hall of BA House", "House 07 at dusk, rendered by the studio", "Concrete frame of House 06 on site"][i]) },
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
        <div className="wrap">
          <SectionHead n="05" en="Light study" sq="Studimi i dritës"><span className="num text-mute">42.66° N, 21.17° E</span></SectionHead>
          <div className="grid12 mt-[clamp(28px,3.4vw,56px)] items-end gap-y-6">
            <h2 id="light" className="t1 step col-span-12"><span><T en="The building stays." sq="Ndërtesa mbetet." /></span><span><T en="The shade moves." sq="Hija lëviz." /></span></h2>
            <p className="col-span-12 max-w-[44ch] sm:col-span-8 lg:col-span-4 lg:col-start-9">
              <T en="Our name, built as five small houses under today’s real sun over Prishtinë. Drag through the hours and watch every edge draw a different line." sq="Emri ynë, i ndërtuar si pesë shtëpi të vogla nën diellin e vërtetë të sotëm mbi Prishtinë. Tërhiqni nëpër orët e ditës dhe shihni si çdo skaj vizaton një vijë tjetër." />
            </p>
          </div>
        </div>
        <LightStudy />
      </section>

      <section className="wrap mt-[var(--space)]" aria-labelledby="matter">
        <SectionHead n="06" en="Material" sq="Materiali"><span className="num text-mute"><L>{villa.name}</L>, {villa.year}</span></SectionHead>
        <div className="grid12 mt-[clamp(28px,3.4vw,56px)] items-end gap-y-10">
          <div className="col-span-12 md:col-span-6"><Shot shot={{ image: M.terrace, alt: "Mountain Villa on its stone base among tall pines" }} sizes="(min-width:768px) 48vw, 100vw" /></div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <h2 id="matter" className="t2"><T en="Wood for warmth. Stone for foundation. Metal for shelter. Glass for the view." sq="Druri për ngrohtësi. Guri për themel. Metali për mbrojtje. Xhami për pamjen." /></h2>
            <p className="mt-6 max-w-[44ch]"><T en="The first villa in the archive stands above the village of Delloc. Its materials come from the landscape around it, and each one says what its part of the house is for." sq="Vila e parë në arkiv ngrihet mbi fshatin Delloc. Materialet e saj vijnë nga peizazhi përreth, dhe secili tregon se për çfarë shërben pjesa e vet e shtëpisë." /></p>
            <p className="mt-6"><Go href="/projects/mountain-villa" className="inline-flex items-center gap-2"><span className="link"><T en="See the Mountain Villa" sq="Shikoni Vilën malore" /></span><span className="arrow" aria-hidden>→</span></Go></p>
          </div>
        </div>
      </section>

      <section className="wrap mt-[var(--space)]" aria-labelledby="studio">
        <SectionHead n="07" en="Founder" sq="Themeluesi" />
        <div className="grid12 mt-[clamp(28px,3.4vw,56px)] items-end gap-y-10">
          <h2 id="studio" className="t1 step col-span-12"><span><T en="Led by" sq="E udhëhequr nga" /></span><span>{studio.founder}</span></h2>
          <p className="t3 col-span-12 md:col-span-7 lg:col-span-6">
            <T
              en={`An architect trained at the University of Prishtina and in practice since 2020, he founded SHADE in ${studio.founded}. The archive on this site runs from a mountain villa in 2021 to four houses dated 2026.`}
              sq={`Arkitekt i formuar në Universitetin e Prishtinës dhe në praktikë që nga viti 2020, ai themeloi SHADE në vitin ${studio.founded}. Arkivi në këtë faqe shtrihet nga një vilë malore e vitit 2021 deri te katër shtëpi të vitit 2026.`}
            />
          </p>
          <div className="col-span-12 sm:col-span-6 md:col-span-4 md:col-start-9 lg:col-span-3 lg:col-start-10"><Go href="/studio" className="btn ghost w-full"><T en="Meet the studio" sq="Njihuni me studion" /><span className="arrow" aria-hidden>→</span></Go></div>
        </div>
      </section>

      <Closing />
    </>
  );
}
