import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { IconBrandGithub } from "@tabler/icons-react";
import Chip from "@/components/shared/Chip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { PersonalProject } from "@/lib/types";

export default function ProjectCard({ project }: { project: PersonalProject }) {
  return (
    <article className="flex flex-col rounded-xl border border-border bg-card p-3 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-input motion-reduce:transition-none motion-reduce:hover:transform-none">
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-secondary">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width: 1152px) 360px, (min-width: 768px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
        <Badge variant={project.status === "ongoing" ? "highlight" : "outline"} className="font-mono capitalize">
          {project.status}
        </Badge>
        <h3 className="mt-3 font-heading text-xl font-semibold text-foreground">{project.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{project.subtitle}</p>
        <p className="mt-3 line-clamp-4 text-sm text-muted-foreground">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <li key={item}>
              <Chip>{item}</Chip>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {project.liveUrl && (
            <Button asChild variant="outline" size="lg">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live site for ${project.title} (opens in a new tab)`}
              >
                <ExternalLink aria-hidden />
                Live
              </a>
            </Button>
          )}
          <Button asChild variant="outline" size="lg">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${project.title} (opens in a new tab)`}
            >
              <IconBrandGithub aria-hidden />
              GitHub
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}
