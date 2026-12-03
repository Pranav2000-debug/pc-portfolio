import type {
  BuildCardData,
  CaseStudyData,
  ContactData,
  ExperienceEntryData,
  HeroData,
  NavLink,
  SectionCopy,
  SectionKey,
  SideProject,
  SiteData,
  SkillTier,
} from "./types";

export const siteData: SiteData = {
  name: "Pranav Chandra",
  role: "Software Engineer",
  title: "Full-stack & platform engineer",
  company: "Ahoy Labs",
  location: "Remote",
  email: "pranav.ch410@gmail.com",
  github: "https://github.com/Pranav2000-debug",
  linkedin: "https://www.linkedin.com/in/pranav-chandra-b8843818b/",
  resume: "/resume/Pranav-Resume_20260118_054457_0000.pdf",
  initials: "PC",
};

export const navLinks: NavLink[] = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export const hero: HeroData = {
  nameLines: ["Pranav", "Chandra"],
  role: "Full-stack & platform engineer.",
  now: "Currently at Ahoy Labs",
  pitch: [
    { text: "I build " },
    { text: "web apps and the APIs behind them", em: true },
    {
      text: ", and the tooling that keeps a team shipping. TypeScript and Node by default, Python when the job needs it.",
    },
  ],
  stack: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Redis",
    "Docker",
    "WebGL",
    "Vitest",
    "Playwright",
  ],
  ctas: [
    { label: "See the work", href: "#work", variant: "default" },
    { label: "GitHub", href: siteData.github, external: true, variant: "outline" },
    { label: "Resume", href: siteData.resume, external: true, variant: "ghost" },
  ],
};

export const buildCard: BuildCardData = {
  eyebrow: "[ how I work ]",
  headline: "From spec to shipped.",
  stats: [
    { value: "3", label: "products I've built on" },
    { value: "2", label: "sides of the stack" },
    { value: "1", label: "dev workflow my team uses" },
  ],
  timeline: [
    { month: "Mar", year: 2026, marker: "intern" },
    { month: "Apr", year: 2026 },
    { month: "May", year: 2026 },
    { month: "Jun", year: 2026 },
    { month: "Jul", year: 2026 },
    { month: "Aug", year: 2026 },
    { month: "Sep", year: 2026 },
    { month: "Oct", year: 2026 },
    { month: "Nov", year: 2026, marker: "full-time" },
    { month: "Dec", year: 2026, live: true },
  ],
};

