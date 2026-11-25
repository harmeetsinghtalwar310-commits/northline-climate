"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue } from "framer-motion";
import { siteConfig } from "@/siteConfig";
import { testimonials } from "@/content/site-content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stars } from "@/components/ui/Stars";
import { Icon } from "@/components/ui/Icon";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { EASE_OUT } from "@/design-tokens";
import { clamp, cn } from "@/lib/utils";

export function TestimonialCarousel() {
  const items = testimonials.slice(0, 8);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const [index, setIndex] = useState(0);
  const [bounds, setBounds] = useState({ step: 0, max: 0 });

  useEffect(() => {
    const measure = () => {
      const t = track.current;
      const v = viewport.current;
      if (!t || !v) return;
      const first = t.children[0] as HTMLElement | undefined;
      const gap = parseFloat(getComputedStyle(t).columnGap || "0");
      setBounds({ step: (first?.offsetWidth ?? 0) + gap, max: Math.max(0, t.scrollWidth - v.clientWidth) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (viewport.current) ro.observe(viewport.current);
    return () => ro.disconnect();
  }, []);

  const lastIndex = bounds.step ? Math.ceil(bounds.max / bounds.step) : items.length - 1;

  const go = (i: number) => {
    const next = clamp(i, 0, lastIndex);
    setIndex(next);
    animate(x, -Math.min(next * bounds.step, bounds.max), { duration: 0.9, ease: EASE_OUT });
  };

  return (
    <section className="on-dark grain section-y relative overflow-hidden bg-navy-950">
      <div aria-hidden="true" className="grain-under absolute inset-0" style={{ background: "radial-gradient(45% 55% at 100% 0%, color-mix(in srgb, var(--accent) 13%, transparent), transparent 70%)" }} />
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Reviews"
            title={["Neighbors talk.", { text: "We're glad they do.", className: "italic-accent" }]}
          />
          <Reveal delay={0.15} className="flex items-center gap-8">
            <div>
              <p className="font-display text-[4rem] leading-none tracking-[-0.05em]">{siteConfig.rating.value}</p>
              <Stars className="mt-2" size={15} />
              <p className="mt-1.5 text-xs text-muted">{siteConfig.rating.count.toLocaleString("en-US")} Google reviews</p>
            </div>
            <div className="flex gap-2">
              <ArrowBtn dir="prev" disabled={index === 0} onClick={() => go(index - 1)} />
              <ArrowBtn dir="next" disabled={index >= lastIndex} onClick={() => go(index + 1)} />
            </div>
          </Reveal>
        </div>
      </div>

      <div ref={viewport} className="container-x mt-14 lg:mt-16" role="region" aria-roledescription="carousel" aria-label="Customer reviews">
        <motion.ul
          ref={track}
          className="flex w-max cursor-grab gap-5 active:cursor-grabbing lg:gap-6"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -bounds.max, right: 0 }}
          dragElastic={0.08}
          data-cursor="Drag"
          onDragEnd={(_, info) => {
            const projected = x.get() + info.velocity.x * 0.18;
            go(Math.round(-projected / (bounds.step || 1)));
          }}
        >
          {items.map((t, i) => (
            <li key={t.name} className="w-[84vw] max-w-[540px] shrink-0 sm:w-[60vw] lg:w-[36vw]" aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`}>
              <figure className={cn("flex h-full flex-col rounded-xl border border-line p-7 transition-colors duration-500 lg:p-10", i === index ? "bg-surface" : "bg-transparent")}>
                <div className="flex items-center justify-between">
                  <Stars rating={t.rating} />
                  <Icon name="quote" size={34} className="text-accent/60" strokeWidth={1.2} />
                </div>
                <p className="font-display mt-8 text-[1.7rem] leading-[1.12] tracking-[-0.025em] lg:text-[2.1rem]">“{t.highlight}”</p>
                <blockquote className="mt-5 text-[1rem] leading-relaxed text-muted">{t.quote}</blockquote>
                <figcaption className="mt-auto flex items-center gap-4 border-t border-line pt-6" style={{ marginTop: "auto", paddingTop: "1.5rem" }}>
                  <span className="font-display flex h-12 w-12 items-center justify-center rounded-full text-[1.15rem] text-navy-950" style={{ background: i % 2 ? "var(--ice-400)" : "var(--ember-400)" }} aria-hidden="true">
                    {t.name[0]}
                  </span>
                  <span className="leading-tight">
                    <span className="block font-semibold">{t.name}</span>
                    <span className="mt-0.5 block text-sm text-muted">{t.city} · {t.service}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </motion.ul>

        <div className="mt-10 flex items-center justify-between gap-8">
          <div className="h-px flex-1 bg-line">
            <motion.div className="h-full origin-left bg-accent" animate={{ scaleX: (index + 1) / (lastIndex + 1) }} transition={{ duration: 0.8, ease: EASE_OUT }} />
          </div>
          <TextLink href="/reviews">Read all reviews</TextLink>
        </div>
      </div>
    </section>
  );
}

function ArrowBtn({ dir, onClick, disabled }: { dir: "prev" | "next"; onClick: () => void; disabled: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous review" : "Next review"}
      className="flex h-14 w-14 items-center justify-center rounded-full border border-line transition-all duration-300 ease-house hover:border-accent hover:bg-accent hover:text-accent-contrast disabled:pointer-events-none disabled:opacity-30"
    >
      <Icon name={dir === "prev" ? "chevronLeft" : "chevronRight"} size={20} />
    </button>
  );
}
