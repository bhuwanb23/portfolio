import { motion } from "framer-motion";
import AnimatedSection from "../AnimatedSection";
import ProjectCard from "../ui/ProjectCard";
import { projects } from "../../data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="text-[#00d4aa] font-medium mb-2">My Work</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a]">
            Featured Projects
          </h2>
          <p className="text-[#666666] mt-4 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and expertise
            in building modern web applications.
          </p>
        </AnimatedSection>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <AnimatedSection key={project.id} delay={index * 0.1}>
              <ProjectCard project={project} />
            </AnimatedSection>
          ))}
        </div>

        {/* View More */}
        <AnimatedSection className="text-center mt-12">
          <motion.a
            href="https://github.com/bhuwan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-[#1a1a1a] font-medium hover:text-[#00d4aa] transition-colors"
            whileHover={{ x: 5 }}
          >
            View all projects on GitHub
            <span className="text-xl">→</span>
          </motion.a>
        </AnimatedSection>
      </div>
    </section>
  );
}
