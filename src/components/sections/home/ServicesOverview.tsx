"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { services } from "@/content/services";
import { images } from "@/content/images";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TextLink } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

const modeLabel = { cool: "Cooling", warm: "Heating", both: "Year-round" } as const;

/**
 * Services as an editorial index. On desktop, hovering a row floats that
 * service's photo beside the cursor. On touch it's a clean tappable list.
 */
export function ServicesOverview() {
  const [active, setActive] = useState<number | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 20, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 160, damping: 20, mass: 0.5 });

  return (
    <section id="services" className="on-light grain section-y relative bg-paper-100">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="What we do"
            title={["Every system.", { text: "Every season.", className: "italic-accent" }]}
            lead="Repairs, replacements and everything that keeps a home comfortable. One team, one standard, one number to call."
          />
          <Reveal delay={0.2}>
            <TextLink href="/services">All services</TextLink>
          </Reveal>
        </div>

        <div
          ref={wrap}
          className="relative mt-14 lg:mt-20"
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse" || !wrap.current) return;
            const r = wrap.current.getBoundingClientRect();
            x.set(e.clientX - r.left);
            y.set(e.clientY - r.top);
          }}
          onPointerLeave={() => setActive(null)}
        >
          <RevealGroup as="ul" className="border-t hairline" stagger={0.05}>
            {services.map((s, i) => (
              <RevealItem as="li" key={s.slug} className="border-b hairline">
                <Link
                  href={`/services/${s.slug}`}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-5 py-6 md:grid-cols-[3.5rem_minmax(0,1.1fr)_minmax(0,1fr)_auto_auto] md:gap-x-8 md:py-8"
                >
                  {/* Hover fill */}
                  <span aria-hidden="true" className="absolute -inset-x-4 inset-y-0 origin-bottom scale-y-0 rounded-md bg-navy-900 transition-transform duration-500 ease-house group-hover:scale-y-100 group-focus-visible:scale-y-100 md:-inset-x-8" />
                  <span className="relative hidden text-sm font-semibold tabular-nums text-muted transition-colors duration-300 group-hover:text-paper-100/60 md:block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="relative flex items-center gap-4 md:gap-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border hairline text-accent transition-colors duration-300 group-hover:border-paper-100/25 group-hover:text-[var(--accent)]">
                      <Icon name={s.icon} size={20} />
                    </span>
                    <span className="font-display text-[1.55rem] leading-none tracking-[-0.03em] transition-colors duration-300 group-hover:text-paper-100 md:text-[2.3rem]">
                      {s.name}
                    </span>
                  </span>
                  <span className="relative col-span-3 mt-3 text-[0.96rem] leading-relaxed text-muted transition-colors duration-300 group-hover:text-paper-100/70 md:col-span-1 md:mt-0">
                    {s.summary}
                  </span>
                  <span className="relative hidden rounded-full border hairline px-3 py-1 text-xs font-semibold text-muted transition-colors duration-300 group-hover:border-paper-100/25 group-hover:text-paper-100/80 lg:block">
                    {modeLabel[s.mode]}
                  </span>
                  <span className="relative col-start-3 row-start-1 flex h-11 w-11 items-center justify-center rounded-full border hairline transition-all duration-500 ease-house group-hover:rotate-45 group-hover:border-transparent group-hover:bg-[var(--accent)] group-hover:text-navy-950 md:col-start-5">
                    <Icon name="arrowUpRight" size={18} />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>

          {/* Floating preview (mouse only) */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block"
            style={{ x: sx, y: sy }}
          >
            <motion.div
              className="relative -ml-[10px] -mt-[150px] h-[300px] w-[240px] translate-x-[40%] overflow-hidden rounded-lg bg-navy-800 shadow-[0_30px_80px_-20px_rgb(5_9_20/0.6)]"
              initial={false}
              animate={{ scale: active === null ? 0.6 : 1, opacity: active === null ? 0 : 1, rotate: active === null ? -6 : 3 }}
              transition={{ type: "spring", stiffness: 240, damping: 24 }}
            >
              {services.map((s, i) => (
                <Image
                  key={s.slug}
                  src={images[s.image].src}
                  alt=""
                  fill
                  sizes="240px"
                  className={cn("photo-grade object-cover transition-opacity duration-500", active === i ? "opacity-100" : "opacity-0")}
                />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
