"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EASE_OUT } from "@/design-tokens";
import { cn } from "@/lib/utils";

/**
 * Photography with the house treatment: a masked wipe-in on first view,
 * gentle parallax while scrolling, and the brand color grade on top.
 * A gradient sits behind the photo so the layout still looks intentional
 * while the image loads.
 */
export function MaskImage({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  parallax = 8,
  direction = "up",
  tint = true,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Parallax travel in percent. 0 turns it off. */
  parallax?: number;
  direction?: "up" | "left" | "right";
  tint?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);

  const hidden =
    direction === "up"
      ? "inset(100% 0% 0% 0% round 22px)"
      : direction === "left"
        ? "inset(0% 100% 0% 0% round 22px)"
        : "inset(0% 0% 0% 100% round 22px)";

  return (
    <motion.div
      ref={ref}
      className={cn("relative overflow-hidden rounded-lg bg-navy-800", tint && "photo-tint", className)}
      initial={reduce ? false : { clipPath: hidden }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 22px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.3, ease: EASE_OUT }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 15% 10%, color-mix(in srgb, var(--ice-500) 30%, transparent), transparent 55%), radial-gradient(120% 90% at 90% 95%, color-mix(in srgb, var(--ember-500) 34%, transparent), transparent 55%), var(--navy-800)",
        }}
      />
      <motion.div
        className="absolute inset-x-0 -inset-y-[10%]"
        style={reduce || !parallax ? undefined : { y }}
        initial={reduce ? false : { scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 1.7, ease: EASE_OUT }}
      >
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="photo-grade object-cover" />
      </motion.div>
    </motion.div>
  );
}
