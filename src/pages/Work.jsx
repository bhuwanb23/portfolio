import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { projects } from "../data/portfolio";

export default function Work() {
  return (
    <div className="pt-28 md:pt-36 pb-24 px-6 md:px-10 lg:px-16 min-h-[100svh]">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-20"
        >
          <p className="text-[0.65rem] tracking-[0.22em] uppercase text-muted mb-4">Work</p>
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-primary">
            All projects
          </h1>
          <p className="mt-4 max-w-lg text-sm text-secondary leading-relaxed">
            Pinned work from GitHub — systems, agents, mobility, and tools for builders.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i, duration: 0.55 }}
            >
              <Link to={`/work/${project.slug}`} className="group block min-w-0">
                <div className="aspect-[4/3] overflow-hidden border border-border bg-surface mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 opacity-85 group-hover:opacity-100 transition-all duration-500 scale-100 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="text-[0.6rem] tracking-[0.18em] uppercase text-muted mb-1">
                  {project.domain}
                </p>
                <h2 className="font-display text-xl font-semibold text-primary group-hover:text-accent transition-colors">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-secondary leading-relaxed line-clamp-2">
                  {project.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
