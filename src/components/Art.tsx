"use client";
import { getImageProps, type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import { useLang } from "@/lib/lang";

export const TALL = "(max-aspect-ratio: 4/5)";

type Props = { wide: StaticImageData; tall?: StaticImageData; alt: string; altSq?: string; wideSizes: string; tallSizes?: string; first?: boolean; className?: string; style?: CSSProperties };

/** An opening image with a separate portrait version for upright screens. */
export function Art({ wide, tall, alt, altSq, wideSizes, tallSizes, first, className, style }: Props) {
  const sq = useLang() === "sq";
  const common = { alt: sq && altSq !== undefined ? altSq : alt, quality: 80, loading: "eager" as const };
  const { style: _w, ...w } = getImageProps({ ...common, src: wide, sizes: wideSizes }).props;
  const t = tall && getImageProps({ ...common, src: tall, sizes: tallSizes }).props;
  return (
    <picture className={className} style={style}>
      {/* A static export has no image optimizer and so no srcSet: fall back to the plain file, or the browser skips this source and stretches the wide image. */}
      {t && <source media={TALL} srcSet={t.srcSet ?? t.src} sizes={t.srcSet ? t.sizes : undefined} width={tall.width} height={tall.height} />}
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img {...w} fetchPriority={first ? "high" : "low"} />
    </picture>
  );
}
