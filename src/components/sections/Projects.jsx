import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import TextScramble from "../ui/TextScramble";
import GradientBlob from "../ui/GradientBlob";
import { projects } from "../../data/portfolio";

const ProjectCard = ({ project, index }) => {
  const gradients = [
    "from-accent/20 to-purple-500/20",
    "from-purple-500/20 to-pink-500/20",
    "from-pink-500/20 to-accent/20",
    "from-blue-500/20 to-accent/20",
    "from-orange-500/20 to-purple-500/20",
    "from-accent/20 to-blue-500/20",
  ];

  return (
    <motion.div
      className="w-[350px] md:w-[450px] flex-shrink-0 group"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <div className="glass rounded-2xl overflow-hidden h-full hover:border-accent/30 transition-all duration-500">
        {/* Project thumbnail area */}
        <div className={`h-56 bg-gradient-to-br ${gradients[index % gradients.length]} relative overflow-hidden`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-8xl font-bold text-white/5">{project.title[0]}</span>
          </div>
          <motion.div
            className="absolute inset-0 bg-black/60 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
              className="px-4 py-2 bg-accent text-[#0a0a0a] rounded-lg text-sm font-semibold hover:bg-accent/90 transition-colors">
              Live Demo
            </a>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
              className="px-4 py-2 glass text-white rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors">
              Code
            </a>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
          <p className="text-white/40 text-sm mb-4 line-clamp-2">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 text-xs font-medium text-accent/80 bg-accent/10 rounded-lg">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Projects() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "-50%"]);

  return (
    <section id="projects" ref={containerRef} className="relative py-32 overflow-hidden">
      <GradientBlob
        className="top-20 left-1/2 -translate-x-1/2"
        color1="#f472b6"
        color2="#7c3aed"
        size={400}
      />

      <div className="max-w-7xl mx-auto px-6 mb-12">
        <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3">Work</p>
        <h2 className="text-4xl md:text-5xl font-bold">
          <TextScramble text="Featured projects" tag="h2" />
        </h2>
      </div>

      {/* Horizontal scroll */}
      <div className="overflow-hidden">
        <motion.div style={{ x }} className="flex gap-6 px-6 md:px-12">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12">
        <motion.a
          href="https://github.com/bhuwan"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-white/40 hover:text-accent transition-colors text-sm"
          whileHover={{ x: 5 }}
        >
          View all on GitHub
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </motion.a>
      </div>
    </section>
  );
}
