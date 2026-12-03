"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { createWarpRenderer, type WarpOptions } from "./warp/createWarpRenderer";

type WarpNameProps = {
  lines: string[];
  className?: string;
  /** Per-line classes, e.g. an indent on line 2. */
  lineClassNames?: string[];
  options?: Partial<WarpOptions>;
};

/**
 * The page h1, one block span per line and one span per character, so CSS owns layout. On fine pointers with
 * WebGL2 and motion allowed, a canvas paints the glyphs with a warp shader and the DOM glyphs turn transparent
 * (data-warp="on"); in every other case the DOM text stays visible.
 */
export default function WarpName({ lines, className, lineClassNames, options }: WarpNameProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [on, setOn] = useState(false);
  const optionsKey = JSON.stringify(options ?? {});
  const linesKey = lines.join("\n");

  useEffect(() => {
    const h1 = ref.current;
    if (!h1) return;
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const renderer = createWarpRenderer(h1, JSON.parse(optionsKey) as Partial<WarpOptions>, {
      onReady: () => setOn(true),
      onLost: () => setOn(false),
    });
    return () => {
      renderer?.dispose();
      setOn(false);
    };
  }, [optionsKey, linesKey]);

  return (
    <h1
      ref={ref}
      aria-label={lines.join(" ")}
      data-warp={on ? "on" : undefined}
      className={cn("relative [&_.ch]:transition-colors [&_.ch]:duration-700 data-[warp=on]:[&_.ch]:text-transparent", className)}
    >
      {lines.map((line, i) => (
        <span key={i} className={cn("line block", lineClassNames?.[i])}>
          {Array.from(line).map((char, j) => (
            <span key={j} className="ch inline-block whitespace-pre">
              {char}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
