"use client";
import Image, { type ImageProps } from "next/image";
import { useLang } from "@/lib/lang";

/** next/image with its description in the visitor's language. The server looks up `altSq`. */
export function Img({ alt, altSq, ...props }: ImageProps & { altSq?: string }) {
  const sq = useLang() === "sq";
  return <Image alt={sq && altSq !== undefined ? altSq : alt} {...props} />;
}
