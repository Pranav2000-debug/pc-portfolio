import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export default function SectionHeader({ index, eyebrow, title, description, className }: SectionHeaderProps) {
  return (
    <header className={cn("mb-12 max-w-2xl", className)}>
      <p className="font-mono text-sm uppercase tracking-widest text-highlight">
        {index} · {eyebrow}
      </p>
      <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-lg text-muted-foreground">{description}</p>}
    </header>
  );
}
