"use client";
import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { useLang } from "@/lib/lang";
import { useProgress } from "@/lib/useProgress";

/** Vertical scroll walks sideways through the images. On touch it is an ordinary swipeable row. */
export function Strip({ children, label, labelSq }: { children: ReactNode; label: string; labelSq?: string }) {
  const sq = useLang() === "sq";
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const span = useRef(0);

  useEffect(() => {
    const measure = () => {
      span.current = Math.max(0, track.current!.scrollWidth - innerWidth);
      root.current!.style.height = `calc(100svh + ${span.current}px)`;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current!);
    return () => ro.disconnect();
  }, []);

  useProgress(root, "through", useCallback((p: number) => {
    if (track.current) track.current.style.transform = `translate3d(${-p * span.current}px,0,0)`;
  }, []));

  return (
    <div ref={root} className="strip relative">
      <div className="strip-pin sticky top-0 flex h-svh items-center overflow-hidden" tabIndex={0} role="region" aria-label={sq && labelSq ? labelSq : label}>
        <div ref={track} className="strip-track">{children}</div>
      </div>
    </div>
  );
}
