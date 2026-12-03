import { cn } from "@/lib/utils";

/** "↗" that flies out to the top right and is replaced by a second one from the bottom left on `group` hover or focus. */
export default function FlyArrow({ className }: { className?: string }) {
  const fly =
    "absolute inset-0 grid place-items-center transition-transform duration-500 ease-signal motion-reduce:transition-none";
  return (
    <span aria-hidden className={cn("relative inline-block size-[1em] overflow-hidden", className)}>
      <span className={cn(fly, "group-hover:translate-x-full group-hover:-translate-y-full group-focus-visible:translate-x-full group-focus-visible:-translate-y-full")}>
        ↗
      </span>
      <span className={cn(fly, "-translate-x-full translate-y-full text-highlight group-hover:translate-0 group-focus-visible:translate-0")}>
        ↗
      </span>
    </span>
  );
}
