import type { Metadata } from "next";
import { siteConfig } from "@/siteConfig";
import type { Service } from "@/content/services";
import type { Post } from "@/content/posts";
import { ogSize } from "@/lib/og-size";
import { images } from "@/content/images";

const abs = (path = "/") => new URL(path, siteConfig.url).toString();

/** Per-page metadata with sensible Open Graph and Twitter defaults. */
export function pageMeta({
  title,
  description,
  path,
  ogTitle,
  hasOwnImage = false,
}: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  /** Set when the route has its own opengraph-image file. */
  hasOwnImage?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: ogTitle ?? `${title} | ${siteConfig.name}`,
      description,
      url: abs(path),
      siteName: siteConfig.name,
      locale: "en_US",
      type: "website",
      ...(!hasOwnImage && { images: [{ url: "/opengraph-image", width: ogSize.width, height: ogSize.height, alt: `${siteConfig.name}: ${siteConfig.tagline}` }] }),
    },
    twitter: { card: "summary_large_image", title: ogTitle ?? title, description },
  };
}

const businessId = abs("/#business");

/** HVACBusiness (a LocalBusiness subtype) for the whole site. */
export function businessSchema() {
  const { address, rating, hours, cities, social } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": ["HVACBusiness", "LocalBusiness"],
    "@id": businessId,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone.e164,
    email: siteConfig.email,
    foundingDate: String(siteConfig.founded),
    priceRange: "$$",
    image: abs("/opengraph-image"),
    logo: abs("/icon.svg"),
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.zip,
      addressCountry: address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: address.lat, longitude: address.lng },
    openingHoursSpecification: hours.schema.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: cities.map((c) => ({ "@type": "City", name: `${c.name}, ${c.state}` })),
    // Search engines must never be given an invented rating.
    ...(!siteConfig.demo && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: rating.value,
        reviewCount: rating.count,
        bestRating: 5,
      },
    }),
    sameAs: Object.values(social),
    paymentAccepted: "Cash, Check, Credit Card, Financing",
  };
}

export function faqSchema(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema(service: Service, city?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: city ? `${service.name} in ${city}` : service.name,
    serviceType: service.name,
    description: service.metaDescription,
    url: abs(`/services/${service.slug}`),
    provider: { "@id": businessId },
    areaServed: siteConfig.cities.map((c) => ({ "@type": "City", name: `${c.name}, ${c.state}` })),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}

export function articleSchema(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: { "@id": businessId },
    image: `${images[post.image].src}&w=1200`,
    mainEntityOfPage: abs(`/blog/${post.slug}`),
  };
}

export function reviewsSchema(reviews: { name: string; quote: string; rating: number }[]) {
  return {
    "@context": "https://schema.org",
    "@type": ["HVACBusiness", "LocalBusiness"],
    "@id": businessId,
    name: siteConfig.name,
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      reviewBody: r.quote,
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
    })),
  };
}
