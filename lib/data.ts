import type {
  BuildCardData,
  CaseStudyData,
  ContactData,
  ExperienceEntryData,
  HeroData,
  NavLink,
  PersonalProject,
  SectionCopy,
  SectionKey,
  SiteData,
  SkillTier,
} from "./types";

export const siteData: SiteData = {
  name: "Pranav Chandra",
  role: "Software Engineer",
  company: "Ahoy Labs",
  location: "Remote",
  email: "pranav.ch410@gmail.com",
  github: "https://github.com/Pranav2000-debug",
  linkedin: "https://www.linkedin.com/in/pranav-chandra-b8843818b/",
  resume: "/resume/Pranav-Resume_20260118_054457_0000.pdf",
  initials: "PC",
};

export const navLinks: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const hero: HeroData = {
  eyebrow: "Software Engineer · Ahoy Labs · Remote",
  headline: "I build AI products end to end.",
  subline:
    "At Ahoy Labs I founded the web app for an AI data platform, harden its Python backend, built the company site and a computer-vision product site, and designed the spec-driven AI workflow my team ships with.",
  stack: ["TypeScript", "React", "Next.js", "Node", "Python", "FastAPI", "WebGL"],
  ctas: [
    { label: "See the work", href: "#work", variant: "default" },
    { label: "GitHub", href: siteData.github, external: true, variant: "outline" },
    { label: "Resume", href: siteData.resume, external: true, variant: "ghost" },
  ],
};

