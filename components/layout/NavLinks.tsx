import Link from "next/link";
import ExternalLink from "@/components/shared/ExternalLink";
import { navLinks, siteData } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import SwapIcon from "@/components/shared/SwapIcon";

const linkClass =
  "group/swap inline-flex h-11 items-center rounded-md text-small text-foreground transition-opacity hover:opacity-70 focus-ring";

type NavLinksProps = {
  /** Applied to every link, for the desktop bar versus the mobile panel. */
  className?: string;
  onNavigate?: () => void;
};

export default function NavLinks({ className, onNavigate }: NavLinksProps) {
  return (
    <>
      {navLinks.map((link) => (
        <Link key={link.href} href={link.href} data-cursor="link" className={cn(linkClass, className)} onClick={onNavigate}>
          {link.label}
        </Link>
      ))}
      <ExternalLink href={siteData.resume} data-cursor="link" className={cn(linkClass, className)} onClick={onNavigate}>
        Resume
        <SwapIcon icon={ArrowUpRight} direction="up-right" className="ml-1.5" />
      </ExternalLink>
    </>
  );
}
