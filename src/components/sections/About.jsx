import { motion } from "framer-motion";
import AnimatedSection from "../AnimatedSection";
import { personalInfo, stats } from "../../data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image/Graphic */}
          <AnimatedSection direction="left">
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-[#00d4aa] to-[#00b894] p-1">
                <div className="w-full h-full rounded-3xl bg-[#f8f9fa] flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#1a1a1a] to-[#333333] flex items-center justify-center text-white text-5xl font-bold">
                      {personalInfo.name[0]}
                    </div>
                    <p className="text-[#666666]">Full Stack Developer</p>
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-4 shadow-lg"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <span className="text-4xl font-bold text-[#1a1a1a]">3+</span>
                <p className="text-sm text-[#666666]">Years Experience</p>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Right - Content */}
          <div className="space-y-8">
            <AnimatedSection>
              <p className="text-[#00d4aa] font-medium mb-2">About Me</p>
              <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-6">
                Passionate about creating digital experiences
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <p className="text-[#666666] text-lg leading-relaxed">
                {personalInfo.longBio}
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="text-[#666666] text-lg leading-relaxed">
                When I'm not coding, you can find me exploring new technologies, contributing
                to open-source projects, or sharing knowledge through technical articles.
                I believe in continuous learning and staying updated with the latest trends.
              </p>
            </AnimatedSection>

            {/* Stats */}
            <AnimatedSection delay={0.3}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-gray-200">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <p className="text-3xl font-bold text-[#1a1a1a]">{stat.value}</p>
                    <p className="text-sm text-[#666666] mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
