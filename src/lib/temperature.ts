"use client";

import { useSyncExternalStore } from "react";
import { tokens } from "@/design-tokens";
import { clamp, mixHex, smoothstep } from "@/lib/utils";

/**
 * The site-wide temperature. The thermostat writes to it, and the accent
 * color everywhere follows. Kept outside React so dragging the dial can
 * repaint the accent every frame without re-rendering the tree.
 */
export type Mode = "cold" | "right" | "hot";

const T = tokens.temperature;

let temp: number = T.initial;
const listeners = new Set<() => void>();

export function modeFor(value: number): Mode {
  if (value < T.coldBelow) return "cold";
  if (value > T.hotAbove) return "hot";
  return "right";
}

/** -1 (fully cool) … 0 (neutral) … 1 (fully warm), with flat zones at each end. */
export function warmth(value: number): number {
  const cold = 1 - smoothstep(T.min + 5, T.coldBelow + 2, value);
  const hot = smoothstep(T.hotAbove - 2, T.max - 5, value);
  return hot - cold;
}

function ramp(set: { cool: string; neutral: string; warm: string }, w: number) {
  return w < 0 ? mixHex(set.neutral, set.cool, -w) : mixHex(set.neutral, set.warm, w);
}

function paint() {
  if (typeof document === "undefined") return;
  const w = warmth(temp);
  const root = document.documentElement;
  root.style.setProperty("--accent", ramp(T.onDark, w));
  root.style.setProperty("--accent-strong", ramp(T.onLight, w));
  root.dataset.mode = modeFor(temp);
}

export function setTemperature(next: number) {
  const v = clamp(Math.round(next), T.min, T.max);
  if (v === temp) return;
  temp = v;
  paint();
  listeners.forEach((l) => l());
}

export function getTemperature() {
  return temp;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useTemperature() {
  return useSyncExternalStore(subscribe, getTemperature, () => T.initial);
}

export function useMode(): Mode {
  return modeFor(useTemperature());
}
