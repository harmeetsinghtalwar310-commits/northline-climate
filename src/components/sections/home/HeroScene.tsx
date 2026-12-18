"use client";

import { useEffect, useRef, useState } from "react";
import type { FanScene } from "@/components/three/fanScene";

/**
 * Mounts the 3D fan. three.js is loaded in its own chunk after the page is
 * interactive, so it never delays the headline. If WebGL is unavailable the
 * canvas simply stays empty and the shader backdrop carries the hero.
 */
export function HeroScene({
  apiRef,
  anchorRef,
}: {
  apiRef: React.RefObject<FanScene | null>;
  /** Where the fan should sit on phones. */
  anchorRef?: React.RefObject<HTMLElement | null>;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let cancelled = false;
    let api: FanScene | null = null;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
    const skipIntro = document.documentElement.dataset.intro === "skip";

    const boot = () =>
      import("@/components/three/fanScene")
        .then(({ createFanScene }) => {
          if (cancelled) return;
          try {
            api = createFanScene(el, { reduced, mobile, skipIntro, anchor: anchorRef?.current });
            apiRef.current = api;
            setReady(true);
          } catch {
            // No WebGL: the backdrop alone still looks complete.
          }
        })
        .catch(() => {});

    const idle = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const handle = idle ? idle(boot, { timeout: 600 }) : window.setTimeout(boot, 120);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      apiRef.current?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelled = true;
      if (!idle) window.clearTimeout(handle);
      window.removeEventListener("pointermove", onMove);
      api?.dispose();
      apiRef.current = null;
    };
  }, [apiRef, anchorRef]);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-700"
      style={{ opacity: ready ? 1 : 0 }}
    />
  );
}
