import { motion } from "framer-motion";
import { personalInfo, philosophy, interests } from "../../data/portfolio";

export default function About() {
  return (
    <section id="about" className="relative px-6 md:px-10 lg:px-16 py-24 md:py-32 border-t border-border">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="text-[0.65rem] tracking-[0.22em] uppercase text-muted mb-4">About</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-primary leading-tight">
            Systems over features.
            <br />
            Clarity over noise.
          </h2>
        </div>

        <div className="lg:col-span-7 lg:col-start-6 space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="text-secondary text-base md:text-lg leading-relaxed max-w-2xl"
          >
            {personalInfo.longBio}
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 pt-4">
            {philosophy.map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="text-sm text-secondary border-l border-border pl-4 leading-relaxed"
              >
                {line}
              </motion.p>
            ))}
          </div>

          <div className="pt-10">
            <p className="text-[0.65rem] tracking-[0.22em] uppercase text-muted mb-6">Focus</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {interests.map((item) => (
                <li key={item.title} className="min-w-0">
                  <p className="font-display text-sm font-semibold text-primary mb-1">{item.title}</p>
                  <p className="text-xs text-muted leading-relaxed">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs tracking-[0.14em] uppercase text-muted pt-4">
            Based in {personalInfo.location} · {personalInfo.availability}
          </p>
        </div>
      </div>
    </section>
  );
}
