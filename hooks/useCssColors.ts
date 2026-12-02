"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/** Reads theme tokens (e.g. "--highlight") from :root on the client, for WebGL effects that need literal colours. */
export function useCssColors<T extends string>(names: readonly T[]): Record<T, string> | null {
  const snapshot = useSyncExternalStore(
    noopSubscribe,
    () => {
      const style = getComputedStyle(document.documentElement);
      return names.map((name) => style.getPropertyValue(name).trim()).join("|");
    },
    () => null,
  );
  if (snapshot === null) return null;

  const values = snapshot.split("|");
  return Object.fromEntries(names.map((name, i) => [name, values[i]])) as Record<T, string>;
}
