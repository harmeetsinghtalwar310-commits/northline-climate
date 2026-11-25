import { getPost, posts } from "@/content/posts";
import { siteConfig } from "@/siteConfig";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `${siteConfig.name} resources`;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  return ogImage({ eyebrow: p?.category ?? "Resources", title: p?.title ?? siteConfig.tagline });
}
