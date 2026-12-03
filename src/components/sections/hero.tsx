import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { HeroEntrance } from "@/components/motion/hero-entrance";
import { LetterReveal } from "@/components/motion/letter-reveal";
import { SocialLinks } from "@/components/social-links";
import { about } from "@/lib/about";

export function Hero() {
  const { identity, about: aboutContent, contact, meta } = about;

  return (
    <section aria-labelledby="hero-title" data-hero>
      <div className="page-container">
        <div className="hero-rule">
          <span>{meta.brand}</span>
          <span>{identity.title}</span>
        </div>
      </div>

      <HeroEntrance className="page-container hero-inner">
        {identity.photo ? (
          <figure data-hero-portrait className="hero-portrait">
            <div className="hero-portrait-media">
              <Image
                src={identity.photo.src}
                alt={identity.photo.alt}
                fill
                priority
                sizes="(min-width: 900px) 14rem, 44vw"
                className="hero-portrait-image"
              />
            </div>
          </figure>
        ) : null}

        <h1 id="hero-title" data-hero-name aria-label={identity.fullName} className="hero-name">
          <LetterReveal text={identity.fullName} delay={0.1} stagger={0.06} />
        </h1>

        {aboutContent.short ? (
          <div data-hero-column>
            <p className="hero-statement">{aboutContent.short}</p>
          </div>
        ) : null}

        <div className="hero-baseline">
          <div data-hero-column className="hero-actions">
            <a href="#work" className="text-action">
              View work
              <ArrowUpRight aria-hidden="true" />
            </a>
            <SocialLinks socials={contact.socials} labels className="hero-socials" />
          </div>

          {aboutContent.roles.length > 0 ? (
            <div data-hero-column>
              <p className="hero-facets">
                {aboutContent.roles.map((role) => (
                  <span key={role.id}>{role.label}</span>
                ))}
              </p>
            </div>
          ) : null}
        </div>
      </HeroEntrance>
    </section>
  );
}
