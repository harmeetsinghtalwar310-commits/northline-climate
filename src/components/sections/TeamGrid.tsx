"use client";

import Image from "next/image";
import { useState } from "react";
import { team } from "@/content/site-content";
import { images } from "@/content/images";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/** Team portraits. Hover, focus or tap a card to read the bio. */
export function TeamGrid() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <RevealGroup as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
      {team.map((m, i) => {
        const on = open === i;
        return (
          <RevealItem as="li" key={m.name}>
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setOpen(on ? null : i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
              onFocus={() => setOpen(i)}
              onBlur={() => setOpen(null)}
              className="on-dark group relative block aspect-[4/5] w-full overflow-hidden rounded-xl bg-navy-800 text-left"
            >
              <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 15% 10%, color-mix(in srgb, var(--ice-500) 30%, transparent), transparent 55%), radial-gradient(120% 90% at 90% 95%, color-mix(in srgb, var(--ember-500) 34%, transparent), transparent 55%)" }} />
              <Image
                src={images[m.image].src}
                alt={images[m.image].alt}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                className={cn("object-cover transition-all duration-[900ms] ease-house", on ? "scale-105 grayscale-0" : "grayscale-[0.85] contrast-[1.05]")}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
              <div className={cn("absolute inset-0 bg-navy-950/70 backdrop-blur-[2px] transition-opacity duration-500", on ? "opacity-100" : "opacity-0")} />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className={cn("grid transition-[grid-template-rows,opacity] duration-600 ease-house", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <div className="overflow-hidden">
                    <p className="pb-2 text-[0.95rem] leading-relaxed text-fg/85">{m.bio}</p>
                    <p className="flex items-start gap-2 pb-5 text-[0.84rem] text-accent">
                      <Icon name="sparkle" size={15} className="mt-0.5 shrink-0" />
                      {m.fact}
                    </p>
                  </div>
                </div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-[1.6rem] leading-none tracking-[-0.03em]">{m.name}</p>
                    <p className="mt-2 text-sm text-fg/70">{m.role}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-line px-3 py-1 text-xs font-semibold tabular-nums">{m.years} yrs</span>
                </div>
              </div>
            </button>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
