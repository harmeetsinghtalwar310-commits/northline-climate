"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_OUT } from "@/design-tokens";
import { cn } from "@/lib/utils";

export type QA = { q: string; a: string };

export function Accordion({ items, className, defaultOpen = 0 }: { items: readonly QA[]; className?: string; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const id = useId();

  return (
    <div className={cn("border-t hairline", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-b hairline">
            <h3 className="font-sans text-base tracking-normal" style={{ lineHeight: "inherit", fontVariationSettings: "normal" }}>
              <button
                type="button"
                id={`${id}-b-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
              >
                <span className="flex items-baseline gap-5">
                  <span className="hidden text-xs font-semibold tabular-nums text-muted sm:block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={cn("font-display text-[1.25rem] leading-tight tracking-[-0.02em] transition-colors duration-300 md:text-[1.55rem]", isOpen ? "text-accent" : "group-hover:text-accent")}>
                    {item.q}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-house",
                    isOpen ? "rotate-180 border-accent bg-accent text-accent-contrast" : "hairline group-hover:border-accent",
                  )}
                >
                  <span className="absolute h-[1.5px] w-3.5 bg-current" />
                  <span className={cn("absolute h-3.5 w-[1.5px] bg-current transition-transform duration-500 ease-house", isOpen && "scale-y-0")} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-p-${i}`}
                  role="region"
                  aria-labelledby={`${id}-b-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pb-8 text-[1.04rem] leading-relaxed text-muted sm:pl-[2.6rem]">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
