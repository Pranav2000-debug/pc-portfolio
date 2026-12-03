"use client";

import * as m from "motion/react-m";
import { useReducedMotion } from "motion/react";

/** Re-mounts on every navigation, so each case study slides up on enter. Offset only, so the SSR HTML stays visible. */
export default function WorkTemplate({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <m.div
      initial={reduce ? false : { y: 40 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
