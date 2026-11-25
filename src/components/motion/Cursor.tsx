"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Desktop-only custom cursor: a dot that tracks 1:1 and a ring that trails.
 * Elements can opt in to a label with data-cursor="Drag" (or any short word).
 * Links and buttons make the ring swell automatically.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;
    let visible = false;

    const show = (v: boolean) => {
      if (v === visible) return;
      visible = v;
      const o = v ? "1" : "0";
      if (dot.current) dot.current.style.opacity = o;
      if (ring.current) ring.current.style.opacity = o;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      show(true);
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor], a, button, [role='button'], [role='slider'], summary, label[for], input[type='range']",
      );
      setLabel(target?.dataset.cursor ?? "");
      setActive(Boolean(target));
    };
    const onLeave = () => show(false);

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;

  const big = Boolean(label);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200]">
      <div ref={ring} className="absolute left-0 top-0 opacity-0 transition-opacity duration-300 will-change-transform">
        <div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-300 ease-house"
          style={{
            width: big ? 84 : active ? 56 : 34,
            height: big ? 84 : active ? 56 : 34,
            borderColor: big ? "transparent" : "color-mix(in srgb, var(--accent) 75%, transparent)",
            backgroundColor: big ? "var(--accent)" : active ? "color-mix(in srgb, var(--accent) 14%, transparent)" : "transparent",
          }}
        >
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-950 transition-opacity duration-200"
            style={{ opacity: big ? 1 : 0 }}
          >
            {label}
          </span>
        </div>
      </div>
      <div ref={dot} className="absolute left-0 top-0 opacity-0 transition-opacity duration-300 will-change-transform">
        <div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] transition-[width,height,opacity] duration-200"
          style={{ width: big ? 0 : 6, height: big ? 0 : 6 }}
        />
      </div>
    </div>
  );
}
