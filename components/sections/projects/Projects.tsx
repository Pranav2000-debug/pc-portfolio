import Section from "@/components/shared/Section";
import SectionHeader from "@/components/shared/SectionHeader";
import { personalProjects } from "@/lib/data";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <Section id="projects" tier="base">
      <SectionHeader index="05" eyebrow="Personal projects" title="Built on my own time" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {personalProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
