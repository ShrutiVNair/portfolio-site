# portfolio-site

My personal portfolio, live at **https://shrutivnair.vercel.app**. It presents my work as a technical project and delivery manager for AI training data and model evaluation.

> **Note on this repository.** The code here is the first version of the site (Dec 2026, design "The Gate"). The live site has since been redesigned and its source is kept private, because it self-hosts a licensed typeface (Satoshi, ITF Free Font License) that may not be redistributed in a public repository. This README describes the current live site.

## What the live site shows

- **Hero and impact:** who I am and the headline numbers from my résumé.
- **Selected work**, four case studies, each with its own page and generated preview image:
  - Delivering a 500-task coding benchmark with a 360-person team in two months
  - Standing up a long-horizon benchmark and fixing its yield problem
  - Starting two programmes from a white paper, with the lessons built in
  - Where the judgement comes from: hands-on quality work
- **How I work, career, capabilities and contact**, plus a downloadable résumé.

## Design

One persistent 3D stage runs behind the whole page: five ribbons (titanium, champagne, pearl, burgundy, smoked glass) start as a leaning tangle in the hero, resolve into concentric rings around the impact figures, then collapse into a single champagne hairline that becomes the top rule of the work section. The idea: complex work, brought into order.

- Typography: Geist for the name and headings, Satoshi for body text, Instrument Serif italic for at most one emphasis word per section.
- Motion: smooth scrolling on pointer devices, scroll-driven choreography per section, and quality tiers that lower resolution on phones and weaker GPUs.
- Accessibility and performance: a pixel-matched image poster paints first and the 3D loads after it; `prefers-reduced-motion` shows one still frame per section; without WebGL the posters stay.

## Stack

Next.js 16 (App Router, static generation), React 19, TypeScript, Tailwind CSS v4, three.js, Lenis. Deployed on Vercel. Built with Claude Code (AI-assisted); the design direction, content and every claim on the site are mine.

## Content rule

Every number on the site traces to my résumé or a public source. Employer work is described at résumé level only: no client names, internal codenames or internal figures.

## Running this repository (v1 code)

```bash
npm install
npm run dev   # http://localhost:3000
```

## Related

- Case-study repositories: [pr-to-benchmark-pipeline](https://github.com/ShrutiVNair/pr-to-benchmark-pipeline), [llm-judge-audit](https://github.com/ShrutiVNair/llm-judge-audit), [benchmark-yield-analysis](https://github.com/ShrutiVNair/benchmark-yield-analysis), [frontier-benchmark-delivery](https://github.com/ShrutiVNair/frontier-benchmark-delivery)

---

By [Shruti Vinod Nair](https://github.com/ShrutiVNair) · Portfolio: [shrutivnair.vercel.app](https://shrutivnair.vercel.app) · [LinkedIn](https://www.linkedin.com/in/shrutivnair/)
