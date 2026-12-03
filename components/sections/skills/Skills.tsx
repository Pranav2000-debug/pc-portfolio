import Section from "@/components/shared/Section";
import SectionHeader from "@/components/shared/SectionHeader";
import { sections, skillTiers } from "@/lib/data";
import SkillTile from "./SkillTile";

export default function Skills() {
  return (
    <Section id="skills" tier="alt-2">
      <SectionHeader {...sections.skills} />
      <div className="grid grid-cols-12 gap-x-4">
        <div className="col-span-12 grid gap-6 md:grid-cols-2 lg:col-span-10 lg:col-start-3">
          {skillTiers.map((tier) => (
            <SkillTile key={tier.id} tier={tier} />
          ))}
        </div>
      </div>
    </Section>
  );
}
