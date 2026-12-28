import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectGrid } from "@/components/ProjectGrid";
import { T } from "@/components/T";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Houses, interiors, housing and a care home by SHADE Architecture, in Kosovo and Germany, from 2021 to 2026.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <div className="wrap pt-[clamp(140px,17vw,260px)]">
      <h1 className="t1 step mb-[clamp(40px,6vw,90px)]"><span><T en={`${projects.length} projects,`} sq={`${projects.length} projekte,`} /></span><span><T en="2021 to 2026" sq="2021 deri 2026" /></span></h1>
      <h2 className="sr-only"><T en="Archive" sq="Arkivi" /></h2>
      <ProjectGrid
        categories={["Houses", "Interiors", "Public & housing"]}
        items={projects.map((p) => ({ key: p.slug, category: p.category, small: !!p.small, node: <ProjectCard p={p} sizes={p.small ? "(min-width:1024px) 32vw, (min-width:640px) 48vw, 100vw" : "(min-width:768px) 60vw, 100vw"} /> }))}
      />
    </div>
  );
}
