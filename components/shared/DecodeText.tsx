"use client";

import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const GLYPHS = "01{}[]<>/\\=+*#$%&;:_|";
const STEP_MS = 50;

type DecodeTextProps = {
  text: string;
  className?: string;
  as?: React.ElementType;
  /** Time in ms for the last character to resolve, after `delay`. */
  duration?: number;
  /** Time in ms the glyphs scramble before the first character resolves. */
  delay?: number;
};

/**
 * Text that resolves left to right from random mono glyphs into the final type. The server and first client render
 * show the final text; the decode starts after mount unless reduced motion is on. While it runs, the real characters
 * stay in the DOM at their final position (invisible until resolved), so layout never shifts and screen readers
 * read the final text; the glyphs are aria-hidden overlays.
 */
export default function DecodeText({ text, className, as: Tag = "span", duration = 1200, delay = 250 }: DecodeTextProps) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [step, setStep] = useState<number | null>(null);

  useEffect(() => {
    if (reduced) return;
    const start = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      const next = Math.max(0, Math.floor((now - start) / STEP_MS));
      setStep(next);
      if (next * STEP_MS - delay < duration) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduced, delay, duration]);

  const chars = Array.from(text);
  const progress = step === null ? 1 : Math.min(1, Math.max(0, (step * STEP_MS - delay) / duration));
  const resolved = Math.floor(progress * chars.length);

  if (reduced || step === null || resolved >= chars.length) return <Tag className={className}>{text}</Tag>;

  return (
    <Tag className={className}>
      {chars.map((char, i) => {
        if (char === " ") return " ";
        const done = i < resolved;
        return (
          <span key={i} className="relative">
            <span className={cn(!done && "opacity-0")}>{char}</span>
            {!done && (
              <span aria-hidden className="absolute top-0 left-1/2 -translate-x-1/2 font-mono whitespace-nowrap text-highlight">
                {GLYPHS[(i * 7 + step * 13 + ((i * step) % 11)) % GLYPHS.length]}
              </span>
            )}
          </span>
        );
      })}
    </Tag>
  );
}
