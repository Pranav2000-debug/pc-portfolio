import { ArrowUpRight, Mail } from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import StarfieldSurface from "@/components/effects/StarfieldSurface";
import ExternalLink from "@/components/shared/ExternalLink";
import SwapIcon from "@/components/shared/SwapIcon";
import type { ContactData } from "@/lib/types";

const linkClass =
  "group/swap inline-flex min-h-11 items-center gap-2 rounded-md text-foreground transition-colors hover:text-highlight focus-ring";

type ContactCtaProps = Pick<ContactData, "emailLabel" | "email" | "linkedin" | "github">;

export default function ContactCta({ emailLabel, email, linkedin, github }: ContactCtaProps) {
  return (
    <div className="relative h-full overflow-hidden rounded-xl border bg-card">
      <StarfieldSurface interactive={false} />
      <div className="relative flex h-full flex-col justify-between gap-10 bg-card/70 p-6 sm:p-8">
        <div>
          <p className="font-mono text-label uppercase text-muted-foreground">{emailLabel}</p>
          <a
            href={`mailto:${email}`}
            className={`${linkClass} mt-3 gap-3 break-all font-heading text-title font-semibold`}>
            <Mail aria-hidden className="size-6 shrink-0 text-highlight" />
            {email}
          </a>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          <li>
            <ExternalLink href={linkedin} className={linkClass}>
              <IconBrandLinkedin aria-hidden className="size-5" />
              LinkedIn
              <SwapIcon icon={ArrowUpRight} direction="up-right" />
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={github} className={linkClass}>
              <IconBrandGithub aria-hidden className="size-5" />
              GitHub
              <SwapIcon icon={ArrowUpRight} direction="up-right" />
            </ExternalLink>
          </li>
        </ul>
      </div>
    </div>
  );
}
