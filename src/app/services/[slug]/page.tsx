import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/siteConfig";
import { services, getService } from "@/content/services";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button, TextLink } from "@/components/ui/Button";
import { EstimateButton } from "@/components/ui/EstimateButton";
import { TrustLine } from "@/components/ui/TrustLine";
import { Icon } from "@/components/ui/Icon";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta, serviceSchema } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}`, hasOwnImage: true });
}

const modeLabel = { cool: "Cooling", warm: "Heating", both: "Heating & cooling" } as const;

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const idx = services.findIndex((x) => x.slug === s.slug);
  const related = [1, 2, 3].map((n) => services[(idx + n) % services.length]);
  const crumbs = [
    { name: "Services", path: "/services" },
    { name: s.name, path: `/services/${s.slug}` },
  ];
  const lastLine = s.headline.length - 1;

  return (
    <>
      <PageHero
        eyebrow={`${modeLabel[s.mode]} · ${siteConfig.region.short} metro`}
        crumbs={crumbs}
        mode={s.mode === "both" ? "both" : s.mode}
        image={s.image}
        title={s.headline.map((line, i) => (i === lastLine ? { text: line, className: "italic-accent text-duality" } : line))}
        lead={s.intro}
      >
        <div className="flex flex-wrap gap-3">
          <Button href={`/book?service=${s.slug}`} size="lg" magnetic glow>
            Book {s.short}
          </Button>
          <Button href={siteConfig.phone.href} size="lg" variant="outline" iconLeft="phone" icon={null}>
            {siteConfig.phone.display}
          </Button>
        </div>
        <TrustLine className="mt-7" />
      </PageHero>

      {/* Benefits */}
      <section className="on-light grain section-y relative bg-paper-100">
        <div className="container-x">
          <SectionHeader
            eyebrow={`Why ${siteConfig.shortName}`}
            title={[`${s.name},`, { text: "the way it should be.", className: "italic-accent" }]}
          />
          <RevealGroup className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-20">
            {s.benefits.map((b, i) => (
              <RevealItem key={b.title}>
                <SpotlightCard className="h-full rounded-xl bg-white p-8 ring-1 ring-[var(--line)] transition-shadow duration-500 hover:shadow-[0_30px_70px_-40px_rgb(10_18_36/0.4)] md:p-10">
                  <div className="relative flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-contrast">
                      <Icon name="check" size={20} strokeWidth={2.2} />
                    </span>
                    <span className="font-display text-[3.2rem] leading-none tracking-[-0.05em] text-fg/10">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="display-sm relative mt-8">{b.title}</h3>
                  <p className="relative mt-3 max-w-md text-[1.02rem] leading-relaxed text-muted">{b.body}</p>
                </SpotlightCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Signs you need it */}
      <section className="on-dark grain section-y relative overflow-hidden bg-navy-950">
        <div aria-hidden="true" className="grain-under absolute inset-0" style={{ background: "radial-gradient(50% 70% at 0% 50%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 70%)" }} />
        <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeader
              eyebrow="Know the signs"
              title={["Signs it's", { text: "time to call.", className: "italic-accent" }]}
              lead="Catching a problem early is almost always cheaper. If any of these sound familiar, it's worth a look."
            />
            <Reveal delay={0.2} className="mt-9">
              <Button href={`/book?service=${s.slug}`} size="lg" magnetic>
                Have us take a look
              </Button>
            </Reveal>
          </div>
          <RevealGroup as="ol" className="border-t border-line" stagger={0.07}>
            {s.signs.map((sign, i) => (
              <RevealItem as="li" key={sign} className="group flex items-center gap-6 border-b border-line py-6 md:py-7">
                <span className="font-display w-12 shrink-0 text-[2rem] leading-none tracking-[-0.04em] text-accent/70 transition-colors group-hover:text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-[1.3rem] leading-snug tracking-[-0.02em] md:text-[1.6rem]">{sign}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Pricing guidance */}
      <section className="on-light grain section-y relative bg-paper-100">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeader
              eyebrow="Pricing guidance"
              title={["Honest numbers,", { text: "before we arrive.", className: "italic-accent" }]}
              lead="Every home is different, so your exact price comes after a proper look. But you deserve a real range up front."
            />
            <Reveal delay={0.15} className="mt-10">
              <h3 className="eyebrow mb-5 text-muted" style={{ fontFamily: "var(--font-sans)" }}>What moves the price</h3>
              <ul className="space-y-3.5">
                {s.pricing.factors.map((f) => (
                  <li key={f} className="flex items-start gap-3.5 text-[1.02rem]">
                    <span className="mt-[0.6em] h-px w-5 shrink-0 bg-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal y={40}>
            <div className="on-dark grain relative overflow-hidden rounded-xl bg-navy-900 p-8 md:p-12">
              <div aria-hidden="true" className="grain-under absolute inset-0" style={{ background: "radial-gradient(80% 80% at 100% 0%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 65%)" }} />
              <p className="eyebrow text-muted">Typical range in {siteConfig.region.short}</p>
              <p className="font-display mt-4 text-[clamp(2.3rem,5vw,4rem)] leading-[0.95] tracking-[-0.04em]">{s.pricing.range}</p>
              <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-muted">{s.pricing.note}</p>
              <div className="mt-8 flex items-center gap-4 rounded-lg border border-line p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-contrast">
                  <Icon name="dollar" size={21} />
                </span>
                <p className="text-sm leading-snug">
                  <strong className="font-semibold">Starting from {s.pricing.from}.</strong>{" "}
                  <span className="text-muted">You approve the exact price before any work begins.</span>
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <EstimateButton variant="primary">Get my price range</EstimateButton>
                <TextLink href="/financing">Financing options</TextLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection items={s.faqs} eyebrow={`${s.name} FAQ`} title={["Questions we", { text: "hear every week.", className: "italic-accent" }]} />

      {/* Related */}
      <section className="on-light grain relative bg-paper-100 pb-[var(--space-section)] pt-4">
        <div className="container-x">
          <div className="flex items-end justify-between gap-6 border-t hairline pt-14">
            <h2 className="display-md">More ways we help</h2>
            <TextLink href="/services">All services</TextLink>
          </div>
          <RevealGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <RevealItem key={r.slug}>
                <ServiceCard service={r} />
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="mt-10 text-sm text-muted">
            {s.name} available in{" "}
            {siteConfig.cities.slice(0, 6).map((c, i) => (
              <span key={c.slug}>
                <Link href={`/service-areas/${c.slug}`} className="font-semibold text-fg underline decoration-[var(--line)] underline-offset-4 hover:decoration-current">{c.name}</Link>
                {i < 5 ? ", " : " "}
              </span>
            ))}
            and <Link href="/service-areas" className="font-semibold text-fg underline decoration-[var(--line)] underline-offset-4 hover:decoration-current">across the metro</Link>.
          </p>
        </div>
      </section>

      <FinalCta />
      <JsonLd data={[serviceSchema(s), breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs])]} />
    </>
  );
}
