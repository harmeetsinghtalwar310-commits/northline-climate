"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

/** A hairline cool-to-warm progress bar across the top of the page. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => (el.style.transform = `scaleX(${self.progress})`),
    });
    return () => st.kill();
  }, [pathname]);

  return <div ref={bar} aria-hidden="true" className="scroll-progress" />;
}
