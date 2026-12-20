import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="wrap flex flex-col gap-4 py-8 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {2026} {site.name}. Designed and built in Hyderabad. Every number on this site has a source.
        </p>
        <ul className="flex gap-6">
          <li>
            <a className="link text-graphite" href={`mailto:${site.email}`}>
              Email
            </a>
          </li>
          <li>
            <a className="link text-graphite" href={site.linkedin} rel="me noopener" target="_blank">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="link text-graphite" href={site.github} rel="me noopener" target="_blank">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
