"use client";

import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

const Starfield = dynamic(() => import("@/components/ui/starfield").then((mod) => mod.Starfield), { ssr: false });

const HAZE = ["var(--primary)", "var(--highlight)"];

type StarfieldSurfaceProps = {
  className?: string;
  interactive?: boolean;
};

/** Starfield texture for dark cards; sits behind content, loads after first paint, still frame with reduced motion. */
export default function StarfieldSurface({ className, interactive = true }: StarfieldSurfaceProps) {
  return (
    <div aria-hidden className={cn("absolute inset-0", className)}>
      <Starfield className="size-full bg-card" hazeColors={HAZE} interactive={interactive} />
    </div>
  );
}
