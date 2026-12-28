import type { ReactNode } from "react";
import { T } from "./T";

type Props = { n?: string; en: string; sq: string; id?: string; heading?: boolean; children?: ReactNode; className?: string };

/**
 * The hairline that opens a section: its number and name on the left, an optional link or note on the right.
 * Every section starts from the same rule, so the page reads as one sheet. With `heading`, the name is the section's h2.
 */
export function SectionHead({ n, en, sq, id, heading, children, className = "" }: Props) {
  const Name = heading ? "h2" : "p";
  return (
    <div className={`label flex min-h-11 items-start justify-between gap-6 border-t border-line pt-3.5 ${className}`}>
      <div className="flex gap-[clamp(16px,2.2vw,40px)]">
        {n && <span className="num text-mute" aria-hidden>{n}</span>}
        <Name id={id} className="font-normal"><T en={en} sq={sq} /></Name>
      </div>
      {children && <div className="text-right">{children}</div>}
    </div>
  );
}
