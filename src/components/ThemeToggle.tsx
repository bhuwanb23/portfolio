import { useRef } from "react";
import { motion } from "motion/react";
import { useTheme } from "../hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const ref = useRef<HTMLButtonElement>(null);
  const dark = theme === "dark";

  return (
    <button
      ref={ref}
      aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
      data-hover
      onClick={() => {
        const r = ref.current!.getBoundingClientRect();
        toggle(r.left + r.width / 2, r.top + r.height / 2);
      }}
      className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-transparent text-fg transition-colors hover:border-accent"
    >
      <motion.svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        animate={{ rotate: dark ? 40 : 90 }}
        transition={{ type: "spring", stiffness: 160, damping: 14 }}
      >
        <defs>
          <mask id="moon-mask">
            <rect x="0" y="0" width="24" height="24" fill="white" />
            <motion.circle
              r="7"
              fill="black"
              initial={false}
              animate={{ cx: dark ? 17 : 36, cy: dark ? 7 : -8 }}
              transition={{ type: "spring", stiffness: 120, damping: 16 }}
            />
          </mask>
        </defs>
        <motion.circle
          cx="12"
          cy="12"
          fill="currentColor"
          mask="url(#moon-mask)"
          initial={false}
          animate={{ r: dark ? 8 : 5 }}
          transition={{ type: "spring", stiffness: 160, damping: 14 }}
        />
        <motion.g
          initial={false}
          animate={{ opacity: dark ? 0 : 1, scale: dark ? 0.4 : 1 }}
          style={{ transformOrigin: "12px 12px" }}
          transition={{ duration: 0.35 }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="12" y1="1.5" x2="12" y2="3.8" transform={`rotate(${a} 12 12)`} />
          ))}
        </motion.g>
      </motion.svg>
    </button>
  );
}
