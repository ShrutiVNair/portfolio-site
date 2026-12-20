export function SectionHead({
  index,
  label,
  title,
  intro,
  id,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: string;
  id: string;
}) {
  return (
    <header className="grid gap-6 lg:grid-cols-12" data-reveal>
      <p className="t-label lg:col-span-3 lg:pt-3">
        <span className="text-accent">{index}</span> / {label}
      </p>
      <div className="lg:col-span-9">
        <h2 id={id} className="t-h1 max-w-[18ch]">
          {title}
        </h2>
        {intro && <p className="t-lede mt-6 max-w-[40rem]">{intro}</p>}
      </div>
    </header>
  );
}
