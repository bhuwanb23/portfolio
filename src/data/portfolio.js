export const personalInfo = {
  name: "bhuwan",
  fullName: "Bhuwan B",
  title: "Creative Technologist",
  location: "India",
  email: "bhuwan@example.com",
  phone: "+91 XXXXX XXXXX",
  pitch: "I turn strategy into systems — design, code, and product in one loop.",
  bio: "Building intelligent systems, autonomous agents, and developer-centric platforms that solve real-world problems.",
  longBio:
    "I am a systems-oriented builder focused on practical AI platforms, autonomous agents, and scalable software architectures. My work spans AI agents, computer vision, supply chain intelligence, smart mobility, and developer productivity tools — often designed as full ecosystems rather than single applications. I prioritize real-world constraints over theoretical demos, explainability and modularity, and tools that empower builders, founders, and teams.",
  availability: "Available for work",
  resumeUrl: "#",
  portrait: "/images/portrait.svg",
  github: "https://github.com/bhuwanb23",
};

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/bhuwanb23", icon: "github" },
  { name: "LinkedIn", url: "https://linkedin.com/in/bhuwan", icon: "linkedin" },
  { name: "Twitter", url: "https://twitter.com/bhuwan", icon: "twitter" },
  { name: "Email", url: "mailto:bhuwan@example.com", icon: "mail" },
];

export const interests = [
  {
    title: "Autonomous AI Agents",
    description: "Self-directed systems capable of planning, reasoning, and execution.",
  },
  {
    title: "Hackathon Tooling",
    description: "Platforms that accelerate ideation, delivery, and collaboration.",
  },
  {
    title: "Smart Mobility",
    description: "Data-driven optimization for urban movement and infrastructure.",
  },
  {
    title: "Supply Chain Intelligence",
    description: "Decentralized, resilient logistics systems with explainable AI.",
  },
  {
    title: "Trustworthy AI",
    description: "Transparent decision-making with human-in-the-loop control.",
  },
  {
    title: "Offline-First Systems",
    description: "Software designed for constrained and low-resource environments.",
  },
];

export const philosophy = [
  "I build systems, not just features.",
  "Every solution should be integrable, explainable, and practical.",
  "AI should augment human decision-making, not remove accountability.",
  "Good software respects real-world constraints.",
];

export const techStack = {
  languages: ["TypeScript", "JavaScript", "Python", "Rust", "Java", "C++"],
  frontend: ["React", "Vite", "Three.js", "Tailwind CSS", "Electron", "Flutter"],
  backend: ["Node.js", "Express", "FastAPI", "Flask", "Django", "Socket.io"],
  data: ["MongoDB", "PostgreSQL", "MySQL", "SQLite", "Supabase", "Firebase"],
  cloud: ["AWS", "Azure", "Docker", "Kubernetes", "Nginx"],
  ai: ["PyTorch", "TensorFlow", "OpenCV", "scikit-learn", "MLflow"],
};

