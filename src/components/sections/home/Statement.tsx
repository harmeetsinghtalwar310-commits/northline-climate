"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/siteConfig";
import { useIsoLayoutEffect } from "@/lib/hooks";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type Part = { text: string; accent?: boolean };

/**
 * A pinned brand statement. As you scroll, the words light up one by one
 * while a giant 72° drifts and fills behind them, like a room settling to
 * temperature. Phones get the same reveal without the pin; reduced-motion
 * visitors simply see the finished statement.
 */
export function Statement() {
  const section = useRef<HTMLElement>(null);
  const parts: Part[] = [
    { text: "Comfort isn't luck." },
    { text: `It's ${siteConfig.stats.yearsInBusiness} years of on-time arrivals, honest quotes and repairs that stay fixed.` },
    { text: "Whatever the weather does out there," },
    { text: "it's 72° in here.", accent: true },
  ];

  useIsoLayoutEffect(() => {
    const el = section.current;
    if (!el) return;
    const mm = gsap.matchMedia(el);

    const build = (pin: boolean) => {
      const words = gsap.utils.toArray<HTMLElement>("[data-w]", el);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: pin
          ? { trigger: el, start: "top top", end: "+=140%", pin: true, scrub: 0.6, anticipatePin: 1 }
          : { trigger: el, start: "top 75%", end: "bottom 60%", scrub: 0.6 },
      });
      tl.fromTo(words, { opacity: 0.12, y: 14 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.5 }, 0);
      tl.fromTo("[data-big]", { yPercent: 18, scale: 0.92, "--fill": "0%" }, { yPercent: -8, scale: 1, "--fill": "100%", duration: tl.duration() || 1 }, 0);
      tl.fromTo("[data-rule]", { scaleX: 0 }, { scaleX: 1, duration: tl.duration() || 1 }, 0);
    };

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => build(true));
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => build(false));
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} aria-label="Our promise" className="on-dark grain relative flex min-h-[100svh] items-center overflow-hidden bg-navy-950 py-[var(--space-section)]">
      <div aria-hidden="true" className="grain-under absolute inset-0" style={{ background: "radial-gradient(60% 70% at 85% 50%, color-mix(in srgb, var(--ember-500) 10%, transparent), transparent 70%), radial-gradient(50% 60% at 10% 30%, color-mix(in srgb, var(--ice-500) 10%, transparent), transparent 70%)" }} />

      {/* Giant temperature that fills from cool to warm as you read. */}
      <div
        data-big
        aria-hidden="true"
        className="statement-big font-display pointer-events-none absolute right-[-4vw] top-1/2 -translate-y-1/2 select-none leading-none tracking-[-0.06em]"
      >
        72°
      </div>

      <div className="container-x relative">
        <p className="eyebrow mb-10 text-muted">Our promise</p>
        <p className="font-display max-w-[17ch] text-[clamp(2.1rem,5.4vw,5.6rem)] leading-[1.02] tracking-[-0.035em]">
          {parts.map((part, pi) => (
            <span key={pi} className={cn(part.accent && "italic-accent")}>
              {part.text.split(" ").map((w, wi) => (
                <span key={wi} data-w className={cn("statement-word inline-block whitespace-pre", part.accent && "text-duality")}>
                  {w}{" "}
                </span>
              ))}
            </span>
          ))}
        </p>
        <div className="mt-14 h-px w-full max-w-xl bg-line">
          <div data-rule className="h-full origin-left" style={{ background: "linear-gradient(90deg, var(--ice-500), var(--pearl), var(--ember-500))" }} />
        </div>
        <p className="mt-5 text-sm text-muted">{siteConfig.name} · Licensed, insured and family-owned since {siteConfig.founded}</p>
      </div>
    </section>
  );
}
