"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import { useCssColors } from "@/hooks/useCssColors";
import { cn } from "@/lib/utils";

const Dither = dynamic(() => import("./Dither"), { ssr: false });

const TOKENS = ["--primary", "--highlight", "--card"] as const;

type DitherSurfaceProps = {
  className?: string;
  interactive?: boolean;
};

/** Low-contrast Dither texture for dark cards; sits behind content, loads after first paint. */
export default function DitherSurface({ className, interactive = true }: DitherSurfaceProps) {
  const colors = useCssColors(TOKENS);
  const reduced = useReducedMotion();
  if (!colors) return null;

  return (
    <div aria-hidden className={cn("pointer-events-auto absolute inset-0 opacity-40", className)}>
      <Dither
        waveColor={colors["--primary"]}
        backgroundColor={colors["--card"]}
        palette={[colors["--card"], colors["--primary"], colors["--highlight"]]}
        waveSpeed={0.03}
        waveFrequency={2.5}
        waveAmplitude={0.3}
        colorNum={3}
        pixelSize={2}
        disableAnimation={!!reduced}
        enableMouseInteraction={interactive && !reduced}
        mouseEffect="ripple"
      />
    </div>
  );
}
