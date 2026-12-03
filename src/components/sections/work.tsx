import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";

import { MediaDrift } from "@/components/motion/media-drift";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { SectionHeading } from "@/components/motion/section-heading";
import { ToolMark } from "@/components/tool-mark";
import { about } from "@/lib/about";

export function Work() {
  const { showreel, websites, videos, inProgress } = about.work;
  const visibleProgress = inProgress.filter((item) => item.showInWork);

  if (
    !showreel.src &&
    websites.length === 0 &&
    videos.length === 0 &&
    visibleProgress.length === 0
  ) {
    return null;
  }

  return (
    <section id="work" aria-labelledby="work-title" className="section-shell">
      <div className="page-container">
        <SectionHeading id="work-title" text="My work" kicker="Selected work" />

        {showreel.src ? (
          <video
            controls
            preload="none"
            poster={showreel.poster ?? undefined}
            aria-label="Showreel"
            className="work-media"
          >
            <source src={showreel.src} />
          </video>
        ) : null}

        <ScrollReveal className="work-list" stagger={0.1}>
          {websites.map((project, index) => (
            <article key={project.id} className="work-item" data-reveal>
              <span className="work-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="work-copy">
                <p className="work-kicker">Website</p>
                <h3 className="work-title">{project.title}</h3>
                {project.description ? (
                  <p className="work-description">{project.description}</p>
                ) : null}

                {project.stack.length > 0 ? (
                  <ul className="work-stack" aria-label={`${project.title} technologies`}>
                    {project.stack.map((item) => (
                      <li key={item}>
                        <ToolMark name={item} />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="work-links">
                  {project.live ? (
                    <a
                      className="work-link"
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit website
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.repo ? (
                    <a
                      className="work-link"
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Source
                      <ExternalLink aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>

              {project.image ? (
                <figure className="work-media">
                  <MediaDrift className="media-drift">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(min-width: 900px) 52vw, 100vw"
                    />
                  </MediaDrift>
                  <figcaption>{project.title}</figcaption>
                </figure>
              ) : null}
            </article>
          ))}
        </ScrollReveal>

        {videos.length > 0 ? (
          <div className="work-list">
            {videos.map((video) => (
              <article key={video.id ?? video.title} className="work-item">
                <div className="work-copy">
                  <h3 className="work-title">{video.title}</h3>
                  {video.description ? (
                    <p className="work-description">{video.description}</p>
                  ) : null}
                  {video.url ? (
                    <div className="work-links">
                      <a
                        className="work-link"
                        href={video.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Watch video
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        ) : null}

        {visibleProgress.length > 0 ? (
          <div className="work-progress">
            <h3>In progress</h3>
            {visibleProgress.map((item) => (
              <article key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <span>{item.status}</span>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
