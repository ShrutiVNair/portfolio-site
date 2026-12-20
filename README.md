# portfolio-site

My personal portfolio: a Next.js site that presents my work as a technical program manager for AI training data and model evaluation, built around one idea: tasks passing through quality gates.

Live: https://shrutivnair.vercel.app

## Context

I run delivery for coding-agent benchmarks and training data. The site needed to explain that work to recruiters and hiring managers in under a minute, and to back every claim with something checkable. It was built with Claude Code (AI-assisted); the design direction, content and every claim on it are mine.

## Problem

Most of my work is under NDA, so the usual portfolio of screenshots and client logos is not an option. The site has to show what I do (design tasks, gate them, decide accept / rework / reject, lead the people who write them) without exposing any client or internal material, and the numbers on it have to trace to my résumé.

## What I built / my role

- Chose the design direction ("The Gate", below) from three options I explored, and wrote all copy.
- Built the site with Claude Code: page structure, content model, 3D hero, static fallback, case-study pages and generated Open Graph images.
- Set one rule for content: every number traces to the approved résumé; employer work is described at résumé level only, with no client names, internal codenames or internal figures.

## Design direction: "The Gate"

The site's visual metaphor is my day job. A stream of task tiles falls through a sequence of gate frames. Each gate tests; tiles that fail are knocked aside (rework, loop back) or fall away (reject); accepted tiles settle into an ordered stack, the delivered dataset. Scrolling scrubs the pipeline from raw repositories to gated to delivered.

- **Palette:** paper `#F1EEE7`, ink `#16140F`, graphite `#5C5850`, rule `#D8D3C8`, one vermilion accent `#D2461F` (the verdict colour), and moss `#3F6B4F` used only for "accepted" states.
- **Type:** Newsreader (display serif, italic for emphasis), Geist (UI and body), Geist Mono (labels, indices, verdict tags).
- **Restraint:** no emojis, skill bars, logo walls, gradients or glass.
- **Fallback:** a static SVG of the same pipeline for browsers without WebGL and for reduced-motion users; lower instance count and a DPR cap on mobile.

```mermaid
flowchart LR
  R[Raw repositories] --> G1{Gate 1}
  G1 -->|pass| G2{Gate 2}
  G1 -->|fail| RW[Rework]
  RW --> G1
  G2 -->|pass| G3{Gate 3}
  G2 -->|fail| RJ[Reject]
  G3 -->|pass| D[(Delivered dataset)]
```

## Stack

- Next.js 16 (App Router, static generation, Turbopack), React 19, TypeScript
- Tailwind CSS 4
- three.js with @react-three/fiber for the gate scene
- GSAP for scroll-linked animation, Lenis for smooth scrolling
- `next/og` for per-page Open Graph images
- Deployed on Vercel

## Repo layout

```
src/
  content/
    site.ts           site-wide copy: hero, about, impact numbers, journey, capabilities
    work.ts           case studies and experiments (add an object to publish a new /work/<slug> page)
  app/
    page.tsx          home page
    work/[slug]/      case-study pages and their Open Graph images
    layout.tsx        fonts, metadata, structured data
    robots.ts, sitemap.ts, opengraph-image.tsx, icon.svg, apple-icon.tsx, not-found.tsx
  components/
    gate/             GateScene (3D), GateStage (scroll wiring), PipelineDiagram (SVG fallback)
    sections/         Hero, section headings, page sections
    Header, Footer, Motion, CopyEmail, CaseGlyph
  lib/og.tsx          shared Open Graph image layout
  assets/             font files used for Open Graph rendering
public/
  Shruti_Vinod_Nair_Resume.pdf
```

Content lives in `src/content/*.ts`; components only read from it, so copy changes never touch layout code.

## How to run

Requires Node.js 20 or later (built and tested on Node 24).

```bash
npm ci
npm run dev       # development server on http://localhost:3000
npm run build     # production build (all pages are statically generated)
npm run start     # serve the production build
npm run lint
```

Optional environment variable: `NEXT_PUBLIC_SITE_URL` sets the canonical URL used in metadata, the sitemap and Open Graph images (defaults to the Vercel URL).

## What I learned

- A design metaphor that encodes the actual work explains it faster than a paragraph does. The gate animation does most of the "what do you do" explaining.
- Keeping content in typed data files made it easy to audit the site for confidentiality: one place to check every claim.
- 3D on a portfolio needs a fallback plan from the start, not as an afterthought: reduced motion, no WebGL and low-power phones all get the static diagram.

## License

Code: MIT (see `LICENSE`). The written content, résumé and personal details are mine and are not licensed for reuse. Fonts are under their own licences (SIL Open Font License).
