export type Cta = {
  label: string;
  href: string;
  external?: boolean;
  variant: "default" | "outline" | "ghost";
};

export type SiteData = {
  name: string;
  role: string;
  company: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  resume: string;
  initials: string;
};

export type NavLink = { label: string; href: string };

export type HeroData = {
  eyebrow: string;
  headline: string;
  subline: string;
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
  role: string;
  period: string;
  privacy: "private" | "live";
  liveUrl?: string;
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
  id: "deep" | "work-in" | "practice";
  title: string;
  description: string;
  skills: string[];
};

export type PersonalProject = {
  title: string;
  subtitle: string;
  status: "ongoing" | "completed";
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl: string;
  image: string;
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

export type SectionKey = "work" | "experience" | "skills" | "projects" | "contact";
