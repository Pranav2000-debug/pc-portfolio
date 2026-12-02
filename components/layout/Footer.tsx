import { ArrowUp, Mail } from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import Container from "@/components/shared/Container";
import { siteData } from "@/lib/data";

const iconLink =
  "inline-flex size-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none [&_svg]:size-5";

const socials = [
  { label: "GitHub", href: siteData.github, icon: IconBrandGithub, external: true },
  { label: "LinkedIn", href: siteData.linkedin, icon: IconBrandLinkedin, external: true },
  { label: "Email", href: `mailto:${siteData.email}`, icon: Mail, external: false },
];

export default function Footer() {
  return (
    <footer data-bg="base" className="border-t border-border bg-background py-8">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-heading font-bold text-foreground">{siteData.name}</p>
          <p className="mt-1 font-mono text-sm text-muted-foreground">
            {siteData.role} · {siteData.company}
          </p>
        </div>

        <ul className="flex items-center gap-1">
          {socials.map(({ label, href, icon: Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                className={iconLink}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              >
                <Icon aria-hidden />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} {siteData.name}</p>
          <a
            href="#top"
            className="inline-flex h-11 items-center gap-1.5 rounded-md text-foreground transition-colors hover:text-highlight focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            Back to top
            <ArrowUp aria-hidden className="size-4" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
