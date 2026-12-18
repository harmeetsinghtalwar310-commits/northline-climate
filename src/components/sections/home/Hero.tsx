"use client";

import { useCallback, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/siteConfig";
import { RiseTitle } from "@/components/motion/RiseTitle";
import { Button } from "@/components/ui/Button";
import { EstimateButton } from "@/components/ui/EstimateButton";
import { Stars } from "@/components/ui/Stars";
import { TrustLine } from "@/components/ui/TrustLine";
import { Icon } from "@/components/ui/Icon";
import { HeroBackdrop, type Steer } from "./HeroBackdrop";
import { HeroScene } from "./HeroScene";
import { useIsoLayoutEffect } from "@/lib/hooks";
import type { FanScene } from "@/components/three/fanScene";

gsap.registerPlugin(ScrollTrigger);

const OUT_MIN = -8;
const OUT_MAX = 104;

export function Hero() {
  const outside = useRef<HTMLSpanElement>(null);
  const marker = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const last = useRef<number | null>(null);
  const section = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const scene = useRef<FanScene | null>(null);
  const fanSlot = useRef<HTMLDivElement>(null);
  const steer = useRef<Steer | null>(null);
  const track = useRef<HTMLDivElement>(null);

  // Drag the readout's slider to change the weather (mainly for touch screens).
  const steerFrom = (clientX: number) => {
    const r = track.current?.getBoundingClientRect();
    if (r) steer.current?.set((clientX - r.left) / r.width);
  };

  // Called every frame by the backdrop. Writes straight to the DOM.
  const onWarmth = useCallback((w: number) => {
    scene.current?.setWarmth(w);
    const deg = Math.round(OUT_MIN + (OUT_MAX - OUT_MIN) * w);
    if (marker.current) marker.current.style.left = `${w * 100}%`;
    if (deg === last.current) return;
    last.current = deg;
    track.current?.setAttribute("aria-valuenow", String(deg));
    track.current?.setAttribute("aria-valuetext", `${deg} degrees outside`);
    if (outside.current) outside.current.textContent = `${deg}°`;
    if (word.current) {
      word.current.textContent =
        deg < 20 ? "Bitter cold" : deg < 45 ? "Cold" : deg < 68 ? "Cool" : deg < 80 ? "Mild" : deg < 93 ? "Hot" : "Heat wave";
    }
  }, []);

  // Scroll choreography. Desktop: the hero holds while the headline lifts
  // away and the camera flies into the fan, then releases. Phones: the same
  // story, lighter, without pinning.
  useIsoLayoutEffect(() => {
    const el = section.current;
    const body = content.current;
    if (!el || !body) return;
    const mm = gsap.matchMedia(el);
    const lines = () => gsap.utils.toArray<HTMLElement>(".rise-line", el);

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "+=75%",
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          onUpdate: (self) => scene.current?.setScroll(self.progress),
        },
      });
      lines().forEach((line, i) => tl.to(line, { yPercent: -60 - i * 45, opacity: 0, filter: "blur(6px)", duration: 0.55 }, i * 0.05));
      tl.to("[data-hero-eyebrow]", { y: -40, opacity: 0, duration: 0.3 }, 0);
      tl.to("[data-hero-sub]", { y: -60, opacity: 0, duration: 0.45 }, 0);
      tl.to("[data-hero-foot]", { y: 30, opacity: 0, duration: 0.35 }, 0);
      tl.to("[data-hero-veil]", { opacity: 0.85, duration: 0.3 }, 0.75);
      return () => scene.current?.setScroll(0);
    });

    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
          onUpdate: (self) => scene.current?.setScroll(self.progress * 0.55),
        },
      }).to(lines(), { opacity: 0.3, stagger: 0.05 }, 0);
      return () => scene.current?.setScroll(0);
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={section} className="on-dark relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-navy-950 pb-8 pt-[clamp(6.5rem,14svh,8rem)] md:pt-[clamp(8rem,17svh,10.5rem)]">
      <HeroBackdrop onWarmth={onWarmth} steerRef={steer} />
      <HeroScene apiRef={scene} anchorRef={fanSlot} />
      {/* Fades the fly-through out into the next section. */}
      <div data-hero-veil aria-hidden="true" className="pointer-events-none absolute inset-0 bg-navy-950 opacity-0" />

      <div ref={content} className="container-x relative z-10">
        {/* Phones: a stage for the 3D fan above the headline. */}
        <div ref={fanSlot} aria-hidden="true" className="pointer-events-none mx-auto -mb-2 h-[clamp(190px,29svh,280px)] w-full max-w-[360px] md:hidden" />

        <div data-hero-eyebrow>
        <p className="intro-fade eyebrow mb-6 flex items-center gap-3 text-fg/80 md:mb-[clamp(1rem,3svh,2.25rem)]" style={{ "--d": "0.1s" } as React.CSSProperties}>
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-ember-400" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-ember-400" />
          </span>
          Family-owned in {siteConfig.region.short} since {siteConfig.founded}
        </p>
        </div>

        <RiseTitle
          className="display-hero"
          lines={[
            "Perfect Comfort.",
            { text: "Every Season.", className: "italic-accent text-duality" },
            "Guaranteed.",
          ]}
        />

        <div data-hero-sub className="mt-9 grid items-end gap-9 md:mt-[clamp(1.5rem,4.5svh,3.5rem)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="intro-fade" style={{ "--d": "0.55s" } as React.CSSProperties}>
            <p className="lead max-w-xl !text-fg/80">
              Heating and cooling done right the first time. Licensed techs, one upfront price and a real person on the
              phone 24/7, whether it's {siteConfig.region.summer} or {siteConfig.region.winter}.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/book" size="lg" magnetic glow>
                Book Service
              </Button>
              <EstimateButton size="lg" className="backdrop-blur-sm" />
            </div>
          </div>

          {/* Outside vs inside: the promise, made tangible. */}
          <div className="intro-fade lg:justify-self-end" style={{ "--d": "0.75s" } as React.CSSProperties}>
            <div className="w-full rounded-lg border border-line bg-navy-950/40 p-5 backdrop-blur-md lg:w-[420px]">
              <div className="flex items-end justify-between gap-6">
                <div>
                  <p className="eyebrow text-muted">Outside</p>
                  <p className="font-display mt-2 text-[3rem] leading-none tracking-[-0.04em] tabular-nums">
                    <span ref={outside}>48°</span>
                  </p>
                  <p className="mt-1.5 text-sm text-muted">
                    <span ref={word}>Cool</span>
                  </p>
                </div>
                <Icon name="arrowRight" size={22} className="mb-9 shrink-0 text-muted" />
                <div className="text-right">
                  <p className="eyebrow text-muted">Inside</p>
                  <p className="font-display mt-2 text-[3rem] leading-none tracking-[-0.04em]">72°</p>
                  <p className="mt-1.5 text-sm text-muted">Always</p>
                </div>
              </div>
              <div
                ref={track}
                role="slider"
                tabIndex={0}
                aria-label="Outside weather"
                aria-valuemin={OUT_MIN}
                aria-valuemax={OUT_MAX}
                aria-valuenow={48}
                aria-valuetext="48 degrees outside"
                className="group relative mt-6 cursor-grab touch-pan-y py-3 outline-none active:cursor-grabbing max-md:py-4"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  steerFrom(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) steerFrom(e.clientX);
                }}
                onKeyDown={(e) => {
                  const r = track.current?.getBoundingClientRect();
                  const m = marker.current?.getBoundingClientRect();
                  if (!r || !m || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
                  e.preventDefault();
                  const now = (m.left + m.width / 2 - r.left) / r.width;
                  steer.current?.set(now + (e.key === "ArrowRight" ? 0.12 : -0.12));
                }}
              >
                <div className="relative h-[3px] rounded-full max-md:h-[5px]" style={{ background: "linear-gradient(90deg, var(--ice-500), var(--pearl) 50%, var(--ember-500))" }}>
                  <div ref={marker} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: "50%" }}>
                    <span aria-hidden="true" className="absolute inset-0 animate-ping-slow rounded-full bg-paper-50/40 md:hidden" />
                    <span className="relative block h-4 w-4 rounded-full border-[3px] border-navy-950 bg-paper-50 shadow-[0_0_0_1px_rgb(255_255_255/0.5)] transition-transform group-active:scale-125 max-md:h-6 max-md:w-6 group-focus-visible:ring-2 group-focus-visible:ring-accent" />
                  </div>
                </div>
              </div>
              <p className="mt-4 hidden text-xs text-muted md:block">Move your cursor across the screen to change the weather.</p>
              <p className="mt-3 text-xs text-muted md:hidden">Drag the dial to change the weather. Inside stays 72°.</p>
            </div>
          </div>
        </div>

        <div data-hero-foot>
        <div className="intro-fade mt-9 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-line pt-5 md:mt-[clamp(1.5rem,4svh,3rem)]" style={{ "--d": "0.95s" } as React.CSSProperties}>
          <a href={siteConfig.social.google} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-fg/80">
            <Stars />
            <span>
              <strong className="font-semibold text-fg">{siteConfig.rating.value}</strong> from{" "}
              {siteConfig.rating.count.toLocaleString("en-US")} Google reviews
            </span>
          </a>
          <TrustLine className="!text-fg/80" />
          <p className="hidden items-center gap-2 text-sm text-fg/80 xl:flex">
            <Icon name="clock" size={16} className="text-accent" />
            Average arrival today: <strong className="font-semibold text-fg">under {siteConfig.stats.responseMins} minutes</strong>
          </p>
        </div>
        </div>
      </div>
    </section>
  );
}
