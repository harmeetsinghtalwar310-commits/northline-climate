import { siteConfig } from "@/siteConfig";
import { certifications, partners, timeline, values } from "@/content/site-content";
import { images } from "@/content/images";
import { PageHero } from "@/components/sections/PageHero";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Icon } from "@/components/ui/Icon";
import { MaskImage } from "@/components/motion/MaskImage";
import { Parallax } from "@/components/motion/Parallax";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: `About Us | Family-Owned Since ${siteConfig.founded}`,
  description: `Meet the family and the technicians behind ${siteConfig.name}. Licensed, NATE-certified and serving ${siteConfig.region.name} since ${siteConfig.founded}.`,
  path: "/about",
});

export default function AboutPage() {
  const { stats } = siteConfig;
  return (
    <>
      <PageHero
        eyebrow={`Family-owned since ${siteConfig.founded}`}
        crumbs={[{ name: "About", path: "/about" }]}
        title={["One van.", "One rule.", { text: `${stats.yearsInBusiness} years later.`, className: "italic-accent text-duality" }]}
        lead="Never sell a customer something you wouldn't sell your own mother. Everything else about how we work comes from that."
        image="team3"
      />

      {/* Founder story */}
      <section className="on-light grain section-y relative overflow-hidden bg-paper-100">
        <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div className="relative min-h-[420px] lg:min-h-[640px]">
            <MaskImage src={images.team1.src} alt={images.team1.alt} className="absolute inset-0 h-full w-[86%]" sizes="(min-width: 1024px) 38vw, 86vw" />
            <Parallax speed={0.2} className="absolute bottom-8 right-0">
              <div className="on-dark rounded-lg bg-navy-900 px-6 py-5 shadow-[0_24px_60px_-20px_rgb(5_9_20/0.6)]">
                <p className="font-display text-[2.6rem] leading-none tracking-[-0.04em]">{siteConfig.founded}</p>
                <p className="mt-1.5 text-xs text-muted">Founded in {siteConfig.address.city}</p>
              </div>
            </Parallax>
          </div>
          <div className="lg:pt-8">
            <SectionHeader eyebrow="Our story" title={["It started with", { text: "a bad day at work.", className: "italic-accent" }]} />
            <Reveal delay={0.1} className="mt-9 space-y-5 text-[1.08rem] leading-[1.75] text-muted">
              <p>
                In 1998 Mike Brennan was a lead tech at a big regional contractor. One afternoon his manager told him to quote an
                elderly customer a new furnace. The old one needed a $40 part.
              </p>
              <p>
                Mike replaced the part, turned in his keys and bought a used van that weekend. He named the company after the
                street he grew up on, and wrote one rule on the dashboard in marker.
              </p>
              <p>
                Today his daughter Sarah runs the business. There are 34 technicians now, a training lab, a fleet of trucks and
                more than {stats.homesServed.toLocaleString("en-US")} homes we've looked after. The rule hasn't changed, and it's still on that dashboard.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <figure className="mt-10 border-l-2 border-accent pl-6">
                <blockquote className="font-display text-[1.6rem] leading-[1.2] tracking-[-0.02em] md:text-[2rem]">
                  “If it's not good enough for my mom's house, it's not good enough for yours.”
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted">Mike Brennan, Founder</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        <div className="container-x mt-20 grid grid-cols-2 gap-x-6 gap-y-10 border-t hairline pt-12 lg:grid-cols-4">
          {[
            { v: stats.yearsInBusiness, s: "", l: "Years in business" },
            { v: stats.techs, s: "", l: "Certified technicians" },
            { v: stats.homesServed, s: "+", l: "Homes served" },
            { v: 80, s: " hrs", l: "Paid training per tech, per year" },
          ].map((f, i) => (
            <Reveal key={f.l} delay={i * 0.07}>
              <div className="flex flex-col-reverse">
                <p className="mt-3 text-[0.92rem] text-muted">{f.l}</p>
                <p className="font-display text-[clamp(2.6rem,5.5vw,4.8rem)] leading-none tracking-[-0.045em]"><CountUp value={f.v} suffix={f.s} /></p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="on-dark grain section-y relative overflow-hidden bg-navy-950">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeader eyebrow="Milestones" title={["Slow, steady", { text: "and local.", className: "italic-accent" }]} lead="We've grown one neighbor's recommendation at a time. No franchise, no private equity, no call center." />
          </div>
          <RevealGroup as="ol" className="relative border-l border-line pl-8 md:pl-12">
            {timeline.map((t) => (
              <RevealItem as="li" key={t.year} className="relative pb-12 last:pb-0">
                <span aria-hidden="true" className="absolute -left-[calc(2rem+5px)] top-3 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-navy-950 md:-left-[calc(3rem+5px)]" />
                <p className="font-display text-duality inline-block text-[clamp(3rem,6vw,5rem)] leading-none tracking-[-0.05em]">{t.year}</p>
                <h3 className="display-sm mt-3">{t.title}</h3>
                <p className="mt-2 max-w-lg text-[1.02rem] leading-relaxed text-muted">{t.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Values */}
      <section className="on-light grain section-y relative bg-paper-50">
        <div className="container-x">
          <SectionHeader eyebrow="What we believe" title={["Four things", { text: "we won't bend on.", className: "italic-accent" }]} />
          <RevealGroup className="mt-14 grid gap-x-12 border-t hairline md:grid-cols-2 lg:mt-20">
            {values.map((v, i) => (
              <RevealItem key={v.title} className="grid grid-cols-[auto_1fr] gap-x-6 border-b hairline py-9">
                <span className="font-display text-[2.4rem] leading-none tracking-[-0.04em] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display-sm">{v.title}</h3>
                  <p className="mt-3 max-w-md text-[1.02rem] leading-relaxed text-muted">{v.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Team */}
      <section className="on-light grain relative bg-paper-50 pb-[var(--space-section)]">
        <div className="container-x">
          <SectionHeader eyebrow="The team" title={["The people", { text: "who show up.", className: "italic-accent" }]} lead="Every one of them is background checked, drug tested and trained in our own lab before they ever knock on your door." />
          <div className="mt-14 lg:mt-20">
            <TeamGrid />
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="on-dark grain section-y relative overflow-hidden bg-navy-900">
        <div className="container-x">
          <SectionHeader eyebrow="Credentials" title={["Certified, licensed", { text: "and insured.", className: "italic-accent" }]} />
          <RevealGroup className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {certifications.map((c) => (
              <RevealItem key={c.name}>
                <div className="group flex h-full flex-col justify-between rounded-xl border border-line p-6 transition-colors duration-500 hover:border-accent md:p-8">
                  <Icon name="award" size={28} className="text-accent" />
                  <div className="mt-12">
                    <p className="font-display text-[1.9rem] leading-none tracking-[-0.03em] md:text-[2.4rem]">{c.name}</p>
                    <p className="mt-2 text-sm text-muted">{c.detail}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="mt-6 text-sm text-muted">{siteConfig.license}. Fully insured with general liability and workers' compensation.</p>
        </div>

        <div className="mt-20 border-y border-line py-8">
          <p className="container-x eyebrow mb-7 text-muted">Factory-authorized for the brands we trust</p>
          <div className="overflow-hidden" style={{ maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)" }}>
            <div className="flex w-max animate-marquee">
              {[0, 1].map((d) => (
                <ul key={d} className="flex items-center" aria-hidden={d === 1}>
                  {partners.map((p) => (
                    <li key={p} className="font-display flex items-center gap-10 whitespace-nowrap px-5 text-[clamp(1.8rem,3.4vw,3rem)] tracking-[-0.03em] text-fg/70">
                      {p}
                      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCta title={["Come meet", { text: "the neighbors.", className: "italic-accent text-duality" }]} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    </>
  );
}