export const projects = [
  {
    id: 1,
    slug: "sustainalign",
    title: "SustainAlign",
    domain: "Sustainability · Platform",
    description:
      "Alignment platform for sustainability workflows — coordinating teams, data, and delivery around measurable impact.",
    image: "/images/projects/sustainalign.svg",
    tags: ["JavaScript", "Platform", "Collaboration"],
    liveUrl: null,
    githubUrl: "https://github.com/DhikshaG/SustainAlign",
    featured: true,
    caseStudy: {
      problem:
        "Sustainability initiatives often stall between strategy decks and day-to-day execution — teams lack a shared system to align goals, evidence, and action.",
      approach:
        "Built as a collaborative platform focused on structuring sustainability workflows so intent, data, and delivery stay connected.",
      outcome:
        "A practical foundation for teams to keep sustainability work integrable and accountable rather than siloed.",
    },
  },
  {
    id: 2,
    slug: "ven",
    title: "Ven",
    domain: "Developer Tools · Systems",
    description:
      "Version Execution Node — manage different versions of any language in one place.",
    image: "/images/projects/ven.svg",
    tags: ["Rust", "CLI", "Tooling"],
    liveUrl: null,
    githubUrl: "https://github.com/bhuwanb23/ven",
    featured: true,
    caseStudy: {
      problem:
        "Developers juggle multiple runtimes and language versions across projects, creating friction and fragile local setups.",
      approach:
        "Designed Ven as a Version Execution Node in Rust — a focused tool for managing language versions from a single control point.",
      outcome:
        "A lightweight systems tool aimed at reducing environment chaos for builders who work across stacks.",
    },
  },
  {
    id: 3,
    slug: "lunalens",
    title: "LunaLens",
    domain: "Computer Vision · Space",
    description:
      "ISRO BAH 2025 finalist — boulder and landslide detection on the lunar surface.",
    image: "/images/projects/lunalens.svg",
    tags: ["Python", "YOLO", "ViT", "Computer Vision"],
    liveUrl: null,
    githubUrl: "https://github.com/bhuwanb23/lunalens",
    featured: true,
    caseStudy: {
      problem:
        "Lunar terrain analysis requires reliable detection of boulders and landslide risk from imagery under extreme, data-scarce conditions.",
      approach:
        "Built a computer vision pipeline for boulder and landslide detection, combining modern detection models with terrain-focused analysis for the ISRO BAH 2025 challenge.",
      outcome:
        "Selected as an ISRO BAH 2025 finalist project — turning orbital imagery into actionable terrain instability signals.",
    },
  },
  {
    id: 4,
    slug: "herbchain",
    title: "HerbChain",
    domain: "Supply Chain · Ayurveda",
    description:
      "SIH 2025 solution for AYUSH herbs logistics — supply chain management for medicinal plants.",
    image: "/images/projects/herbchain.svg",
    tags: ["HTML", "Logistics", "SIH 2025"],
    liveUrl: null,
    githubUrl: "https://github.com/bhuwanb23/HerbChain",
    featured: true,
    caseStudy: {
      problem:
        "AYUSH herb logistics span farmers, processors, and regulators — opacity and fragmentation undermine trust and quality.",
      approach:
        "Proposed HerbChain as a supply-chain oriented solution for medicinal plant logistics under the SIH 2025 AYUSH problem statement.",
      outcome:
        "A domain-specific logistics concept that prioritizes traceability and real operational constraints over generic chain templates.",
    },
  },
  {
    id: 5,
    slug: "career-pilot",
    title: "Career Pilot",
    domain: "Product · Careers",
    description:
      "Job management at your fingertips — organize applications, progress, and next steps in one place.",
    image: "/images/projects/career-pilot.svg",
    tags: ["JavaScript", "Product", "Productivity"],
    liveUrl: null,
    githubUrl: "https://github.com/bhuwanb23/career_pilot",
    featured: true,
    caseStudy: {
      problem:
        "Job seekers track applications across spreadsheets, email, and portals — context gets lost and follow-ups slip.",
      approach:
        "Built Career Pilot as a focused job-management product that keeps applications and next actions in one workflow.",
      outcome:
        "A practical productivity tool designed around how people actually hunt for roles — not how ATS dashboards assume they do.",
    },
  },
  {
    id: 6,
    slug: "urbanflow",
    title: "UrbanFlow",
    domain: "Smart Mobility · AI",
    description:
      "Smart mobility and traffic optimization using AI-driven insights for urban movement.",
    image: "/images/projects/urbanflow.svg",
    tags: ["JavaScript", "AI Analytics", "Mobility"],
    liveUrl: null,
    githubUrl: "https://github.com/bhuwanb23/urbanflow_app",
    featured: true,
    caseStudy: {
      problem:
        "Urban traffic systems generate noise, not clarity — cities need actionable optimization signals, not raw dashboards.",
      approach:
        "Designed UrbanFlow as a smart mobility system that applies AI-driven insights to traffic and urban movement patterns.",
      outcome:
        "A mobility-intelligence product direction focused on turning complex urban data into decisions operators can use.",
    },
  },
];

export const marqueeItems = [
  "STRATEGY INTO SYSTEMS",
  "CREATIVE TECHNOLOGIST",
  "TURNING COMPLEXITY INTO CLARITY",
  "AI SYSTEMS BUILDER",
  "DESIGN · CODE · PRODUCT",
];

export const navLinks = [
  { name: "About", href: "/#about", type: "hash" },
  { name: "Work", href: "/work", type: "route" },
  { name: "Case Studies", href: "/#work", type: "hash-work" },
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}
