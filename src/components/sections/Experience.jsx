import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import TextScramble from "../ui/TextScramble";
import GradientBlob from "../ui/GradientBlob";
import { experience } from "../../data/portfolio";

export default function Experience() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.8], ["0%", "100%"]);

  return (
    <section id="experience" ref={sectionRef} className="relative py-32 px-6 overflow-hidden section-diagonal">
      <GradientBlob
        className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        color1="#f472b6"
        color2="#00d4aa"
        size={600}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3">Journey</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            <TextScramble text="Experience" tag="h2" />
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/5 -translate-x-1/2">
            <motion.div
              className="w-full bg-gradient-to-b from-accent to-purple-500"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Timeline items */}
          {experience.map((item, index) => (
            <motion.div
              key={item.id}
              className={`relative flex items-start gap-8 mb-16 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Content */}
              <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                <div className="glass rounded-2xl p-6 hover:border-accent/20 transition-all">
                  <p className="text-accent text-sm font-medium mb-2">{item.period}</p>
                  <h3 className="text-xl font-semibold text-white mb-1">{item.role}</h3>
                  <p className="text-white/40 text-sm mb-3">{item.company}</p>
                  <p className="text-white/30 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>

              {/* Dot */}
              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-[#0a0a0a] z-10 shadow-lg shadow-accent/30" />

              {/* Spacer */}
              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
