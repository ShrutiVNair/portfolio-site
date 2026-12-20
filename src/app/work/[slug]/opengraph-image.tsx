import { caseStudies } from "@/content/work";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Case study by Shruti Vinod Nair";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  return renderOg({ kicker: `Case study · ${c?.kicker ?? ""}`, title: c?.title ?? "Case study" });
}
