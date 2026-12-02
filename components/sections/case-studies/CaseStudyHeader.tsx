import { IconArrowUpRight } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Chip from "@/components/shared/Chip";
import type { CaseStudy } from "@/lib/types";

export default function CaseStudyHeader({ study }: { study: CaseStudy }) {
  const host = study.liveUrl ? new URL(study.liveUrl).hostname.replace(/^www\./, "") : null;
  return (
    <header className="max-w-3xl">
      <p className="font-mono text-sm uppercase tracking-widest text-highlight">{study.label}</p>
      <h3 id={`${study.slug}-title`} className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{study.title}</h3>
      <p className="mt-3 text-sm text-muted-foreground">
        {study.role} · {study.period}
      </p>
      <div className="mt-5">
        {study.privacy === "live" && study.liveUrl ? (
          <Button asChild variant="highlight" size="lg">
            <a href={study.liveUrl} target="_blank" rel="noopener noreferrer">
              Visit {host}
              <IconArrowUpRight aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Button>
        ) : (
          <Badge variant="highlight">Company work · private</Badge>
        )}
      </div>
      <p className="mt-6 text-lg text-muted-foreground">{study.summary}</p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
        {study.stack.map((item) => (
          <li key={item}>
            <Chip>{item}</Chip>
          </li>
        ))}
      </ul>
    </header>
  );
}
