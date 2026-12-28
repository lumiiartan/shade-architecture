import type { Project } from "@/content/projects";
import { trJoin } from "@/content/sq";
import { Go } from "./Go";
import { L } from "./L";
import { Shot } from "./Shot";
import { T } from "./T";

export function ProjectCard({ p, sizes, ratio }: { p: Project; sizes: string; ratio?: string }) {
  return (
    <Go href={`/projects/${p.slug}`} carry className="block">
      <Shot shot={p.cover} sizes={sizes} ratio={ratio} />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="t3"><span className="link quiet"><L>{p.name}</L></span></h3>
        <span className="label num shrink-0 text-mute">{p.year}</span>
      </div>
      <p className="small mt-1 text-mute"><T {...trJoin([p.type, p.place, p.area?.split(" (")[0]])} /></p>
    </Go>
  );
}
