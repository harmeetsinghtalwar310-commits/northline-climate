"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { plans } from "@/content/site-content";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { EASE_OUT } from "@/design-tokens";
import { cn } from "@/lib/utils";

/** Three membership tiers with a monthly / annual toggle. */
export function PricingTable() {
  const [annual, setAnnual] = useState(true);

  return (
    <div>
      <div className="flex flex-col items-center gap-4">
        <div className="relative inline-flex rounded-full border hairline bg-white p-1.5" role="group" aria-label="Billing period">
          {[
            { id: false, label: "Monthly" },
            { id: true, label: "Annual" },
          ].map((o) => (
            <button
              key={o.label}
              type="button"
              aria-pressed={annual === o.id}
              onClick={() => setAnnual(o.id)}
              className={cn("relative z-10 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors duration-300", annual === o.id ? "text-paper-50" : "text-muted hover:text-fg")}
            >
              {annual === o.id && (
                <motion.span layoutId="billing-pill" className="absolute inset-0 -z-10 rounded-full bg-navy-900" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              {o.label}
            </button>
          ))}
        </div>
        <p className={cn("text-sm font-semibold transition-colors duration-300", annual ? "text-accent" : "text-muted")}>
          Pay annually and get 2 months free
        </p>
      </div>

      <RevealGroup className="mt-12 grid items-stretch gap-6 lg:grid-cols-3" stagger={0.1}>
        {plans.map((p) => {
          const price = annual ? p.annual / 12 : p.monthly;
          const featured = Boolean(p.featured);
          return (
            <RevealItem key={p.id} className={cn(featured && "lg:-my-5")}>
              <div
                className={cn(
                  "grain relative flex h-full flex-col overflow-hidden rounded-xl p-8 transition-transform duration-500 ease-house hover:-translate-y-1.5 md:p-10",
                  featured ? "on-dark bg-navy-900 shadow-[0_50px_100px_-40px_rgb(10_18_36/0.7)]" : "bg-white ring-1 ring-[var(--line)]",
                )}
              >
                {featured && (
                  <div aria-hidden="true" className="grain-under absolute inset-0" style={{ background: "radial-gradient(90% 60% at 0% 0%, color-mix(in srgb, var(--ice-500) 24%, transparent), transparent 65%), radial-gradient(90% 60% at 100% 100%, color-mix(in srgb, var(--ember-500) 30%, transparent), transparent 65%)" }} />
                )}
                <div className="flex items-center justify-between">
                  <h3 className="display-md">{p.name}</h3>
                  {featured && (
                    <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-contrast">Most popular</span>
                  )}
                </div>
                <p className="mt-2 text-muted">{p.tagline}</p>

                <div className="mt-8 flex items-end gap-2">
                  <span className="font-display relative block h-[4.6rem] overflow-hidden text-[4.6rem] leading-none tracking-[-0.05em]">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={price}
                        className="block tabular-nums"
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: "0%", opacity: 1 }}
                        exit={{ y: "-100%", opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE_OUT }}
                      >
                        ${Number.isInteger(price) ? price : price.toFixed(2)}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="pb-2 text-sm text-muted">/ month</span>
                </div>
                <p className="mt-2 h-5 text-sm text-muted">
                  {annual ? `Billed $${p.annual} once a year` : "Billed monthly. Cancel anytime."}
                </p>

                <Button href={`/book?plan=${p.id}`} variant={featured ? "primary" : "outline"} className="mt-8 w-full" glow={featured}>
                  {p.cta}
                </Button>

                <ul className="mt-9 space-y-3.5 border-t hairline pt-8">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[0.97rem] leading-snug">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                        <Icon name="check" size={11} strokeWidth={2.8} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </div>
  );
}
