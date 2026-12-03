import type { ReactNode } from "react";
import Link from "next/link";
import ExternalLink from "@/components/shared/ExternalLink";
import { cn } from "@/lib/utils";

type WorkRowProps = {
  /** Mono marker in the first column: the study number or an icon. Decorative. */
  lead: ReactNode;
  title: string;
  kind: string;
  year: string;
  href: string;
  /** Opens in a new tab with the link cursor instead of routing with the "View" cursor. */
  external?: boolean;
  /** Case study slug the cursor-following preview card listens for. */
  previewSlug?: string;
  small?: boolean;
};

const rowClass =
  "group/row group/swap relative grid grid-cols-[1fr_auto] items-center gap-4 border-b border-border py-8 outline-offset-4 transition-opacity duration-300 " +
  "md:grid-cols-[2fr_6fr_3fr_1fr] md:py-9 focus-visible:outline-2 focus-visible:outline-highlight " +
  "group-hover/index:opacity-35 group-hover/index:hover:opacity-100 " +
  "after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-highlight " +
  "after:transition-transform after:duration-500 after:ease-signal hover:after:scale-x-100 focus-visible:after:scale-x-100";

/** One index line: number, title, kind, year. Dims its siblings on hover through the parent's `group/index`. */
export default function WorkRow({ lead, title, kind, year, href, external, previewSlug, small }: WorkRowProps) {
  const content = (
    <>
      <span aria-hidden className="col-span-full flex items-center font-mono text-small text-muted-foreground md:col-span-1">
        {lead}
      </span>
      <h3
        className={cn(
          "col-span-full font-heading font-semibold transition-transform duration-500 ease-signal md:col-span-1",
          "motion-safe:group-hover/row:translate-x-4 motion-safe:group-focus-visible/row:translate-x-4",
          small ? "text-title" : "text-h3",
        )}
      >
        {title}
      </h3>
      <span className="text-small text-muted-foreground">{kind}</span>
      <span className="text-right font-mono text-small">{year}</span>
    </>
  );

  return (
    <li>
      {external ? (
        <ExternalLink href={href} data-cursor="link" className={rowClass}>
          {content}
        </ExternalLink>
      ) : (
        <Link href={href} data-cursor="view" data-preview={previewSlug} className={rowClass}>
          {content}
        </Link>
      )}
    </li>
  );
}
