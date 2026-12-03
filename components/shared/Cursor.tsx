"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const DOT_EASE = 1;
const RING_EASE = 0.18;

/**
 * Custom cursor for fine pointers: a dot plus a lagging ring. The ring grows over `[data-cursor="link"]`
 * and becomes a "View" disc over `[data-cursor="view"]`. Sets `data-cursor-active` on <html> so the
 * native cursor is only hidden while this is mounted.
 */
export default function Cursor() {
  const fine = useMediaQuery("(pointer: fine)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const state = stateRef.current;
    if (!fine || !dot || !ring || !state) return;

    document.documentElement.setAttribute("data-cursor-active", "");
    const pointer = { x: -100, y: -100 };
    const lag = { x: -100, y: -100 };
    let seen = false;
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (seen) return;
      seen = true;
      lag.x = pointer.x;
      lag.y = pointer.y;
      dot.style.opacity = ring.style.opacity = "1";
    };
    const setTarget = (node: EventTarget | null) => {
      const target = node instanceof Element ? node.closest("[data-cursor]") : null;
      state.dataset.state = target?.getAttribute("data-cursor") ?? "";
    };
    const onOver = (event: PointerEvent) => setTarget(event.target);
    const onOut = (event: PointerEvent) => setTarget(event.relatedTarget);

    const tick = () => {
      const ease = reduced ? DOT_EASE : RING_EASE;
      lag.x += (pointer.x - lag.x) * ease;
      lag.y += (pointer.y - lag.y) * ease;
      dot.style.transform = `translate(${pointer.x}px, ${pointer.y}px)`;
      ring.style.transform = `translate(${lag.x}px, ${lag.y}px)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.documentElement.removeAttribute("data-cursor-active");
    };
  }, [fine, reduced]);

  if (!fine) return null;

  return (
    <div aria-hidden>
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[60] -mt-[3px] -ml-[3px] size-1.5 rounded-full bg-highlight opacity-0"
      />
      <div ref={ringRef} className="pointer-events-none fixed top-0 left-0 z-[60] -mt-[18px] -ml-[18px] size-9 opacity-0">
        {/* Scales are the target diameters over the 36px base (56 and 88); the label counter-scales to stay 1:1 */}
        <div
          ref={stateRef}
          className="group grid size-full place-items-center rounded-full border border-foreground/50 transition-[scale,background-color,border-color] duration-300 ease-signal data-[state=link]:scale-[1.55] data-[state=link]:border-highlight data-[state=view]:scale-[2.44] data-[state=view]:border-highlight data-[state=view]:bg-highlight"
        >
          <span className="scale-[0.41] font-mono text-label uppercase text-highlight-foreground opacity-0 transition-opacity duration-200 group-data-[state=view]:opacity-100">
            View
          </span>
        </div>
      </div>
    </div>
  );
}
