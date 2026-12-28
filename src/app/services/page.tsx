import type { Metadata } from "next";
import { Closing } from "@/components/Closing";
import { Go } from "@/components/Go";
import { L } from "@/components/L";
import { ServiceImage } from "@/components/ServiceImage";
import { T } from "@/components/T";
import { serviceSq, serviceSqAcc, services } from "@/content/studio";

export const metadata: Metadata = {
  title: "Services",
  description: "Architectural design, interior design, visualization and supervision from SHADE Architecture in Prishtinë, Kosovo.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <div className="wrap grid12 gap-y-8 pt-[var(--top)]">
        <h1 className="t1 step col-span-12"><span><T en="Four ways to" sq="Katër mënyra" /></span><span><T en="work with SHADE" sq="për të punuar me SHADE" /></span></h1>
        <p className="t3 col-span-12 max-w-[40ch] md:col-span-6 md:col-start-7"><T en="Hire the studio for one of these, or for the whole path from an empty plot to a finished room." sq="Angazhoni studion për njërën prej tyre, ose për gjithë rrugën nga një parcelë e zbrazët deri te një hapësirë e përfunduar." /></p>
      </div>
      {services.map((s, i) => (
        <section key={s.slug} className="wrap mt-[var(--space)]" aria-labelledby={s.slug}>
          <p className="label num mb-[clamp(28px,3.4vw,56px)] border-t border-line pt-3.5" aria-hidden>{String(i + 1).padStart(2, "0")} <span className="text-mute">/ {String(services.length).padStart(2, "0")}</span></p>
          <div className="grid12 items-center gap-y-8">
          <Go href={`/services/${s.slug}`} tabIndex={-1} aria-hidden className={`col-span-10 md:col-span-5 ${i % 2 ? "col-start-3 md:col-start-8" : ""}`}>
            <ServiceImage slug={s.slug} sizes="(min-width:768px) 40vw, 80vw" />
          </Go>
          <div className={`col-span-12 md:col-span-6 ${i % 2 ? "md:col-start-1 md:row-start-1" : "md:col-start-7"}`}>
            <h2 id={s.slug} className="t1 !text-[clamp(2.4rem,5.6vw,6.4rem)]"><Go href={`/services/${s.slug}`}><T en={s.name} sq={serviceSq[s.slug] ?? s.name} /></Go></h2>
            <p className="t3 mt-5 max-w-[30ch]"><L>{s.line}</L></p>
            <ul className="mt-7">{s.hire.map((h) => <li key={h} className="border-t border-line py-2.5 last:border-b"><L>{h}</L></li>)}</ul>
            <p className="mt-7"><Go href={`/services/${s.slug}`} className="inline-flex items-center gap-2"><span className="link"><T en={`More about ${s.name.toLowerCase()}`} sq={`Më shumë për ${serviceSqAcc[s.slug]}`} /></span><span className="arrow" aria-hidden>→</span></Go></p>
          </div>
          </div>
        </section>
      ))}
      <Closing />
    </>
  );
}
