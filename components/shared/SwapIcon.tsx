import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const SWAP =
  "absolute inset-0 size-full transition-transform duration-380 ease-[cubic-bezier(.3,.7,.2,1)] motion-reduce:transition-none";

const DIRECTION = {
  "up-right": {
    out: "group-hover/swap:translate-x-[130%] group-hover/swap:-translate-y-[130%] group-focus-visible/swap:translate-x-[130%] group-focus-visible/swap:-translate-y-[130%]",
    start: "-translate-x-[130%] translate-y-[130%]",
    rest: "group-hover/swap:translate-x-0 group-hover/swap:translate-y-0 group-focus-visible/swap:translate-x-0 group-focus-visible/swap:translate-y-0",
  },
  right: {
    out: "group-hover/swap:translate-x-[130%] group-focus-visible/swap:translate-x-[130%]",
    start: "-translate-x-[130%]",
    rest: "group-hover/swap:translate-x-0 group-focus-visible/swap:translate-x-0",
  },
  left: {
    out: "group-hover/swap:-translate-x-[130%] group-focus-visible/swap:-translate-x-[130%]",
    start: "translate-x-[130%]",
    rest: "group-hover/swap:translate-x-0 group-focus-visible/swap:translate-x-0",
  },
  up: {
    out: "group-hover/swap:-translate-y-[130%] group-focus-visible/swap:-translate-y-[130%]",
    start: "translate-y-[130%]",
    rest: "group-hover/swap:translate-y-0 group-focus-visible/swap:translate-y-0",
  },
};

type SwapIconProps = {
  icon: LucideIcon;
  /** Where the first icon flies off to; the second slides in from the opposite side. */
  direction: keyof typeof DIRECTION;
  /** Colour of the incoming icon: highlight on plain links, currentColor on filled buttons where cyan would lose contrast. */
  tone?: "highlight" | "current";
  className?: string;
};

/**
 * Two stacked copies of an icon: on hover or focus of the nearest `group/swap` ancestor the first flies off in
 * `direction` and the second slides in behind it.
 */
export default function SwapIcon({ icon: Icon, direction, tone = "highlight", className }: SwapIconProps) {
  const { out, start, rest } = DIRECTION[direction];
  return (
    <span aria-hidden className={cn("relative inline-block size-4 shrink-0 overflow-hidden", className)}>
      <Icon className={cn(SWAP, out)} />
      <Icon className={cn(SWAP, start, tone === "highlight" && "text-highlight", rest)} />
    </span>
  );
}
