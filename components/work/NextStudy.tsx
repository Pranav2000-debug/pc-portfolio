import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SwapIcon from "@/components/shared/SwapIcon";
import type { CaseStudyData } from "@/lib/types";

type NextStudyProps = { next: Pick<CaseStudyData, "slug" | "title"> };

export default function NextStudy({ next }: NextStudyProps) {
  return (
    <nav aria-label="More work" className="mt-[16vh] border-t border-border pt-8">
      <Link href={`/work/${next.slug}`} data-cursor="view" className="group/next group/swap block rounded-md focus-ring">
        <span className="font-mono text-label uppercase text-muted-foreground">Next study</span>
        <span className="mt-3 flex items-center gap-3 font-heading text-h3 font-semibold transition-transform duration-500 ease-signal motion-safe:group-hover/next:translate-x-4 motion-safe:group-focus-visible/next:translate-x-4">
          {next.title}
          <SwapIcon icon={ArrowRight} direction="right" className="size-6" />
        </span>
      </Link>
      <Link
        href="/#work"
        data-cursor="link"
        className="group/swap mt-8 inline-flex h-11 items-center font-mono text-label uppercase text-muted-foreground transition-colors hover:text-foreground focus-ring"
      >
        <SwapIcon icon={ArrowLeft} direction="left" className="mr-2" />
        All work
      </Link>
    </nav>
  );
}
