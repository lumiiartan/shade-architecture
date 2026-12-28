import { tr } from "@/content/sq";
import { images as I } from "@/content/images";
import { studio } from "@/content/studio";
import { Go } from "./Go";
import { Img } from "./Img";
import { T } from "./T";

export function Closing() {
  return (
    <section className="relative mt-[var(--space)] flex min-h-[max(76svh,520px)] items-end overflow-hidden bg-[#0d1216] text-white" aria-labelledby="closing">
      <Img src={I["house-07"]["terrace-dusk"]} alt="House 07 at dusk, its terrace lit beneath a timber ceiling" altSq={tr("House 07 at dusk, its terrace lit beneath a timber ceiling")} fill sizes="100vw" quality={72} placeholder="blur" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(rgb(8_12_15/0.25),transparent_30%,transparent_45%,rgb(8_12_15/0.8))]" aria-hidden />
      <div className="wrap relative grid12 w-full items-end gap-y-8 pb-[clamp(24px,3vw,48px)]">
        <h2 id="closing" className="t1 step col-span-12 lg:col-span-8"><span><T en="Tell us about" sq="Na tregoni për" /></span><span><T en="your plot" sq="parcelën tuaj" /></span></h2>
        <div className="col-span-12 flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <Go href="/contact" className="btn on-image"><T en="Start a project brief" sq="Filloni një projekt" /><span className="arrow" aria-hidden>→</span></Go>
          <a href={`tel:${studio.tel}`} className="num inline-flex min-h-14 items-center px-4"><span className="link quiet">{studio.phone}</span></a>
        </div>
      </div>
    </section>
  );
}
