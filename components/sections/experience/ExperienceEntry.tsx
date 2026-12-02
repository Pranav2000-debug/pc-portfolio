import type { ExperienceEntry as ExperienceEntryData } from "@/lib/types";

export default function ExperienceEntry({ entry }: { entry: ExperienceEntryData }) {
  return (
    <>
      <div className="pl-8">
        <h3 className="font-heading text-xl font-semibold text-foreground">{entry.company}</h3>
        <p className="mt-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">{entry.location}</p>
      </div>
      <div className="mt-6 space-y-8">
        {entry.roles.map((role) => (
          <div key={role.title} className="relative pl-8">
            <span
              aria-hidden
              className="absolute top-1.5 -left-[6.5px] size-3 rounded-full bg-highlight ring-4 ring-background"
            />
            <h4 className="font-medium text-foreground">{role.title}</h4>
            <p className="mt-1 font-mono text-xs text-muted-foreground">{role.period}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground marker:text-muted-foreground">
              {role.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
