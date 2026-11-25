import type { MetadataRoute } from "next";
import { siteConfig } from "@/siteConfig";
import { services } from "@/content/services";
import { posts } from "@/content/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = (path: string) => `${siteConfig.url}${path}`;
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: url(path),
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    page("", 1, "weekly"),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
    page("/book", 0.9),
    page("/maintenance-plans", 0.8),
    page("/financing", 0.8),
    page("/reviews", 0.7, "weekly"),
    page("/about", 0.6),
    page("/service-areas", 0.8),
    ...siteConfig.cities.map((c) => page(`/service-areas/${c.slug}`, 0.8)),
    page("/blog", 0.6, "weekly"),
    ...posts.map((p) => ({ url: url(`/blog/${p.slug}`), lastModified: new Date(p.date), changeFrequency: "yearly" as const, priority: 0.5 })),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
