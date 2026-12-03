# DESIGN.md

## Direction

**The Monograph.** The portfolio is treated as a designer's printed monograph: ink on paper, one plate, generous whitespace and a strict typographic hierarchy. It is the opposite of a card kit and the opposite of glassmorphism.

The owner explicitly rejected the previous "editorial" build. Its failure was a literal collage of three references — a generic serif hero, rounded floating cards, hairlines everywhere and a glass system underneath. None of that remains.

Three acts stay:

1. **Title card** — a symmetrical, centered cover. A single top rule carries real content, a circular portrait plate sits alone, the full name is set in a heavy grotesk, one italic serif statement follows, then text-only actions and a three-facet colophon.
2. **Three-scene reel** — Developer terminal, Designer selection artifact and Video Editor program monitor. Permanent, owner-requested, kept intact as content but flattened and static in this design phase.
3. **Editorial program** — Work, Skills, Journey, Contact, Footer. Large titles, hairline rules only where they separate information, no panels and no decoration.

## No glass, ever

There is no `backdrop-filter`, no translucency, no blur, no frosted surface, no ambient glow behind panes and no rounded translucent cards. Every surface is opaque `--background`. The only lines are 1px rules in `--rule`. The header is a flat bar with a bottom rule; it does not float over content and does not change on scroll.

## Color

Two flat skins, one structure. Dark is the default.

| Token | Paper (light) | Graphite (dark) |
| --- | --- | --- |
| `--background` | `#edede9` cool paper | `#101112` near-black |
| `--foreground` | `#151515` | `#f1f0ec` |
| `--muted-foreground` | `#676761` | `#9b9b96` |
| `--card` | `#e4e4df` | `#18191c` |
| `--rule` | `rgb(21 21 21 / 18%)` | `rgb(241 240 236 / 20%)` |

Focus and selection resolve to `--foreground`. There is no accent token and no blue on interactive UI. Blue is not used anywhere in this design.

## Typography

Three roles, never mixed:

| Role | Face | Used for |
| --- | --- | --- |
| Display / heading | **Bricolage Grotesque** 500–600 | Hero name, section headings, project titles, skill names |
| Statement | **Instrument Serif** 400 italic | One short statement per act: hero bio, contact line |
| Text | **Inter** 400 | Body copy, labels, navigation, metadata, artifacts |

The hero name is deliberately **grotesk**, not serif — a high-contrast serif hero is the most common generated-design tell. The serif appears only as a quiet italic voice. Display weight never exceeds 600. Tracking is tight at display sizes, around `-0.045em`. Labels are sentence case and muted, never all-caps. No middle dots, no arrow suffixes on link text, no numbered role markers.

## Layout

- 12-column grid with wide margins. One structural top rule per section; no decorative grid.
- **Header:** flat, opaque, fixed-height. Brand left, navigation centre, theme and menu controls right. No blur, no pill, no shadow. Mobile menu is an opaque full-screen page with the same navigation.
- **Hero:** centered axis. Top rule with `meta.brand` left and `identity.title` right. Circular portrait with no frame, no halo, no shadow. Name in Bricolage at up to 9rem on one line. Italic serif bio. Text-only actions with a hairline underline on hover. A three-facet colophon line built from the real role labels.
- **Marquee:** a static wrapped list of real tool names and authentic marks, bounded by two rules. No movement, no control.
- **About:** offset heading and intro. Three stacked scenes, each with a Bricolage statement, Inter description, real tools and its flat artifact. No pinning.
- **Work:** editorial index. Small index numbers are legitimate here because projects are a sequence. Large titles, real screenshots in square-corner hairline frames with a caption line, third project as text only — never an empty frame.
- **Skills:** category label left, flowing tool list right in Bricolage. No bars or graphs.
- **Journey:** two columns under hairline rules. No panels.
- **Contact:** one large italic serif sentence, one real primary link.
- **Footer:** oversized outlined Bricolage name, real role/location, section navigation, socials, back to top. Outline is flat type, not decoration.

## Motion

Motion reveals hierarchy; it never decorates. One orchestrated entrance, one reveal per section, one pinned sequence and one restrained loop. **Animate transform and opacity only** — never `filter`, `blur`, `width`, `height`, `top` or `left`. Everything stays visible under reduced motion.

| Moment | Type | Behaviour |
|---|---|---|
| Hero | one timeline, non-scroll | Name letters rise inside masks first; portrait, statement, actions and colophon settle after it |
| Hero | scroll-linked | Name drifts subtly on desktop; portrait stays still |
| Headings | scroll-triggered | Masked letters rise once when a heading enters |
| About | pinned scroll | Three scenes cross-fade; terminal types, selection frame draws, timeline sweeps |
| Work | scroll-triggered + linked | Entries rise once; screenshots drift inside their frames |
| Skills, Journey, Contact | scroll-triggered | Rows and panels rise once with a tight stagger |
| Marquee | loop, non-scroll | Horizontal loop with a gentle sine bend, hover slowdown and pause; static wrapped list otherwise |
| Smooth scroll | ambient | Lenis, disabled under reduced motion |

GSAP code lives in `useGSAP` with a scope, `gsap.matchMedia()` gates desktop and reduced-motion variants, and every timeline/tween is cleaned up on unmount.

## Hard don'ts

- No emojis, no invented content.
- No glassmorphism, no blur, no translucency, no glow.
- No accent color, no blue, no gradients.
- No rounded card kit, no floating cards, no fake device frames.
- No serif hero name, no numbered role markers, no all-caps labels.
- No percentage bars, no decorative dots, no repeated separators.
- No entrance animations in this phase.
