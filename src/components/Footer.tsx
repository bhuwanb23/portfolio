import { motion } from "motion/react";
import { profile } from "../data";
import { useSpotlight } from "../hooks/useMouse";
import { useLocalTime } from "../hooks/useLocalTime";
import { scrollToTarget } from "../lib/lenis";

export default function Footer() {
  const ref = useSpotlight<HTMLDivElement>();
  const time = useLocalTime(profile.timezone);
  const word = profile.name.replace(" ", "").toLowerCase();

  const textCls =
    "font-display select-none whitespace-nowrap text-center text-[clamp(3rem,14.5vw,15rem)] font-bold leading-[0.8] tracking-[-0.06em]";

  return (
    <footer className="relative overflow-hidden px-5 pb-8 pt-20 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div ref={ref} data-cursor="Hi" className="relative -mx-2 pb-6">
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className={`${textCls} text-outline-soft`} aria-hidden>
              {word}
            </div>
            <div
              className={`${textCls} absolute inset-0 bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent`}
              style={{
                WebkitMaskImage: "radial-gradient(circle 220px at var(--mx, -500px) var(--my, -500px), #000 0%, transparent 100%)",
                maskImage: "radial-gradient(circle 220px at var(--mx, -500px) var(--my, -500px), #000 0%, transparent 100%)",
              }}
            >
              {word}
            </div>
          </motion.div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inset-0 rounded-full bg-[#2fd27a] [animation:pulse-ring_2s_ease-out_infinite]" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-[#2fd27a]" />
            </span>
            <span className="label !text-fg tabular-nums">
              {profile.location} · {time}
            </span>
          </div>
          <p className="label">© {new Date().getFullYear()} {profile.name}. Designed & built by hand.</p>
          <button
            onClick={() => scrollToTarget(0)}
            data-hover
            className="group flex items-center gap-3 rounded-full border border-line-strong py-2 pl-5 pr-2 text-[0.85rem] font-semibold transition-colors hover:border-fg hover:bg-fg hover:text-bg"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-ink transition-transform duration-500 group-hover:-translate-y-0.5">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
