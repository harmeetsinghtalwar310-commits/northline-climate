import { getService, services } from "@/content/services";
import { siteConfig } from "@/siteConfig";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `${siteConfig.name} services`;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  return ogImage({ eyebrow: `${s?.name ?? "Services"} · ${siteConfig.region.short}`, title: s ? s.headline.join(" ") : siteConfig.tagline });
}
