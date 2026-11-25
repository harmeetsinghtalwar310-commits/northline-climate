"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { testimonials } from "@/content/site-content";
import { Stars } from "@/components/ui/Stars";
import { Icon } from "@/components/ui/Icon";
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

/** Masonry wall of reviews with a service filter and video testimonial placeholders. */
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
                {t.video && (
                  <div className="on-dark relative flex aspect-video items-center justify-center overflow-hidden bg-navy-900">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 transition-transform duration-[1200ms] ease-house group-hover:scale-110"
                      style={{ background: i % 2 ? "radial-gradient(90% 90% at 20% 20%, color-mix(in srgb, var(--ice-500) 50%, transparent), transparent 60%), radial-gradient(90% 90% at 85% 90%, color-mix(in srgb, var(--ember-500) 45%, transparent), transparent 60%)" : "radial-gradient(90% 90% at 80% 15%, color-mix(in srgb, var(--ember-500) 55%, transparent), transparent 60%), radial-gradient(90% 90% at 10% 90%, color-mix(in srgb, var(--ice-500) 40%, transparent), transparent 60%)" }}
                    />
                    <span className="font-display absolute left-5 top-4 text-[4.5rem] leading-none text-fg/15" aria-hidden="true">{t.name[0]}</span>
                    {/* Placeholder: swap for a real <video> or embed when the client supplies footage. */}
                    <button type="button" aria-label={`Play video review from ${t.name}`} data-cursor="Play" className="relative flex h-16 w-16 items-center justify-center rounded-full bg-paper-50 text-navy-950 shadow-xl transition-transform duration-500 ease-house group-hover:scale-110">
                      <Icon name="play" size={22} filled className="ml-0.5" />
                    </button>
                    <span className="absolute bottom-4 left-5 rounded-full bg-navy-950/70 px-3 py-1 text-xs font-semibold backdrop-blur">Video · 0:{48 + i * 7}</span>
                  </div>
                )}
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
