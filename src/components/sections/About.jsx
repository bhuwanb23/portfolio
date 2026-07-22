import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import GlassCard from "../ui/GlassCard";
import GradientBlob from "../ui/GradientBlob";
import TextScramble from "../ui/TextScramble";
import { personalInfo, stats } from "../../data/portfolio";

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const blobY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const contentY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="about" ref={sectionRef} className="relative py-32 px-6 overflow-hidden">
      <GradientBlob
        className="top-0 right-0"
        color1="#7c3aed"
        color2="#00d4aa"
        size={500}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <motion.div style={{ y: blobY }} className="relative">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Decorative rings */}
              <motion.div
                className="absolute inset-0 border border-white/5 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-8 border border-white/10 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-16 border border-accent/20 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />

              {/* Center content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-28 h-28 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center text-4xl font-bold text-[#0a0a0a]">
                    {personalInfo.name[0]}
                  </div>
                  <p className="text-white/30 text-sm">{personalInfo.location}</p>
                </div>
              </div>

              {/* Floating stat cards */}
              {stats.slice(0, 2).map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="absolute glass rounded-xl p-3"
                  style={{
                    top: i === 0 ? "10%" : "70%",
                    left: i === 0 ? "5%" : "75%",
                  }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3 + i, repeat: Infinity }}
                >
                  <p className="text-accent font-bold text-xl">{stat.value}</p>
                  <p className="text-white/40 text-xs">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div style={{ y: contentY }} className="space-y-8">
            <div>
              <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3">About</p>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                <TextScramble text="Crafting digital" tag="h2" className="block" />
                <span className="gradient-text">experiences</span>
              </h2>
            </div>

            <p className="text-white/50 leading-relaxed">
              {personalInfo.longBio}
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlassCard className="text-center py-4">
                    <p className="text-3xl font-bold gradient-text">{stat.value}</p>
                    <p className="text-white/40 text-sm mt-1">{stat.label}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
