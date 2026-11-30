import { motion } from "motion/react";
import { type ReactNode } from "react";
import SplitReveal from "./ui/SplitReveal";
import Counter from "./ui/Counter";

function Cell({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ delay, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`spot relative overflow-hidden rounded-[1.75rem] border border-line bg-surface p-6 md:p-8 ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/* seeded pseudo-random */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}
const COLS = 38;
const grid = (() => {
  const r = rng(42);
  return Array.from({ length: COLS * 7 }, (_, i) => {
    const col = Math.floor(i / 7);
    const base = r();
    const boost = (col / COLS) * 0.35;
    const v = base + boost;
    return v > 1.05 ? 4 : v > 0.85 ? 3 : v > 0.6 ? 2 : v > 0.38 ? 1 : 0;
  });
})();
const shades = ["var(--line)", "color-mix(in srgb, var(--accent) 28%, transparent)", "color-mix(in srgb, var(--accent) 50%, transparent)", "color-mix(in srgb, var(--accent) 76%, transparent)", "var(--accent)"];

function Heatmap() {
  return (
    <Cell className="lg:col-span-8">
      <div className="flex items-start justify-between">
        <div>
          <p className="label">Open source & shipping</p>
          <p className="font-display mt-2 text-5xl font-semibold leading-none tracking-[-0.05em] md:text-6xl">
            <Counter to={353} duration={2.6} />
            <span className="serif-i ml-3 text-2xl text-muted md:text-3xl">active days</span>
          </p>
        </div>
        <span className="hidden rounded-full border border-line-strong px-3 py-1.5 text-[0.75rem] font-medium sm:block">Last 12 months</span>
      </div>
      <div className="mt-8 overflow-hidden">
        <div className="grid grid-flow-col grid-rows-7 gap-[3px] md:gap-1" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}>
          {grid.map((v, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + Math.floor(i / 7) * 0.025, duration: 0.5 }}
              className="aspect-square rounded-[3px] transition-transform duration-200 hover:scale-150 md:rounded-[4px]"
              style={{ background: shades[v] }}
            />
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-end gap-1.5 text-[0.7rem] text-muted">
        Less
        {shades.map((s, i) => (
          <span key={i} className="h-3 w-3 rounded-[3px]" style={{ background: s }} />
        ))}
        More
      </div>
    </Cell>
  );
}

function Vitals() {
  const v = [
    { k: "LCP", val: "<1s", w: 88 },
    { k: "INP", val: "<100ms", w: 84 },
    { k: "CLS", val: "0.00", w: 96 },
    { k: "Bundle", val: "1 file", w: 92 },
  ];
  return (
    <Cell className="lg:col-span-4" delay={0.1}>
      <div className="flex h-full flex-col">
        <p className="label">Build targets</p>
        <p className="serif-i mt-2 text-3xl leading-tight md:text-4xl">Fast is a <span className="text-accent">feature.</span></p>
        <div className="mt-auto space-y-4 pt-8">
          {v.map((m, i) => (
            <div key={m.k}>
              <div className="flex justify-between text-sm">
                <span className="font-semibold">{m.k}</span>
                <span className="tabular-nums text-muted">{m.val}</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${m.w}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.12, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Cell>
  );
}

const rings = [
  { r: 82, dur: 26, items: ["TS", "Py", "Go"] },
  { r: 138, dur: 40, items: ["Nx", "Rs", "PG", "Rd", "Fd"] },
];
function Orbit() {
  return (
    <Cell className="min-h-[400px] lg:col-span-4" delay={0.05}>
      <div className="flex h-full flex-col">
        <p className="label">Daily toolkit</p>
        <div className="relative mt-2 flex flex-1 items-center justify-center">
          <div className="absolute flex h-16 w-16 items-center justify-center rounded-full bg-fg text-bg">
            <span className="font-display text-lg font-bold">BB</span>
          </div>
          {rings.map((ring, ri) => (
            <div key={ri}>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-line-strong" style={{ width: ring.r * 2, height: ring.r * 2 }} />
              <div
                className="absolute left-1/2 top-1/2 h-0 w-0"
                style={{ animation: `spin-slow ${ring.dur}s linear infinite`, animationDirection: ri % 2 ? "reverse" : "normal" }}
              >
                {ring.items.map((t, k) => {
                  const a = (360 / ring.items.length) * k;
                  return (
                    <div key={t} className="absolute h-0 w-0" style={{ transform: `rotate(${a}deg) translateX(${ring.r}px)` }}>
                      <span style={{ display: "block", transform: `rotate(${-a}deg)` }}>
                        <span
                          className="flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-surface-2 text-[0.72rem] font-bold shadow-sm"
                          style={{ animation: `spin-slow ${ring.dur}s linear infinite`, animationDirection: ri % 2 ? "normal" : "reverse" }}
                        >
                          {t}
                        </span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Cell>
  );
}

function Principles() {
  return (
    <Cell className="lg:col-span-5" delay={0.1}>
      <div className="flex h-full flex-col justify-between gap-8">
        <p className="label">Principles</p>
        <div>
          <p className="font-display text-[clamp(1.8rem,3.2vw,2.9rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            Make it work. <br />
            Make it right. <br />
            <span className="serif-i text-[1.08em] text-accent">Make it feel inevitable.</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {["Accessibility first", "Zero layout shift", "60fps or nothing", "Sweat the details"].map((t) => (
            <span key={t} className="rounded-full border border-line-strong px-3.5 py-1.5 text-[0.78rem] font-medium">{t}</span>
          ))}
        </div>
      </div>
    </Cell>
  );
}

function Playing() {
  return (
    <Cell className="lg:col-span-3" delay={0.15}>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between">
          <p className="label">On repeat</p>
          <span className="flex h-6 items-end gap-[3px]">
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="w-[3px] rounded-full bg-accent"
                animate={{ height: ["30%", "100%", "50%", "85%", "30%"] }}
                transition={{ duration: 1.1 + i * 0.15, repeat: Infinity, ease: "easeInOut", delay: i * 0.12 }}
              />
            ))}
          </span>
        </div>
        <div className="relative mx-auto my-6 flex aspect-square w-full max-w-[170px] items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#111,#2a2a2e,#111,#2a2a2e,#111)] shadow-xl [animation:spin-slow_6s_linear_infinite]" />
          <div className="absolute inset-[18%] rounded-full bg-gradient-to-br from-accent to-accent-2 [animation:spin-slow_6s_linear_infinite]" />
          <div className="absolute h-3 w-3 rounded-full bg-bg" />
        </div>
        <div className="mt-auto">
          <p className="font-display text-lg font-semibold tracking-tight">Deep work</p>
          <p className="text-sm text-muted">RAG · Privacy · Systems</p>
        </div>
      </div>
    </Cell>
  );
}

export default function Bento() {
  return (
    <section id="lab" className="relative px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-accent" />
              <span className="label !text-fg">Craft lab</span>
            </div>
            <SplitReveal
              text="Under the *hood.*"
              className="font-display text-[clamp(2.8rem,8vw,8rem)] font-semibold leading-[0.92] tracking-[-0.05em] [&_.serif-i]:text-[1.06em]"
            />
          </div>
          <p className="max-w-xs text-muted md:mb-3">The numbers, tools and habits behind the work. Hover around — everything here is alive.</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <Heatmap />
          <Vitals />
          <Orbit />
          <Principles />
          <Playing />
        </div>
      </div>
    </section>
  );
}
