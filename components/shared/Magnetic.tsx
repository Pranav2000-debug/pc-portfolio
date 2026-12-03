"use client";

import * as m from "motion/react-m";
import { useMotionValue, useSpring } from "motion/react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const spring = { stiffness: 220, damping: 18, mass: 0.6 };

type MagneticProps = {
  /** Fraction of the pointer offset from the centre that the child follows. */
  strengthX?: number;
  strengthY?: number;
  className?: string;
  children: React.ReactNode;
};

/** Pulls its child toward the pointer and springs back on leave. Inert on touch and reduced motion. */
export default function Magnetic({ strengthX = 0.25, strengthY = 0.35, className, children }: MagneticProps) {
  const fine = useMediaQuery("(pointer: fine)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);
  const active = fine && !reduced;

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * strengthX);
    y.set((event.clientY - rect.top - rect.height / 2) * strengthY);
  };
  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.div
      className={className ?? "inline-block"}
      style={{ x, y }}
      onPointerMove={active ? onPointerMove : undefined}
      onPointerLeave={active ? onPointerLeave : undefined}
    >
      {children}
    </m.div>
  );
}
