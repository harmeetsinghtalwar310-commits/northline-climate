"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { images } from "@/content/images";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { clamp } from "@/lib/utils";

const results = [
  { value: 38, suffix: "%", label: "Lower summer cooling bills" },
  { value: 7, suffix: " hrs", label: "From old unit out to cold air on" },
  { value: 10, suffix: " yrs", label: "Parts and labor, fully covered" },
];

export function BeforeAfter() {
  const [pos, setPos] = useState(52);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(clamp(((clientX - r.left) / r.width) * 100, 2, 98));
  };

  return (
    <section className="on-light grain section-y relative bg-paper-50">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="flex flex-col justify-between">
            <SectionHeader
              eyebrow="Before & after"
              title={["Same house.", { text: "Different summer.", className: "italic-accent" }]}
              lead="The Hendersons in Littleton swapped a 19-year-old unit that ran all day for a variable-speed system that barely whispers. Drag to see the change."
            />
            <div className="mt-12 grid grid-cols-3 gap-4 border-t hairline pt-8 lg:mt-16">
              {results.map((r, i) => (
                <Reveal key={r.label} delay={i * 0.08}>
                  <div className="flex flex-col-reverse">
                    <p className="mt-2 text-[0.82rem] leading-snug text-muted">{r.label}</p>
                    <p className="font-display text-[clamp(1.9rem,3.6vw,3.2rem)] leading-none tracking-[-0.04em] text-accent">
                      <CountUp value={r.value} suffix={r.suffix} />
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal y={40}>
            <div
              ref={box}
              data-cursor="Drag"
              className="relative aspect-[4/3] w-full touch-pan-y select-none overflow-hidden rounded-xl bg-navy-800 shadow-[0_40px_100px_-40px_rgb(5_9_20/0.55)]"
              onPointerDown={(e) => {
                dragging.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                move(e.clientX);
              }}
              onPointerMove={(e) => dragging.current && move(e.clientX)}
              onPointerUp={() => (dragging.current = false)}
              onPointerCancel={() => (dragging.current = false)}
            >
              {/* After (base layer) */}
              <Image src={images.after.src} alt={images.after.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="photo-grade object-cover" draggable={false} />
              <span className="on-dark absolute right-4 top-4 rounded-full bg-navy-950/75 px-3.5 py-1.5 text-xs font-semibold text-fg backdrop-blur">
                After · 17 SEER2 variable-speed
              </span>

              {/* Before (clipped) */}
              <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
                <Image src={images.before.src} alt={images.before.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" style={{ filter: "grayscale(0.65) sepia(0.25) contrast(0.92) brightness(0.88)" }} draggable={false} />
                <span className="on-dark absolute left-4 top-4 rounded-full bg-navy-950/75 px-3.5 py-1.5 text-xs font-semibold text-fg backdrop-blur">
                  Before · 19 years old
                </span>
              </div>

              {/* Handle */}
              <div className="pointer-events-none absolute inset-y-0 w-px bg-paper-50" style={{ left: `${pos}%` }}>
                <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper-50 text-navy-950 shadow-[0_8px_30px_rgb(0_0_0/0.4)]">
                  <Icon name="chevronLeft" size={15} strokeWidth={2.2} />
                  <Icon name="chevronRight" size={15} strokeWidth={2.2} />
                </div>
              </div>

              {/* Keyboard and screen reader control */}
              <input
                type="range"
                min={2}
                max={98}
                value={Math.round(pos)}
                onChange={(e) => setPos(Number(e.target.value))}
                aria-label="Reveal before and after photos"
                className="absolute inset-x-0 bottom-0 h-10 w-full cursor-ew-resize opacity-0 focus-visible:opacity-100"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
