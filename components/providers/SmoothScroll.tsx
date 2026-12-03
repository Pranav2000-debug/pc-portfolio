"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  // smoothWheel off leaves native scrolling, so reduced-motion users get no smoothing.
  return (
    <ReactLenis root options={{ smoothWheel: !reduced, anchors: true }}>
      {children}
    </ReactLenis>
  );
}
