"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import { useCssColors } from "@/hooks/useCssColors";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const SplashCursor = dynamic(() => import("@/components/effects/SplashCursor"), { ssr: false });

// muted-foreground is the dim white: the canvas colour list has no per-colour intensity
const TOKENS = ["--highlight", "--primary", "--muted-foreground"] as const;

/** Fluid canvas behind the hero text. The wrapper is positioned so the canvas is confined to the hero. */
export default function HeroFluid() {
  const colors = useCssColors(TOKENS);
  const reduced = useReducedMotion();
  const coarse = useMediaQuery("(pointer: coarse)");
  if (!colors || reduced) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      <SplashCursor
        contained
        zIndex={0}
        swirl={35}
        momentum={2}
        force={1}
        size={1}
        trail={1.6}
        clickSplash={coarse}
        rainbow={false}
        colors={[colors["--highlight"], colors["--primary"], colors["--muted-foreground"]]}
        colorSpeed={0.4}
        intensity={0.8}
        shading={0.6}
        glow={0.25}
        quality="medium"
      />
    </div>
  );
}
