import Section from "@/components/shared/Section";
import SectionHeader from "@/components/shared/SectionHeader";
import { caseStudies } from "@/lib/data";
import CaseStudy from "./CaseStudy";

export default function CaseStudies() {
  return (
    <Section id="work" tier="alt">
      <SectionHeader
        index="01"
        eyebrow="Company work"
        title="Case studies"
        description="Private company projects, described at architecture level. Scroll each one to watch the system get built."
      />
      <div className="space-y-28 lg:space-y-40">
        {caseStudies.map((study) => (
          <CaseStudy key={study.slug} study={study} />
        ))}
      </div>
    </Section>
  );
}
