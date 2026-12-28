import { tr } from "@/content/sq";
import { T } from "./T";

/**
 * A content string from projects.ts or studio.ts, shown in the visitor's language.
 * Server-side only: the Albanian is looked up here, so the dictionary never ships to the browser.
 */
export function L({ children }: { children: string | number }) {
  const en = String(children);
  return <T en={en} sq={tr(en)} />;
}
