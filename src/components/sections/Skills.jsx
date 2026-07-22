import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TextScramble from "../ui/TextScramble";
import GradientBlob from "../ui/GradientBlob";
import { skills } from "../../data/portfolio";

const categories = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "devops", label: "DevOps" },
];

const SkillNode = ({ skill, index, total }) => {
  const angle = (index / total) * 360;
  const radius = 140;

  return (
    <motion.div
      className="absolute"
      style={{
        top: "50%",
        left: "50%",
        transform: `rotate(${angle}deg) translateY(-${radius}px) rotate(-${angle}deg)`,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <motion.div
        className="glass rounded-xl px-4 py-3 text-center min-w-[100px] hover:border-accent/30 transition-all cursor-default"
        whileHover={{ scale: 1.1, y: -5 }}
      >
        <p className="text-white font-medium text-sm">{skill.name}</p>
        <p className="text-accent text-xs mt-1">{skill.level}%</p>
      </motion.div>
    </motion.div>
  );
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("frontend");

  return (
    <section id="skills" className="relative py-32 px-6 overflow-hidden">
      <GradientBlob
        className="bottom-0 left-0"
        color1="#00d4aa"
        color2="#3b82f6"
        size={500}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3">Skills</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            <TextScramble text="Tech stack" tag="h2" />
          </h2>
        </div>

        {/* Category tabs */}
        <div className="flex justify-center gap-3 mb-16">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeCategory === category.id
                  ? "bg-accent text-[#0a0a0a]"
                  : "glass text-white/60 hover:text-white"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.label}
            </motion.button>
          ))}
        </div>

        {/* Orbiting skills */}
        <div className="relative w-[320px] h-[320px] mx-auto">
          {/* Center hub */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 glass rounded-full flex items-center justify-center pulse-glow">
            <div className="w-12 h-12 bg-gradient-to-br from-accent to-purple-500 rounded-full" />
          </div>

          {/* Orbit ring */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] border border-white/5 rounded-full" />

          {/* Skill nodes */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {skills[activeCategory].map((skill, index) => (
                <SkillNode
                  key={skill.name}
                  skill={skill}
                  index={index}
                  total={skills[activeCategory].length}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Skill bars below */}
        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="contents"
            >
              {skills[activeCategory].map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="glass rounded-xl p-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="text-white/80 text-sm">{skill.name}</span>
                    <span className="text-accent text-sm">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-accent to-purple-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.3 + index * 0.05 }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
