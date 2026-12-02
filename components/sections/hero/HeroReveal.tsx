"use client";

import * as m from "motion/react-m";

type HeroRevealProps = {
  delay?: number;
  className?: string;
  children: React.ReactNode;
};

/** Small client island so the hero itself stays a Server Component. */
export default function HeroReveal({ delay = 0, className, children }: HeroRevealProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
