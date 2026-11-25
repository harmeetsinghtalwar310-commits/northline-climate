"use client";

import { createElement, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/design-tokens";
import { cn } from "@/lib/utils";

type Line = string | { text: string; className?: string };

/**
 * Staggered split-text reveal. Each line is masked and its words rise into
 * place. Pass `lines` so line breaks are art-directed rather than left to wrap.
 * Screen readers get the plain sentence once.
 */
export function SplitText({
  lines,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.055,
  immediate = false,
}: {
  lines: Line[];
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const normalized = lines.map((l) => (typeof l === "string" ? { text: l, className: undefined } : l));
  const label = normalized.map((l) => l.text).join(" ");
  let wordIndex = 0;

  const content: ReactNode = (
    <motion.span
      aria-hidden="true"
      className="block"
      initial={reduce ? "show" : "hidden"}
      {...(immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } })}
    >
      {normalized.map((line, li) => (
        <span key={li} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
          {line.text.split(" ").map((word, wi) => {
            const i = wordIndex++;
            return (
              <span key={wi} className="inline-block whitespace-pre">
                <motion.span
                  className={cn("inline-block will-change-transform", line.className)}
                  variants={{
                    hidden: { y: "108%", rotate: 4, opacity: 0 },
                    show: {
                      y: "0%",
                      rotate: 0,
                      opacity: 1,
                      transition: { duration: 1.05, ease: EASE_OUT, delay: delay + i * stagger },
                    },
                  }}
                  style={{ transformOrigin: "0% 100%" }}
                >
                  {word}
                </motion.span>
                {wi < line.text.split(" ").length - 1 ? " " : ""}
              </span>
            );
          })}
        </span>
      ))}
    </motion.span>
  );

  return createElement(as, { className, "aria-label": label }, content);
}
