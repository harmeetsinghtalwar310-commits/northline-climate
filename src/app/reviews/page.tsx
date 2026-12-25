import { siteConfig } from "@/siteConfig";
import { testimonials } from "@/content/site-content";
import { PageHero } from "@/components/sections/PageHero";
import { ReviewWall } from "@/components/sections/ReviewWall";
import { FinalCta } from "@/components/sections/FinalCta";
import { Stars } from "@/components/ui/Stars";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta, reviewsSchema } from "@/lib/seo";

export const metadata = pageMeta({
  title: `Reviews | ${siteConfig.rating.value} Stars from ${siteConfig.rating.count.toLocaleString("en-US")} Homeowners`,
  description: `Read what ${siteConfig.region.short}-area homeowners say about ${siteConfig.name}. Rated ${siteConfig.rating.value} on Google with a BBB A+ rating.`,
  path: "/reviews",
});

const breakdown = [
  { stars: 5, pct: 94 },
  { stars: 4, pct: 4 },
  { stars: 3, pct: 1 },
  { stars: 2, pct: 0.5 },
  { stars: 1, pct: 0.5 },
];

export default function ReviewsPage() {
  const { rating } = siteConfig;
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        crumbs={[{ name: "Reviews", path: "/reviews" }]}
        title={["Don't take", { text: "our word for it.", className: "italic-accent text-duality" }]}
        lead={`${rating.count.toLocaleString("en-US")} neighbors have rated us on Google. Here's a sample of what they said.`}
        aside={
          <div className="intro-fade rounded-xl border border-line bg-navy-950/40 p-7 backdrop-blur-md md:p-9" style={{ "--d": "0.5s" } as React.CSSProperties}>
            <div className="flex items-end gap-5">
              <p className="font-display text-[5.5rem] leading-[0.85] tracking-[-0.05em]">{rating.value}</p>
              <div className="pb-1">
                <Stars size={20} />
                <p className="mt-2 text-sm text-muted">{rating.count.toLocaleString("en-US")} {rating.source} reviews</p>
              </div>
            </div>
            <ul className="mt-7 space-y-2.5">
              {breakdown.map((b) => (
                <li key={b.stars} className="flex items-center gap-3 text-xs tabular-nums text-muted">
                  <span className="w-3">{b.stars}</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                    <span className="block h-full rounded-full bg-ember-400" style={{ width: `${b.pct}%` }} />
                  </span>
                  <span className="w-9 text-right">{b.pct}%</span>
                </li>
              ))}
            </ul>
            <Button href={siteConfig.social.google} variant="outline" size="sm" icon="arrowUpRight" className="mt-7">
              See us on Google
            </Button>
          </div>
        }
      />

      <section className="on-light grain section-y relative bg-paper-100">
        <div className="container-x">
          <ReviewWall />
        </div>
      </section>

      <FinalCta title={["Be our next", { text: "five-star story.", className: "italic-accent text-duality" }]} />
      <JsonLd data={[...(siteConfig.demo ? [] : [reviewsSchema(testimonials)]), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Reviews", path: "/reviews" }])]} />
    </>
  );
}
