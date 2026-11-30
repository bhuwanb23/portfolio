// ──────────────────────────────────────────────
//  Edit this file to make the portfolio yours.
// ──────────────────────────────────────────────

export const profile = {
  name: "Alex Rivera",
  first: "Alex",
  handle: "alexrivera",
  email: "hello@alexrivera.dev",
  location: "Lisbon, Portugal",
  timezone: "Europe/Lisbon",
  roles: ["Product Engineer", "Interface Craftsman", "Systems Thinker", "Design Engineer"],
  tagline: "I design and engineer digital products that feel inevitable.",
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "X / Twitter", href: "https://x.com" },
    { label: "Dribbble", href: "https://dribbble.com" },
    { label: "Read.cv", href: "https://read.cv" },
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
  { value: 8, suffix: "+", label: "Years shipping" },
  { value: 60, suffix: "+", label: "Products launched" },
  { value: 12, suffix: "M", label: "Users reached" },
  { value: 100, suffix: "", label: "Lighthouse score" },
];

export const stack = [
  "TypeScript",
  "React",
  "Next.js",
  "Node",
  "WebGL",
  "Rust",
  "GraphQL",
  "PostgreSQL",
  "Swift",
  "Figma",
  "AWS",
  "Tailwind",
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
};

export const projects: Project[] = [
  {
    id: "lumen",
    index: "01",
    title: "Lumen Analytics",
    kind: "dashboard",
    category: "SaaS · Data Platform",
    year: "2025",
    client: "Lumen Labs",
    blurb:
      "A real-time analytics suite that turns billions of events into decisions. Custom charting engine rendering 1M points at 120fps.",
    tags: ["Next.js", "WebGL", "ClickHouse", "tRPC"],
    metric: { value: "3.4×", label: "faster insights" },
    hue: ["#ff5b24", "#ffb36b"],
  },
  {
    id: "orbit",
    index: "02",
    title: "Orbit Wallet",
    kind: "mobile",
    category: "Fintech · iOS & Android",
    year: "2024",
    client: "Orbit Finance",
    blurb:
      "A borderless money app with delightful micro-interactions, biometric flows and a native-feeling gesture system.",
    tags: ["React Native", "Swift", "Reanimated", "Plaid"],
    metric: { value: "1.2M", label: "downloads in 6 mo." },
    hue: ["#6a5cff", "#b49bff"],
  },
  {
    id: "sage",
    index: "03",
    title: "Sage AI Studio",
    kind: "ai",
    category: "AI · Developer Tools",
    year: "2025",
    client: "Sage Intelligence",
    blurb:
      "A conversational workspace where teams build, evaluate and ship LLM agents. Streaming UI, tool-calling and live traces.",
    tags: ["React", "Rust", "WebSockets", "Postgres"],
    metric: { value: "42k", label: "agents deployed" },
    hue: ["#13c4a3", "#8ff0d6"],
  },
  {
    id: "atelier",
    index: "04",
    title: "Atelier Commerce",
    kind: "commerce",
    category: "E-commerce · Headless",
    year: "2023",
    client: "Atelier Maison",
    blurb:
      "A luxury storefront with cinematic product storytelling, instant search and a checkout converting 38% higher.",
    tags: ["Hydrogen", "Shopify", "Three.js", "Stripe"],
    metric: { value: "+38%", label: "conversion lift" },
    hue: ["#f2b705", "#ff8a5b"],
  },
];

export const services = [
  {
    n: "01",
    title: "Product Engineering",
    desc: "End-to-end builds — from zero-to-one MVPs to scaling mature platforms. Architecture, APIs, data and deploys, owned by one pair of hands.",
    items: ["Full-stack web apps", "API & systems design", "Cloud infrastructure", "Performance engineering"],
  },
  {
    n: "02",
    title: "Interface & Motion",
    desc: "Interfaces with taste. Pixel-exact implementation, physics-based motion and accessibility baked in from the first commit.",
    items: ["Design systems", "Micro-interactions", "WebGL & creative coding", "Accessibility (WCAG AA)"],
  },
  {
    n: "03",
    title: "AI Experiences",
    desc: "Turning models into products people love — streaming interfaces, agent workflows, retrieval pipelines and evaluation tooling.",
    items: ["LLM product design", "RAG pipelines", "Agent orchestration", "Evals & observability"],
  },
  {
    n: "04",
    title: "Technical Leadership",
    desc: "Embedded with founding teams and scaling orgs to set direction, raise the bar and mentor engineers toward ownership.",
    items: ["Architecture reviews", "Team mentoring", "Hiring & process", "Fractional CTO"],
  },
];

export const experience = [
  {
    period: "2023 — Now",
    role: "Principal Design Engineer",
    company: "Vercel-scale Studio",
    desc: "Leading the interface platform for a 40-person product org. Built the motion system and cut bundle size by 61%.",
  },
  {
    period: "2020 — 2023",
    role: "Senior Frontend Engineer",
    company: "Stripe-like Fintech",
    desc: "Shipped the checkout experience handling $2B+ annually. Introduced visual regression testing across 14 teams.",
  },
  {
    period: "2018 — 2020",
    role: "Full-stack Developer",
    company: "Northwind Digital",
    desc: "Delivered 20+ client products for brands across retail, media and health. Grew into tech lead within 14 months.",
  },
  {
    period: "2016 — 2018",
    role: "Freelance Developer",
    company: "Independent",
    desc: "Started the craft on my own — building websites, plugins and tools for early-stage founders around the world.",
  },
];

export const testimonials = [
  {
    quote:
      "Alex is the rare engineer who sweats the pixels and the p99 latency in equal measure. Our product feels like it was built by a team of fifty.",
    name: "Maya Chen",
    role: "CEO, Lumen Labs",
  },
  {
    quote:
      "We went from a rough prototype to the App Store feature in eleven weeks. The craft, the communication, the speed — unmatched.",
    name: "Jonas Weber",
    role: "Head of Product, Orbit",
  },
  {
    quote:
      "Working with Alex raised the bar for our entire engineering org. Every pull request was a masterclass in taste.",
    name: "Priya Nair",
    role: "VP Engineering, Sage",
  },
];

export const awards = [
  { name: "Awwwards", detail: "Site of the Day ×3" },
  { name: "CSS Design Awards", detail: "Best Innovation" },
  { name: "FWA", detail: "Of the Day ×2" },
  { name: "Webby Honoree", detail: "Best Visual Design" },
];
