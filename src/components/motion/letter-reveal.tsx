"use client";

import { Fragment, useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

type LetterRevealProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
};

/*
 * Letter-by-letter reveal: each character starts below its mask and
 * transparent, then settles into place with an eased out motion. Transform
 * and opacity only. Reduced motion keeps every letter visible.
 */
export function LetterReveal({
  text,
  className,
  delay = 0,
  stagger = 0.035,
}: LetterRevealProps) {
  const scopeRef = useRef<HTMLSpanElement>(null);
  const words = text.split(" ").filter(Boolean);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const letters = gsap.utils.toArray<HTMLElement>(
          "[data-letter]",
          scopeRef.current,
        );
        if (letters.length === 0) return;

        gsap.fromTo(
          letters,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            stagger,
            delay,
            scrollTrigger: {
              trigger: scopeRef.current,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  return (
    <span ref={scopeRef} className={className} aria-hidden="true">
      {words.map((word, wordIndex) => (
        <Fragment key={`${word}-${wordIndex}`}>
          <span className="letter-word">
            {Array.from(word).map((character, charIndex) => (
              <span className="letter-mask" key={`${character}-${charIndex}`}>
                <span data-letter className="letter">
                  {character}
                </span>
              </span>
            ))}
          </span>
          {wordIndex < words.length - 1 ? (
            <span className="letter-space">&nbsp;</span>
          ) : null}
        </Fragment>
      ))}
    </span>
  );
}
