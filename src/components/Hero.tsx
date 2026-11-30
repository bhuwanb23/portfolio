import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import ShaderBackground from "./ShaderBackground";
import SplitReveal from "./ui/SplitReveal";
import Magnetic from "./ui/Magnetic";
import { profile } from "../data";
import { useLocalTime } from "../hooks/useLocalTime";
import { scrollToTarget } from "../lib/lenis";

function RoleTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-flex h-[1.4em] w-[11.5em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={i}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="serif-i absolute left-0 text-[1.15em] leading-[1.2] text-accent"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function SpinBadge() {
  return (
    <button
      onClick={() => scrollToTarget("#work")}
      data-hover
      aria-label="Scroll to work"
      className="group relative flex h-28 w-28 items-center justify-center rounded-full glass"
    >
      <svg viewBox="0 0 120 120" className="absolute inset-0 [animation:spin-slow_16s_linear_infinite]">
        <defs>
          <path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text className="fill-fg" style={{ fontSize: 9.4, letterSpacing: "0.28em", fontWeight: 600, textTransform: "uppercase" }}>
          <textPath href="#circ">Scroll to explore • Scroll to explore •</textPath>
        </text>
      </svg>
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-fg text-bg transition-transform duration-500 group-hover:scale-110">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-500 group-hover:translate-y-0.5">
          <path d="M12 5v14M6 13l6 6 6-6" />
        </svg>
      </span>
    </button>
  );
}

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const time = useLocalTime(profile.timezone);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

  // mouse parallax for floating cards
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const aX = useTransform(sx, (v) => v * -30);
  const aY = useTransform(sy, (v) => v * -20);
  const bX = useTransform(sx, (v) => v * 40);
  const bY = useTransform(sy, (v) => v * 28);

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
    >
      <motion.div className="absolute inset-0" style={{ scale: bgScale }}>
        <ShaderBackground />
      </motion.div>
      {/* edge fade into page */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />

      {/* floating glass cards */}
      <motion.div
        style={{ x: aX, y: aY }}
        className="absolute right-[6%] top-[24%] hidden lg:block"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={ready ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 1.2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="glass w-64 rounded-3xl p-5 shadow-[var(--shadow)] [animation:float-y_7s_ease-in-out_infinite]">
          <div className="flex items-center justify-between">
            <span className="label">Now building</span>
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-accent [animation:pulse-ring_2s_ease-out_infinite]" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
          </div>
          <p className="font-display mt-3 text-xl font-semibold leading-tight tracking-tight">Sage Studio v2 — agent evals & live traces</p>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-line-strong">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
              initial={{ width: 0 }}
              animate={ready ? { width: "72%" } : {}}
              transition={{ delay: 1.8, duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <div className="label mt-2 flex justify-between"><span>Progress</span><span>72%</span></div>
        </div>
      </motion.div>

      <motion.div
        style={{ x: bX, y: bY }}
        className="absolute right-[24%] top-[52%] hidden xl:block"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={ready ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 1.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="glass flex items-center gap-4 rounded-full py-3 pl-3 pr-6 shadow-[var(--shadow)] [animation:float-y_9s_ease-in-out_infinite_reverse]">
          <svg width="46" height="46" viewBox="0 0 46 46">
            <circle cx="23" cy="23" r="19" fill="none" stroke="var(--line-strong)" strokeWidth="3" />
            <motion.circle
              cx="23" cy="23" r="19" fill="none" stroke="#13c4a3" strokeWidth="3" strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 19}
              initial={{ strokeDashoffset: 2 * Math.PI * 19 }}
              animate={ready ? { strokeDashoffset: 0 } : {}}
              transition={{ delay: 2, duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              transform="rotate(-90 23 23)"
            />
            <text x="23" y="27" textAnchor="middle" className="fill-fg" style={{ fontSize: 12, fontWeight: 700 }}>100</text>
          </svg>
          <div>
            <p className="font-display text-sm font-semibold leading-none">Perfect score</p>
            <p className="label mt-1.5 !text-[0.62rem]">Lighthouse · Mobile</p>
          </div>
        </div>
      </motion.div>

      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-10 pt-40 md:px-10 md:pb-14">
        {/* status pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="glass mb-8 inline-flex items-center gap-3 rounded-full py-2 pl-3 pr-5"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inset-0 rounded-full bg-[#2fd27a] [animation:pulse-ring_2s_ease-out_infinite]" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-[#2fd27a]" />
          </span>
          <span className="text-[0.82rem] font-medium">Available for select projects · Q3 2026</span>
        </motion.div>

        <SplitReveal
          as="h1"
          trigger="mount"
          ready={ready}
          delay={0.1}
          stagger={0.07}
          text="Building digital | products that feel | *inevitable.*"
          className="font-display text-[clamp(2.7rem,9vw,9.5rem)] font-semibold leading-[0.9] tracking-[-0.045em] [&_.serif-i]:text-[1.06em] [&_.serif-i]:tracking-[-0.03em]"
        />

        <div className="mt-10 grid items-end gap-10 md:mt-14 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-6 lg:col-span-5"
          >
            <p className="font-display text-xl font-medium tracking-tight md:text-2xl">
              {profile.name} — <RoleTicker />
            </p>
            <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-muted">
              {profile.tagline} Eight years bridging design and engineering for startups and global brands — obsessed with performance, motion and the details nobody asks for.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <button
                  onClick={() => scrollToTarget("#work")}
                  data-hover
                  className="group flex items-center gap-3 rounded-full bg-fg py-2 pl-7 pr-2 text-[0.95rem] font-semibold text-bg"
                >
                  View selected work
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-ink transition-transform duration-500 group-hover:rotate-[-45deg]">
                    →
                  </span>
                </button>
              </Magnetic>
              <Magnetic>
                <button
                  onClick={() => scrollToTarget("#contact")}
                  data-hover
                  className="rounded-full border border-line-strong px-7 py-[0.95rem] text-[0.95rem] font-semibold transition-colors hover:border-fg hover:bg-fg hover:text-bg"
                >
                  Start a project
                </button>
              </Magnetic>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ delay: 1.2, duration: 1 }}
            className="flex items-end justify-between gap-8 md:col-span-6 md:justify-end lg:col-span-7"
          >
            <div className="hidden text-right sm:block">
              <p className="label">Based in</p>
              <p className="font-display mt-1.5 text-lg font-semibold tracking-tight">{profile.location}</p>
              <p className="label mt-1 tabular-nums !text-fg">{time} <span className="text-muted">local</span></p>
            </div>
            <SpinBadge />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
