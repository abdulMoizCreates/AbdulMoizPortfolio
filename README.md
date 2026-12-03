# Abdul Moiz Portfolio

Premium personal portfolio for Abdul Moiz: video editor, designer, and MERN
stack developer. Phase 1 is a fully static site; all content comes from
`docs/about.json`.

The current direction is **The Monograph**: flat ink on paper, one portrait plate,
generous whitespace and strict typographic hierarchy. There is no glassmorphism,
translucency, blur, ambient glow, blue or accent color anywhere. Every surface is
opaque. Dark is the default; light is a cool paper skin. Type has three roles:
Bricolage Grotesque for the hero name and all headings, Instrument Serif italic for
one short statement per act, Inter for body, labels and UI. This is a static design
phase; motion will be designed and added in a separate step.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.4.6 (App Router, TypeScript, Turbopack) |
| Styling | Tailwind CSS 4.3.3 |
| Components | shadcn/ui 4.23.0 (Base UI, restyled) |
| Motion | GSAP 3.15.1 + ScrollTrigger, `@gsap/react`, Lenis 1.3.27 |
| 3D | Three.js 0.187 + `@react-three/fiber` 9 + `@react-three/drei` 10 are installed but not currently rendered; the hero ring is removed |
| Icons | Lucide React + authentic local tool marks |
| Validation | Zod 4 |
| Package manager | pnpm 12 |
| Deploy target | Vercel |

## Commands

```bash
pnpm install       # install dependencies
pnpm dev           # sync content and start the dev server
pnpm build         # sync content and build for production
pnpm start         # run the production build
pnpm lint          # ESLint
pnpm typecheck     # tsc --noEmit
pnpm check         # lint, typecheck, build
pnpm sync:about    # copy docs/about.json to src/data/about.json
```

`predev` and `prebuild` run `sync:about` automatically. Edit content in
`docs/about.json`; `src/data/about.json` is generated and must not be edited by
hand.

## Content flow

```text
docs/about.json
  -> scripts/sync-about.mjs
  -> src/data/about.json
  -> src/lib/about.ts (Zod validation + types + getters)
  -> section components
  -> UI
```

Components never import the raw JSON. Missing or empty content renders nothing
or a defined empty state; it never falls back to invented content. This is why
the empty Work previews, hidden Certifications section and limited Contact
channels are intentional.

## Structure

```text
src/
  app/
    layout.tsx              fonts, metadata, theme init, smooth scroll, skip link
    page.tsx                composes the header and all sections
    globals.css             flat tokens, typography, section and responsive styles
  components/
    motion/                 hero entrance, scroll/mask/image reveals, hover effects,
                            scroll progress, smooth scroll
    sections/               site header, hero, tools marquee, about, journey, work,
                            skills, certifications, contact, footer
    ui/                     restyled shadcn components
    social-links.tsx        social controls and empty-link filtering
    tool-mark.tsx           authentic brand marks and discipline icons
    theme-toggle.tsx        persisted light and dark theme control
  data/about.json           generated from docs/about.json
  lib/
    about.ts                Zod schema, types, getters
    gsap.ts                 plugin registration and shared defaults
    utils.ts                cn helper
public/media/               portrait, tool icons, project screenshots and future showreel
docs/                       product, design, architecture, content
.opencode/skills/           installed agent skills
scripts/sync-about.mjs      content sync
```

## Site sections

Hero, tools marquee, About (three-scene reel), Work, Skills, Journey
(experience and education), Certifications (hidden while empty), Contact and
Footer. The header navigation follows the same page order: About, Work, Skills,
Journey, Contact.

## Skills installed

| Skill | Source |
| --- | --- |
| `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills) |
| `gsap-core` | [greensock/gsap-skills](https://github.com/greensock/gsap-skills) |
| `gsap-timeline` | official GreenSock skills |
| `gsap-scrolltrigger` | official GreenSock skills |
| `gsap-plugins` | official GreenSock skills |
| `gsap-utils` | official GreenSock skills |
| `gsap-react` | official GreenSock skills |
| `gsap-performance` | official GreenSock skills |
| `gsap-frameworks` | official GreenSock skills |

Skill files live in `.opencode/skills/`. Licenses are included beside them.
Read `frontend-design` before writing UI and the relevant GSAP skill before
writing motion code.

## Design decisions

Decided by the owner:

1. **No glass, ever:** no `backdrop-filter`, translucency, blur, ambient glow,
   blue or accent color. Every surface is opaque; `--rule` is the only line.
   Focus and selection use the foreground color; actions are text links with a
   hairline underline.
2. **Type:** Bricolage Grotesque for the hero name and all headings, Instrument
   Serif italic for one short statement per act, Inter for body, labels and UI.
   The hero name is deliberately grotesk, never serif.
3. **Theme:** light and dark, dark by default. The header toggle persists the
   choice and the blocking theme script prevents a wrong-theme flash.
4. **Hero:** a symmetrical centered cover: top rule, circular portrait plate,
   full name on one line, italic statement, text-only actions and a three-facet
   colophon. No cards, pills or floating elements.
5. **About reel:** the Developer terminal, Designer selection artifact and
   Video Editor program monitor are permanent. Flattened and static for now.
6. **Header:** flat opaque bar with the full-name brand; navigation order is
   About, Work, Skills, Journey, Contact. The mobile menu is an opaque
   full-screen page with the real location and available social links.
7. **Journey:** experience and education come only from `about.json`; the
   section hides when both arrays are empty.
8. **Work:** an editorial index. Supplied screenshots get square-corner hairline
   frames; projects without one are text only. No filler projects.
9. **Skills:** a typographic index grouped by development, creative tools and
   disciplines. No percentage bars.
10. **Contact:** only real channels. The form is Phase 2.
11. **Motion:** not part of this phase. Everything is visible without animation;
    motion will be designed separately and respect reduced motion.
12. **Footer:** real name, role and location, section navigation, available
    social links, outlined wordmark and a back-to-top action.

Still open:

1. **Showreel, featured work, certifications, contact details.** Showreel,
   videos, email, phone, availability and certifications are `null` or empty in
   `docs/about.json`. Do not invent them; the UI shows defined empty states or
   hides the section. The two supplied project screenshots are static files, so
   they do not track later UI changes to the live projects; a refresh process
   is still open.
2. **Public contact links.** GitHub is the only available social URL at the
   moment; the other entries remain hidden until the owner fills them in.

## Quality gates

Before a section is marked done:

```bash
pnpm check
```

Then check manually at 320px, 375px, 768px and 1440px in both themes. Verify
keyboard focus, the mobile menu, reduced motion, touch target sizes and the
absence of horizontal overflow. Respect the Lighthouse targets in
`docs/PRD.md`.
