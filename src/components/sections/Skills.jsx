import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "../AnimatedSection";
import SkillBadge from "../ui/SkillBadge";
import { skills } from "../../data/portfolio";

const categories = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "devops", label: "DevOps" },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("frontend");

  return (
    <section id="skills" className="py-24 px-6 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="text-[#00d4aa] font-medium mb-2">Skills</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a]">
            Technologies I Work With
          </h2>
          <p className="text-[#666666] mt-4 max-w-2xl mx-auto">
            I'm proficient in a wide range of technologies and always eager to learn more.
          </p>
        </AnimatedSection>

        {/* Category Tabs */}
        <AnimatedSection className="flex justify-center gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeCategory === category.id
                  ? "bg-[#1a1a1a] text-white"
                  : "bg-white text-[#666666] hover:text-[#1a1a1a]"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.label}
            </motion.button>
          ))}
        </AnimatedSection>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {skills[activeCategory].map((skill, index) => (
              <SkillBadge key={skill.name} skill={skill} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
