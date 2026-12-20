import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/content/work";
import { CaseGlyph } from "@/components/CaseGlyph";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: `${c.kicker}: ${c.title}`,
    description: c.summary,
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: { type: "article", url: `/work/${c.slug}`, title: c.title, description: c.summary },
  };
}

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const i = caseStudies.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const c = caseStudies[i];
  const next = caseStudies[(i + 1) % caseStudies.length];

  return (
    <article className="pt-16">
      <header className="wrap pt-14 pb-16 sm:pt-20 sm:pb-24">
        <nav aria-label="Breadcrumb" className="t-label fade-in">
          <Link href="/#work" className="link">
            Selected work
          </Link>{" "}
          / <span className="text-accent">{c.index}</span> {c.kicker}
        </nav>
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="t-h1">
              <span className="line-mask">
                <span style={d(100)}>{c.title}</span>
              </span>
            </h1>
            <p className="t-lede fade-in mt-8 max-w-[40rem]" style={d(400)}>
              {c.summary}
            </p>
          </div>
          <div className="fade-in lg:col-span-4" style={d(500)}>
            <div className="aspect-[4/3] border border-rule p-5">
              <CaseGlyph slug={c.slug} />
            </div>
          </div>
        </div>
        <dl className="fade-in mt-14 grid grid-cols-2 gap-6 border-t border-ink pt-6 sm:grid-cols-4" style={d(600)}>
          {[
            ["Organisation", c.org],
            ["Period", c.period],
            ["My role", c.role],
            ["Stage", c.stage],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="t-label">{k}</dt>
              <dd className="mt-1">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="wrap space-y-24 pb-24 sm:space-y-32 sm:pb-36">
        <Block label="The problem">
          <p className="t-h3 max-w-[40rem] text-ink">{c.problem}</p>
        </Block>

        <Block label="What I owned">
          <ul className="max-w-[44rem] divide-y divide-rule border-y border-rule">
            {c.myRole.map((r) => (
              <li key={r} className="flex gap-4 py-4 text-[1.05rem]">
                <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" />
                {r}
              </li>
            ))}
          </ul>
        </Block>

        <Block label="Approach">
          <ol className="grid gap-px border border-rule bg-rule sm:grid-cols-2">
            {c.approach.map((a, j) => (
              <li key={a.title} className="bg-paper p-7" data-reveal style={d(j * 70)}>
                <p className="font-mono text-xs text-accent">{String(j + 1).padStart(2, "0")}</p>
                <h3 className="t-h3 mt-3">{a.title}</h3>
                <p className="mt-3 text-graphite">{a.body}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block label="Trade-offs">
          <div className="space-y-10">
            {c.tradeoffs.map((t) => (
              <div key={t.title} className="max-w-[44rem] border-l-2 border-ink pl-6" data-reveal>
                <h3 className="t-h3">{t.title}</h3>
                <p className="mt-2 text-graphite">{t.body}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block label="Outcomes">
          <ul className="max-w-[44rem] space-y-4">
            {c.outcomes.map((o) => (
              <li key={o} className="flex gap-4 text-[1.1rem]" data-reveal>
                <span aria-hidden className="mt-2 inline-block h-2.5 w-2.5 shrink-0 bg-moss" />
                {o}
              </li>
            ))}
          </ul>
          <p className="t-label mt-8 max-w-[40rem] normal-case tracking-normal">
            Described at the level of my public résumé. Client names, internal data and delivery figures are not
            published.
          </p>
        </Block>

        <div className="flex flex-wrap gap-4" data-reveal>
          {c.tags.map((t) => (
            <span key={t} className="rounded-full border border-rule px-3 py-1 font-mono text-xs uppercase tracking-[0.08em] text-graphite">
              {t}
            </span>
          ))}
        </div>
      </div>

      <Link href={`/work/${next.slug}`} className="group block bg-ink text-paper">
        <div className="wrap py-16 sm:py-24">
          <p className="t-label !text-[#a39d91]">Next case study · {next.kicker}</p>
          <p className="t-h1 mt-6 max-w-[22ch] transition-transform duration-500 group-hover:translate-x-2">
            {next.title} <span aria-hidden>→</span>
          </p>
        </div>
      </Link>
    </article>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 lg:grid-cols-12" aria-label={label}>
      <h2 className="t-label pt-1 lg:col-span-3">{label}</h2>
      <div className="lg:col-span-9" data-reveal>
        {children}
      </div>
    </section>
  );
}
