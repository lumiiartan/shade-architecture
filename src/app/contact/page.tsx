import type { Metadata } from "next";
import { Brief } from "@/components/Brief";
import { T } from "@/components/T";
import { studio } from "@/content/studio";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project with ${studio.name} in Prishtinë, Kosovo. Write a short brief or call ${studio.phone}.`,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <div className="wrap pt-[var(--top)]">
      <div className="grid12 mb-[var(--space-s)] items-start gap-y-6 border-t border-line pt-4">
        <h1 className="t3 col-span-12 max-w-[30ch] md:col-span-6"><T en="Start a project. Fill in the sentence, or call and say it out loud." sq="Filloni një projekt. Plotësoni fjalinë, ose telefononi dhe na tregoni drejtpërdrejt." /></h1>
        <address className="small col-span-12 grid grid-cols-2 gap-x-[var(--gap)] gap-y-4 not-italic sm:grid-cols-3 md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8">
          <span className="col-span-2 sm:col-span-1"><span className="label block text-mute"><T en="Phone" sq="Telefoni" /></span><a href={`tel:${studio.tel}`} className="link num whitespace-nowrap">{studio.phone}</a></span>
          <span><span className="label block text-mute"><T en="Studio" sq="Studio" /></span><T en={`${studio.city}, ${studio.country}`} sq="Prishtinë, Kosovë" /></span>
          <span><span className="label block text-mute"><T en="Hours" sq="Orari" /></span><span className="num"><T en={studio.hours} sq="09:00 deri 17:00" /></span></span>
        </address>
      </div>
      <Brief />
    </div>
  );
}
