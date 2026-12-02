import Section from "@/components/shared/Section";
import SectionHeader from "@/components/shared/SectionHeader";
import { caseStudies, caseStudyPrivateLabel, sections } from "@/lib/data";
import CaseStudy from "./CaseStudy";

export default function CaseStudies() {
  return (
    <Section id="work" tier="alt">
      <SectionHeader {...sections.work} />
      <div className="space-y-28 lg:space-y-40">
        {caseStudies.map((study) => (
          <CaseStudy key={study.slug} study={study} privateLabel={caseStudyPrivateLabel} />
        ))}
      </div>
    </Section>
  );
}
