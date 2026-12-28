import Image from "next/image";
import { images as I } from "@/content/images";
import { studio } from "@/content/studio";
import { Go } from "./Go";
import { T } from "./T";

export function Closing() {
  return (
    <section className="relative mt-[var(--space)] flex min-h-[92svh] items-end overflow-hidden bg-[#0d1216] text-white" aria-labelledby="closing">
      <Image src={I["house-07"]["terrace-dusk"]} alt="House 07 at dusk, its terrace lit beneath a timber ceiling" fill sizes="100vw" quality={72} placeholder="blur" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(transparent_25%,rgb(8_12_15/0.82))]" aria-hidden />
      <div className="wrap relative grid12 w-full items-end gap-y-8 pb-[clamp(28px,4vw,64px)]">
        <h2 id="closing" className="t1 step col-span-12 lg:col-span-8"><span><T en="Tell us about" sq="Na tregoni për" /></span><span><T en="your plot" sq="parcelën tuaj" /></span></h2>
        <div className="col-span-12 flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <Go href="/contact" className="btn on-image"><T en="Start a project brief" sq="Fillo një projekt" /></Go>
          <a href={`tel:${studio.tel}`} className="inline-flex min-h-14 items-center px-4"><span className="link quiet">{studio.phone}</span></a>
        </div>
      </div>
    </section>
  );
}
