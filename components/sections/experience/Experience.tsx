import Section from "@/components/shared/Section";
import SectionHeader from "@/components/shared/SectionHeader";
import Reveal from "@/components/shared/Reveal";
import { experience, sections } from "@/lib/data";
import ExperienceEntry from "./ExperienceEntry";

export default function Experience() {
  return (
    <Section id="experience" tier="base">
      <SectionHeader {...sections.experience} />
      <div className="grid grid-cols-12 gap-x-4">
        <ol className="col-span-12 ml-1.5 space-y-16 border-l border-border md:col-span-8 md:col-start-3">
          {experience.map((entry) => (
            <Reveal key={entry.company} as="li" inView>
              <ExperienceEntry entry={entry} />
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
