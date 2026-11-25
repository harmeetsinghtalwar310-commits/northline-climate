"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_OUT } from "@/design-tokens";
import { setTemperature, useMode, type Mode } from "@/lib/temperature";
import { getService } from "@/content/services";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { TrustLine } from "@/components/ui/TrustLine";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { Thermostat } from "./Thermostat";

const copy: Record<Mode, { title: string; body: string; cta: string; href: string; services: string[] }> = {
  cold: {
    title: "Too cold?",
    body: "When the furnace quits at 2am, we answer. Heat back on fast, for the same price as a Tuesday afternoon.",
    cta: "Get my heat back",
    href: "/book?service=heating-repair",
    services: ["furnace-repair", "heat-pumps", "maintenance"],
  },
  right: {
    title: "Just right.",
    body: "That's the whole point. Two tune-ups a year keep it exactly here, with no breakdowns and no surprise bills.",
    cta: "See maintenance plans",
    href: "/maintenance-plans",
    services: ["maintenance", "indoor-air-quality", "duct-cleaning"],
  },
  hot: {
    title: "Too hot?",
    body: "Cold air, back on today. Most AC repairs take a single visit, and you approve the price before we pick up a tool.",
    cta: "Cool me down",
    href: "/book?service=cooling-repair",
    services: ["ac-repair", "ac-installation", "ductless-mini-splits"],
  },
};

const presets: { mode: Mode; label: string; temp: number }[] = [
  { mode: "cold", label: "Too cold", temp: 62 },
  { mode: "right", label: "Just right", temp: 72 },
  { mode: "hot", label: "Too hot", temp: 82 },
];

export function ThermostatSection() {
  const mode = useMode();
  const c = copy[mode];

  return (
    <section id="thermostat" className="on-dark grain section-y relative overflow-hidden bg-navy-950">
      <div
        aria-hidden="true"
        className="grain-under absolute inset-0 transition-[background] duration-700"
        style={{
          background:
            "radial-gradient(60% 70% at 78% 50%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%), radial-gradient(50% 50% at 0% 100%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 70%)",
        }}
      />

      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
        <div className="order-2 lg:order-1">
          <Reveal>
            <Eyebrow className="mb-7">How does your home feel?</Eyebrow>
          </Reveal>

          <div className="min-h-[22rem] sm:min-h-[20rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -18, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease: EASE_OUT }}
              >
                <h2 className="display-xl">
                  <span className={cn(mode !== "right" && "italic-accent")}>{c.title}</span>
                </h2>
                <p className="lead mt-6 max-w-md">{c.body}</p>
                <ul className="mt-8 max-w-md border-t border-line">
                  {c.services.map((slug) => {
                    const s = getService(slug)!;
                    return (
                      <li key={slug} className="border-b border-line">
                        <Link href={`/services/${slug}`} className="group flex items-center gap-4 py-3.5 transition-colors hover:text-accent">
                          <Icon name={s.icon} size={20} className="text-accent" />
                          <span className="flex-1 font-semibold">{s.name}</span>
                          <Icon name="arrowUpRight" size={17} className="text-muted transition-all duration-500 ease-house group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-9">
                  <Button href={c.href} size="lg" magnetic>
                    {c.cta}
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <TrustLine className="mt-8" />
        </div>

        <div className="order-1 lg:order-2">
          <Reveal y={40}>
            <Thermostat />
          </Reveal>
          <div className="mt-10 flex flex-col items-center gap-4">
            <p className="text-sm text-muted">Drag the dial. Watch the whole site change.</p>
            <div className="flex rounded-full border border-line p-1" role="group" aria-label="Quick set">
              {presets.map((p) => (
                <button
                  key={p.mode}
                  type="button"
                  aria-pressed={mode === p.mode}
                  onClick={() => setTemperature(p.temp)}
                  className={cn(
                    "rounded-full px-4 py-2 text-[0.82rem] font-semibold transition-colors duration-300",
                    mode === p.mode ? "bg-accent text-accent-contrast" : "text-muted hover:text-fg",
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
