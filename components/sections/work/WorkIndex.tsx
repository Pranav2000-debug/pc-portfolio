import Section from "@/components/shared/Section";
import SectionHeader from "@/components/shared/SectionHeader";
import { caseStudies, sections } from "@/lib/data";
import SideProjects from "./SideProjects";
import WorkPreview from "./WorkPreview";
import WorkRow from "./WorkRow";

export default function WorkIndex() {
  return (
    <Section id="work" tier="alt">
      <SectionHeader {...sections.work} />
      <ol className="group/index border-t border-border">
        {caseStudies.map((study, i) => (
          <WorkRow
            key={study.slug}
            lead={String(i + 1).padStart(2, "0")}
            title={study.title}
            kind={study.kind}
            year={study.year}
            href={`/work/${study.slug}`}
            previewSlug={study.slug}
          />
        ))}
      </ol>
      <SideProjects />
      <WorkPreview
        studies={caseStudies.map(({ slug, diagram, previewCaption }) => ({ slug, diagram, previewCaption }))}
      />
    </Section>
  );
}
