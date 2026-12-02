import Hero from "@/components/sections/hero/Hero";
import BuildCard from "@/components/sections/build-card/BuildCard";
import CaseStudies from "@/components/sections/case-studies/CaseStudies";
import Experience from "@/components/sections/experience/Experience";
import Skills from "@/components/sections/skills/Skills";
import Projects from "@/components/sections/projects/Projects";
import Contact from "@/components/sections/contact/Contact";
import SignalLine from "@/components/shared/SignalLine";
import { buildCard } from "@/lib/data";

export default function Home() {
  return (
    <>
      <SignalLine />
      <Hero />
      <BuildCard data={buildCard} />
      <CaseStudies />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}
