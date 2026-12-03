"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import ArchitectureDiagram from "@/components/work/ArchitectureDiagram";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import type { CaseStudyData } from "@/lib/types";

const CARD = { w: 480, h: 340 };
const EDGE = 16;
const EASE = 0.1;

type Study = Pick<CaseStudyData, "slug" | "diagram" | "previewCaption">;

/**
 * Card that trails the pointer and opens over a work row (`[data-preview="<slug>"]`), drawing that
 * study's diagram. Rows are found by event delegation, so they stay Server Components.
 */
export default function WorkPreview({ studies }: { studies: Study[] }) {
  const fine = useMediaQuery("(pointer: fine)");
  const reduced = !!useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  // `n` changes on every hover so the diagram remounts and draws again.
  const [shown, setShown] = useState<{ slug: string; n: number } | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!fine || !card) return;

    const pointer = { x: -CARD.w, y: -CARD.h };
    const lag = { ...pointer };
    let row: Element | null = null;
    let frame = 0;

    const onOver = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      const next = event.target instanceof Element ? event.target.closest("[data-preview]") : null;
      if (next === row) return;
      row = next;
      const slug = next?.getAttribute("data-preview");
      if (!slug) return setOpen(false);
      lag.x = pointer.x;
      lag.y = pointer.y;
      setShown((prev) => ({ slug, n: (prev?.n ?? 0) + 1 }));
      setOpen(true);
    };
    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const onLeave = () => {
      row = null;
      setOpen(false);
    };

    const tick = () => {
      const ease = reduced ? 1 : EASE;
      lag.x += (pointer.x - lag.x) * ease;
      lag.y += (pointer.y - lag.y) * ease;
      const x = Math.min(lag.x + 28, window.innerWidth - CARD.w - EDGE);
      const y = Math.min(Math.max(lag.y - CARD.h / 2, EDGE), window.innerHeight - CARD.h - EDGE);
      const tilt = reduced ? 0 : (pointer.x - lag.x) * 0.03;
      card.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [fine, reduced]);

  if (!fine) return null;
  const study = studies.find((s) => s.slug === shown?.slug);

  return (
    <div
      ref={cardRef}
      aria-hidden
      data-open={open ? "" : undefined}
      style={{ width: CARD.w, height: CARD.h }}
      className="pointer-events-none fixed top-0 left-0 z-30 overflow-hidden rounded-2xl border border-border bg-card will-change-transform [clip-path:inset(50%_round_1.25rem)] transition-[clip-path] duration-500 ease-signal motion-reduce:transition-none data-[open]:[clip-path:inset(0_round_1.25rem)]"
    >
      <div className="absolute inset-0 [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_12%,transparent)_1px,transparent_1px)] [background-size:16px_16px]" />
      <div className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-highlight to-transparent to-70%" />
      {study && (
        <>
          <div className="absolute inset-x-[18px] top-[18px] bottom-10 flex items-center">
            <ArchitectureDiagram key={shown?.n} diagram={study.diagram} activeStep={3} compact />
          </div>
          <p className="absolute bottom-3.5 left-[18px] font-mono text-label text-muted-foreground">
            {study.previewCaption}
          </p>
        </>
      )}
    </div>
  );
}
