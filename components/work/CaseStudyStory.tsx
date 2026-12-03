"use client";

import { useRef, useState } from "react";
import { useInView, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import type { CaseStudyData } from "@/lib/types";
import ArchitectureDiagram from "./ArchitectureDiagram";
import StepList from "./StepList";

type CaseStudyStoryProps = { study: CaseStudyData };

/** Sticky diagram beside the four-step story on desktop; stacked and drawn on enter below lg. */
export default function CaseStudyStory({ study }: CaseStudyStoryProps) {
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
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[5fr_7fr] lg:gap-x-12">
      <div ref={diagramRef} className="min-w-0 lg:sticky lg:top-24 lg:col-start-2 lg:self-start">
        <ArchitectureDiagram diagram={study.diagram} activeStep={diagramStep} sequential={!isDesktop} />
      </div>
      <div ref={stepsRef} className="min-w-0 lg:col-start-1 lg:row-start-1">
        <StepList steps={study.steps} activeStep={isDesktop && !reduce ? active : null} />
      </div>
    </div>
  );
}
