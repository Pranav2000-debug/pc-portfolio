import { useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { cn } from "@/lib/utils";
import type { TimelineTick } from "@/lib/types";

const TICK_WIDTH = 200;
// Ruler-style minor marks: ten per tick, plus a taller one halfway between ticks.
const MARK = "color-mix(in oklab, var(--muted-foreground) 45%, transparent)";
const scaleStyle = {
  backgroundImage: `linear-gradient(to right, ${MARK} 1px, transparent 1px), linear-gradient(to right, ${MARK} 1px, transparent 1px)`,
  backgroundSize: `${TICK_WIDTH / 10}px 6px, ${TICK_WIDTH / 2}px 11px`,
  backgroundRepeat: "repeat-x",
};

type TimelineRulerProps = {
  ticks: TimelineTick[];
  /** 0 centres the first tick, 1 centres the live tick. Reduced motion shows the settled end state via CSS. */
  progress: MotionValue<number>;
};

function describe(ticks: TimelineTick[]) {
  const parts = ticks.flatMap((t) => {
    if (t.marker) return `${t.month} ${t.year} ${t.marker}`;
    if (t.live) return "now";
    return [];
  });
  return `Timeline: ${parts.join(", ")}.`;
}

export default function TimelineRuler({ ticks, progress }: TimelineRulerProps) {
  // Reduced motion pins the settled offset in CSS (right edge 100px = TICK_WIDTH / 2 past centre).
  // The track is anchored at the container centre, so x aligns a tick centre with it.
  const x = useTransform(progress, [0, 1], [-TICK_WIDTH / 2, -(ticks.length - 0.5) * TICK_WIDTH]);

  return (
    <div>
      <p className="sr-only">{describe(ticks)}</p>
      <div
        aria-hidden
        className="relative h-32 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_28%,black_72%,transparent)]"
      >
        <m.div
          style={{ x, width: ticks.length * TICK_WIDTH }}
          className="absolute left-1/2 top-0 flex h-full items-start pt-8 motion-reduce:left-auto motion-reduce:right-[calc(50%-100px)] motion-reduce:transform-none!"
        >
          <span className="absolute right-full top-8 w-screen border-t border-muted-foreground/40" />
          <span className="absolute left-full top-8 w-screen border-t border-dashed border-muted-foreground/40" />
          <span className="absolute inset-x-0 top-8 h-3" style={scaleStyle} />
          {ticks.map((tick, i) => {
            const tall = !!tick.marker || tick.live;
            const showYear = i === 0 || tick.year !== ticks[i - 1].year;
            return (
              <div
                key={`${tick.month}-${tick.year}`}
                style={{ width: TICK_WIDTH }}
                className="relative flex flex-col items-center border-t border-muted-foreground/40"
              >
                <span
                  className={cn(
                    "absolute -top-8 flex h-8 items-center whitespace-nowrap font-mono text-label uppercase",
                    tick.live ? "text-highlight" : "text-foreground",
                  )}
                >
                  {tick.live ? "live" : tick.marker}
                </span>
                {tick.live && (
                  <span className="absolute -top-1 flex size-2">
                    <span className="absolute inline-flex size-full rounded-full bg-highlight/60 motion-safe:animate-ping" />
                    <span className="relative inline-flex size-2 rounded-full bg-highlight" />
                  </span>
                )}
                <span
                  className={cn(
                    "w-px",
                    tick.live ? "h-9 bg-highlight" : tall ? "h-9 bg-foreground" : "h-4 bg-muted-foreground/60",
                  )}
                />
                <span
                  className={cn(
                    "mt-2 font-mono text-label",
                    tick.live ? "text-highlight" : "text-muted-foreground",
                  )}
                >
                  {tick.month}
                </span>
                <span className="font-mono text-label text-muted-foreground">{showYear ? tick.year : ""}</span>
              </div>
            );
          })}
        </m.div>
      </div>
    </div>
  );
}
