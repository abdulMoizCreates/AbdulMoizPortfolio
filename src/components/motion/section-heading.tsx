import { LetterReveal } from "@/components/motion/letter-reveal";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

type SectionHeadingProps = {
  id: string;
  text: string;
  kicker?: string;
  emphasis?: string[];
};

/**
 * A masked, bottom-to-top heading reveal consistent across the editorial
 * sections. The About reel keeps its own heading and motion.
 */
export function SectionHeading({ id, text, kicker }: SectionHeadingProps) {
  return (
    <ScrollReveal className="section-head">
      {kicker ? (
        <p className="section-kicker" data-reveal>
          {kicker}
        </p>
      ) : null}
      <h2 id={id} aria-label={text}>
        <LetterReveal text={text} />
      </h2>
    </ScrollReveal>
  );
}
