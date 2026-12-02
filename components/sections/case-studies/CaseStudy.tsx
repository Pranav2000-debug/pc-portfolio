"use client";

import { useRef, useState } from "react";
import { useInView, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import type { CaseStudyData } from "@/lib/types";
import ArchitectureDiagram from "./ArchitectureDiagram";
import CaseStudyHeader from "./CaseStudyHeader";
import StepList from "./StepList";

type CaseStudyProps = { study: CaseStudyData; privateLabel: string };

export default function CaseStudy({ study, privateLabel }: CaseStudyProps) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reduce = useReducedMotion();
  const stepsRef = useRef<HTMLDivElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const entered = useInView(diagramRef, { once: true, amount: 0.4 });

  // Progress 0..1 across the steps; each step owns a quarter, switching as its top crosses mid-screen.
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ["start 50%", "end 50%"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!isDesktop) return;
    setActive(Math.min(study.steps.length - 1, Math.max(0, Math.floor(p * study.steps.length))));
  });

  const diagramStep = isDesktop ? active : entered ? study.steps.length - 1 : -1;

  return (
    <article aria-labelledby={`${study.slug}-title`} className="grid grid-cols-1 gap-10 lg:grid-cols-[5fr_7fr] lg:gap-x-12 lg:gap-y-16">
      <div className="lg:col-span-2">
        <CaseStudyHeader study={study} privateLabel={privateLabel} />
      </div>
      <div ref={diagramRef} className="min-w-0 lg:sticky lg:top-24 lg:col-start-2 lg:row-start-2 lg:self-start">
        <ArchitectureDiagram diagram={study.diagram} activeStep={diagramStep} sequential={!isDesktop} />
      </div>
      <div ref={stepsRef} className="min-w-0 lg:col-start-1 lg:row-start-2">
        <StepList steps={study.steps} activeStep={isDesktop && !reduce ? active : null} />
      </div>
    </article>
  );
}
