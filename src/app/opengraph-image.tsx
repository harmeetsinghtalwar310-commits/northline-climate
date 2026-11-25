import { siteConfig } from "@/siteConfig";
import { ogImage, ogSize } from "@/lib/og";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: `Heating & cooling · ${siteConfig.region.short}, ${siteConfig.address.state}`, title: siteConfig.tagline });
}
