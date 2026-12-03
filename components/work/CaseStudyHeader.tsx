import type { CaseStudyData } from "@/lib/types";

type CaseStudyHeaderProps = { study: CaseStudyData; privateLabel: string };

export default function CaseStudyHeader({ study, privateLabel }: CaseStudyHeaderProps) {
  const meta = [
    { label: "Role", value: study.role },
    { label: "Period", value: study.period },
    { label: "Stack", value: study.stack.join(", ") },
    { label: "Access", value: privateLabel },
  ];
  return (
    <header>
      <p className="font-mono text-label uppercase text-highlight">{study.kind}</p>
      <h1 className="mt-4 mb-[6vh] max-w-[14ch] font-heading text-h1 font-bold">{study.title}</h1>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-6 border-t border-border pt-5 md:grid-cols-4">
        {meta.map(({ label, value }) => (
          <div key={label}>
            <dt className="mb-1.5 font-mono text-label uppercase text-muted-foreground">{label}</dt>
            <dd className="text-small text-foreground">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-[6vh] max-w-[60ch] text-lead text-muted-foreground">{study.summary}</p>
    </header>
  );
}
