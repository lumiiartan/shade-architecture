import type { Metadata } from "next";
import { Closing } from "@/components/Closing";
import { Go } from "@/components/Go";
import { ServiceImage } from "@/components/ServiceImage";
import { services } from "@/content/studio";

export const metadata: Metadata = {
  title: "Services",
  description: "Architectural design, interior design, visualization and supervision from SHADE Architecture in Prishtinë, Kosovo.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <div className="wrap pt-[clamp(140px,17vw,260px)]">
        <h1 className="t1 step"><span>Four ways to</span><span>work with SHADE</span></h1>
        <p className="t3 mt-10 max-w-[40ch] md:ml-[50%]">Hire the studio for one of these, or for the whole path from an empty plot to a finished room.</p>
      </div>
      {services.map((s, i) => (
        <section key={s.slug} className="wrap grid12 mt-[clamp(80px,11vw,180px)] items-center gap-y-8" aria-labelledby={s.slug}>
          <Go href={`/services/${s.slug}`} tabIndex={-1} aria-hidden className={`col-span-10 md:col-span-5 ${i % 2 ? "col-start-3 md:col-start-8" : ""}`}>
            <ServiceImage slug={s.slug} sizes="(min-width:768px) 40vw, 80vw" />
          </Go>
          <div className={`col-span-12 md:col-span-6 ${i % 2 ? "md:col-start-1 md:row-start-1" : "md:col-start-7"}`}>
            <h2 id={s.slug} className="t1 !text-[clamp(2.4rem,5.6vw,6.4rem)]"><Go href={`/services/${s.slug}`}>{s.name}</Go></h2>
            <p className="t3 mt-5 max-w-[30ch]">{s.line}</p>
            <ul className="mt-7">{s.hire.map((h) => <li key={h} className="border-t border-line py-2.5 last:border-b">{h}</li>)}</ul>
            <p className="mt-7"><Go href={`/services/${s.slug}`} className="link">More about {s.name.toLowerCase()}</Go></p>
          </div>
        </section>
      ))}
      <Closing />
    </>
  );
}
