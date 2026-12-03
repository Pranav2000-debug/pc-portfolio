import Link from "next/link";
import type { CaseStudyData } from "@/lib/types";

type NextStudyProps = { next: Pick<CaseStudyData, "slug" | "title"> };

export default function NextStudy({ next }: NextStudyProps) {
  return (
    <nav aria-label="More work" className="mt-[16vh] border-t border-border pt-8">
      <Link href={`/work/${next.slug}`} data-cursor="view" className="group/next block rounded-md focus-ring">
        <span className="font-mono text-label uppercase text-muted-foreground">Next study</span>
        <span className="mt-3 block font-heading text-h3 font-semibold transition-transform duration-500 ease-signal motion-safe:group-hover/next:translate-x-4 motion-safe:group-focus-visible/next:translate-x-4">
          {next.title} <span aria-hidden>→</span>
        </span>
      </Link>
      <Link
        href="/#work"
        data-cursor="link"
        className="mt-8 inline-flex h-11 items-center font-mono text-label uppercase text-muted-foreground transition-colors hover:text-foreground focus-ring"
      >
        <span aria-hidden>←&nbsp;</span>All work
      </Link>
    </nav>
  );
}
