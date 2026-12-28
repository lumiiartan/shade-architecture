import Image from "next/image";
import type { CSSProperties } from "react";
import type { Shot as ShotType } from "@/content/projects";

type Props = {
  shot: ShotType;
  sizes: string;
  /** CSS aspect-ratio. Defaults to the image's own proportions. */
  ratio?: string;
  priority?: boolean;
  reveal?: boolean;
  className?: string;
  style?: CSSProperties;
  position?: string;
};

/** One photograph or render. A pair shows its day or dusk version to match the site's light, and the other on hover. */
export function Shot({ shot, sizes, ratio, priority, reveal = true, className = "", style, position }: Props) {
  const isPair = "pair" in shot;
  const base = isPair ? shot.pair.day : shot.image;
  const common = { sizes, quality: 72, placeholder: "blur" as const, style: { objectPosition: position } };
  const load = priority ? { preload: true } : {};
  return (
    <div className={`shot ${isPair && !reveal ? "pair" : ""} ${className}`} style={{ aspectRatio: ratio ?? `${base.width} / ${base.height}`, ...style }} {...(reveal ? { "data-reveal": "" } : {})}>
      {isPair && reveal ? (
        <div className="pair follow" style={{ position: "absolute", inset: 0 }}>
          <Image src={shot.pair.day} alt={shot.alt} {...common} {...load} />
          <Image src={shot.pair.dusk} alt="" {...common} />
        </div>
      ) : isPair ? (
        <>
          <Image src={shot.pair.day} alt={shot.alt} {...common} {...load} />
          <Image src={shot.pair.dusk} alt="" {...common} />
        </>
      ) : (
        <Image src={shot.image} alt={shot.alt} {...common} {...load} />
      )}
    </div>
  );
}
