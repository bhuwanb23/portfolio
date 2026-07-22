import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { projects } from "../../data/portfolio";

export default function SelectedWork() {
  return (
    <section id="work" className="relative px-6 md:px-10 lg:px-16 py-24 md:py-32 border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="text-[0.65rem] tracking-[0.22em] uppercase text-muted mb-4">Selected Work</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-primary">
              Case studies
            </h2>
          </div>
          <Link to="/work" className="cta-bracket shrink-0">
            [ View All ]
          </Link>
        </div>

        <div className="flex flex-col">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
            >
              <Link
                to={`/work/${project.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 border-t border-border items-center"
              >
                <span className="md:col-span-1 text-[0.65rem] tracking-[0.16em] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="md:col-span-4 min-w-0">
                  <h3 className="font-display text-xl md:text-2xl font-semibold text-primary group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-[0.65rem] tracking-[0.16em] uppercase text-muted">
                    {project.domain}
                  </p>
                </div>
                <p className="md:col-span-5 text-sm text-secondary leading-relaxed min-w-0">
                  {project.description}
                </p>
                <div className="md:col-span-2 flex md:justify-end">
                  <span className="text-[0.65rem] tracking-[0.18em] uppercase text-muted group-hover:text-primary transition-colors">
                    View →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
          <div className="border-t border-border" />
        </div>
      </div>
    </section>
  );
}
