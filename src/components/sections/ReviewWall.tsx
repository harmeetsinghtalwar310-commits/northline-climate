"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { testimonials } from "@/content/site-content";
import { Stars } from "@/components/ui/Stars";
import { EASE_OUT } from "@/design-tokens";
import { cn } from "@/lib/utils";

const filters = ["All", "Cooling", "Heating", "Installation", "Other"] as const;
type Filter = (typeof filters)[number];

const bucket = (service: string): Filter => {
  const s = service.toLowerCase();
  if (s.includes("install") || s.includes("replacement") || s.includes("mini-split") || s.includes("heat pump")) return "Installation";
  if (s.includes("ac")) return "Cooling";
  if (s.includes("furnace")) return "Heating";
  return "Other";
};

/** Masonry wall of reviews with a service filter. */
export function ReviewWall() {
  const [filter, setFilter] = useState<Filter>("All");
  const list = useMemo(() => testimonials.filter((t) => filter === "All" || bucket(t.service) === filter), [filter]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter reviews">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-300",
              filter === f ? "border-navy-900 bg-navy-900 text-paper-50" : "hairline text-muted hover:border-navy-900 hover:text-fg",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5 [&>li]:break-inside-avoid">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((t, i) => (
            <motion.li
              key={t.name}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.55, ease: EASE_OUT, delay: i * 0.03 }}
            >
              <figure className="group overflow-hidden rounded-xl bg-white ring-1 ring-[var(--line)] transition-shadow duration-500 hover:shadow-[0_40px_80px_-40px_rgb(10_18_36/0.4)]">
                <div className="p-7">
                  <div className="flex items-center justify-between">
                    <Stars rating={t.rating} className="!text-ember-500" />
                    <span className="text-xs text-muted">{t.date}</span>
                  </div>
                  <p className="font-display mt-5 text-[1.4rem] leading-[1.15] tracking-[-0.02em]">“{t.highlight}”</p>
                  <blockquote className="mt-4 text-[0.98rem] leading-relaxed text-muted">{t.quote}</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3.5 border-t hairline pt-5">
                    <span className="font-display flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 text-[1.05rem] text-paper-50" aria-hidden="true">{t.name[0]}</span>
                    <span className="leading-tight">
                      <span className="block font-semibold">{t.name}</span>
                      <span className="mt-0.5 block text-sm text-muted">{t.city}</span>
                    </span>
                    <span className="ml-auto rounded-full border hairline px-3 py-1 text-xs font-semibold text-muted">{t.service}</span>
                  </figcaption>
                </div>
              </figure>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
