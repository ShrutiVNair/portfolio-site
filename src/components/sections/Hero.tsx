import Link from "next/link";
import { hero, site } from "@/content/site";
import { GateStage } from "@/components/gate/GateStage";

export function Hero() {
  return (
    <section data-hero aria-labelledby="hero-title" className="relative overflow-hidden pt-16">
      <div className="wrap relative grid min-h-[calc(100svh-4rem)] grid-rows-[auto_1fr] lg:grid-cols-12 lg:grid-rows-1">
        <div className="relative z-10 flex flex-col justify-center pt-10 pb-6 lg:col-span-6 lg:py-20 xl:col-span-6">
          <p className="t-label fade-in mb-6 flex flex-wrap items-center gap-x-3 gap-y-1" style={{ "--d": "100ms" } as React.CSSProperties}>
            <span className="text-ink">{site.name}</span>
            <span aria-hidden className="h-px w-6 bg-rule" />
            <span>{hero.eyebrow}</span>
          </p>
          <h1 id="hero-title" className="t-display">
            {hero.headline.map((line, i) => (
              <span key={line} className="line-mask">
                <span style={{ "--d": `${150 + i * 110}ms` } as React.CSSProperties}>
                  {i === hero.headline.length - 1 ? <em className="italic text-accent">{line}</em> : line}
                </span>
              </span>
            ))}
          </h1>
          <p className="t-lede fade-in mt-8 max-w-[34rem]" style={{ "--d": "600ms" } as React.CSSProperties}>
            {hero.lede}
          </p>
          <div className="fade-in mt-9 flex flex-wrap gap-3" style={{ "--d": "750ms" } as React.CSSProperties}>
            <Link href={hero.primaryCta.href} className="btn btn-ink">
              {hero.primaryCta.label} <span className="arrow" aria-hidden>→</span>
            </Link>
            <a href={hero.secondaryCta.href} className="btn btn-line" download>
              {hero.secondaryCta.label} <span className="arrow" aria-hidden>↓</span>
            </a>
          </div>
        </div>

        <GateStage className="relative -mx-[var(--gutter)] h-[88vw] max-h-[30rem] sm:h-[30rem] lg:absolute lg:inset-y-0 lg:right-[calc(-1*var(--gutter))] lg:mx-0 lg:h-auto lg:max-h-none lg:w-[56%] lg:[mask-image:linear-gradient(to_right,transparent,black_22%)]" />
      </div>

      <div className="wrap relative z-10">
        <div className="flex flex-col gap-2 border-t border-rule py-5 text-sm text-graphite sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2.5">
            <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-moss" />
            {site.availability}
          </p>
          <p className="t-label">Hyderabad · IST (UTC+5:30)</p>
        </div>
      </div>
    </section>
  );
}
