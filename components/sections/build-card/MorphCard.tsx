"use client";

import { useRef } from "react";
import { easeInOut, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import DitherSurface from "@/components/effects/DitherSurface";
import { cn } from "@/lib/utils";
import type { BuildCard } from "@/lib/types";
import StatList from "./StatList";
import TimelineRuler from "./TimelineRuler";

const TILE = 96;
const RADIUS_CLOSED = 24;
const RADIUS_OPEN = 32;

type MorphCardProps = { data: BuildCard };

export default function MorphCard({ data }: MorphCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // 0 closed tile, 1 fully open: grow 0-0.35, hold 0.35-0.65, shrink 0.65-1.
  const open = useTransform(p, [0, 0.35, 0.65, 1], [0, 1, 1, 0], { ease: easeInOut });
  const half = useTransform(open, (o) => (1 - o) / 2);
  const radius = useTransform(open, [0, 1], [RADIUS_CLOSED, RADIUS_OPEN]);
  // The card is laid out open; inset percentages resolve per axis, so one value shrinks it to the square tile.
  const clipPath = useMotionTemplate`inset(calc((100% - ${TILE}px) * ${half}) round ${radius}px)`;
  const tileOpacity = useTransform(open, [0, 0.2], [1, 0]);
  const contentOpacity = useTransform(p, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
  const contentY = useTransform(p, [0.3, 0.4, 0.6, 0.7], [24, 0, 0, -24]);
  const rulerProgress = useTransform(p, [0.3, 0.5], [0, 1]);

  return (
    <div ref={ref} className="h-full">
      <div
        className={cn(
          "flex items-center justify-center",
          reduced ? "py-16 md:py-24" : "sticky top-0 h-dvh",
        )}
      >
        <div className={cn("relative w-[min(92vw,1200px)]", !reduced && "h-[78dvh]")}>
          <m.div
            style={reduced ? undefined : { clipPath }}
            className={cn(
              "relative overflow-hidden rounded-[2rem] border border-border bg-card",
              reduced ? "min-h-[78dvh]" : "h-full",
            )}
          >
            <DitherSurface />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-linear-to-b from-card/80 via-card/45 to-card/80"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-highlight/10 to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-12 top-0 h-px bg-linear-to-r from-transparent via-highlight to-transparent"
            />
            <m.div
              style={reduced ? undefined : { opacity: contentOpacity, y: contentY }}
              className="pointer-events-none relative flex h-full min-h-[inherit] flex-col justify-between gap-10 pt-10 sm:pt-14"
            >
              <div className="flex flex-col gap-10 px-6 sm:px-10 lg:px-14">
                <div className="flex flex-col gap-4">
                  <p className="font-mono text-sm text-highlight">{data.eyebrow}</p>
                  <h2 className="max-w-3xl text-balance font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-7xl">
                    {data.headline}
                  </h2>
                </div>
                <StatList stats={data.stats} />
              </div>
              <div className="pb-6 sm:pb-8">
                <TimelineRuler ticks={data.timeline} progress={reduced ? undefined : rulerProgress} />
              </div>
            </m.div>
          </m.div>
          {!reduced && (
            <m.div
              aria-hidden
              style={{ opacity: tileOpacity }}
              className="pointer-events-none absolute inset-0 m-auto grid size-24 place-items-center rounded-3xl bg-card ring-1 ring-highlight/50"
            >
              <span className="font-heading text-3xl font-semibold tracking-tight text-foreground">PC</span>
            </m.div>
          )}
        </div>
      </div>
    </div>
  );
}