export const caseStudies: CaseStudyData[] = [
  {
    slug: "spec-driven-ai-plugin",
    title: "Spec-driven AI dev workflow",
    label: "Spec-driven AI development plugin",
    kind: "Developer tooling · Claude Code plugin",
    year: "2026",
    previewCaption: "Request → gates → build → retro",
    role: "Designed and built it",
    period: "Nov 2026 to present",
    summary:
      "A plugin that takes a code change from request to verified pull request, with humans making the decisions and AI agents doing the typing, testing and checking.",
    steps: [
      {
        title: "Problem",
        lines: [
          "Plain AI coding drifts: edits before agreement, silent assumptions, rules ignored.",
          "Decisions get lost when a long session compacts.",
        ],
      },
      {
        title: "Breakdown",
        lines: [
          "Split a change into sizing, spec, plan, build, review, test and retro.",
          "Effort scales with size, so small fixes stay light.",
        ],
      },
      {
        title: "Design",
        lines: [
          "Three human gates: size, spec, plan.",
          "Specialist agents per role, each on a model matched to its job and cost.",
          "Handoffs through files, so builds resume; hooks enforce the roles.",
        ],
      },
      {
        title: "Shipped",
        lines: [
          "Packaged as a versioned plugin with an install and update path.",
          "My team uses it; every task writes a retro that feeds the next release.",
        ],
      },
    ],
    stack: ["Claude Code", "Subagents", "Hooks", "Markdown specs", "Vitest", "ShellCheck", "CI"],
    diagram: {
      nodes: [
        { id: "request", label: "Request", x: 10, y: 28 },
        { id: "size", label: "Size", x: 34, y: 28 },
        { id: "spec", label: "Spec gate", x: 58, y: 28, emphasis: "primary" },
        { id: "plan", label: "Plan gate", x: 82, y: 28 },
        { id: "build", label: "Build batches", x: 82, y: 72 },
        { id: "review", label: "Review", x: 58, y: 72 },
        { id: "test", label: "Test", x: 34, y: 72 },
        { id: "retro", label: "Retro", x: 10, y: 72, emphasis: "highlight" },
      ],
      edges: [
        ["request", "size"],
        ["size", "spec"],
        ["spec", "plan"],
        ["plan", "build"],
        ["build", "review"],
        ["review", "test"],
        ["test", "retro"],
        ["retro", "request"],
      ],
    },
  },
  {
    slug: "ai-data-platform",
    title: "RAG platform",
    label: "RAG platform",
    kind: "Full stack · React + Python API",
    year: "2026",
    previewCaption: "Web app → Python API → workers",
    role: "Frontend engineer, backend contributor",
    period: "Apr 2026 to present",
    summary:
      "A RAG platform where teams connect documents, databases and drives and query them in chat, with every organisation kept separate. I work on the web app, mostly frontend, and on the Python API's auth, accounts and security, in a team with a tech lead.",
    steps: [
      {
        title: "Problem",
        lines: [
          "Teams needed one place to bring documents, databases and cloud drives together and query them.",
          "Every organisation and project had to stay strictly separate.",
        ],
      },
      {
        title: "Breakdown",
        lines: [
          "A React web app in front; a Python API and background workers behind.",
          "My side: the web app, and the API's auth, account and security layer.",
        ],
      },
      {
        title: "Design",
        lines: [
          "A chat UI that streams answers and asks for approval before risky actions.",
          "Connector screens with stop, resume and clear failure states.",
          "Route-level code splitting and a bundle budget to keep the app fast.",
        ],
      },
      {
        title: "Shipped",
        lines: [
          "Started the web app, then built it out with the team: auth, orgs, projects, ingestion, chat, a document editor.",
          "Hardened auth and APIs after a third-party security review.",
          "A request-to-join flow for organisations, across API and UI.",
        ],
      },
    ],
    stack: ["React", "TypeScript", "TanStack Query", "Python", "FastAPI", "PostgreSQL", "Redis", "Docker"],
    diagram: {
      nodes: [
        { id: "sources", label: "Data sources", x: 12, y: 22 },
        { id: "webapp", label: "Web app", x: 12, y: 78, emphasis: "primary" },
        { id: "api", label: "Python API", x: 38, y: 50, emphasis: "highlight" },
        { id: "workers", label: "Workers", x: 62, y: 22 },
        { id: "postgres", label: "Postgres", x: 62, y: 50 },
        { id: "ai", label: "AI services", x: 62, y: 78 },
        { id: "index", label: "Search index", x: 87, y: 22 },
        { id: "auth", label: "Auth & accounts", x: 87, y: 78 },
      ],
      edges: [
        ["sources", "workers"],
        ["webapp", "api"],
        ["api", "workers"],
        ["api", "postgres"],
        ["api", "ai"],
        ["workers", "index"],
        ["ai", "index"],
        ["api", "auth"],
      ],
    },
  },
  {
    slug: "computer-vision-platform",
    title: "Computer-vision platform",
    label: "Computer-vision platform",
    kind: "Product site · Console architecture",
    year: "2026",
    previewCaption: "Site, console app, server, platform APIs",
    role: "Product site, console architecture with the tech lead",
    period: "Oct 2026 to present",
    summary:
      "A public product site and an operations console for a computer-vision platform that takes datasets from training to edge devices. The site is shipped; the console is in progress.",
    steps: [
      {
        title: "Problem",
        lines: [
          "The platform needed a product site that explains it and a console that operates it.",
          "Two audiences, two very different front ends.",
        ],
      },
      {
        title: "Breakdown",
        lines: [
          "Site: static, fast, persuasive.",
          "Console: sign-in, live data and many teams' APIs behind one front.",
        ],
      },
      {
        title: "Design",
        lines: [
          "Site: interactive detection demos, light and dark themes with a contrast check, CSS in place of a heavy WebGL hero.",
          "Console: one server serves the app and proxies approved API routes behind a server-side sign-in.",
        ],
      },
      {
        title: "Shipped",
        lines: [
          "Product site scaffolded and built, with unit and end-to-end tests.",
          "Console architecture drafted with the tech lead; screens land one per sprint once each API contract exists.",
        ],
      },
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Motion", "Vitest", "Playwright", "Fastify"],
    diagram: {
      nodes: [
        { id: "visitors", label: "Visitors", x: 10, y: 22 },
        { id: "operators", label: "Operators", x: 10, y: 78 },
        { id: "site", label: "Product site", x: 36, y: 22, emphasis: "highlight" },
        { id: "app", label: "Console app", x: 36, y: 78 },
        { id: "server", label: "Console server", x: 62, y: 78, emphasis: "primary" },
        { id: "signin", label: "Sign-in", x: 62, y: 46 },
        { id: "apis", label: "Platform APIs", x: 88, y: 78 },
        { id: "devices", label: "Edge devices", x: 88, y: 36 },
      ],
      edges: [
        ["visitors", "site"],
        ["operators", "app"],
        ["app", "server"],
        ["server", "signin"],
        ["server", "apis"],
        ["apis", "devices"],
      ],
    },
  },
];

export const experience: ExperienceEntryData[] = [
  {
    company: "Ahoy Labs",
    location: "Remote",
    roles: [
      {
        title: "Software Engineer",
        period: "Nov 2026 - Present",
        bullets: [
          "Work on the frontend of a RAG platform and ship features on its Python backend, in a team with a tech lead.",
          "Designed and built the spec-driven AI dev workflow my team uses.",
          "Planning the operations console for a computer-vision platform with the tech lead.",
        ],
      },
      {
        title: "Software Engineering Intern",
        period: "Mar 2026 - Oct 2026",
        bullets: [
          "Built and maintained the company website, through a full rebrand.",
          "Started the RAG platform's web app and built it out with the team: chat UI, data connector screens, auth flows, performance work.",
          "Built a computer-vision product site and hardened the RAG platform's APIs after a security review.",
        ],
      },
    ],
  },
  {
    company: "AOA Society Website",
    location: "Noida, India",
    roles: [
      {
        title: "Freelance Developer",
        period: "Feb 2025 - Oct 2025",
        bullets: [
          "Recognized by the society for improving transparency and digital accessibility.",
          "Integrated a payment gateway and dashboard with UCO Bank for event and registration payments.",
          "Built OTP-based verification and secure certificate downloads on a React frontend.",
          "Generated PDFs from templates, embedding member details automatically.",
        ],
      },
    ],
  },
];

export const skillTiers: SkillTier[] = [
  {
    id: "deep",
    title: "Deep",
    description: "Where I am fastest and most trusted.",
    skills: ["TypeScript", "JavaScript", "Node.js", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "work-in",
    title: "Work in",
    description: "Used on the job, picked up as needed.",
    skills: ["Python", "FastAPI", "PostgreSQL", "Redis", "Docker", "Azure Pipelines", "WebGL / three.js"],
  },
  {
    id: "practice",
    title: "Practice",
    description: "How I work.",
    skills: [
      "Spec-driven development",
      "System design",
      "AI-assisted development (Claude Code)",
      "Testing (Vitest, Playwright)",
      "Performance budgets",
    ],
  },
];

export const sideProjects: SideProject[] = [
  {
    title: "Debatrium",
    kind: "LLM debate analysis · Node, BullMQ",
    year: "2025",
    href: "https://github.com/Pranav2000-debug/Debatrium",
    github: "https://github.com/Pranav2000-debug/Debatrium",
  },
  {
    title: "Pair Code",
    kind: "Live coding interviews · React, Stream",
    year: "2025",
    href: "https://apex-talent.netlify.app/",
    github: "https://github.com/Pranav2000-debug/apex-talent",
  },
  {
    title: "Pixel Forge",
    kind: "Video processing · Next.js",
    year: "2025",
    href: "https://pixel-forge-knto.vercel.app/home",
    github: "https://github.com/Pranav2000-debug/pixel-forge",
  },
];

export const contact: ContactData = {
  heading: "Get in touch",
  blurb: "Questions about the work, a project, or just saying hi. I read everything.",
  emailLabel: "Prefer email?",
  email: siteData.email,
  linkedin: siteData.linkedin,
  github: siteData.github,
};

export const caseStudyPrivateLabel = "Company work · private";

export const sections: Record<SectionKey, SectionCopy> = {
  work: {
    index: "01",
    eyebrow: "Work",
    title: "Selected work",
    description:
      "Private company projects, shown at architecture level. Hover for the system, click for the story.",
  },
  experience: { index: "02", eyebrow: "Experience", title: "Where I've worked" },
  skills: { index: "03", eyebrow: "Skills", title: "What I work with" },
  contact: { index: "04", eyebrow: "Contact", title: contact.heading, description: contact.blurb },
};
