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
    <div className="wrap pt-[clamp(120px,12vw,190px)]">
      <div className="grid12 mb-[clamp(48px,6vw,100px)] items-end gap-y-6">
        <h1 className="col-span-12 md:col-span-6"><T en="Start a project. Fill in the sentence, or call and say it out loud." sq="Filloni një projekt. Plotësoni fjalinë, ose telefononi dhe na tregoni drejtpërdrejt." /></h1>
        <address className="col-span-12 flex flex-wrap gap-x-8 gap-y-1 not-italic md:col-span-6 md:justify-end">
          <a href={`tel:${studio.tel}`} className="link">{studio.phone}</a>
          <span className="text-mute"><T en={`${studio.city}, ${studio.country}`} sq="Prishtinë, Kosovë" /></span>
          <span className="text-mute"><T en={studio.hours} sq="09:00 deri 17:00" /></span>
        </address>
      </div>
      <Brief />
    </div>
  );
}
