import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const SWAP =
  "absolute inset-0 size-full transition-transform duration-380 ease-[cubic-bezier(.3,.7,.2,1)] motion-reduce:transition-none";
const DIRECTION = {
  "up-right": {
    Icon: ArrowUpRight,
    out: "group-hover/swap:translate-x-[130%] group-hover/swap:-translate-y-[130%] group-focus-visible/swap:translate-x-[130%] group-focus-visible/swap:-translate-y-[130%]",
    start: "-translate-x-[130%] translate-y-[130%]",
  },
  right: {
    Icon: ArrowRight,
    out: "group-hover/swap:translate-x-[130%] group-focus-visible/swap:translate-x-[130%]",
    start: "-translate-x-[130%]",
  },
};

/**
 * Two stacked arrows: on hover or focus of the nearest `group/swap` ancestor the first flies off in the arrow's
 * direction and the second slides in behind it.
 */
export default function SwapArrow({
  direction = "up-right",
  className,
}: {
  direction?: keyof typeof DIRECTION;
  className?: string;
}) {
  const { Icon, out, start } = DIRECTION[direction];
  return (
    <span aria-hidden className={cn("relative inline-block size-4 shrink-0 overflow-hidden", className)}>
      <Icon className={cn(SWAP, out)} />
      <Icon
        className={cn(
          SWAP,
          start,
          "text-highlight group-hover/swap:translate-x-0 group-hover/swap:translate-y-0 group-focus-visible/swap:translate-x-0 group-focus-visible/swap:translate-y-0",
        )}
      />
    </span>
  );
}
