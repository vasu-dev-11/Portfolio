export const projects = [
  {
    id: "northstar",
    title: "Northstar Product Analytics",
    summary:
      "Reframed a dense analytics dashboard into a calm workspace with progressive disclosure, reducing decision time for PMs.",
    impact: "Lowered dashboard task completion time by 31% and raised weekly active teams by 22%.",
    category: "product",
    tags: ["Analytics", "Design System", "B2B SaaS"],
    skills: ["React", "TypeScript", "Framer Motion", "Design Systems"],
    stack: ["React", "TypeScript", "Framer Motion", "Tailwind CSS"],
    cover:
      "linear-gradient(140deg, rgba(125,211,252,0.22), rgba(59,130,246,0.12) 40%, rgba(15,23,42,0.05)), radial-gradient(circle at 20% 20%, rgba(167,139,250,0.25), transparent 38%)",
    liveUrl: "https://example.com/northstar",
    githubUrl: "https://github.com/yourname/northstar"
  },
  {
    id: "relay",
    title: "Relay Collaboration Workspace",
    summary:
      "Designed a robust real-time collaboration layer with clear interaction states for comments, ownership, and async handoffs.",
    impact: "Increased collaborative session length by 18% with fewer dropped interactions.",
    category: "fullstack",
    tags: ["Realtime", "Collaboration", "Workflow"],
    skills: ["React", "Node.js", "PostgreSQL", "Collaboration"],
    stack: ["React", "Node.js", "WebSockets", "PostgreSQL"],
    cover:
      "linear-gradient(135deg, rgba(167,139,250,0.26), rgba(129,140,248,0.14) 45%, rgba(15,23,42,0.06)), radial-gradient(circle at 75% 15%, rgba(125,211,252,0.24), transparent 42%)",
    liveUrl: "https://example.com/relay",
    githubUrl: "https://github.com/yourname/relay"
  },
  {
    id: "orbit",
    title: "Orbit Commerce Studio",
    summary:
      "Built a composable storefront editor where marketing teams can launch campaigns without engineering bottlenecks.",
    impact: "Cut campaign launch cycle from 5 days to 1.5 days using reusable content modules.",
    category: "frontend",
    tags: ["Ecommerce", "CMS", "Performance"],
    skills: ["Next.js", "TypeScript", "Tooling", "React"],
    stack: ["Next.js", "TypeScript", "Edge Functions", "Tailwind CSS"],
    cover:
      "linear-gradient(148deg, rgba(59,130,246,0.24), rgba(96,165,250,0.12) 42%, rgba(15,23,42,0.05)), radial-gradient(circle at 22% 80%, rgba(167,139,250,0.2), transparent 46%)",
    liveUrl: "https://example.com/orbit",
    githubUrl: "https://github.com/yourname/orbit"
  },
  {
    id: "lattice",
    title: "Lattice Design Ops Hub",
    summary:
      "Unified design tokens, components, and release docs into a single source of truth for product squads.",
    impact: "Reduced UI regressions by 43% across multi-team releases.",
    category: "product",
    tags: ["DesignOps", "DX", "Internal Tools"],
    skills: ["Storybook", "Design Systems", "Collaboration", "Tooling"],
    stack: ["Storybook", "Vite", "Playwright", "TypeScript"],
    cover:
      "linear-gradient(138deg, rgba(56,189,248,0.23), rgba(99,102,241,0.14) 50%, rgba(15,23,42,0.05)), radial-gradient(circle at 72% 72%, rgba(167,139,250,0.2), transparent 40%)",
    liveUrl: "https://example.com/lattice",
    githubUrl: "https://github.com/yourname/lattice"
  }
];

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "product", label: "Product Systems" },
  { id: "frontend", label: "Frontend" },
  { id: "fullstack", label: "Full Stack" }
];
