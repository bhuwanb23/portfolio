import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import { personalInfo } from "../../data/portfolio";
import ProjectRibbon from "../ui/ProjectRibbon";
import Marquee from "../ui/Marquee";

const headline = ["WORK THAT", "BEGINS", "WITH", "STRATEGY."];

export default function Hero() {
  const linesRef = useRef([]);

  useEffect(() => {
    const lines = linesRef.current.filter(Boolean);
    if (!lines.length) return;

    gsap.fromTo(
      lines,
      { yPercent: 110 },
      {
        yPercent: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.2,
      }
    );
  }, []);

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-end md:justify-center pt-28 pb-24 md:pb-16 px-6 md:px-10 lg:px-16 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-end lg:items-center max-w-[1400px] mx-auto w-full">
        {/* Copy */}
        <div className="lg:col-span-5 relative z-10">
          <h1 className="font-display font-extrabold uppercase leading-[0.92] tracking-[-0.02em] text-[clamp(2.6rem,7vw,5.5rem)] text-primary">
            {headline.map((word, i) => (
              <span
                key={word}
                className={`reveal-line block ${i === 2 ? "pl-[18%] md:pl-[22%]" : ""} ${
                  i === 1 ? "pl-[4%]" : ""
                }`}
              >
                <span ref={(el) => (linesRef.current[i] = el)}>{word}</span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-8 max-w-sm text-[0.7rem] md:text-xs tracking-[0.12em] uppercase leading-relaxed text-secondary"
          >
            {personalInfo.title}. {personalInfo.pitch}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-6"
          >
            <Link to="/work" className="cta-bracket">
              [ Explore Work ]
            </Link>
            <a href="#contact" className="cta-bracket">
              [ Start a Project ]
            </a>
          </motion.div>
        </div>

        {/* Visual */}
        <div className="lg:col-span-7 relative min-h-[380px] md:min-h-[520px]">
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-end justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md lg:max-w-lg xl:max-w-xl h-[420px] md:h-[560px]">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--color-mist)_0%,transparent_70%)] opacity-80" />
              <img
                src={personalInfo.portrait}
                alt={`${personalInfo.fullName} portrait placeholder`}
                className="relative z-[1] w-full h-full object-cover object-top mix-blend-lighten opacity-90"
              />
              <div className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-r from-bg via-transparent to-transparent opacity-40" />
              <div className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-t from-bg via-transparent to-transparent opacity-60" />
            </div>
          </motion.div>

          <div className="absolute inset-x-0 bottom-[12%] md:bottom-[18%] z-[3] h-48 md:h-56">
            <ProjectRibbon />
          </div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}
