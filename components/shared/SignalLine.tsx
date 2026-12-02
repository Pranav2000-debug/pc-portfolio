"use client";

import * as m from "motion/react-m";
import { useScroll, useSpring, useTransform } from "motion/react";

/** Cyan rail down the left gutter that fills as the visitor scrolls the build stages (desktop only). */
export default function SignalLine() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const headY = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-y-24 left-5 z-30 hidden w-px bg-border xl:block">
      <m.div className="absolute inset-0 origin-top bg-highlight" style={{ scaleY: progress }} />
      {/* translateY % resolves against this full-height wrapper, so the head tracks the fill without animating top */}
      <m.div className="absolute inset-0" style={{ y: headY }}>
        <span className="absolute left-1/2 top-0 size-2 -translate-1/2 rounded-full bg-highlight shadow-[0_0_12px_var(--highlight)]" />
      </m.div>
    </div>
  );
}
