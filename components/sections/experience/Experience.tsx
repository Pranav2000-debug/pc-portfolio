import Section from "@/components/shared/Section";
import SectionHeader from "@/components/shared/SectionHeader";
import { experience } from "@/lib/data";
import ExperienceEntry from "./ExperienceEntry";
import ExperienceReveal from "./ExperienceReveal";

export default function Experience() {
  return (
    <Section id="experience" tier="base">
      <SectionHeader index="02" eyebrow="Experience" title="Where I've worked" />
      <ol className="ml-1.5 max-w-3xl space-y-14 border-l border-border">
        {experience.map((entry) => (
          <ExperienceReveal key={entry.company}>
            <ExperienceEntry entry={entry} />
          </ExperienceReveal>
        ))}
      </ol>
    </Section>
  );
}
