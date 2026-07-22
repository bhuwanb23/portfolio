import { motion, useScroll, useTransform } from "framer-motion";
import TextScramble from "../ui/TextScramble";
import MagneticButton from "../ui/MagneticButton";
import GradientBlob from "../ui/GradientBlob";
import { personalInfo } from "../../data/portfolio";

const ScrollIndicator = () => (
  <motion.div
    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    animate={{ y: [0, 8, 0] }}
    transition={{ duration: 2, repeat: Infinity }}
  >
    <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
    <svg width="20" height="30" viewBox="0 0 20 30" fill="none">
      <rect x="1" y="1" width="18" height="28" rx="9" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      <motion.circle
        cx="10"
        cy="10"
        r="3"
        fill="#00d4aa"
        animate={{ cy: [8, 18, 8] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </svg>
  </motion.div>
);

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background blobs */}
      <GradientBlob
        className="-top-40 -left-40"
        color1="#00d4aa"
        color2="#00b894"
        size={600}
      />
      <GradientBlob
        className="-bottom-40 -right-40"
        color1="#7c3aed"
        color2="#f472b6"
        size={500}
      />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8"
        >
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-sm text-white/70">{personalInfo.availability}</span>
        </motion.div>

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none mb-4">
            <TextScramble text="BHUWAN" tag="h1" className="gradient-text" />
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-xl md:text-2xl text-white/50 font-light"
          >
            {personalInfo.title}
          </motion.p>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-8 text-white/40 max-w-lg mx-auto text-base leading-relaxed"
        >
          I build end-to-end digital products with modern technologies.
          Clean code, sharp UI, real impact.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          <MagneticButton
            href="#contact"
            className="px-8 py-4 bg-accent text-[#0a0a0a] rounded-xl font-semibold inline-flex items-center gap-2"
          >
            Get in touch
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </MagneticButton>
          <MagneticButton
            href="#projects"
            className="px-8 py-4 glass text-white rounded-xl font-semibold"
          >
            View work
          </MagneticButton>
        </motion.div>
      </motion.div>

      <ScrollIndicator />
    </section>
  );
}
