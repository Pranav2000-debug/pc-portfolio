"use client";

import * as m from "motion/react-m";

// motion-reduce classes force the final state even though the inline initial style is server-rendered
export default function ExperienceReveal({ children }: { children: React.ReactNode }) {
  return (
    <m.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="motion-reduce:transform-none! motion-reduce:opacity-100!"
    >
      {children}
    </m.li>
  );
}
