// ──────────────────────────────────────────────
//  Edit this file to make the portfolio yours.
// ──────────────────────────────────────────────

export const profile = {
  name: "Bhuwan B",
  first: "Bhuwan",
  handle: "bhuwanb23",
  email: "bhuwanseervi4567@gmail.com",
  location: "India",
  timezone: "Asia/Kolkata",
  roles: ["Full-stack Developer", "AI / ML Engineer", "Programmer", "Open-source Builder"],
  tagline: "I design and engineer digital products that feel inevitable.",
  socials: [
    { label: "GitHub", href: "https://github.com/bhuwanb23" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bhuwanb23/" },
  ],
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: 60, suffix: "+", label: "Public repositories" },
  { value: 10, suffix: "", label: "Languages in play" },
  { value: 353, suffix: "", label: "Active days this year" },
  { value: 2, suffix: "", label: "Hackathon milestones" },
];

export const stack = [
  "TypeScript",
  "React",
  "Next.js",
  "Python",
  "FastAPI",
  "Node",
  "Rust",
  "Go",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Firebase",
];

export type Project = {
  id: string;
  index: string;
  title: string;
  kind: "dashboard" | "mobile" | "ai" | "commerce";
  category: string;
  year: string;
  client: string;
  blurb: string;
  tags: string[];
  metric: { value: string; label: string };
  hue: [string, string];
  href: string;
};

export const projects: Project[] = [
  {
    id: "continua",
    index: "01",
    title: "Continua",
    kind: "dashboard",
    category: "Healthcare · Records",
    year: "2026",
    client: "Open source",
    blurb:
      "Fragmented health records become one source-linked patient journey. Every candidate gap has to clear an evidence gate before a coordinator ever sees it.",
    tags: ["Next.js", "TypeScript", "Node", "Healthcare"],
    metric: { value: "42", label: "verified gaps" },
    hue: ["#ff5b24", "#ffb36b"],
    href: "https://github.com/bhuwanb23/Continua",
  },
  {
    id: "proofline",
    index: "02",
    title: "Proofline",
    kind: "ai",
    category: "AI · Hybrid inference",
    year: "2026",
    client: "Open source",
    blurb:
      "A fact-checker for developer handoffs — Gemini Nano on device, deterministic evidence probes, then cloud judgment only where it is actually needed.",
    tags: ["TypeScript", "Gemini Nano", "Firebase", "Rust"],
    metric: { value: "742", label: "tests verified" },
    hue: ["#13c4a3", "#8ff0d6"],
    href: "https://github.com/bhuwanb23/proofline",
  },
  {
    id: "mirage",
    index: "03",
    title: "Mirage",
    kind: "mobile",
    category: "Safety · Consumer AI",
    year: "2026",
    client: "Open source",
    blurb:
      "The scam vaccine. Personalized fire drills, a Resilience Score and a live guardian — three deployable services sharing one analysis engine.",
    tags: ["Python", "FastAPI", "Next.js", "Telegram"],
    metric: { value: "3", label: "deployable services" },
    hue: ["#6a5cff", "#b49bff"],
    href: "https://github.com/bhuwanb23/mirage",
  },
  {
    id: "phantom-key",
    index: "04",
    title: "Phantom Key",
    kind: "ai",
    category: "Privacy · Cryptography",
    year: "2026",
    client: "Open source",
    blurb:
      "A Rust privacy proxy for LLM workloads. Ristretto255 handles, ChaCha20-Poly1305 encryption and a hash-chained audit ledger — verified against six attack scenarios.",
    tags: ["Rust", "Cryptography", "Audit", "LLM"],
    metric: { value: "6", label: "attack scenarios tested" },
    hue: ["#f2b705", "#ff8a5b"],
    href: "https://github.com/bhuwanb23/phantom_key",
  },
  {
    id: "shipyard",
    index: "05",
    title: "Shipyard",
    kind: "dashboard",
    category: "Infrastructure · Go",
    year: "2026",
    client: "Open source",
    blurb:
      "A control plane for LLM inference across GPUs — routing, scheduling, reliability and cost telemetry sitting between coding agents and their models.",
    tags: ["Go", "PostgreSQL", "Redis", "Prometheus"],
    metric: { value: "3", label: "control-plane layers" },
    hue: ["#2f80ed", "#9dc7ff"],
    href: "https://github.com/bhuwanb23/shipyard",
  },
  {
    id: "apertus",
    index: "06",
    title: "Apertus",
    kind: "ai",
    category: "Benchmark · Retrieval",
    year: "2026",
    client: "Hack Apertus · Track 1B",
    blurb:
      "An open Swiss-knowledge benchmark. Pure-Python BM25 retrieval lifted Apertus 8B from 51.1% to 86.7% on a held-out 90-question test set.",
    tags: ["Python", "BM25", "RAG", "Benchmark"],
    metric: { value: "+35.6", label: "points with retrieval" },
    hue: ["#e0477a", "#ffa8c4"],
    href: "https://github.com/bhuwanb23/apertus",
  },
];

export const services = [
  {
    n: "01",
    title: "Full-stack Engineering",
    desc: "From first commit to production — typed frontends, durable APIs and the unglamorous plumbing that makes a product hold together.",
    items: ["Next.js & TypeScript", "Python & FastAPI", "PostgreSQL & Redis", "Docker & CI"],
  },
  {
    n: "02",
    title: "AI & Retrieval",
    desc: "Turning models into something people can trust — retrieval pipelines, hybrid on-device inference and evaluation that tells the truth.",
    items: ["RAG pipelines", "On-device / hybrid AI", "Evaluation harnesses", "LLM product design"],
  },
  {
    n: "03",
    title: "Systems & Infrastructure",
    desc: "The layer beneath the interface: services that route, schedule and observe real workloads without getting in their own way.",
    items: ["Rust & Go services", "GPU inference routing", "Prometheus & Grafana", "Cost telemetry"],
  },
  {
    n: "04",
    title: "Privacy & Verification",
    desc: "Building systems that can show their work — cryptographic handling, audit trails and adversarial checks that fail closed.",
    items: ["Privacy proxies", "Adversarial test suites", "Evidence gates", "Hash-chained audits"],
  },
];

export const experience = [
  {
    period: "Now",
    role: "Independent builder",
    company: "Open source · GitHub",
    desc: "A steady stream of public projects — health records, hybrid AI, privacy infrastructure and GPU tooling — shipped in the open.",
  },
  {
    period: "2026",
    role: "Track 1B contributor",
    company: "Hack Apertus · Swiss Voices",
    desc: "BM25 retrieval lifted Apertus 8B from 51.1% to 86.7% on a held-out 90-question Swiss knowledge benchmark.",
  },
  {
    period: "2025",
    role: "Finalist",
    company: "ISRO Bharatiya Antariksh Hackathon",
    desc: "Lunalens — lunar boulder and landslide detection aimed at safer landing-site selection.",
  },
  {
    period: "Always",
    role: "Lifelong learner",
    company: "Full-stack · AI/ML",
    desc: "Ten languages across 60-plus public repositories, driven by curiosity more than by a job title.",
  },
];

export const awards = [
  { name: "Hack Apertus", detail: "Track 1B · Swiss Voices" },
  { name: "ISRO BAH 2025", detail: "Finalist · Lunalens" },
];
