import Link from "next/link";
import { about, capabilities, impact, journey, site } from "@/content/site";
import { caseStudies, experiments } from "@/content/work";
import { SectionHead } from "./SectionHead";
import { CaseGlyph } from "@/components/CaseGlyph";
import { CopyEmail } from "@/components/CopyEmail";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Impact() {
  return (
    <section aria-label="Impact in numbers" className="wrap pt-20 sm:pt-28">
      <dl className="grid grid-cols-2 border-t border-ink lg:grid-cols-4">
        {impact.map((m, i) => (
          <div
            key={m.label}
            data-reveal
            style={d(i * 80)}
            className={`border-b border-rule py-7 pr-4 sm:py-9 ${i % 2 === 1 ? "pl-4 border-l lg:pl-6" : ""} ${
              i === 2 ? "lg:border-l lg:pl-6" : ""
            }`}
          >
            <dt className="sr-only">{m.unit}</dt>
            <dd>
              <span className="block font-serif text-[clamp(2.75rem,6vw,5rem)] leading-none tracking-tight">{m.value}</span>
              <span className="t-label mt-3 block text-ink">{m.unit}</span>
              <span className="mt-2 block max-w-[18rem] text-[0.92rem] leading-snug text-graphite">{m.label}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="t-label mt-4">Figures from my résumé. Client and internal delivery figures are kept private.</p>
    </section>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="wrap py-24 sm:py-36">
      <SectionHead index="01" label="About" id="about-title" title={about.title} />
      <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12">
        <div className="space-y-6 text-[1.08rem] leading-relaxed text-graphite lg:col-span-6 lg:col-start-4">
          {about.paragraphs.map((p, i) => (
            <p key={i} data-reveal style={d(i * 90)} className={i === 0 ? "text-ink text-[1.2rem] leading-snug" : ""}>
              {p}
            </p>
          ))}
        </div>
        <dl className="grid h-fit grid-cols-2 gap-x-6 gap-y-6 border-t border-rule pt-6 lg:col-span-3 lg:grid-cols-1" data-reveal style={d(200)}>
          {about.facts.map((f) => (
            <div key={f.label}>
              <dt className="t-label">{f.label}</dt>
              <dd className="mt-1 text-[0.98rem]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="bg-ink py-24 text-paper sm:py-36">
      <div className="wrap">
        <header className="grid gap-6 lg:grid-cols-12" data-reveal>
          <p className="t-label !text-[#a39d91] lg:col-span-3 lg:pt-3">
            <span className="text-[#e2643c]">02</span> / Selected work
          </p>
          <div className="lg:col-span-9">
            <h2 id="work-title" className="t-h1 max-w-[18ch]">
              Four programmes, one question: <em className="italic">does this task really measure the model?</em>
            </h2>
            <p className="mt-6 max-w-[40rem] text-[1.1rem] leading-relaxed text-[#c9c3b7]">
              Coding-agent data programmes I ran or worked inside, written up as case studies. Employer work is described
              at the level of my public résumé.
            </p>
          </div>
        </header>

        <ol className="mt-16 border-t border-[#3a362f] lg:mt-24">
          {caseStudies.map((c, i) => (
            <li key={c.slug} data-reveal style={d(i * 60)} className="border-b border-[#3a362f]">
              <Link
                href={`/work/${c.slug}`}
                className="group grid gap-6 py-10 transition-colors sm:py-12 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                <div className="flex items-baseline gap-4 lg:col-span-3 lg:block">
                  <span className="font-mono text-sm text-[#a39d91] transition-colors group-hover:text-[#e2643c]">
                    {c.index}
                  </span>
                  <p className="mt-0 font-mono text-xs uppercase tracking-[0.12em] text-[#c9c3b7] lg:mt-3">{c.kicker}</p>
                  <p className="mt-1 hidden text-sm text-[#a39d91] lg:block">
                    {c.org} · {c.period}
                  </p>
                </div>
                <div className="lg:col-span-6">
                  <h3 className="t-h2 transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-1.5">
                    {c.title}
                  </h3>
                  <p className="mt-4 max-w-[36rem] text-[#c9c3b7]">{c.summary}</p>
                  <p className="mt-5 inline-flex items-center gap-2 text-sm text-paper">
                    <span className="link">Read the case study</span>
                    <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                      →
                    </span>
                  </p>
                </div>
                <div className="hidden lg:col-span-3 lg:block">
                  <div className="relative aspect-[4/3] border border-[#3a362f] p-4 transition-colors duration-500 group-hover:border-[#6b655a]">
                    <CaseGlyph slug={c.slug} dark />
                    <span className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#a39d91]">
                      {c.stage} · {c.role}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const AXIS_START = 2022;
const AXIS_END = 2027;
function pos(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return ((y + (m - 1) / 12 - AXIS_START) / (AXIS_END - AXIS_START)) * 100;
}
function fmt(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
}

export function Journey() {
  const years = Array.from({ length: AXIS_END - AXIS_START }, (_, i) => AXIS_START + i);
  return (
    <section id="journey" aria-labelledby="journey-title" className="wrap py-24 sm:py-36">
      <SectionHead
        index="03"
        label="Journey"
        id="journey-title"
        title="From writing the spec to deciding what ships."
        intro="Each bar is a role on one shared timeline, so you can see how the work narrowed: from products and pipelines, to evaluation, to running the programmes."
      />

      <div className="mt-16 lg:mt-20">
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-10" aria-hidden>
          <div className="lg:col-span-5" />
          <div className="relative col-span-7 flex h-6 border-b border-ink">
            {years.map((y) => (
              <span key={y} className="t-label absolute top-0" style={{ left: `${pos(`${y}-01`)}%` }}>
                {y}
              </span>
            ))}
          </div>
        </div>
        <ol>
          {journey.map((r, i) => (
            <li key={r.title + r.start} data-reveal style={d(i * 70)} className="grid gap-3 border-b border-rule py-7 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <p className="t-label">
                  {fmt(r.start)} – {fmt(r.end)} · {r.place}
                </p>
                <h3 className="t-h3 mt-2">{r.title}</h3>
                <p className="mt-1 text-graphite">{r.org}</p>
              </div>
              <div className="lg:col-span-7">
                <div className="relative mt-1 h-2.5 bg-paper-2" aria-hidden>
                  {years.map((y) => (
                    <span key={y} className="absolute inset-y-0 w-px bg-rule" style={{ left: `${pos(`${y}-01`)}%` }} />
                  ))}
                  <span
                    className={`bar absolute inset-y-0 ${r.kind === "ai" ? "bg-ink" : r.kind === "product" ? "bg-accent" : "bg-moss"}`}
                    style={{ left: `${pos(r.start)}%`, width: `${Math.max(1.2, pos(r.end) + 100 / 60 - pos(r.start))}%`, ...d(200 + i * 60) }}
                  />
                </div>
                <p className="mt-4 max-w-[44rem] text-[0.98rem] leading-relaxed text-graphite">{r.summary}</p>
              </div>
            </li>
          ))}
        </ol>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-graphite" aria-label="Legend">
          <li className="flex items-center gap-2">
            <span className="h-2.5 w-5 bg-ink" aria-hidden /> AI data & evaluation
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2.5 w-5 bg-accent" aria-hidden /> Product & business analysis
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2.5 w-5 bg-moss" aria-hidden /> Engineering
          </li>
          <li className="flex items-center gap-2">
            <span className="t-label">Education</span> B.Tech CSE, NIIT University, 2019 – 2023 · CGPA 7.97
          </li>
        </ul>
      </div>
    </section>
  );
}

export function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="cap-title" className="border-t border-rule bg-paper-2/60 py-24 sm:py-36">
      <div className="wrap">
        <SectionHead
          index="04"
          label="Capabilities"
          id="cap-title"
          title="What I can be trusted with."
          intro="Grouped by the work, not the buzzword. Each group points to where it shows up."
        />
        <div className="mt-16 grid gap-px border border-rule bg-rule sm:grid-cols-2 xl:grid-cols-4">
          {capabilities.map((c, i) => (
            <article key={c.title} data-reveal style={d(i * 80)} className="flex flex-col bg-paper p-7 sm:p-8">
              <p className="font-mono text-xs text-accent">0{i + 1}</p>
              <h3 className="t-h3 mt-4">{c.title}</h3>
              <p className="mt-2 text-[0.95rem] text-graphite">{c.line}</p>
              <ul className="mt-6 space-y-2.5 border-t border-rule pt-5 text-[0.95rem]">
                {c.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-ink" />
                    {it}
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-8 text-sm">
                <span className="t-label block">Evidence</span>
                {c.evidence.map((e, j) => (
                  <span key={e.href}>
                    {j > 0 && <span className="text-mute"> · </span>}
                    <Link href={e.href} className="link mt-1 inline-block">
                      {e.label}
                    </Link>
                  </span>
                ))}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experiments() {
  return (
    <section id="experiments" aria-labelledby="exp-title" className="wrap py-24 sm:py-36">
      <SectionHead
        index="05"
        label="Experiments"
        id="exp-title"
        title="Things I built on my own time."
        intro="Smaller builds and methods outside the day job: agents, analysis and the habits I use to keep claims honest."
      />
      <ol className="mt-16 border-t border-ink">
        {experiments.map((e, i) => (
          <li key={e.title} data-reveal style={d(i * 60)} className="grid gap-4 border-b border-rule py-8 lg:grid-cols-12 lg:gap-10">
            <p className="t-label lg:col-span-2">
              {e.year} · {e.kind}
            </p>
            <h3 className="t-h3 lg:col-span-4">{e.title}</h3>
            <div className="lg:col-span-6">
              <p className="text-graphite">{e.body}</p>
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-mute">{e.stack.join(" / ")}</span>
                {e.links?.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener" className="link">
                    {l.label} ↗
                  </a>
                ))}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ink text-paper">
      <div className="wrap py-24 sm:py-36">
        <p className="t-label !text-[#a39d91]" data-reveal>
          <span className="text-[#e2643c]">06</span> / Contact
        </p>
        <h2 id="contact-title" className="t-display mt-8 max-w-[14ch]" data-reveal>
          Have a benchmark that needs to <em className="italic text-[#e2643c]">hold up?</em>
        </h2>
        <p className="mt-8 max-w-[38rem] text-[1.12rem] leading-relaxed text-[#c9c3b7]" data-reveal>
          I&apos;m looking for program, delivery and AI evaluation roles, in India or remote. The fastest way to reach me
          is email.
        </p>
        <div className="mt-12 grid gap-px border border-[#3a362f] bg-[#3a362f] sm:grid-cols-2 lg:grid-cols-4" data-reveal>
          <CopyEmail email={site.email} />
          <a href={site.linkedin} target="_blank" rel="me noopener" className="group bg-ink p-6 transition-colors hover:bg-[#211e18]">
            <span className="t-label !text-[#a39d91]">LinkedIn</span>
            <span className="mt-3 block text-lg">in/shrutivnair <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">↗</span></span>
          </a>
          <a href={site.github} target="_blank" rel="me noopener" className="group bg-ink p-6 transition-colors hover:bg-[#211e18]">
            <span className="t-label !text-[#a39d91]">GitHub</span>
            <span className="mt-3 block text-lg">ShrutiVNair <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">↗</span></span>
          </a>
          <a href={site.resume} download className="group bg-ink p-6 transition-colors hover:bg-[#211e18]">
            <span className="t-label !text-[#a39d91]">Résumé</span>
            <span className="mt-3 block text-lg">Download PDF <span aria-hidden className="inline-block transition-transform group-hover:translate-y-0.5">↓</span></span>
          </a>
        </div>
      </div>
    </section>
  );
}
