import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { siteConfig } from "@/siteConfig";
import { posts, getPost, formatDate, type Block } from "@/content/posts";
import { images } from "@/content/images";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { Button } from "@/components/ui/Button";
import { EstimateButton } from "@/components/ui/EstimateButton";
import { Icon } from "@/components/ui/Icon";
import { MaskImage } from "@/components/motion/MaskImage";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleSchema, breadcrumbSchema, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    ...pageMeta({ title: p.title, description: p.excerpt, path: `/blog/${p.slug}`, hasOwnImage: true }),
    openGraph: { type: "article", title: p.title, description: p.excerpt, publishedTime: p.date, authors: [p.author] },
  };
}

/** Renders **bold** inside article text. */
function rich(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>,
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "ul":
      return <ul>{block.items.map((it) => <li key={it}>{rich(it)}</li>)}</ul>;
    case "quote":
      return <blockquote>{block.text}</blockquote>;
    default:
      return <p>{rich(block.text)}</p>;
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const crumbs = [
    { name: "Resources", path: "/blog" },
    { name: post.category, path: `/blog/${post.slug}` },
  ];

  return (
    <>
      <PageHero eyebrow={`${post.category} · ${post.readMins} min read`} crumbs={crumbs} title={[post.title]} size="lg" lead={post.excerpt}>
        <p className="flex items-center gap-3 text-sm text-muted">
          <span className="font-display flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-contrast" aria-hidden="true">{post.author[0]}</span>
          <span>
            By <strong className="font-semibold text-fg">{post.author}</strong>, {siteConfig.shortName} · <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
        </p>
      </PageHero>

      <article className="on-light grain relative bg-paper-50 pb-[var(--space-section)]">
        <div className="container-x">
          <MaskImage src={images[post.image].src} alt={images[post.image].alt} priority className="-mt-10 aspect-[16/8] w-full shadow-[0_40px_100px_-40px_rgb(5_9_20/0.5)] md:-mt-14" sizes="100vw" />
          <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20">
            <div className="prose-article max-w-[68ch]">
              {post.body.map((b, i) => (
                <BlockView key={i} block={b} />
              ))}
            </div>
            <aside className="lg:sticky lg:top-32 lg:self-start">
              <div className="on-dark grain relative overflow-hidden rounded-xl bg-navy-900 p-7">
                <div aria-hidden="true" className="grain-under absolute inset-0" style={{ background: "radial-gradient(90% 70% at 100% 0%, color-mix(in srgb, var(--accent) 24%, transparent), transparent 65%)" }} />
                <p className="eyebrow text-accent">Need a hand?</p>
                <p className="font-display mt-4 text-[1.7rem] leading-[1.1] tracking-[-0.03em]">A certified tech can be there today.</p>
                <div className="mt-7 flex flex-col gap-3">
                  <Button href="/book" className="w-full">Book Service</Button>
                  <EstimateButton className="w-full" />
                </div>
                <a href={siteConfig.phone.href} className="mt-6 flex items-center gap-3 border-t border-line pt-5 text-sm font-semibold">
                  <Icon name="phone" size={16} className="text-accent" /> {siteConfig.phone.display}
                </a>
              </div>
            </aside>
          </div>

          <div className="mt-24 border-t hairline pt-12">
            <h2 className="display-md">Keep reading</h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {more.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="group block h-full rounded-xl bg-white p-7 ring-1 ring-[var(--line)] transition-all duration-500 ease-house hover:-translate-y-1.5 hover:shadow-[0_40px_80px_-40px_rgb(10_18_36/0.4)]">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{p.category}</p>
                    <h3 className="display-sm mt-4 transition-colors group-hover:text-accent">{p.title}</h3>
                    <p className="mt-6 flex items-center gap-2 text-sm font-semibold">
                      Read <Icon name="arrowRight" size={15} className="transition-transform duration-500 ease-house group-hover:translate-x-1" />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <FinalCta />
      <JsonLd data={[articleSchema(post), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Resources", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }])]} />
    </>
  );
}
