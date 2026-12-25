import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/siteConfig";
import { services } from "@/content/services";
import { faqs, testimonials } from "@/content/site-content";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceAreaMap } from "@/components/sections/ServiceAreaMap";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { TrustLine } from "@/components/ui/TrustLine";
import { Icon } from "@/components/ui/Icon";
import { Stars } from "@/components/ui/Stars";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

/**
 * CITY LANDING PAGE TEMPLATE (local SEO).
 * One page is generated for every city in siteConfig.cities. Add a city
 * there and its page, sitemap entry and map pin appear automatically.
 */

const getCity = (slug: string) => siteConfig.cities.find((c) => c.slug === slug);

export function generateStaticParams() {
  return siteConfig.cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city: slug } = await params;
  const c = getCity(slug);
  if (!c) return {};
  return pageMeta({
    title: `HVAC in ${c.name}, ${c.state} | AC & Furnace Repair`,
    description: `Heating and cooling service in ${c.name}, ${c.state}. About ${c.responseMins} minutes to your door, upfront pricing and 24/7 emergency repair from ${siteConfig.name}.`,
    path: `/service-areas/${c.slug}`,
    hasOwnImage: true,
  });
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city: slug } = await params;
  const c = getCity(slug);
  if (!c) notFound();

  const review = testimonials.find((t) => t.city.startsWith(c.name)) ?? testimonials[0];
  const crumbs = [
    { name: "Service Areas", path: "/service-areas" },
    { name: c.name, path: `/service-areas/${c.slug}` },
  ];
  const cityFaqs = [
    { q: `How quickly can you get to ${c.name}?`, a: `Our typical arrival time in ${c.name} is about ${c.responseMins} minutes for emergency calls, and we offer same-day appointments when you call before noon. A real person answers 24/7.` },
    { q: `Do you charge a trip fee for ${c.name}?`, a: `No. ${c.name} is inside our regular service area, so there's no travel charge. You pay the same flat-rate prices as every other customer, day or night.` },
    { q: `Do you pull permits in ${c.name}?`, a: `Yes. We handle the mechanical permit and schedule the inspection for every installation in ${c.name}. It's included in your quote.` },
    ...faqs.slice(1, 4),
  ];

  return (
    <>
      <PageHero
        eyebrow={`${c.name}, ${c.state}`}
        crumbs={crumbs}
        title={["Heating & cooling", { text: `in ${c.name}.`, className: "italic-accent text-duality" }]}
        lead={c.blurb}
        aside={
          <div className="intro-fade grid grid-cols-2 gap-4" style={{ "--d": "0.5s" } as React.CSSProperties}>
            {[
              { icon: "clock" as const, big: `~${c.responseMins} min`, small: "Typical arrival" },
              { icon: "star" as const, big: `${siteConfig.rating.value}★`, small: "Google rating" },
              { icon: "phone" as const, big: "24/7", small: "Live answer" },
              { icon: "dollar" as const, big: "$0", small: "Trip charge" },
            ].map((s) => (
              <div key={s.small} className="rounded-xl border border-line bg-navy-950/40 p-5 backdrop-blur-md md:p-6">
                <Icon name={s.icon} size={20} className="text-accent" />
                <p className="font-display mt-6 text-[2.1rem] leading-none tracking-[-0.04em]">{s.big}</p>
                <p className="mt-1.5 text-sm text-muted">{s.small}</p>
              </div>
            ))}
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/book" size="lg" magnetic glow>Book in {c.name}</Button>
          <Button href={siteConfig.phone.href} size="lg" variant="outline" iconLeft="phone" icon={null}>{siteConfig.phone.display}</Button>
        </div>
        <TrustLine className="mt-7" />
      </PageHero>

      {/* Services in city */}
      <section className="on-light grain section-y relative bg-paper-100">
        <div className="container-x">
          <SectionHeader eyebrow={`Services in ${c.name}`} title={["Everything your", { text: `${c.name} home needs.`, className: "italic-accent" }]} />
          <RevealGroup as="ul" className="mt-14 grid gap-x-10 border-t hairline md:grid-cols-2 lg:grid-cols-3" stagger={0.04}>
            {services.map((s) => (
              <RevealItem as="li" key={s.slug} className="border-b hairline">
                <Link href={`/services/${s.slug}`} className="group flex items-center gap-4 py-5 transition-colors hover:text-accent">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border hairline text-accent transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-contrast">
                    <Icon name={s.icon} size={19} />
                  </span>
                  <span className="flex-1">
                    <span className="font-display block text-[1.3rem] leading-tight tracking-[-0.02em]">{s.name} in {c.name}</span>
                    <span className="text-sm text-muted">From {s.pricing.from}</span>
                  </span>
                  <Icon name="arrowUpRight" size={17} className="text-muted transition-transform duration-500 ease-house group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Local review + neighborhoods */}
      <section className="on-dark grain section-y relative overflow-hidden bg-navy-950">
        <div aria-hidden="true" className="grain-under absolute inset-0" style={{ background: "radial-gradient(50% 70% at 100% 50%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 70%)" }} />
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <figure>
              <Stars size={20} />
              <blockquote className="font-display mt-7 text-[clamp(1.7rem,3.2vw,2.7rem)] leading-[1.12] tracking-[-0.03em]">“{review.quote}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="font-display flex h-12 w-12 items-center justify-center rounded-full bg-accent text-[1.15rem] text-accent-contrast" aria-hidden="true">{review.name[0]}</span>
                <span className="leading-tight">
                  <span className="block font-semibold">{review.name}</span>
                  <span className="mt-0.5 block text-sm text-muted">{review.city} · {review.service}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.15}>
            <h2 className="eyebrow text-accent" style={{ fontFamily: "var(--font-sans)", lineHeight: 1.4 }}>Neighborhoods we're in every week</h2>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {c.neighborhoods.map((n) => (
                <li key={n} className="rounded-full border border-line px-4 py-2 text-[0.95rem]">{n}</li>
              ))}
            </ul>
            <h2 className="eyebrow mt-10 text-accent" style={{ fontFamily: "var(--font-sans)", lineHeight: 1.4 }}>ZIP codes served</h2>
            <p className="mt-4 text-[1.05rem] tabular-nums leading-relaxed text-muted">{c.zips.join(" · ")}</p>
            <p className="mt-10 flex items-start gap-3 rounded-lg border border-line p-5 text-[0.96rem] leading-relaxed text-muted">
              <Icon name="pin" size={19} className="mt-0.5 shrink-0 text-accent" />
              <span>
                Dispatched from our shop at {siteConfig.address.street}, {siteConfig.address.city}. {siteConfig.license}.
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="on-light grain section-y relative bg-paper-50">
        <div className="container-x">
          <SectionHeader eyebrow="Nearby" title={[`${c.name} and`, { text: "the cities around it.", className: "italic-accent" }]} />
          <Reveal className="mt-14" y={40}>
            <ServiceAreaMap activeSlug={c.slug} />
          </Reveal>
        </div>
      </section>

      <FaqSection items={cityFaqs} eyebrow={`${c.name} FAQ`} tone="light" />
      <FinalCta title={[`Comfort in ${c.name},`, { text: "guaranteed.", className: "italic-accent text-duality" }]} />
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `HVAC service in ${c.name}, ${c.state}`,
            serviceType: "Heating and air conditioning",
            provider: { "@id": `${siteConfig.url}/#business` },
            areaServed: { "@type": "City", name: `${c.name}, ${c.state}` },
            url: `${siteConfig.url}/service-areas/${c.slug}`,
          },
        ]}
      />
    </>
  );
}
