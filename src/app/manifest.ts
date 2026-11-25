import type { MetadataRoute } from "next";
import { siteConfig } from "@/siteConfig";
import { tokens } from "@/design-tokens";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: tokens.color.navy[950],
    theme_color: tokens.color.navy[950],
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
