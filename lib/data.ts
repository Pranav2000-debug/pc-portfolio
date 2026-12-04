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
  resume: "/resume/Pranav_Chandra_Resume.pdf",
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
  pitch: [
    { text: "I build " },
    { text: "the layer where products meet their services", em: true },
    {
      text: ": frontend architecture, typed API contracts, and the Node and Python services behind them. I break large system designs into clear plans, choose the patterns, and carry them through to production.",
    },
  ],
  stack: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "RabbitMQ",
    "Docker",
    "Vitest",
    "Playwright",
  ],
  ctas: [
    { label: "See the work", href: "#work", variant: "highlight" },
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
    { month: "May", year: 2020, marker: "school done" },
    { month: "Jan", year: 2021, marker: "pilot training" },
    { month: "Oct", year: 2022, marker: "DGCA cleared" },
    { month: "Jan", year: 2023, marker: "comp sci starts" },
    { month: "Jan", year: 2024 },
    { month: "Feb", year: 2025, marker: "freelance" },
    { month: "Jan", year: 2026, marker: "graduated" },
    { month: "Mar", year: 2026, marker: "intern" },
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
    title: "Graph RAG SDK and platform",
    label: "Graph RAG SDK and platform",
    kind: "Platform engineering · React, TypeScript, TanStack Query, FastAPI, Postgres + Alembic, Redis, Dramatiq",
    year: "2026",
    previewCaption: "Web app → API → workers → index",
    role: "Platform engineer, frontend and backend",
    period: "Apr 2026 to present",
    summary:
      "A multi-tenant Graph RAG SDK and platform where teams connect documents, databases and cloud drives and query them in chat. I work across it: the React app, the FastAPI services behind it, and the background workers that keep tenant data moving.",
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
          "A React app in front; FastAPI services, Postgres and Redis in the middle; queue-driven workers behind.",
          "Clear contracts between them: typed API clients, session rules and tenant state every layer can check.",
        ],
      },
      {
        title: "Design",
        lines: [
          "Streaming chat over SSE, with human approval before risky actions.",
          "Background sync workers gated on tenant state: deactivate an org and every stage stops, reactivate it and work resumes.",
          "A release-notes pipeline that batches entries per deploy and only sends after review.",
        ],
      },
      {
        title: "Shipped",
        lines: [
          "The web app's core: auth, orgs and projects, ingestion, chat, a document editor, route splitting and a bundle budget.",
          "API features: request-to-join for organisations, rolling sessions with idle timeouts, rate limits.",
          "Platform hardening after a third-party security review: uniform auth responses, bounded queries, safe errors.",
        ],
      },
    ],
    stack: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Python",
      "FastAPI",
      "Pydantic",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "Redis",
      "Dramatiq",
      "pytest",
      "Docker",
    ],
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
    role: "Product site and console architecture",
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
          "Took the platform's full architecture plan and broke the console out of it: scope, services, sign-in, contracts.",
          "Site: static, fast, persuasive. Console: live data and many teams' APIs behind one front.",
        ],
      },
      {
        title: "Design",
        lines: [
          "Site: interactive detection demos, light and dark themes with a contrast check, CSS in place of a heavy WebGL hero.",
          "Console: a Node backend-for-frontend that serves the app, keeps tokens server-side and proxies only approved routes.",
        ],
      },
      {
        title: "Shipped",
        lines: [
          "Product site scaffolded and built, with unit and end-to-end tests.",
          "Console architecture designed: BFF sign-in, stateless services that store ids not copies, screens built as each API contract lands.",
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
    location: "Dubai (Remote)",
    roles: [
      {
        title: "Software Engineer",
        period: "Nov 2026 - Present",
        bullets: [
          "Ship features across a multi-tenant Graph RAG SDK and platform: React app, FastAPI services and queue-driven workers.",
          "Built organisation access requests across API, email and UI: owner approvals, invites, retention cleanup and per-user rate limits, shipped behind a feature flag with migrations.",
          "Designed and built the spec-driven AI dev workflow the team ships with: task sizing, spec and plan gates, batched builds, independent review, a retro loop.",
          "Designing the operations console for a computer-vision platform: a Node backend-for-frontend with server-side sessions and proxied routes.",
        ],
      },
      {
        title: "Software Engineering Intern",
        period: "Mar 2026 - Oct 2026",
        bullets: [
          "Started the Graph RAG platform's React app: auth and onboarding, orgs and projects, data ingestion, token refresh and error handling.",
          "Built the chat experience: responses streamed over SSE, edit and rewind, approval prompts, citations with document downloads, a side-pane document editor.",
          "Ran a performance pass on the app: route-level lazy loading, fixed chunk fragmentation, stopped the app shell remounting on navigation, compression with a security carve-out, and a bundle budget to hold the gains.",
          "Built data connector flows for cloud drives and databases, with stop and resume, polling and failure recovery.",
          "Backend on the Python API: rolling sessions with idle timeouts, sync workers gated on tenant state, a release-notes pipeline with review before send, hardening after a security review.",
          "Built the company website through a full rebrand (design system, three.js hero, MDX docs, structured-data SEO) and a computer-vision product site with unit and end-to-end tests.",
        ],
      },
    ],
  },
  {
    company: "AOA (client)",
    location: "India",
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
    id: "frontend",
    title: "Frontend architecture",
    description: "Apps that stay fast and consistent as they grow.",
    skills: ["TypeScript", "React", "Next.js", "TanStack Query", "Zustand", "Tailwind CSS", "Vite", "Streaming UIs (SSE)", "Design systems"],
  },
  {
    id: "backend",
    title: "APIs & services",
    description: "Typed contracts, tenant-aware access, predictable failure.",
    skills: ["Node.js", "Express", "Python", "FastAPI", "REST APIs", "Auth & sessions", "Multi-tenancy", "Background workers"],
  },
  {
    id: "data",
    title: "Data & delivery",
    description: "Storage, queues and the path to production.",
    skills: ["PostgreSQL", "MongoDB", "Redis", "RabbitMQ", "Alembic migrations", "Docker", "Azure DevOps CI/CD", "Vercel"],
  },
  {
    id: "practice",
    title: "Engineering practice",
    description: "How work gets from a spec to production.",
    skills: ["System design", "Event-driven patterns", "Outbox & pub/sub", "Caching & rate limiting", "Spec-driven development", "AI-assisted workflows", "Testing (Vitest, Playwright, pytest)", "Performance budgets"],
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
  skills: { index: "03", eyebrow: "Skills", title: "The toolkit", description: "Across the stack, from interface to infrastructure, and the practices that hold it together." },
  contact: { index: "04", eyebrow: "Contact", title: contact.heading, description: contact.blurb },
};
