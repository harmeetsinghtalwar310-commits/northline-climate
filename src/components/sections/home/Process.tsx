"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processSteps } from "@/content/site-content";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import { useIsoLayoutEffect } from "@/lib/hooks";

gsap.registerPlugin(ScrollTrigger);

/**
 * The 4-step process. On desktop the section pins and the steps travel
 * sideways as you scroll, with a progress line filling beneath them.
 * On phones (and with reduced motion) it is a simple vertical timeline.
 */
export function Process() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = section.current!;
      const t = track.current!;
      const distance = () => Math.max(0, t.scrollWidth - el.clientWidth);
      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
      // Each card lifts in as it enters from the right.
      gsap.utils.toArray<HTMLElement>("[data-step]", t).forEach((card) => {
        gsap.from(card.querySelector("[data-step-inner]"), {
          y: 70,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 96%", end: "left 55%", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} id="process" className="on-dark grain relative overflow-hidden bg-navy-900 max-lg:py-[var(--space-section)] lg:h-screen">
      <div aria-hidden="true" className="grain-under absolute inset-0" style={{ background: "radial-gradient(50% 60% at 0% 0%, color-mix(in srgb, var(--ice-500) 12%, transparent), transparent 70%), radial-gradient(50% 60% at 100% 100%, color-mix(in srgb, var(--ember-500) 14%, transparent), transparent 70%)" }} />

      <div ref={track} className="flex h-full flex-col gap-12 will-change-transform lg:w-max lg:flex-row lg:items-center lg:gap-0">
        {/* Intro panel */}
        <div className="container-x shrink-0 lg:w-[46vw] lg:max-w-none lg:pl-[var(--space-gutter)] lg:pr-16">
          <Eyebrow className="mb-6">How it works</Eyebrow>
          <SplitText as="h2" className="display-xl" lines={["Four steps.", { text: "Zero surprises.", className: "italic-accent" }]} />
          <p className="lead mt-7 max-w-md">From the first ring to the final handshake, you always know what happens next and what it costs.</p>
          <div className="mt-9 hidden items-center gap-3 text-sm font-semibold text-muted lg:flex">
            Keep scrolling <Icon name="arrowRight" size={16} className="text-accent" />
          </div>
        </div>

        <ol className="container-x flex flex-col gap-5 lg:w-auto lg:max-w-none lg:flex-row lg:gap-6 lg:px-0 lg:pr-[var(--space-gutter)]">
          {processSteps.map((s, i) => (
            <li key={s.title} data-step className="lg:w-[34vw] lg:max-w-[520px] lg:shrink-0">
              <div data-step-inner className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-navy-950/50 p-7 backdrop-blur-sm transition-colors duration-500 hover:border-accent/60 lg:min-h-[440px] lg:p-10">
                <span aria-hidden="true" className="font-display pointer-events-none absolute -right-3 -top-8 text-[11rem] leading-none tracking-[-0.06em] text-fg/[0.05] transition-colors duration-500 group-hover:text-accent/20 lg:text-[15rem]">
                  {i + 1}
                </span>
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-contrast">
                    <Icon name={s.icon} size={24} />
                  </span>
                  <span className="eyebrow text-muted">Step {String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="display-md mt-10 lg:mt-auto lg:pt-16">{s.title}</h3>
                <p className="mt-4 max-w-sm text-[1.02rem] leading-relaxed text-muted">{s.body}</p>
                <p className="mt-7 flex items-center gap-2 border-t border-line pt-5 text-sm font-semibold text-accent">
                  <Icon name="check" size={15} strokeWidth={2.4} />
                  {s.detail}
                </p>
              </div>
            </li>
          ))}
          <li className="mt-6 flex shrink-0 items-center lg:mt-0 lg:w-[26vw] lg:justify-center">
            <div>
              <p className="font-display text-[2rem] leading-tight tracking-[-0.03em]">Ready when you are.</p>
              <Button href="/book" size="lg" magnetic className="mt-6">
                Book Service
              </Button>
            </div>
          </li>
        </ol>
      </div>

      {/* Progress */}
      <div className="absolute inset-x-[var(--space-gutter)] bottom-10 hidden h-px bg-line lg:block">
        <div ref={bar} className="h-full origin-left scale-x-0" style={{ background: "linear-gradient(90deg, var(--ice-500), var(--pearl), var(--ember-500))" }} />
      </div>
    </section>
  );
}
