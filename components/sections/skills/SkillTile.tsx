"use client";

import * as m from "motion/react-m";
import Chip from "@/components/shared/Chip";
import { cn } from "@/lib/utils";
import type { SkillTier } from "@/lib/types";

const accent: Record<SkillTier["id"], { top: string; marker: string }> = {
  deep: { top: "border-t-primary", marker: "bg-primary" },
  "work-in": { top: "border-t-input", marker: "bg-input" },
  practice: { top: "border-t-highlight", marker: "bg-highlight" },
};

// motion-reduce classes force the final state even though the inline initial style is server-rendered
const final = "motion-reduce:transform-none! motion-reduce:opacity-100!";

const reveal = { outline: { opacity: 0, y: 6 }, filled: { opacity: 1, y: 0 } };

export default function SkillTile({ tier }: { tier: SkillTier }) {
  const { top, marker } = accent[tier.id];
  return (
    <m.div
      initial="outline"
      whileInView="filled"
      viewport={{ once: true, amount: 0.3 }}
      variants={{ outline: {}, filled: { transition: { delayChildren: 0.5, staggerChildren: 0.04 } } }}
      className="relative"
    >
      <m.div
        aria-hidden
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.3 }}
        className={cn("absolute inset-0 rounded-xl border border-dashed border-input", final)}
      />
      <m.div
        aria-hidden
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className={cn("absolute inset-0 rounded-xl border border-border border-t-2 bg-card", top, final)}
      />
      <div className="relative p-6">
        <m.div variants={reveal} transition={{ duration: 0.3 }} className={final}>
          <h3 className="flex items-center gap-2 font-heading text-xl font-semibold text-foreground">
            <span aria-hidden className={cn("size-2 rounded-full", marker)} />
            {tier.title}
          </h3>
          <p className="mt-2 text-muted-foreground">{tier.description}</p>
        </m.div>
        <ul className="mt-5 flex flex-wrap gap-2">
          {tier.skills.map((skill) => (
            <m.li key={skill} variants={reveal} transition={{ duration: 0.25 }} className={final}>
              <Chip>{skill}</Chip>
            </m.li>
          ))}
        </ul>
      </div>
    </m.div>
  );
}
