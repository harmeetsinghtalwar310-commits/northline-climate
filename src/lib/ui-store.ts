"use client";

import { useSyncExternalStore } from "react";

/** Tiny global store for overlays that can be opened from anywhere. */
type State = { estimateOpen: boolean; menuOpen: boolean };

let state: State = { estimateOpen: false, menuOpen: false };
const listeners = new Set<() => void>();

function set(patch: Partial<State>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

export const ui = {
  openEstimate: () => set({ estimateOpen: true, menuOpen: false }),
  closeEstimate: () => set({ estimateOpen: false }),
  setMenu: (menuOpen: boolean) => set({ menuOpen }),
};

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const server: State = { estimateOpen: false, menuOpen: false };

export function useUi() {
  return useSyncExternalStore(subscribe, () => state, () => server);
}
