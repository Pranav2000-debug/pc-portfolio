import type { ExperienceEntryData } from "@/lib/types";

export default function ExperienceEntry({ entry }: { entry: ExperienceEntryData }) {
  return (
    <>
      <div className="pl-8">
        <h3 className="font-heading text-h3 font-bold text-foreground">{entry.company}</h3>
        <p className="mt-2 font-mono text-label uppercase text-muted-foreground">{entry.location}</p>
      </div>
      <div className="mt-8 space-y-10">
        {entry.roles.map((role) => (
          <div key={role.title} className="relative pl-8">
            <span
              aria-hidden
              className="absolute top-1.5 -left-[6.5px] size-3 rounded-full bg-highlight ring-4 ring-background"
            />
            <h4 className="font-heading text-title font-semibold text-foreground">{role.title}</h4>
            <p className="mt-2 font-mono text-label uppercase text-muted-foreground">{role.period}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-lead text-muted-foreground marker:text-muted-foreground">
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
