import Section from "@/components/shared/Section";
import SectionHeader from "@/components/shared/SectionHeader";
import Reveal from "@/components/shared/Reveal";
import { experience, sections } from "@/lib/data";
import ExperienceEntry from "./ExperienceEntry";

export default function Experience() {
  return (
    <Section id="experience" tier="base">
      <SectionHeader {...sections.experience} />
      <ol className="ml-1.5 max-w-3xl space-y-14 border-l border-border">
        {experience.map((entry) => (
          <Reveal key={entry.company} as="li" inView>
            <ExperienceEntry entry={entry} />
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
