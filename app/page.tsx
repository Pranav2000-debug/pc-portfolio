import Hero from "@/components/sections/hero/Hero";
import BuildCard from "@/components/sections/build-card/BuildCard";
import WorkIndex from "@/components/sections/work/WorkIndex";
import Experience from "@/components/sections/experience/Experience";
import Skills from "@/components/sections/skills/Skills";
import Contact from "@/components/sections/contact/Contact";
import { buildCard } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />
      <BuildCard data={buildCard} />
      <WorkIndex />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
