export const SITE_URL = "https://sersafer.vercel.app";

export const PROFILE = {
  name: "Sergio Sanchez Fernandez",
  shortName: "Sergio Sanchez",
  firstName: "Sergio",
  lastName: "Sanchez",
  roleTitle: "Network Operations & AI Systems Engineer",
  location: "Madrid, Spain",
  coordinates: "40.4168° N, 3.7038° W",
  email: "sergio.snchez.fdez@gmail.com",
  linkedin: "https://www.linkedin.com/in/sergiosafer",
  statusBadge: "Open to Junior Roles",
  eyebrow: "Telecommunications · Network Operations · AI Systems",
  heroHeadline: "Engineering reliable networks and deterministic AI systems.",
  heroDescription:
    "Telecommunications Engineering student at URJC and Network Operations Engineer at Correos Telecom. Bridging production Cisco infrastructure, Linux automation, and Spec-Driven Development with self-hosted AI agents.",
  contactHeadline: "Available for Junior Engineering Roles.",
  contactDescription:
    "Looking to join an engineering team where I can combine network operations discipline, Linux automation, and applied AI systems from day one.",
  copyrightYear: 2026,
};

export const NAV_LINKS = [
  { href: "#about", id: "about", code: "01", label: "About" },
  { href: "#skills", id: "skills", code: "02", label: "Capabilities" },
  { href: "#experience", id: "experience", code: "03", label: "Experience" },
  { href: "#projects", id: "projects", code: "04", label: "Systems" },
  { href: "#contact", id: "contact", code: "05", label: "Contact" },
];

export const SYSTEM_SPECS = [
  { label: "CURRENT ROLE", value: "Network Ops Intern · Correos Telecom" },
  { label: "EDUCATION", value: "B.S. Telecom Engineering · URJC" },
  { label: "THESIS FOCUS", value: "Spec-Driven Dev (SDD) w/ AI Agents" },
  { label: "CORE STACK", value: "Cisco IOS · Linux ARM64 · Python · Next.js" },
];

export const HERO_PILLARS = [
  {
    code: "01",
    title: "Network Operations",
    detail: "Cisco IOS scripting, diagnostics & config auditing",
  },
  {
    code: "02",
    title: "Self-Hosted Agents",
    detail: "ARM64 Linux gateways, memory & tool orchestration",
  },
  {
    code: "03",
    title: "Neuro-Symbolic AI",
    detail: "LLM spec extraction paired with OR-Tools CP-SAT",
  },
  {
    code: "04",
    title: "Spec-Driven Delivery",
    detail: "Auditable, testable workflows over vibe-coding",
  },
];

// Flat list preserved for JSON-LD structured data
export const SKILLS = [
  "AI Agents",
  "System Engineering",
  "Network Operations",
  "Network Architecture (Cisco IOS)",
  "Process Automation & Scripting",
  "Spec-Driven Development (SDD)",
  "Full Stack Development",
  "Cybersecurity & Event Auditing",
  "Distributed Systems & Telematics",
  "Linux & Infrastructure Ops",
];

export const SKILL_DOMAINS = [
  {
    code: "DOM-01",
    title: "Infrastructure & Networks",
    summary:
      "Production telecom operations, router configuration, preventive auditing, and resilient Linux environments.",
    items: [
      "Network Operations",
      "Network Architecture (Cisco IOS)",
      "Linux & Infrastructure Ops",
      "Cybersecurity & Event Auditing",
      "Distributed Systems & Telematics",
    ],
  },
  {
    code: "DOM-02",
    title: "AI Systems & Automation",
    summary:
      "Deterministic agent architectures, constraint-backed execution, and operational workflow automation.",
    items: [
      "AI Agents",
      "Spec-Driven Development (SDD)",
      "Process Automation & Scripting",
    ],
  },
  {
    code: "DOM-03",
    title: "Systems & Software Engineering",
    summary:
      "End-to-end engineering from protocol-level reliability to local-first web interfaces and automated test suites.",
    items: [
      "System Engineering",
      "Full Stack Development",
    ],
  },
];

