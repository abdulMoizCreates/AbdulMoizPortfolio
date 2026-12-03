"use client";

import { MousePointer2 } from "lucide-react";
import { Fragment, useRef } from "react";

import { ToolMark } from "@/components/tool-mark";
import { about, type Role } from "@/lib/about";
import { gsap, useGSAP } from "@/lib/gsap";

function DeveloperArtifact({ role }: { role: Role }) {
  return (
    <div className="about-terminal">
      <div className="about-terminal-bar">
        <span>~/portfolio</span>
        <span>bash</span>
      </div>
      <div className="about-terminal-body">
        <p className="about-terminal-line">
          <span className="about-terminal-prompt">$</span>
          whoami
        </p>
        <p className="about-terminal-line about-terminal-value">
          {Array.from(role.label.toLowerCase()).map((character, index) => (
            <span key={`${character}-${index}`} data-terminal-char>
              {character}
            </span>
          ))}
          <span aria-hidden="true" className="about-terminal-cursor" />
        </p>
        <p className="about-terminal-line">
          <span className="about-terminal-prompt">$</span>
          stack --list
        </p>
        {role.tools.length > 0 ? (
          <ul className="about-terminal-tools">
            {role.tools.map((tool) => (
              <li key={tool} data-terminal-tool>
                {tool}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

function DesignerArtifact({ role }: { role: Role }) {
  const words = role.description.split(/\s+/).filter(Boolean);

  return (
    <div className="about-design">
      <div className="about-design-workspace">
        <div aria-hidden="true" className="about-design-rail">
          {role.tools.map((tool) => (
            <span key={tool} className="about-design-rail-item">
              <ToolMark name={tool} />
            </span>
          ))}
        </div>

        <div className="about-design-canvas">
          <div data-design-artboard className="about-design-artboard">
            <div aria-hidden="true" className="about-design-artboard-bar">
              <span>{role.label}</span>
              <span>100%</span>
            </div>

            <div className="about-design-poster">
              <p className="about-design-poster-kicker">{role.label}</p>
              <p className="about-design-poster-copy" aria-label={role.description}>
                <span aria-hidden="true" className="about-design-selection">
                  {words.map((word, index) => (
                    <Fragment key={`${word}-${index}`}>
                      <span className="about-design-word-mask">
                        <span data-design-word className="about-design-word">
                          {word}
                        </span>
                      </span>{" "}
                    </Fragment>
                  ))}
                  <span aria-hidden="true" data-design-frame className="about-design-frame">
                    <span data-design-handle className="about-design-handle about-design-handle--tl" />
                    <span data-design-handle className="about-design-handle about-design-handle--tr" />
                    <span data-design-handle className="about-design-handle about-design-handle--bl" />
                    <span data-design-handle className="about-design-handle about-design-handle--br" />
                    <MousePointer2
                      aria-hidden="true"
                      data-design-cursor
                      className="about-design-cursor"
                      strokeWidth={1.4}
                    />
                  </span>
                </span>
              </p>

              <div className="about-design-palette" aria-hidden="true">
                <span>Palette</span>
                <span className="about-design-swatches">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </div>

              <div className="about-design-poster-tools">
                {role.tools.map((tool) => (
                  <span key={tool} className="about-design-chip">
                    <ToolMark name={tool} />
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside aria-hidden="true" className="about-design-layers">
          <p className="about-design-layers-title">Layers</p>
          <ul>
            {[role.label, ...role.tools].map((layer) => (
              <li key={layer} data-design-layer className="about-design-layer">
                <span className="about-design-layer-thumb" />
                <span>{layer}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}

function VideoArtifact({ role }: { role: Role }) {
  const frames = role.tools.length > 0 ? role.tools.slice(0, 5) : [role.label];

  return (
    <div className="about-film">
      <div className="about-film-monitor">
        <div aria-hidden="true" data-film-still className="about-film-still" />
        <div className="about-film-hud">
          <span>Program</span>
          <span className="about-film-timecode">00:00:12:08</span>
        </div>
      </div>

      <div aria-hidden="true" className="about-film-progress">
        <span data-film-progress />
      </div>

      <div aria-hidden="true" className="about-film-strip">
        <div data-film-strip className="about-film-strip-track">
          {frames.map((tool, index) => (
            <span key={`${tool}-${index}`} className="about-film-frame" />
          ))}
        </div>
      </div>

      <div aria-hidden="true" className="about-timeline">
        <div className="about-timeline-rows">
          {role.tools.map((tool, index) => (
            <div key={tool} className="about-timeline-row">
              <span className="about-timeline-label">{tool}</span>
              <div className="about-timeline-lane">
                <span
                  data-timeline-clip
                  className={`about-timeline-clip about-timeline-clip--${(index % 2) + 1}`}
                />
              </div>
            </div>
          ))}
        </div>
        <span data-timeline-playhead className="about-timeline-playhead" />
      </div>
    </div>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const roles = about.about.roles;

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || roles.length !== 3) return;

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
        () => {
          const stage = section.querySelector<HTMLElement>("[data-about-stage]");
          if (!stage) return;

          const scenes = gsap.utils.toArray<HTMLElement>("[data-about-scene]", stage);
          const chars = gsap.utils.toArray<HTMLElement>("[data-terminal-char]", stage);
          const tools = gsap.utils.toArray<HTMLElement>("[data-terminal-tool]", stage);
          const artboard = stage.querySelector<HTMLElement>("[data-design-artboard]");
          const words = gsap.utils.toArray<HTMLElement>("[data-design-word]", stage);
          const frame = stage.querySelector<HTMLElement>("[data-design-frame]");
          const handles = gsap.utils.toArray<HTMLElement>("[data-design-handle]", stage);
          const cursor = stage.querySelector<HTMLElement>("[data-design-cursor]");
          const layers = gsap.utils.toArray<HTMLElement>("[data-design-layer]", stage);
          const still = stage.querySelector<HTMLElement>("[data-film-still]");
          const progress = stage.querySelector<HTMLElement>("[data-film-progress]");
          const strip = stage.querySelector<HTMLElement>("[data-film-strip]");
          const clips = gsap.utils.toArray<HTMLElement>("[data-timeline-clip]", stage);
          const playhead = stage.querySelector<HTMLElement>("[data-timeline-playhead]");
          const lane = stage.querySelector<HTMLElement>(".about-timeline-lane");

          if (scenes.length !== 3 || !artboard || !frame || !lane) return;

          stage.setAttribute("data-about-mode", "pinned");

          gsap.set(scenes, { autoAlpha: 0, yPercent: 4 });
          gsap.set(scenes[0], { autoAlpha: 1, yPercent: 0 });
          gsap.set(chars, { opacity: 0 });
          gsap.set(tools, { autoAlpha: 0, y: 8 });
          gsap.set(artboard, { autoAlpha: 0, y: 28, scale: 0.97 });
          gsap.set(words, { yPercent: 115, opacity: 0 });
          gsap.set(frame, { autoAlpha: 0, scaleX: 0.2, scaleY: 0.2, transformOrigin: "top left" });
          gsap.set(handles, { autoAlpha: 0, scale: 0 });
          gsap.set(cursor, { autoAlpha: 0, x: 20, y: 20 });
          gsap.set(layers, { autoAlpha: 0, x: 14 });
          if (still) gsap.set(still, { scale: 1.08, xPercent: 1.5 });
          if (progress) gsap.set(progress, { scaleX: 0, transformOrigin: "left center" });
          gsap.set(clips, { scaleX: 0, transformOrigin: "left center" });
          if (playhead) gsap.set(playhead, { autoAlpha: 0, x: 0 });

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: "top top+=88",
              end: () => `+=${window.innerHeight * 2.4}`,
              pin: stage,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          timeline
            .to(chars, { opacity: 1, duration: 0.01, stagger: 0.03 }, 0.1)
            .to(tools, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.02 }, 0.45)
            .to(scenes[0], { autoAlpha: 0, yPercent: -4, duration: 0.35 }, 0.9)
            .to(scenes[1], { autoAlpha: 1, yPercent: 0, duration: 0.35 }, 1.0)
            .to(artboard, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" }, 1.04)
            .to(words, { yPercent: 0, opacity: 1, duration: 0.32, stagger: 0.045 }, 1.18)
            .to(layers, { autoAlpha: 1, x: 0, duration: 0.3, stagger: 0.06 }, 1.3)
            .to(frame, { scaleX: 1, scaleY: 1, autoAlpha: 1, duration: 0.34 }, 1.42)
            .to(handles, { autoAlpha: 1, scale: 1, duration: 0.18, stagger: 0.04 }, 1.56)
            .to(cursor, { autoAlpha: 1, x: 0, y: 0, duration: 0.3 }, 1.6)
            .to(scenes[1], { autoAlpha: 0, yPercent: -4, duration: 0.35 }, 1.9)
            .to(scenes[2], { autoAlpha: 1, yPercent: 0, duration: 0.35 }, 2.0)
            .to(still, { scale: 1, xPercent: 0, duration: 0.7, ease: "power2.out" }, 2.02)
            .to(clips, { scaleX: 1, duration: 0.3, stagger: 0.08 }, 2.12)
            .to(playhead ?? [], { autoAlpha: 1, duration: 0.01 }, 2.08);

          if (playhead) {
            timeline.fromTo(
              playhead,
              { x: 0 },
              { x: () => lane.offsetWidth, duration: 0.85, ease: "none" },
              2.12,
            );
          }

          if (progress) {
            timeline.to(progress, { scaleX: 1, duration: 0.85, ease: "none" }, 2.12);
          }
          if (strip) {
            timeline.to(strip, { xPercent: -18, duration: 0.85, ease: "none" }, 2.12);
          }

          return () => {
            stage.removeAttribute("data-about-mode");
            timeline.kill();
          };
        },
      );

      return () => media.revert();
    },
    { scope: sectionRef, dependencies: [roles.length], revertOnUpdate: true },
  );

  if (roles.length === 0) return null;

  return (
    <section id="about" ref={sectionRef} aria-labelledby="about-title" className="section-shell">
      <div className="page-container">
        <div className="about-head">
          <p className="about-kicker">A little about me</p>
          <h2 id="about-title">Three ways I make things.</h2>
          {about.about.long ? <p className="about-intro">{about.about.long}</p> : null}
        </div>

        <div data-about-stage className="about-stage">
          {roles.map((role) => (
            <article key={role.id} data-about-scene className={`about-scene about-scene--${role.id}`}>
              <div className="about-scene-copy">
                <p className="about-scene-label">{role.label}</p>
                <h3>{role.statement}</h3>
                {role.description ? <p className="about-scene-description">{role.description}</p> : null}
                {role.tools.length > 0 ? (
                  <ul aria-label={`${role.label} tools`} className="about-scene-tools">
                    {role.tools.map((tool) => (
                      <li key={tool}>
                        <ToolMark name={tool} />
                        {tool}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div
                className="about-scene-art"
                aria-hidden={role.id !== "designer" ? "true" : undefined}
              >
                {role.id === "developer" ? <DeveloperArtifact role={role} /> : null}
                {role.id === "designer" ? <DesignerArtifact role={role} /> : null}
                {role.id === "video-editor" ? <VideoArtifact role={role} /> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
