import Image from "next/image";
import Link from "next/link";
import { posts, formatDate } from "@/content/posts";
import { images } from "@/content/images";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { Icon } from "@/components/ui/Icon";
import { MaskImage } from "@/components/motion/MaskImage";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Resources | Homeowner Guides to Heating & Cooling",
  description: "Plain-English advice from working technicians: repair or replace, lowering energy bills, heat pumps in cold climates, indoor air quality and more.",
  path: "/blog",
});

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const [lead, ...rest] = sorted;

  return (
    <>
      <PageHero
        eyebrow="Resources"
        crumbs={[{ name: "Resources", path: "/blog" }]}
        title={["Straight talk", { text: "from the truck.", className: "italic-accent text-duality" }]}
        lead="Guides written by our own technicians. No jargon and no sales pitch. Just what we'd tell a neighbor over the fence."
      />

      <section className="on-light grain section-y relative bg-paper-100">
        <div className="container-x">
          {/* Featured */}
          <Reveal>
            <Link href={`/blog/${lead.slug}`} className="group grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
              <MaskImage src={images[lead.image].src} alt={images[lead.image].alt} className="aspect-[16/10] w-full" sizes="(min-width: 1024px) 58vw, 100vw" priority />
              <div>
                <p className="flex items-center gap-3 text-sm text-muted">
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-contrast">{lead.category}</span>
                  {formatDate(lead.date)} · {lead.readMins} min read
                </p>
                <h2 className="display-lg mt-6 transition-colors duration-300 group-hover:text-accent">{lead.title}</h2>
                <p className="lead mt-5">{lead.excerpt}</p>
                <span className="mt-7 inline-flex items-center gap-2 font-semibold">
                  Read the guide
                  <Icon name="arrowRight" size={17} className="transition-transform duration-500 ease-house group-hover:translate-x-1.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          <RevealGroup className="mt-20 grid gap-x-6 gap-y-14 border-t hairline pt-16 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <RevealItem as="article" key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group block">
                  <div className="photo-tint relative aspect-[16/10] overflow-hidden rounded-lg bg-navy-800">
                    <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 15% 10%, color-mix(in srgb, var(--ice-500) 30%, transparent), transparent 55%), radial-gradient(120% 90% at 90% 95%, color-mix(in srgb, var(--ember-500) 34%, transparent), transparent 55%)" }} />
                    <Image src={images[p.image].src} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="photo-grade object-cover transition-transform duration-[1200ms] ease-house group-hover:scale-[1.06]" />
                  </div>
                  <p className="mt-5 flex items-center gap-3 text-xs text-muted">
                    <span className="font-semibold uppercase tracking-[0.14em] text-accent">{p.category}</span>
                    {formatDate(p.date)} · {p.readMins} min
                  </p>
                  <h2 className="display-sm mt-3 transition-colors duration-300 group-hover:text-accent">{p.title}</h2>
                  <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">{p.excerpt}</p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <FinalCta title={["Rather just", { text: "ask a tech?", className: "italic-accent text-duality" }]} body="Call any time. If we can answer it over the phone for free, we will." />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Resources", path: "/blog" }])} />
    </>
  );
}
