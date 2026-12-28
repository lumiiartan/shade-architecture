import type { Project } from "@/content/projects";
import { Go } from "./Go";
import { Shot } from "./Shot";

export function ProjectCard({ p, sizes, ratio }: { p: Project; sizes: string; ratio?: string }) {
  return (
    <Go href={`/projects/${p.slug}`} carry className="block">
      <Shot shot={p.cover} sizes={sizes} ratio={ratio} />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="t3"><span className="link quiet">{p.name}</span></h3>
        <span className="label num shrink-0 text-mute">{p.year}</span>
      </div>
      <p className="small mt-1 text-mute">{[p.type, p.place, p.area?.split(" (")[0]].filter(Boolean).join(", ")}</p>
    </Go>
  );
}
