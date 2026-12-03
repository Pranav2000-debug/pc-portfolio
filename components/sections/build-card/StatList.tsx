import type { BuildCardData } from "@/lib/types";

type StatListProps = { stats: BuildCardData["stats"] };

export default function StatList({ stats }: StatListProps) {
  return (
    <dl className="grid grid-cols-3 gap-4 sm:gap-10">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse gap-2">
          <dt className="font-mono text-label uppercase text-muted-foreground">
            {stat.label}
          </dt>
          <dd className="font-heading text-h3 font-bold text-foreground">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
