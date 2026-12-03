"use client";

import * as m from "motion/react-m";

const tags = { div: m.div, li: m.li };
const shown = { opacity: 1, y: 0 };

type RevealProps = {
  as?: keyof typeof tags;
  delay?: number;
  /** Reveal when scrolled into view instead of on mount. */
  inView?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** Fades and lifts its children in. A small client island so the parent can stay a Server Component. */
export default function Reveal({ as = "div", delay = 0, inView = false, className, children }: RevealProps) {
  const Tag = tags[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      {...(inView ? { whileInView: shown, viewport: { once: true, amount: 0.25 } } : { animate: shown })}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