export const JOURNEY = [
  {
    type: "work",
    active: true,
    date: "Jun 2026 — Present",
    title: "Correos Telecom S.A.",
    subtitle: "Network Operations Engineer (Intern)",
    desc: "Active contributor to daily communications services operations: Cisco IOS router scripting, network diagnostics via POST platform, configuration auditing, data workflow automation with Airtable & AI, and preventive security monitoring.",
    tags: [
      "Cisco IOS",
      "POST Platform",
      "Airtable + AI",
      "Network Auditing",
      "Event Logs",
    ],
  },
  {
    type: "education",
    active: false,
    date: "2019 — 2026",
    title: "Rey Juan Carlos University",
    subtitle: "B.S. in Telecommunications Engineering",
    desc: "Specialization in Telematics. In the final stretch of the degree, developing Bachelor's Thesis on Spec-Driven Development (SDD) with AI agents for predictable, auditable, and scalable software delivery.",
    tags: ["Telematics", "Spec-Driven Dev", "AI Agents", "Networks", "Linux"],
  },
  {
    type: "work",
    active: false,
    date: "Aug 2023 — Jun 2026",
    title: "Action Live Madrid",
    subtitle: "Operations Coordinator",
    desc: "Facilitated and ensured safety in experiential leisure environments. Dynamic coordination and large group management with a continuous emphasis on collaborative teamwork.",
    tags: ["Team Leadership", "Large Groups", "Operational Safety"],
  },
];

export const PROJECTS = [
  {
    id: "hermes-distributed-agent",
    code: "SYS-01",
    name: "Multi-Channel AI Agent Architecture",
    tagline: "Self-Hosted Distributed Agent Gateway & Orchestration",
    environment: "Self-Hosted · ARM64",
    description:
      "Continuous deployment on a Linux ARM64 server (Hetzner Cloud) over the open-source Hermes Agent framework, managing background services, environment isolation, and a remote Gateway as a unified control plane for sessions and persistent memory. Features agentic tool-calling orchestration, modular automation skills, a CORS-controlled API for real-time web context ingestion from a Microsoft Edge extension, and multi-client sync across a local desktop app and a Telegram mobile fallback bot.",
    tags: [
      "Hermes Agent",
      "Linux ARM64 (Hetzner)",
      "API / CORS",
      "Telegram Bot",
      "Agent SDK",
      "Edge Extension",
    ],
    demo: null,
    github: null,
  },
  {
    id: "ortools-shift-planner",
    code: "SYS-02",
    name: "Autonomous Shift Scheduling Agent",
    tagline: "Neuro-Symbolic Staff Planner (LLM + OR-Tools CP-SAT)",
    environment: "Linux VPS · Production",
    description:
      "Autonomous agent deployed on a Linux VPS (accessible via desktop & Telegram) that automates weekly staff rosters for a 10-person team from natural language prompts. Uses a deterministic neuro-symbolic architecture: the LLM extracts and validates JSON specifications while delegating combinatorial math to Google OR-Tools CP-SAT to eliminate arithmetic hallucinations. Models hard labor constraints, 10+ weighted soft rules, human-in-the-loop surgical draft edits with conflict auditing, and automated Excel (.xlsx) & image (.png) exports.",
    tags: [
      "Python",
      "Google OR-Tools (CP-SAT)",
      "Hermes Agent",
      "JSON",
      "openpyxl",
      "Pillow",
      "Linux VPS",
      "Telegram",
    ],
    demo: null,
    github: null,
  },
  {
    id: "compristranquis",
    code: "SYS-03",
    name: "ComprisTranquis",
    tagline: "Mobile-First Local-First Grocery PWA",
    environment: "Live PWA · Offline-First",
    description:
      "Progressive Web App that streamlines supermarket trips through automated, intelligent aisle routing (+750 mapped products in 21 sections). Engineered with a Local-First architecture (zero latency, guaranteed offline supermarket coverage), a deterministic client-side linguistic classifier (NFD normalization & adaptive learning), thumb-accessible UI, and comprehensive testing with Vitest.",
    tags: [
      "React 18",
      "TypeScript 5",
      "Vite 5",
      "Tailwind CSS",
      "Local-First",
      "Vitest",
      "PWA",
    ],
    demo: "https://compristranquis.vercel.app",
    github: null,
  },
  {
    id: "citypom",
    code: "SYS-04",
    name: "CityPom",
    tagline: "Gamified Pomodoro City Builder",
    environment: "Live Web App · Next.js",
    description:
      "A gamified Pomodoro timer that rewards every focus session with isometric city buildings. Selectable grid sizes, proportional rest period suggestions, failure penalties, and local state persistence with AI aerial city rendering.",
    tags: [
      "Next.js",
      "TypeScript",
      "localStorage",
      "App Router",
      "Tailwind CSS",
    ],
    demo: "https://citypom.netlify.app",
    github: null,
  },
];