export const buildCard: BuildCardData = {
  eyebrow: "[ what I actually build ]",
  headline: "AI products, from spec to shipped.",
  stats: [
    { value: "4", label: "products shipped or in flight" },
    { value: "2", label: "sides of the stack" },
    { value: "1", label: "AI dev workflow my team uses" },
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
    title: "Spec-driven AI development workflow",
    label: "Spec-driven AI development plugin",
    role: "Designer and sole author",
    period: "Nov 2026 to present",
    privacy: "private",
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
    title: "AI data platform, full stack",
    label: "Multi-tenant AI data platform",
    role: "Founding web app author, backend contributor",
    period: "Apr 2026 to present",
    privacy: "private",
    summary:
      "A multi-tenant platform where organisations connect their data and chat with it through AI agents. I founded the web app and own security and account features on the Python backend.",
    steps: [
      {
        title: "Problem",
        lines: [
          "Teams needed answers across documents, spreadsheets, databases and cloud drives.",
          "Every organisation and project had to stay strictly separate.",
        ],
      },
      {
        title: "Breakdown",
        lines: [
          "Split into ingest, index, orchestrate and chat.",
          "A web app in front; an API and background workers behind.",
        ],
      },
      {
        title: "Design",
        lines: [
          "Streaming chat shows the agent's reasoning and asks approval before risky actions.",
          "An orchestrator routes each question to sub-agents for documents, tables and databases.",
          "Connectors sync from cloud drives and stop when a tenant is deactivated.",
        ],
      },
      {
        title: "Shipped",
        lines: [
          "Web app from first scaffold: auth, orgs, projects, ingestion, chat, a canvas editor, custom agents.",
          "Hardened auth and APIs after a third-party security review: uniform responses to stop account probing, safe error handling, bounded queries.",
          "Request-to-join flow for organisations.",
        ],
      },
    ],
    stack: ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "OpenSearch", "Redis", "Docker"],
    diagram: {
      nodes: [
        { id: "sources", label: "Data sources", x: 12, y: 22 },
        { id: "webapp", label: "Web app", x: 12, y: 78, emphasis: "primary" },
        { id: "api", label: "API", x: 38, y: 50 },
        { id: "workers", label: "Workers", x: 62, y: 22 },
        { id: "orchestrator", label: "AI orchestrator", x: 62, y: 78, emphasis: "highlight" },
        { id: "subagents", label: "Sub-agents", x: 87, y: 78 },
        { id: "index", label: "Search index", x: 87, y: 22 },
        { id: "postgres", label: "Postgres", x: 62, y: 50 },
      ],
      edges: [
        ["sources", "api"],
        ["webapp", "api"],
        ["api", "workers"],
        ["api", "orchestrator"],
        ["orchestrator", "subagents"],
        ["workers", "index"],
        ["subagents", "index"],
        ["api", "postgres"],
      ],
    },
  },
  {
    slug: "computer-vision-platform",
    title: "Computer-vision platform",
    label: "Computer-vision platform",
    role: "Product site author, console architecture",
    period: "Oct 2026 to present",
    privacy: "private",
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
          "Product site, scaffolded and built solo with unit and end-to-end tests.",
          "Console architecture and plan drafted; screens land one per sprint once each API contract exists.",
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
  {
    slug: "company-website",
    title: "ahoylabs.io",
    label: "Company website",
    role: "Sole author",
    period: "Mar 2026 to present",
    privacy: "live",
    liveUrl: "https://ahoylabs.io",
    summary:
      "The marketing and developer-docs site for Ahoy Labs, built and iterated end to end, including a full rebrand.",
    steps: [
      {
        title: "Problem",
        lines: [
          "The company needed a fast, credible public site with developer docs.",
          "It also had to survive a full rebrand.",
        ],
      },
      {
        title: "Breakdown",
        lines: [
          "Content (home, about, research, docs), a design system, and delivery.",
          "Each shipped as its own slice.",
        ],
      },
      {
        title: "Design",
        lines: [
          "Tokens and type roles in one system, so a rebrand is a token change.",
          "MDX docs with syntax highlighting; a 3D hero that honours reduced motion.",
          "Per-page SEO: structured data, social cards, llms.txt.",
        ],
      },
      {
        title: "Shipped",
        lines: [
          "Live at ahoylabs.io, with light and dark themes.",
          "Preview and production deploys through a pipeline.",
        ],
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MDX", "three.js", "Motion", "Vercel"],
    diagram: {
      nodes: [
        { id: "visitor", label: "Visitor", x: 7, y: 50 },
        { id: "pages", label: "App Router", x: 25, y: 50, emphasis: "primary" },
        { id: "tokens", label: "Design tokens", x: 44, y: 22 },
        { id: "mdx", label: "MDX docs", x: 44, y: 78 },
        { id: "hero", label: "3D hero", x: 62, y: 22, emphasis: "highlight" },
        { id: "seo", label: "SEO layer", x: 62, y: 78 },
        { id: "pipeline", label: "Pipeline", x: 79, y: 50 },
        { id: "prod", label: "Vercel", x: 94, y: 50 },
      ],
      edges: [
        ["visitor", "pages"],
        ["pages", "tokens"],
        ["pages", "mdx"],
        ["tokens", "hero"],
        ["mdx", "seo"],
        ["hero", "pipeline"],
        ["seo", "pipeline"],
        ["pipeline", "prod"],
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
          "Lead the web app of a multi-tenant AI data platform and ship Python backend features on the same product.",
          "Designed and built the spec-driven AI development workflow my team ships with.",
          "Architecting the operations console for a computer-vision platform.",
        ],
      },
      {
        title: "Software Engineering Intern",
        period: "Mar 2026 - Oct 2026",
        bullets: [
          "Built the company website as the sole author, through a full rebrand.",
          "Founded the AI data platform web app: streaming chat, custom agents, data connectors, performance work.",
          "Built a computer-vision product site solo and hardened the data platform's APIs after a security review.",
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
      "AI agent workflows (Claude Code)",
      "Testing (Vitest, Playwright)",
      "Performance budgets",
    ],
  },
];

export const personalProjects: PersonalProject[] = [
  {
    title: "Debatrium",
    subtitle: "Online Debating Platform",
    status: "ongoing",
    description:
      "Backend-centric MERN platform supporting secure PDF ingestion and LLM-driven debate analysis pipelines, counter-argument generation, scoring, and structured outputs.",
    highlights: [
      "Production-grade authentication with JWT, HttpOnly cookies, refresh-token rotation, RBAC",
      "Secure file upload and storage with Cloudinary",
      "Token-aware document chunking, async job orchestration with BullMQ",
      "Containerized backend with Docker, NGINX reverse proxying, and CI/CD pipelines",
      "Schema validation with Zod",
    ],
    stack: ["React", "BullMQ", "Redis", "Node.js", "Express", "MongoDB", "Docker", "NGINX", "Zod", "Cloudinary"],
    githubUrl: "https://github.com/Pranav2000-debug/Debatrium",
    image: "/images/projects/debatrium.png",
  },
  {
    title: "Pair Code",
    subtitle: "Collaborative Coding Interview Platform",
    status: "completed",
    description:
      "Real-time coding interview platform featuring a VSCode-powered code editor, 1-on-1 video rooms and live chat using Stream.io.",
    highlights: [
      "Secure authentication with Clerk, room locking (2 participants only)",
      "Isolated code execution with automated test-case–based feedback",
      "Dashboard with live stats and solo practice mode using TanStack Query",
    ],
    stack: ["React", "Node.js", "Express", "Stream.io", "MongoDB", "Clerk", "TanStack Query"],
    liveUrl: "https://apex-talent.netlify.app/",
    githubUrl: "https://github.com/Pranav2000-debug/apex-talent",
    image: "/images/projects/paircode.png",
  },
  {
    title: "Pixel Forge",
    subtitle: "Video Management & Media Processing Platform",
    status: "completed",
    description:
      "A Next.js 16 SaaS-style web application for video management and media processing. Upload videos to Cloudinary, compress and optimize them, and share across social platforms.",
    highlights: [
      "Video upload & management with Cloudinary cloud storage",
      "Video compression tracking with original vs compressed file sizes",
      "Social sharing module for media content across platforms",
      "Secured with Clerk authentication for user profiles and sessions",
    ],
    stack: ["Next.js", "TypeScript", "Cloudinary", "Clerk", "Tailwind CSS"],
    liveUrl: "https://pixel-forge-knto.vercel.app/home",
    githubUrl: "https://github.com/Pranav2000-debug/pixel-forge",
    image: "/images/projects/pixelforge.png",
  },
];

export const contact: ContactData = {
  heading: "Let's talk",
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
    eyebrow: "Company work",
    title: "Case studies",
    description:
      "Private company projects, described at architecture level. Scroll each one to watch the system get built.",
  },
  experience: { index: "02", eyebrow: "Experience", title: "Where I've worked" },
  skills: { index: "03", eyebrow: "Skills", title: "What I work with" },
  projects: { index: "04", eyebrow: "Personal projects", title: "Built on my own time" },
  contact: { index: "05", eyebrow: "Contact", title: contact.heading, description: contact.blurb },
};
