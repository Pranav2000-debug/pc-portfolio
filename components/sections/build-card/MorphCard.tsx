"use client";

import { useRef } from "react";
import { easeInOut, useMotionTemplate, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import DitherSurface from "@/components/effects/DitherSurface";
import { siteData } from "@/lib/data";
import type { BuildCardData } from "@/lib/types";
import StatList from "./StatList";
import TimelineRuler from "./TimelineRuler";

const TILE = 96;
const RADIUS_CLOSED = 24;
const RADIUS_OPEN = 32;

type MorphCardProps = { data: BuildCardData };

export default function MorphCard({ data }: MorphCardProps) {
  const ref = useRef<HTMLDivElement>(null);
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
  // Spans the whole open phase so the ticks glide; the live tick settles centred as the card starts to close.
  const rulerProgress = useTransform(p, [0.35, 0.65], [0, 1], { ease: easeInOut });

  return (
    <div ref={ref} className="h-full">
      <div
        className="sticky top-0 flex h-dvh items-center justify-center motion-reduce:static motion-reduce:h-auto motion-reduce:py-16 md:motion-reduce:py-24"
      >
        <div className="relative h-[78dvh] w-[min(92vw,1200px)] motion-reduce:h-auto">
          <m.div
            style={{ clipPath }}
            className="relative h-full overflow-hidden rounded-[2rem] border border-border bg-card motion-reduce:min-h-[78dvh] motion-reduce:[clip-path:none]!"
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
              style={{ opacity: contentOpacity, y: contentY }}
              className="pointer-events-none relative flex motion-reduce:opacity-100! motion-reduce:transform-none! h-full min-h-[inherit] flex-col justify-between gap-10 pt-10 sm:pt-14"
            >
              <div className="flex flex-col gap-10 px-6 sm:px-10 lg:px-14">
                <div className="flex flex-col gap-4">
                  <p className="font-mono text-label uppercase text-highlight">{data.eyebrow}</p>
                  <h2 className="max-w-3xl text-balance font-heading text-h2 font-bold text-foreground">
                    {data.headline}
                  </h2>
                </div>
                <StatList stats={data.stats} />
              </div>
              <div className="pb-6 sm:pb-8">
                <TimelineRuler ticks={data.timeline} progress={rulerProgress} />
              </div>
            </m.div>
          </m.div>
          <m.div
            aria-hidden
            style={{ opacity: tileOpacity }}
            className="pointer-events-none absolute inset-0 m-auto grid size-24 place-items-center rounded-3xl bg-card ring-1 ring-highlight/50 motion-reduce:hidden"
          >
            <span className="font-heading text-3xl font-semibold tracking-tight text-foreground">{siteData.initials}</span>
          </m.div>
        </div>
      </div>
    </div>
  );
}
