"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLayoutEffect, type ComponentProps, type MouseEvent } from "react";
import { reducedMotion } from "@/lib/light";

let settle: (() => void) | null = null;

/** Resolves a running page transition once the new route has rendered. Mounted once in the layout. */
export function RouteSettler() {
  const path = usePathname();
  useLayoutEffect(() => {
    settle?.();
    settle = null;
  }, [path]);
  return null;
}

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  /** Carry the first image inside this link into the next page's opening image. */
  carry?: boolean;
};

/** next/link with a page transition. Behaves like a plain link for new tabs and unsupported browsers. */
export function Go({ href, carry, onClick, ...rest }: Props) {
  const router = useRouter();
  const path = usePathname();
  const click = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    const target = href.split(/[?#]/)[0];
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (!document.startViewTransition || reducedMotion() || target === path) return;
    e.preventDefault();
    document.querySelectorAll<HTMLElement>("[data-vt]").forEach((n) => (n.style.viewTransitionName = ""));
    const shot = carry ? e.currentTarget.querySelector<HTMLElement>(".shot") : null;
    if (shot) shot.style.viewTransitionName = "project";
    document.startViewTransition(
      () =>
        new Promise<void>((done) => {
          const t = setTimeout(done, 1800);
          settle = () => { clearTimeout(t); done(); };
          router.push(href);
        }),
    );
  };
  return <Link href={href} onClick={click} {...rest} />;
}
