import { sideProjects } from "@/lib/data";
import WorkRow from "./WorkRow";

export default function SideProjects() {
  return (
    <div className="mt-[12vh]">
      <p id="side-projects" className="mb-4 font-mono text-label uppercase text-muted-foreground">
        Side projects
      </p>
      <ol aria-labelledby="side-projects" className="group/index border-t border-border">
        {sideProjects.map((project) => (
          <WorkRow
            key={project.title}
            lead="↗"
            title={project.title}
            kind={project.kind}
            year={project.year}
            href={project.href}
            external
            small
          />
        ))}
      </ol>
    </div>
  );
}
