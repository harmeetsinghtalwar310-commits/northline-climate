import { siteConfig } from "@/siteConfig";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `${siteConfig.name} service areas`;

export function generateStaticParams() {
  return siteConfig.cities.map((c) => ({ city: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = siteConfig.cities.find((x) => x.slug === city);
  return ogImage({ eyebrow: `${siteConfig.name} · 24/7 service`, title: c ? `Heating & cooling in ${c.name}, ${c.state}` : siteConfig.tagline });
}
