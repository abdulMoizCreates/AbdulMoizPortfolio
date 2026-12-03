import { ArrowUpRight } from "lucide-react";

import { LetterReveal } from "@/components/motion/letter-reveal";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { SocialLinks } from "@/components/social-links";
import { about } from "@/lib/about";

export function Contact() {
  const { contact, identity } = about;
  const socials = contact.socials.filter((social) => social.url);
  const primarySocial = socials[0];

  const primaryHref = contact.email
    ? `mailto:${contact.email}`
    : contact.phone
      ? `tel:${contact.phone}`
      : primarySocial?.url;

  const primaryLabel = contact.email
    ? "Email me"
    : contact.phone
      ? "Call me"
      : primarySocial?.platform;

  const primaryIsExternal = !contact.email && !contact.phone && Boolean(primarySocial);

  const secondarySocials =
    primaryIsExternal && primarySocial
      ? socials.filter((social) => social.platform !== primarySocial.platform)
      : socials;

  if (!primaryHref && !contact.resume.src) return null;

  return (
    <section id="contact" aria-labelledby="contact-title" className="contact-section">
      <div className="page-container">
        <p className="contact-kicker">Contact</p>

        <h2 id="contact-title" aria-label="Have something in mind?" className="contact-heading">
          <LetterReveal text="Have something in mind?" />
        </h2>

        <ScrollReveal>
          <div className="contact-bottom" data-reveal>
            <div className="contact-details">
              {contact.availability ? (
                <p className="contact-availability">{contact.availability}</p>
              ) : null}
              <p className="contact-location">
                {identity.location.city}, {identity.location.country}
              </p>
            </div>

            <div className="contact-actions">
              {primaryHref && primaryLabel ? (
                <a
                  className="text-action"
                  href={primaryHref}
                  {...(primaryIsExternal
                    ? { target: "_blank", rel: "noreferrer noopener" }
                    : {})}
                >
                  {primaryLabel}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ) : null}

              {contact.resume.src ? (
                <a className="contact-link" href={contact.resume.src}>
                  View resume
                </a>
              ) : null}

              {secondarySocials.length > 0 ? (
                <SocialLinks socials={secondarySocials} labels className="contact-links" />
              ) : null}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
