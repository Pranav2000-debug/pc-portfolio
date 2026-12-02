import ExternalLink from "@/components/shared/ExternalLink";
import { Button } from "@/components/ui/button";
import { navLinks, siteData } from "@/lib/data";

const linkClass =
  "inline-flex h-11 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-ring";

type NavLinksProps = {
  /** Applied to the Resume button, which differs in spacing between the desktop bar and the mobile panel. */
  className?: string;
  onNavigate?: () => void;
};

export default function NavLinks({ className, onNavigate }: NavLinksProps) {
  return (
    <>
      {navLinks.map((link) => (
        <a key={link.href} href={link.href} className={linkClass} onClick={onNavigate}>
          {link.label}
        </a>
      ))}
      <Button asChild variant="outline" size="lg" className={className}>
        <ExternalLink href={siteData.resume} onClick={onNavigate}>
          Resume
        </ExternalLink>
      </Button>
    </>
  );
}
