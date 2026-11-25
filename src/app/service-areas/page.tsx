import Link from "next/link";
import { siteConfig } from "@/siteConfig";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceAreaMap } from "@/components/sections/ServiceAreaMap";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { TrustLine } from "@/components/ui/TrustLine";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: `Service Areas | HVAC Across ${siteConfig.region.short} Metro`,
  description: `${siteConfig.name} serves ${siteConfig.cities.slice(0, 5).map((c) => c.name).join(", ")} and the rest of ${siteConfig.region.name}. See arrival times for your city.`,
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  const { cities, region } = siteConfig;
  return (
    <>
      <PageHero
        eyebrow="Service areas"
        crumbs={[{ name: "Service Areas", path: "/service-areas" }]}
        title={["Your neighborhood", { text: "is our neighborhood.", className: "italic-accent text-duality" }]}
        lead={`${cities.length} cities, one standard of service. Our trucks are staged across ${region.name} so a technician is never far from your door.`}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/book" size="lg" magnetic glow>Book Service</Button>
          <Button href={siteConfig.phone.href} size="lg" variant="outline" iconLeft="phone" icon={null}>{siteConfig.phone.display}</Button>
        </div>
        <TrustLine className="mt-7" />
      </PageHero>

      <section className="on-light grain section-y relative bg-paper-50">
        <div className="container-x">
          <Reveal y={40}>
            <ServiceAreaMap />
          </Reveal>
        </div>
      </section>

      <section className="on-light grain relative bg-paper-100 section-y">
        <div className="container-x">
          <SectionHeader eyebrow="City guides" title={["Local know-how,", { text: "city by city.", className: "italic-accent" }]} lead="Every part of the metro has its own housing stock and its own quirks. Pick your city to see what we watch for." />
          <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
            {cities.map((c) => (
              <RevealItem key={c.slug}>
                <Link href={`/service-areas/${c.slug}`} className="group flex h-full flex-col rounded-xl bg-white p-7 ring-1 ring-[var(--line)] transition-all duration-500 ease-house hover:-translate-y-1.5 hover:bg-navy-900 hover:text-paper-100 hover:shadow-[0_40px_80px_-40px_rgb(10_18_36/0.5)]">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs font-semibold text-muted transition-colors group-hover:text-paper-100/70">
                      <Icon name="clock" size={14} /> ~{c.responseMins} min arrival
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border hairline transition-all duration-500 ease-house group-hover:rotate-45 group-hover:border-transparent group-hover:bg-[var(--accent)] group-hover:text-navy-950">
                      <Icon name="arrowUpRight" size={17} />
                    </span>
                  </div>
                  <h3 className="display-md mt-8">{c.name}</h3>
                  <p className="mt-3 flex-1 text-[0.96rem] leading-relaxed text-muted transition-colors group-hover:text-paper-100/70">{c.blurb}</p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <FinalCta />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Service Areas", path: "/service-areas" }])} />
    </>
  );
}
