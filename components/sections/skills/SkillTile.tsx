"use client";

import * as m from "motion/react-m";
import Chip from "@/components/shared/Chip";
import { cn } from "@/lib/utils";
import type { SkillTier } from "@/lib/types";

const accent: Record<SkillTier["id"], { top: string; marker: string; hover: string; wash: string; spot: string }> = {
  frontend: {
    top: "border-t-primary",
    marker: "bg-primary",
    hover: "group-hover/tile:border-primary group-focus-within/tile:border-primary",
    wash: "from-primary/20",
    spot: "[--spot:var(--primary)]",
  },
  backend: {
    top: "border-t-primary",
    marker: "bg-primary",
    hover: "group-hover/tile:border-primary group-focus-within/tile:border-primary",
    wash: "from-primary/20",
    spot: "[--spot:var(--primary)]",
  },
  data: {
    top: "border-t-input",
    marker: "bg-input",
    hover: "group-hover/tile:border-input group-focus-within/tile:border-input",
    wash: "from-input/30",
    spot: "[--spot:var(--input)]",
  },
  practice: {
    top: "border-t-highlight",
    marker: "bg-highlight",
    hover: "group-hover/tile:border-highlight group-focus-within/tile:border-highlight",
    wash: "from-highlight/20",
    spot: "[--spot:var(--highlight)]",
  },
};

const fade =
  "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-signal motion-reduce:transition-none motion-safe:group-hover/tile:opacity-100 motion-safe:group-focus-within/tile:opacity-100";

function trackPointer(e: React.PointerEvent<HTMLElement>) {
  const { left, top } = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - top}px`);
}

const reveal = { outline: { opacity: 0, y: 6 }, filled: { opacity: 1, y: 0 } };

export default function SkillTile({ tier }: { tier: SkillTier }) {
  const { top, marker, hover, wash, spot } = accent[tier.id];
  return (
    <m.div
      initial="outline"
      whileInView="filled"
      viewport={{ once: true, amount: 0.3 }}
      variants={{ outline: {}, filled: { transition: { delayChildren: 0.5, staggerChildren: 0.04 } } }}
      onPointerMove={trackPointer}
      // The ::after strip keeps the pointer over the tile when the lift moves its bottom edge up.
      className={cn(
        "group/tile relative transition-transform duration-400 ease-signal motion-reduce:transition-none after:absolute after:inset-x-0 after:top-full after:h-1",
        "motion-safe:hover:-translate-y-1 motion-safe:focus-within:-translate-y-1",
        spot,
      )}
    >
      <m.div
        aria-hidden
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 rounded-xl border border-dashed border-input"
      />
      <m.div
        aria-hidden
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className={cn(
          "absolute inset-0 overflow-hidden rounded-xl border border-border border-t-2 bg-card transition-colors duration-400 ease-signal motion-reduce:transition-none",
          top,
          hover,
        )}
      >
        <span className={cn(fade, "bg-linear-to-b to-transparent to-40%", wash)} />
        <span
          className={cn(
            fade,
            "bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,0%),color-mix(in_oklab,var(--spot)_16%,transparent),transparent_70%)]",
          )}
        />
      </m.div>
      <div className="relative p-6">
        <m.div variants={reveal} transition={{ duration: 0.3 }}>
          <h3 className="flex items-center gap-2 font-heading text-title font-semibold text-foreground">
            <span aria-hidden className={cn("size-2 rounded-full", marker)} />
            {tier.title}
          </h3>
          <p className="mt-2 text-small text-muted-foreground">{tier.description}</p>
        </m.div>
        <ul className="mt-5 flex flex-wrap gap-2">
          {tier.skills.map((skill) => (
            <m.li key={skill} variants={reveal} transition={{ duration: 0.25 }}>
              <Chip>{skill}</Chip>
            </m.li>
          ))}
        </ul>
      </div>
    </m.div>
  );
}
