import type { BuildCardData } from "@/lib/types";

type StatListProps = { stats: BuildCardData["stats"] };

export default function StatList({ stats }: StatListProps) {
  return (
    <dl className="grid grid-cols-3 gap-4 sm:gap-10">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse gap-2">
          <dt className="font-mono text-[11px] uppercase leading-snug tracking-wide text-muted-foreground sm:text-xs">
            {stat.label}
          </dt>
          <dd className="font-heading text-4xl font-semibold leading-none text-foreground sm:text-6xl">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
