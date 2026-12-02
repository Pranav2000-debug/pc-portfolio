import { IconArrowUpRight } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ChipList from "@/components/shared/ChipList";
import ExternalLink from "@/components/shared/ExternalLink";
import type { CaseStudyData } from "@/lib/types";

type CaseStudyHeaderProps = { study: CaseStudyData; privateLabel: string };

export default function CaseStudyHeader({ study, privateLabel }: CaseStudyHeaderProps) {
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
            <ExternalLink href={study.liveUrl}>
              Visit {host}
              <IconArrowUpRight aria-hidden />
            </ExternalLink>
          </Button>
        ) : (
          <Badge variant="highlight">{privateLabel}</Badge>
        )}
      </div>
      <p className="mt-6 text-lg text-muted-foreground">{study.summary}</p>
      <ChipList items={study.stack} label="Stack" className="mt-6" />
    </header>
  );
}
