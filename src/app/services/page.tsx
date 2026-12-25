import { siteConfig } from "@/siteConfig";
import { services } from "@/content/services";
import { faqs } from "@/content/site-content";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { Button } from "@/components/ui/Button";
import { EstimateButton } from "@/components/ui/EstimateButton";
import { TrustLine } from "@/components/ui/TrustLine";
import { Icon } from "@/components/ui/Icon";
import { RevealGroup, RevealItem, Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: `Heating & Cooling Services in ${siteConfig.region.short}`,
  description: `AC repair, furnace repair, heat pumps, mini-splits, air quality and commercial HVAC across ${siteConfig.region.name}. Upfront pricing and 24/7 emergency service.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        crumbs={[{ name: "Services", path: "/services" }]}
        title={["Whatever it needs,", { text: "we do it right.", className: "italic-accent text-duality" }]}
        lead="Nine services, one standard. Every job gets a certified tech, a flat price approved by you and a written guarantee."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/book" size="lg" magnetic glow>Book Service</Button>
          <EstimateButton size="lg" />
        </div>
        <TrustLine className="mt-7" />
      </PageHero>

      <section className="on-light grain section-y relative bg-paper-100">
        <div className="container-x">
          <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {services.map((s, i) => (
              <RevealItem key={s.slug}>
                <ServiceCard service={s} index={i} />
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-16">
            <div className="on-dark grain relative overflow-hidden rounded-xl bg-navy-900 p-8 md:p-12">
              <div aria-hidden="true" className="grain-under absolute inset-0" style={{ background: "radial-gradient(60% 120% at 100% 50%, color-mix(in srgb, var(--ember-500) 30%, transparent), transparent 65%)" }} />
              <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
                <div>
                  <p className="eyebrow flex items-center gap-3 text-ember-400">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-ember-400" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-ember-400" />
                    </span>
                    Emergency? We're awake.
                  </p>
                  <h2 className="display-md mt-4 max-w-xl">No heat or no AC right now? Skip the form and call.</h2>
                </div>
                <div className="shrink-0">
                  <Button href={siteConfig.phone.href} size="lg" variant="light" iconLeft="phone" icon={null}>
                    {siteConfig.phone.display}
                  </Button>
                  <p className="mt-3 flex items-center gap-2 text-sm text-muted">
                    <Icon name="clock" size={15} /> Average arrival under {siteConfig.stats.responseMins} minutes
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection items={faqs.slice(0, 6)} schema={false} />
      <FinalCta />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
    </>
  );
}
