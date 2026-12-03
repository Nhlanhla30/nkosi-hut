# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server (Next.js)
npm run build      # Production build
npm run lint       # ESLint via next lint
npm run format     # Prettier (writes in-place)
```

No test suite is configured.

## Architecture

This is a **Next.js 15 (App Router)** marketing site for Nkosi Hut, a South African digital agency. It uses **TypeScript**, **Tailwind CSS v3**, and **Framer Motion** for animations.

### Directory structure

```
src/
  app/                  # Next.js App Router pages
    layout.tsx          # Root layout: fonts, SEO metadata, JSON-LD, Navbar/Footer
    page.tsx            # Home page: composes section components
    about/page.tsx
    contact/page.tsx    # Client component with Formspree form submission
  components/
    layout/             # Navbar, Footer
    sections/           # Full-page sections: Hero, ClientMarquee, Services, Projects, Process, CTA
    ui/                 # Reusable primitives: Button, Reveal, Logo, AnimatedLogo
  lib/
    constants.ts        # All site content: siteConfig, navLinks, services, processSteps, projects, clients, tools, credentials
    utils.ts            # cn() helper (clsx wrapper)
```

### Key conventions

- **All site content** (copy, nav links, services, etc.) lives in `src/lib/constants.ts`. Edit there, not inline in components.
- **`<Button>`** automatically uses `<Link>` for internal routes (`/...`) and `<a>` for anchors (`#...`), external URLs, and `mailto:` links.
- **`<Reveal>`** is a Framer Motion wrapper for scroll-triggered fade-in animations. It requires `"use client"` in the consuming tree if used inside a Server Component.
- **Animations** use `whileInView` with `viewport={{ once: true }}`, so they fire once on scroll.

### Styling

- The site is light themed. Tailwind config extends with semantic token aliases: `bg` (#ffffff), `surface` (#f5f7f4), `ink` / `ink-secondary` / `muted` for text, `line` / `line-strong` for hairlines, `brand-primary` (#176331) and `brand-lime` (#8abe53). Use these instead of raw colours.
- `brand-lime` is decorative only (dots and the logo mark). It is 2.19:1 on white, so it must never carry text on a light surface. `muted` is 3.70:1 on white, so it is limited to large decorative numerals.
- No gradients anywhere: no gradient text, buttons, borders or section backgrounds, and no coloured glow shadows. Shadows are low-opacity ink. The only exceptions are the navbar's backdrop blur on scroll and the marquee's edge-fade mask.
- Custom CSS utility in `globals.css`: `.section-label` (small-caps brand-primary eyebrow label, no prefix rule or dash).
- Fonts: `font-display` -> Outfit, `font-mono` -> JetBrains Mono (set via CSS variables in `layout.tsx`).
- Max content width is `1200px`; horizontal padding uses `clamp(20px, 5vw, 80px)`.

### Design rules

These are standing rules. Apply them to every new section, page and copy change.

- No decorative dashes or lines before eyebrow labels. An eyebrow label is text
  only, starting flush with the heading beneath it.
- No gradient text, gradient buttons or gradient backgrounds.
- Single-colour headings. Every heading is solid `text-ink` (#10201a). The only
  accent-coloured words on the site are "properly" in the hero H1, which stays
  `brand-primary`. Do not split a heading into a plain half and a green half.
- No em-dashes or hyphen-stacked phrases in copy. Use a comma, a colon, or two
  sentences instead.
- ASCII only in code and comments, this file included.
- Section vertical padding sits on one rhythm: `clamp(64px,9vw,104px)` between
  sections and `clamp(40px,5vw,64px)` under a section header. The CTA banner
  carries its own interior padding, so its section adds no top padding. No
  section may open or close with a large empty band.

### Git safety

- Never run `git checkout`, `git restore`, `git reset`, `git stash` or
  `git clean` on files to undo changes. These discard uncommitted work that
  is not visible in the command, and the loss is silent.
- To experiment with a file, copy it first (`cp file file.bak`) and restore
  from that copy. The backup holds the working state, which is what you
  actually want back, rather than whatever the last commit happened to hold.
- Leave all commits to the repository owner. Do not commit, amend or push.

### Security contact

`public/.well-known/security.txt` publishes the security contact under RFC
9116. Its `Expires` date is currently 2027-11-04 and must be renewed before
it lapses: once the date passes, the file is no longer valid and researchers
are told to disregard it. Set a new date roughly a year out whenever you
touch it.

### Forms

The contact form (`/contact`) submits to Formspree. The endpoint ID is set in `src/app/contact/page.tsx` as `FORMSPREE_ENDPOINT`.
