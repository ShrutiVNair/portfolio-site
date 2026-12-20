import Link from "next/link";

export const metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col justify-center pt-16">
      <p className="t-label">
        <span className="text-accent">404</span> / Verdict: reject
      </p>
      <h1 className="t-display mt-6 max-w-[12ch]">
        This page didn&apos;t clear the <em className="italic text-accent">gate.</em>
      </h1>
      <p className="t-lede mt-8 max-w-[34rem]">
        The link may be old, or the page never existed. Everything that did pass review is on the home page.
      </p>
      <div className="mt-10">
        <Link href="/" className="btn btn-ink">
          Back to the work <span className="arrow" aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
