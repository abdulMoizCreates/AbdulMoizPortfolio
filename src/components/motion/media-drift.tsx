"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

type MediaDriftProps = {
  children: ReactNode;
  className?: string;
};

/* A quiet scroll-linked drift inside the media frame. The image is scaled up
   so the movement never exposes an edge; only transform is animated. */
export function MediaDrift({ children, className }: MediaDriftProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = scopeRef.current;
      if (!scope) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const tween = gsap.fromTo(
          scope,
          { yPercent: -6, scale: 1.12 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: scope.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );

        return () => tween.kill();
      });

      return () => media.revert();
    },
    { scope: scopeRef },
  );

  return (
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}
