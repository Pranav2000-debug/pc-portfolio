import { ArrowUp, ArrowUpRight } from "lucide-react";
import Container from "@/components/shared/Container";
import ExternalLink from "@/components/shared/ExternalLink";
import SwapIcon from "@/components/shared/SwapIcon";
import { siteData } from "@/lib/data";

const linkClass =
  "group/swap inline-flex min-h-11 items-center gap-1.5 rounded-md font-mono text-label uppercase text-muted-foreground transition-colors hover:text-foreground focus-ring";

const external = [
  { label: "GitHub", href: siteData.github },
  { label: "LinkedIn", href: siteData.linkedin },
  { label: "Resume", href: siteData.resume },
];

export default function Footer() {
  return (
    <footer data-bg="base" className="border-t border-border bg-background pb-[4vh] pt-[14vh]">
      <Container>
        <a
          href={`mailto:${siteData.email}`}
          data-cursor="link"
          className="block rounded-md font-heading text-[clamp(56px,13vw,220px)] font-bold leading-[0.9] tracking-[-0.045em] text-foreground focus-ring"
        >
          Let&apos;s <span className="text-highlight">talk</span>.
        </a>

        <div className="mt-[8vh] flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
          <ul className="flex flex-wrap items-center gap-x-6">
            <li>
              <a href={`mailto:${siteData.email}`} data-cursor="link" className={linkClass}>
                {siteData.email}
              </a>
            </li>
            {external.map(({ label, href }) => (
              <li key={label}>
                <ExternalLink href={href} data-cursor="link" className={linkClass}>
                  {label}
                  <SwapIcon icon={ArrowUpRight} direction="up-right" />
                </ExternalLink>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-6 font-mono text-label uppercase text-muted-foreground">
            <p>
              © {new Date().getFullYear()} {siteData.name}
            </p>
            <a href="#top" data-cursor="link" className={`${linkClass} hover:text-highlight`}>
              Back to top
              <SwapIcon icon={ArrowUp} direction="up" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
