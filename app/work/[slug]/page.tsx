import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import Section from "@/components/shared/Section";
import SwapIcon from "@/components/shared/SwapIcon";
import CaseStudyHeader from "@/components/work/CaseStudyHeader";
import CaseStudyStory from "@/components/work/CaseStudyStory";
import NextStudy from "@/components/work/NextStudy";
import { caseStudies, caseStudyPrivateLabel } from "@/lib/data";

type WorkPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) return {};
  const title = `${study.title} | Pranav Chandra`;
  return { title, description: study.summary, openGraph: { title, description: study.summary, type: "article" } };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const index = caseStudies.findIndex((s) => s.slug === slug);
  if (index === -1) notFound();
  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <Section tier="alt" className="pt-32 lg:pt-40">
      <Link
        href="/#work"
        data-cursor="link"
        className="group/swap mb-10 inline-flex h-11 items-center font-mono text-label uppercase text-muted-foreground transition-colors hover:text-foreground focus-ring"
      >
        <SwapIcon icon={ArrowLeft} direction="left" className="mr-2" />
        All work
      </Link>
      <CaseStudyHeader study={study} privateLabel={caseStudyPrivateLabel} />
      <div className="mt-[10vh]">
        <CaseStudyStory study={study} />
      </div>
      <NextStudy next={next} />
    </Section>
  );
}
