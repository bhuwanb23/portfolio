import { Link, useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { getProjectBySlug, projects } from "../data/portfolio";

export default function CaseStudy() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];

  return (
    <article className="pt-28 md:pt-36 pb-24 px-6 md:px-10 lg:px-16 min-h-[100svh]">
      <div className="max-w-[1100px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            to="/work"
            className="text-[0.65rem] tracking-[0.18em] uppercase text-muted hover:text-primary transition-colors"
          >
            ← All work
          </Link>

          <p className="mt-10 text-[0.65rem] tracking-[0.22em] uppercase text-muted">
            {project.domain}
          </p>
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold tracking-tight text-primary">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base md:text-lg text-secondary leading-relaxed">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[0.6rem] tracking-[0.16em] uppercase text-muted border border-border px-3 py-1.5"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="mt-14 aspect-[16/9] border border-border overflow-hidden bg-surface"
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          <section className="md:col-span-4">
            <h2 className="text-[0.65rem] tracking-[0.22em] uppercase text-muted mb-4">Problem</h2>
            <p className="text-sm text-secondary leading-relaxed">{project.caseStudy.problem}</p>
          </section>
          <section className="md:col-span-4">
            <h2 className="text-[0.65rem] tracking-[0.22em] uppercase text-muted mb-4">Approach</h2>
            <p className="text-sm text-secondary leading-relaxed">{project.caseStudy.approach}</p>
          </section>
          <section className="md:col-span-4">
            <h2 className="text-[0.65rem] tracking-[0.22em] uppercase text-muted mb-4">Outcome</h2>
            <p className="text-sm text-secondary leading-relaxed">{project.caseStudy.outcome}</p>
          </section>
        </div>

        <div className="mt-14 flex flex-wrap gap-6">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-bracket"
            >
              [ View on GitHub ]
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-bracket"
            >
              [ Live Demo ]
            </a>
          )}
        </div>

        <nav className="mt-24 pt-10 border-t border-border flex flex-col sm:flex-row justify-between gap-6">
          <Link to={`/work/${prev.slug}`} className="group min-w-0">
            <p className="text-[0.6rem] tracking-[0.18em] uppercase text-muted mb-1">Previous</p>
            <p className="font-display text-lg text-primary group-hover:text-accent transition-colors truncate">
              {prev.title}
            </p>
          </Link>
          <Link to={`/work/${next.slug}`} className="group sm:text-right min-w-0">
            <p className="text-[0.6rem] tracking-[0.18em] uppercase text-muted mb-1">Next</p>
            <p className="font-display text-lg text-primary group-hover:text-accent transition-colors truncate">
              {next.title}
            </p>
          </Link>
        </nav>
      </div>
    </article>
  );
}
