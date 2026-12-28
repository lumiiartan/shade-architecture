import { tr } from "@/content/sq";
import { images as I } from "@/content/images";
import { silhouette, type Letter } from "@/lib/solids";
import { Img } from "./Img";

const map = {
  "architectural-design": { image: I["house-11"].canopy, alt: "Entrance canopy of House 11", letter: "H", ratio: "349 / 316" },
  "interior-design": { image: I["ba-house"].hall, alt: "Entrance hall of BA House", letter: "S", ratio: "313 / 368" },
  visualization: { image: I["house-07"]["tree-dusk"], alt: "House 07 at dusk", letter: "D", ratio: "1" },
  supervision: { image: I["house-06"].site, alt: "Concrete frame of House 06 on site", letter: "E", ratio: "1" },
} as const;

/** A service photograph cut to one of the solids from the wordmark. */
export function ServiceImage({ slug, sizes, priority }: { slug: string; sizes: string; priority?: boolean }) {
  const s = map[slug as keyof typeof map];
  return (
    <div className="relative" style={{ aspectRatio: s.ratio, clipPath: silhouette(s.letter as Letter) }}>
      <Img src={s.image} alt={s.alt} altSq={tr(s.alt)} fill sizes={sizes} quality={72} placeholder="blur" className="object-cover" {...(priority ? { preload: true } : {})} />
    </div>
  );
}
