import Link from "next/link";
import type { ReactNode } from "react";
import { RiseTitle } from "@/components/motion/RiseTitle";
import { MaskImage } from "@/components/motion/MaskImage";
import { Icon } from "@/components/ui/Icon";
import { images, type ImageKey } from "@/content/images";
import { cn } from "@/lib/utils";

type Line = string | { text: string; className?: string };
export type Crumb = { name: string; path: string };

const glows = {
  both: "radial-gradient(60% 80% at 0% 100%, color-mix(in srgb, var(--ice-500) 26%, transparent), transparent 65%), radial-gradient(60% 80% at 100% 0%, color-mix(in srgb, var(--ember-500) 30%, transparent), transparent 65%)",
  cool: "radial-gradient(70% 90% at 100% 0%, color-mix(in srgb, var(--ice-500) 32%, transparent), transparent 65%), radial-gradient(50% 60% at 0% 100%, color-mix(in srgb, var(--ice-600) 22%, transparent), transparent 70%)",
  warm: "radial-gradient(70% 90% at 100% 0%, color-mix(in srgb, var(--ember-500) 34%, transparent), transparent 65%), radial-gradient(50% 60% at 0% 100%, color-mix(in srgb, var(--ember-700) 26%, transparent), transparent 70%)",
};

/** The dark hero used on every inner page. Optional photo on the right. */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  image,
  mode = "both",
  children,
  aside,
  size = "xl",
}: {
  eyebrow?: string;
  title: Line[];
  lead?: ReactNode;
  crumbs?: Crumb[];
  image?: ImageKey;
  mode?: keyof typeof glows;
  children?: ReactNode;
  /** Replaces the image column with custom content. */
  aside?: ReactNode;
  size?: "xl" | "lg";
}) {
  const split = Boolean(image || aside);
  return (
    <section className="on-dark grain relative overflow-hidden bg-navy-950 pb-16 pt-[9.5rem] md:pb-24 lg:pt-[12.5rem]">
      <div aria-hidden="true" className="grain-under absolute inset-0" style={{ background: glows[mode] }} />
      <div className={cn("container-x grid items-end gap-12", split && "lg:grid-cols-[1.15fr_0.85fr] lg:gap-16")}>
        <div>
          {crumbs && (
            <nav aria-label="Breadcrumb" className="intro-fade mb-8" style={{ "--d": "0s" } as React.CSSProperties}>
              <ol className="flex flex-wrap items-center gap-2 text-[0.82rem] text-muted">
                <li><Link href="/" className="link-underline hover:text-fg">Home</Link></li>
                {crumbs.map((c, i) => (
                  <li key={c.path} className="flex items-center gap-2">
                    <Icon name="chevronRight" size={11} strokeWidth={2} />
                    {i === crumbs.length - 1 ? (
                      <span aria-current="page" className="text-fg">{c.name}</span>
                    ) : (
                      <Link href={c.path} className="link-underline hover:text-fg">{c.name}</Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {eyebrow && (
            <p className="intro-fade eyebrow mb-6 flex items-center gap-3 text-accent" style={{ "--d": "0.05s" } as React.CSSProperties}>
              <span aria-hidden="true" className="h-px w-8 bg-current" />
              {eyebrow}
            </p>
          )}
          <RiseTitle className={size === "xl" ? "display-xl" : "display-lg"} lines={title} />
          {lead && (
            <p className="intro-fade lead mt-8 max-w-2xl" style={{ "--d": "0.45s" } as React.CSSProperties}>
              {lead}
            </p>
          )}
          {children && (
            <div className="intro-fade mt-9" style={{ "--d": "0.6s" } as React.CSSProperties}>
              {children}
            </div>
          )}
        </div>
        {aside}
        {image && !aside && (
          <div className="intro-fade" style={{ "--d": "0.35s" } as React.CSSProperties}>
            <MaskImage src={images[image].src} alt={images[image].alt} priority className="aspect-[4/3] w-full lg:aspect-[5/6]" sizes="(min-width: 1024px) 40vw, 100vw" parallax={6} />
          </div>
        )}
      </div>
    </section>
  );
}
