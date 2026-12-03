"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { ToolMark } from "@/components/tool-mark";
import { gsap, useGSAP } from "@/lib/gsap";

type ToolsMarqueeProps = {
  items: string[];
};

export function ToolsMarquee({ items }: ToolsMarqueeProps) {
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const pausedRef = useRef(paused);
  const hoveredRef = useRef(false);

  const animateSpeed = useCallback((target: number) => {
    const tween = tweenRef.current;
    if (!tween) return;

    const proxy = { value: tween.timeScale() };

    gsap.to(proxy, {
      value: target,
      duration: 0.6,
      ease: "power2.out",
      overwrite: true,
      onUpdate: () => tween.timeScale(proxy.value),
    });
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track || items.length === 0) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const cells = gsap.utils.toArray<HTMLElement>(".marquee-item", track);
        const setters = cells.map((cell) => gsap.quickSetter(cell, "y", "px"));
        let groupWidth = track.scrollWidth / 2;
        let positions: number[] = [];

        const measure = () => {
          groupWidth = track.scrollWidth / 2;
          const left = track.getBoundingClientRect().left;
          positions = cells.map((cell) => cell.getBoundingClientRect().left - left);
        };

        measure();
        window.addEventListener("resize", measure);

        const wave = () => {
          if (!groupWidth) return;
          const shift = -groupWidth * tween.progress();
          cells.forEach((_, index) => {
            const phase = ((positions[index] + shift) / groupWidth) * Math.PI * 4;
            setters[index](Math.sin(phase) * 9);
          });
        };

        const tween = gsap.to(track, {
          xPercent: -50,
          duration: Math.max(28, items.length * 3),
          ease: "none",
          repeat: -1,
          onUpdate: wave,
        });

        tweenRef.current = tween;
        wave();

        if (pausedRef.current) tween.pause();

        return () => {
          window.removeEventListener("resize", measure);
          tween.kill();
          tweenRef.current = null;
          cells.forEach((cell) => gsap.set(cell, { clearProps: "transform" }));
        };
      });

      return () => media.revert();
    },
    { scope: trackRef, dependencies: [items] },
  );

  useEffect(() => {
    const tween = tweenRef.current;
    if (!tween) return;

    if (paused) {
      tween.pause();
    } else {
      tween.play();
      animateSpeed(hoveredRef.current ? 0.35 : 1);
    }
  }, [paused, animateSpeed]);

  if (items.length === 0) return null;

  const renderGroup = (hidden: boolean) => (
    <ul className="marquee-group" aria-hidden={hidden ? "true" : undefined}>
      {items.map((item, index) => (
        <li key={`${item}-${index}`} className="marquee-item">
          <ToolMark name={item} />
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="tools-title" className="marquee-section">
      <h2 id="tools-title" className="sr-only">
        Tools and technologies
      </h2>

      <div className="page-container marquee-controls">
        <button
          type="button"
          className="marquee-toggle"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-controls="tools-marquee"
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>

      <div className="marquee-viewport">
        <div id="tools-marquee" ref={trackRef} className="marquee-track">
          {renderGroup(false)}
          {renderGroup(true)}
        </div>
      </div>

      <div className="page-container">
        <ul className="marquee-list">
          {items.map((item, index) => (
            <li key={`${item}-${index}`} className="marquee-item">
              <ToolMark name={item} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
