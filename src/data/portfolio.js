export const personalInfo = {
  name: "Bhuwan",
  fullName: "Bhuwan Bhawarlal",
  title: "Full Stack Developer",
  location: "India",
  email: "bhuwan@example.com",
  phone: "+91 XXXXX XXXXX",
  bio: "I'm a passionate full stack developer with expertise in building modern web applications. I love creating efficient, scalable, and user-friendly solutions that make a real impact.",
  longBio: "With several years of experience in software development, I've worked on everything from small business websites to large-scale enterprise applications. I specialize in React, Node.js, and cloud technologies, and I'm always eager to learn new tools and frameworks.",
  availability: "Available for work",
  rate: "Open to opportunities",
  resumeUrl: "#",
};

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/bhuwan", icon: "github" },
  { name: "LinkedIn", url: "https://linkedin.com/in/bhuwan", icon: "linkedin" },
  { name: "Twitter", url: "https://twitter.com/bhuwan", icon: "twitter" },
  { name: "Email", url: "mailto:bhuwan@example.com", icon: "mail" },
];

export const stats = [
  { label: "Years Experience", value: "3+" },
  { label: "Projects Completed", value: "20+" },
  { label: "Happy Clients", value: "15+" },
  { label: "Technologies", value: "10+" },
];

export const skills = {
  frontend: [
    { name: "React", level: 90 },
    { name: "Next.js", level: 85 },
    { name: "TypeScript", level: 80 },
    { name: "Tailwind CSS", level: 90 },
    { name: "HTML/CSS", level: 95 },
    { name: "JavaScript", level: 92 },
  ],
  backend: [
    { name: "Node.js", level: 88 },
    { name: "Express.js", level: 85 },
    { name: "Python", level: 75 },
    { name: "PostgreSQL", level: 80 },
    { name: "MongoDB", level: 82 },
    { name: "REST APIs", level: 90 },
  ],
  devops: [
    { name: "Git", level: 90 },
    { name: "Docker", level: 75 },
    { name: "AWS", level: 70 },
    { name: "CI/CD", level: 80 },
    { name: "Linux", level: 78 },
    { name: "Vercel", level: 85 },
  ],
};

export const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce solution with cart, checkout, and payment integration.",
    image: "/projects/ecommerce.jpg",
    tags: ["React", "Node.js", "Stripe", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative task management tool with real-time updates and team features.",
    image: "/projects/taskapp.jpg",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "A beautiful weather dashboard with location-based forecasts and interactive maps.",
    image: "/projects/weather.jpg",
    tags: ["React", "OpenWeather API", "Chart.js"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 4,
    title: "Social Media Analytics",
    description: "Analytics dashboard for tracking social media performance across platforms.",
    image: "/projects/analytics.jpg",
    tags: ["Vue.js", "D3.js", "Python", "FastAPI"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 5,
    title: "Blog Platform",
    description: "A modern blogging platform with markdown support and SEO optimization.",
    image: "/projects/blog.jpg",
    tags: ["Next.js", "MDX", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 6,
    title: "Portfolio Generator",
    description: "A tool to generate beautiful portfolio websites from JSON configuration.",
    image: "/projects/portfolio.jpg",
    tags: ["React", "Node.js", "Puppeteer"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
];

export const experience = [
  {
    id: 1,
    company: "Tech Company",
    role: "Full Stack Developer",
    period: "2023 - Present",
    description: "Leading development of web applications using React and Node.js. Mentoring junior developers and implementing best practices.",
  },
  {
    id: 2,
    company: "Startup XYZ",
    role: "Frontend Developer",
    period: "2022 - 2023",
    description: "Built responsive web applications and improved UI/UX for the main product. Collaborated with design team.",
  },
  {
    id: 3,
    company: "Digital Agency",
    role: "Junior Developer",
    period: "2021 - 2022",
    description: "Developed client websites and learned modern web technologies. Gained experience in agile methodologies.",
  },
];

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];
