import { useEffect, useState } from "react";
import { motion, animate } from "motion/react";
import { profile } from "../data";

const greetings = ["Hello", "Olá", "Bonjour", "Hola", "Ciao", "Hallo"];

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  const [g, setG] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const c = animate(0, 100, {
      duration: 2.6,
      ease: [0.65, 0, 0.25, 1],
      onUpdate: (v) => {
        setN(Math.round(v));
        setG(Math.min(greetings.length - 1, Math.floor((v / 100) * greetings.length)));
      },
      onComplete: () => {
        setLeaving(true);
        setTimeout(onDone, 150);
      },
    });
    return () => c.stop();
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[300] flex flex-col justify-between bg-bg p-6 md:p-10"
      initial={{ y: 0 }}
      animate={{ y: leaving ? "-100%" : 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex items-start justify-between">
        <span className="label">{profile.name} — Portfolio</span>
        <span className="label">© {new Date().getFullYear()}</span>
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative h-[1.2em] overflow-hidden text-[clamp(3rem,10vw,9rem)] leading-none">
          <motion.div
            key={g}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="serif-i flex items-center gap-4 pb-2"
          >
            <span className="inline-block h-3 w-3 rounded-full bg-accent md:h-5 md:w-5" />
            {greetings[g]}
          </motion.div>
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div className="font-display text-[clamp(5rem,18vw,16rem)] font-semibold leading-[0.8] tracking-tighter tabular-nums">
          {String(n).padStart(2, "0")}
        </div>
        <div className="mb-2 hidden w-56 md:block">
          <div className="h-px w-full bg-line-strong">
            <div className="h-px bg-accent" style={{ width: `${n}%` }} />
          </div>
          <p className="label mt-3">Loading experience</p>
        </div>
      </div>

      {/* curved trailing edge */}
      <svg
        className="absolute left-0 top-full h-[12vh] w-full text-bg"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path d="M0 0 H100 V0 Q50 14 0 0 Z" fill="currentColor" />
      </svg>
    </motion.div>
  );
}
