import Section from "@/components/shared/Section";
import SectionHeader from "@/components/shared/SectionHeader";
import { skillTiers } from "@/lib/data";
import SkillTile from "./SkillTile";

export default function Skills() {
  return (
    <Section id="skills" tier="alt-2">
      <SectionHeader index="04" eyebrow="Skills" title="What I work with" />
      <div className="grid gap-6 md:grid-cols-3">
        {skillTiers.map((tier) => (
          <SkillTile key={tier.id} tier={tier} />
        ))}
      </div>
    </Section>
  );
}
