import { Go } from "@/components/Go";
import { Solid } from "@/components/Solids";
import { T } from "@/components/T";

export default function NotFound() {
  return (
    <div className="wrap grid12 min-h-[80svh] items-end gap-y-10 pt-[var(--top)]">
      <div className="col-span-7 md:col-span-4"><Solid letter="A" /></div>
      <div className="col-span-12 md:col-span-7 md:col-start-6">
        <h1 className="t1"><T en="Nothing is built here" sq="Asgjë nuk është ndërtuar këtu" /></h1>
        <p className="mt-6"><T en="The page may have moved. The projects are all still standing." sq="Faqja mund të jetë zhvendosur. Të gjitha projektet janë ende këtu." /></p>
        <p className="mt-8"><Go href="/projects" className="btn"><T en="See the projects" sq="Shikoni projektet" /><span className="arrow" aria-hidden>→</span></Go></p>
      </div>
    </div>
  );
}
