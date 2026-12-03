export type Cta = {
  label: string;
  href: string;
  external?: boolean;
  variant: "default" | "outline" | "ghost";
};

export type SiteData = {
  name: string;
  role: string;
  title: string;
  company: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  resume: string;
  initials: string;
};

export type NavLink = { label: string; href: string };

export type PitchSegment = { text: string; em?: boolean };

export type HeroData = {
  nameLines: [string, string];
  role: string;
  now: string;
  pitch: PitchSegment[];
  stack: string[];
  ctas: Cta[];
};

export type TimelineTick = {
  month: string;
  year: number;
  marker?: string;
  live?: boolean;
};

export type BuildCardData = {
  eyebrow: string;
  headline: string;
  stats: { value: string; label: string }[];
  timeline: TimelineTick[];
};

export type CaseStepTitle = "Problem" | "Breakdown" | "Design" | "Shipped";

export type CaseStep = { title: CaseStepTitle; lines: string[] };

export type DiagramNodeData = {
  id: string;
  label: string;
  x: number;
  y: number;
  emphasis?: "primary" | "highlight";
};

export type Diagram = {
  nodes: DiagramNodeData[];
  edges: [string, string][];
};

export type CaseStudyData = {
  slug: string;
  title: string;
  label: string;
  kind: string;
  year: string;
  previewCaption: string;
  role: string;
  period: string;
  summary: string;
  steps: [CaseStep, CaseStep, CaseStep, CaseStep];
  stack: string[];
  diagram: Diagram;
};

export type ExperienceRole = {
  title: string;
  period: string;
  bullets: string[];
};

export type ExperienceEntryData = {
  company: string;
  location: string;
  roles: ExperienceRole[];
};

export type SkillTier = {
  id: "frontend" | "backend" | "data" | "practice";
  title: string;
  description: string;
  skills: string[];
};

export type SideProject = {
  title: string;
  kind: string;
  year: string;
  href: string;
  github: string;
};

export type ContactData = {
  heading: string;
  blurb: string;
  emailLabel: string;
  email: string;
  linkedin: string;
  github: string;
};

export type SectionCopy = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export type SectionKey = "work" | "experience" | "skills" | "contact";
