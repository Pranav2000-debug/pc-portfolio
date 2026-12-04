"use client";

import * as m from "motion/react-m";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

function splitLines(title: string): string[] {
  const words = title.split(" ");
  if (words.length < 2) return [title];
  const cut = Math.ceil(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

export default function SectionHeader({ index, eyebrow, title, description, className }: SectionHeaderProps) {
  return (
    <header className={cn("mb-[6vh] grid grid-cols-12 items-end gap-x-4 gap-y-6", className)}>
      <p className="col-span-12 font-mono text-label uppercase text-highlight md:col-span-2">
        {index} · {eyebrow}
      </p>
      <h2
        aria-label={title}
        className="col-span-12 font-heading text-h2 font-bold md:col-span-7 md:col-start-3"
      >
        {splitLines(title).map((line, i) => (
          // The mask is observed, not the shifted line: a line translated out of its overflow box never intersects.
          <m.span
            key={line}
            aria-hidden
            className={cn("block overflow-hidden pb-[0.06em]", i > 0 && "text-highlight")}
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.6 }}
          >
            <m.span
              className="inline-block"
              variants={{ hidden: { y: "105%" }, shown: { y: 0 } }}
              transition={{ duration: 1, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {line}
            </m.span>
          </m.span>
        ))}
      </h2>
      {description && (
        <p className="col-span-12 max-w-[46ch] text-lead text-muted-foreground md:col-span-3 md:col-start-10">
          {description}
        </p>
      )}
    </header>
  );
}
