import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "motion/react";

/* ───────── Tilt wrapper (3D parallax on pointer) ───────── */
export function Tilt({ children, max = 8 }: { children: ReactNode; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 120, damping: 16 });
  const sy = useSpring(y, { stiffness: 120, damping: 16 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-max, max]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [max, -max]);
  return (
    <div
      ref={ref}
      style={{ perspective: 1400 }}
      className="h-full w-full"
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

/* ───────── 1. Dashboard ───────── */
export function DashboardMock() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const bars = [38, 62, 45, 80, 58, 92, 70, 84, 60, 96, 74, 88];
  return (
    <div className="flex h-full w-full items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-[560px] overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_40px_90px_-30px_rgba(0,0,0,0.55)]" style={{ transform: "translateZ(30px)" }}>
        {/* chrome */}
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <div className="mx-auto h-5 w-44 rounded-md bg-surface-2 text-center text-[0.6rem] leading-5 text-muted">continua · today queue</div>
        </div>
        <div className="flex">
          <div className="hidden w-14 flex-col items-center gap-3 border-r border-line py-4 sm:flex">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className={`h-6 w-6 rounded-lg ${i === 0 ? "bg-accent" : "bg-surface-2"}`} />
            ))}
          </div>
          <div className="flex-1 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[0.62rem] uppercase tracking-widest text-muted">Verified gaps</p>
                <p className="font-display text-2xl font-semibold tracking-tight">42</p>
              </div>
              <span className="rounded-full bg-[#2fd27a]/15 px-2.5 py-1 text-[0.65rem] font-semibold text-[#2fd27a]">100% grounded</span>
            </div>

            <svg ref={ref} viewBox="0 0 400 130" className="mt-3 w-full overflow-visible">
              <defs>
                <linearGradient id="dg" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="var(--accent)" stopOpacity="0.35" />
                  <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[20, 55, 90].map((y) => (
                <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="var(--line)" strokeDasharray="3 4" />
              ))}
              <motion.path
                d="M0 100 C 30 90, 50 60, 80 70 S 130 100, 160 62 S 220 20, 250 44 S 310 82, 340 34 S 380 18, 400 12 L400 130 L0 130Z"
                fill="url(#dg)"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.8, duration: 1 }}
              />
              <motion.path
                d="M0 100 C 30 90, 50 60, 80 70 S 130 100, 160 62 S 220 20, 250 44 S 310 82, 340 34 S 380 18, 400 12"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
              />
              <motion.circle
                r="5" fill="var(--accent)" cx="400" cy="12"
                initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}} transition={{ delay: 1.7 }}
              />
            </svg>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                ["Patients", "80"],
                ["Gaps", "42"],
                ["Grounded", "100%"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-surface-2 p-2.5">
                  <p className="text-[0.55rem] uppercase tracking-widest text-muted">{k}</p>
                  <p className="font-display text-sm font-semibold">{v}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 flex h-14 items-end gap-1">
              {bars.map((b, i) => (
                <motion.span
                  key={i}
                  className="flex-1 rounded-sm"
                  style={{ background: i === 9 ? "var(--accent)" : "var(--line-strong)" }}
                  initial={{ height: 0 }}
                  animate={inView ? { height: `${b}%` } : {}}
                  transition={{ delay: 0.5 + i * 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────── 2. Mobile ───────── */
function Phone({ children, className = "", style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`relative w-[200px] overflow-hidden rounded-[2.2rem] border-[6px] border-[#0b0b0d] bg-surface shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] sm:w-[220px] ${className}`}
      style={{ aspectRatio: "9/18.5", ...style }}
    >
      <div className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-[#0b0b0d]" />
      {children}
    </div>
  );
}

export function MobileMock() {
  const txs = [
    ["Scam call", "Blocked", "#ff8a5b"],
    ["Phish link", "Flagged", "#e0477a"],
    ["Drill #3", "Resilient", "#13c4a3"],
  ];
  return (
    <div className="flex h-full w-full items-center justify-center gap-0 p-6">
      <Phone className="-mr-10 mt-16 hidden rotate-[-6deg] sm:block" style={{ transform: "translateZ(10px) rotate(-6deg)" }}>
        <div className="flex h-full flex-col p-4 pt-9">
          <p className="text-[0.6rem] uppercase tracking-widest text-muted">Guardian</p>
          <div className="mt-3 h-24 rounded-2xl bg-gradient-to-br from-accent-2 to-[#1b1550] p-3 text-white">
            <p className="text-[0.55rem] opacity-70">Mirage Shield</p>
            <p className="mt-6 text-[0.65rem] tracking-widest">LIVE PROTECTION</p>
          </div>
          <div className="mt-3 h-24 rounded-2xl bg-gradient-to-br from-[#ff8a5b] to-[#ff3d6e] p-3 text-white">
            <p className="text-[0.55rem] opacity-70">Watchlist</p>
            <p className="mt-6 text-[0.65rem] tracking-widest">3 SERVICES</p>
          </div>
          <div className="mt-3 h-3 w-24 rounded bg-surface-2" />
          <div className="mt-2 h-3 w-32 rounded bg-surface-2" />
        </div>
      </Phone>

      <Phone style={{ transform: "translateZ(50px)" }} className="z-10">
        <div className="flex h-full flex-col p-4 pt-9">
          <div className="flex items-center justify-between">
            <span className="h-7 w-7 rounded-full bg-gradient-to-br from-accent-2 to-[#ff8a5b]" />
            <span className="text-[0.6rem] uppercase tracking-widest text-muted">Mirage</span>
            <span className="h-7 w-7 rounded-full bg-surface-2" />
          </div>
          <p className="mt-5 text-[0.62rem] text-muted">Resilience score</p>
          <p className="font-display text-[1.7rem] font-semibold leading-none tracking-tight">67<span className="text-muted">/100</span></p>
          <svg viewBox="0 0 120 40" className="mt-3 w-full">
            <motion.path
              d="M0 30 C10 28 15 14 28 18 S45 34 58 22 S78 4 92 12 S108 8 120 3"
              fill="none" stroke="var(--accent-2)" strokeWidth="2" strokeLinecap="round"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }}
            />
          </svg>
          <div className="mt-3 flex gap-2">
            {["Drill", "Scan", "Report"].map((a, i) => (
              <span key={a} className={`flex-1 rounded-full py-1.5 text-center text-[0.58rem] font-semibold ${i === 0 ? "bg-fg text-bg" : "bg-surface-2"}`}>{a}</span>
            ))}
          </div>
          <div className="mt-4 space-y-2.5">
            {txs.map(([n, a, c], i) => (
              <motion.div
                key={n}
                initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.12 }}
                className="flex items-center gap-2"
              >
                <span className="h-6 w-6 rounded-full" style={{ background: c }} />
                <span className="flex-1 text-[0.62rem] font-medium">{n}</span>
                <span className="text-[0.62rem] font-semibold">{a}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </Phone>
    </div>
  );
}

/* ───────── 3. AI studio ───────── */
function Typewriter({ text, active }: { text: string; active: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setN((v) => (v >= text.length ? (clearInterval(id), v) : v + 1)), 22);
    return () => clearInterval(id);
  }, [active, text]);
  return (
    <>
      {text.slice(0, n)}
      <span className="ml-0.5 inline-block h-3 w-[2px] translate-y-0.5 animate-pulse bg-accent" />
    </>
  );
}

export function AIMock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const trace = [
    ["retrieve", 20, 0],
    ["rerank", 14, 20],
    ["llm.stream", 52, 34],
    ["eval", 18, 82],
  ] as const;
  return (
    <div ref={ref} className="flex h-full w-full items-center justify-center p-4 md:p-8">
      <div className="grid w-full max-w-[580px] overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_40px_90px_-30px_rgba(0,0,0,0.55)] sm:grid-cols-[1fr_190px]" style={{ transform: "translateZ(30px)" }}>
        <div className="p-4">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#13c4a3]" />
            <span className="text-[0.65rem] font-semibold">Pipeline · evidence check</span>
            <span className="ml-auto rounded-md bg-surface-2 px-1.5 py-0.5 text-[0.55rem] text-muted">v14</span>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
            className="ml-auto w-[80%] rounded-2xl rounded-br-sm bg-fg p-3 text-[0.7rem] leading-snug text-bg"
          >
            Verify these three handoffs and show the evidence for each.
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.9 }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line-strong px-2.5 py-1 text-[0.58rem] text-muted"
          >
            <span className="text-[#2fd27a]">✓</span> tool: evidence_probe · deterministic checks
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.3 }}
            className="mt-3 w-[88%] rounded-2xl rounded-bl-sm bg-surface-2 p-3 text-[0.7rem] leading-snug"
          >
            <Typewriter active={inView} text="Two claims are supported by source evidence. One is unresolved — escalating to the cloud judge with the probes attached…" />
          </motion.div>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-line-strong px-3 py-2">
            <span className="flex-1 text-[0.65rem] text-muted">Ask anything…</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-accent text-[0.7rem] text-accent-ink">↑</span>
          </div>
        </div>
        <div className="hidden border-l border-line bg-surface-2/50 p-4 sm:block">
          <p className="text-[0.55rem] uppercase tracking-widest text-muted">Live trace</p>
          <div className="mt-3 space-y-3">
            {trace.map(([n, w, o], i) => (
              <div key={n}>
                <div className="flex justify-between text-[0.58rem]"><span>{n}</span><span className="text-muted">{w * 14}ms</span></div>
                <div className="mt-1 h-1.5 rounded-full bg-line">
                  <motion.div
                    className="h-full rounded-full bg-[#13c4a3]"
                    style={{ marginLeft: `${o}%` }}
                    initial={{ width: 0 }} animate={inView ? { width: `${w}%` } : {}}
                    transition={{ delay: 0.6 + i * 0.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl bg-surface p-2.5">
            <p className="text-[0.55rem] uppercase tracking-widest text-muted">Verification suite</p>
            <p className="font-display text-xl font-semibold text-[#13c4a3]">PASS</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────── 4. Commerce ───────── */
export function CommerceMock() {
  return (
    <div className="flex h-full w-full items-center justify-center p-4 md:p-8">
      <div className="grid w-full max-w-[560px] overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_40px_90px_-30px_rgba(0,0,0,0.55)] sm:grid-cols-2" style={{ transform: "translateZ(30px)" }}>
        <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden bg-surface-2">
          <div className="absolute inset-0 opacity-60" style={{ background: "radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--accent) 30%, transparent), transparent 65%)" }} />
          {/* orbiting ring */}
          <div className="absolute h-52 w-52 rounded-full border border-dashed border-line-strong [animation:spin-slow_30s_linear_infinite]" />
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
            style={{ transform: "translateZ(60px)" }}
          >
            {/* bottle */}
            <div className="mx-auto h-5 w-9 rounded-t-md bg-gradient-to-b from-[#2b2b2b] to-[#0c0c0c]" />
            <div className="mx-auto -mt-px h-2.5 w-14 rounded-sm bg-gradient-to-r from-[#d4a24c] via-[#fff2c1] to-[#a8782a]" />
            <div className="relative h-32 w-24 overflow-hidden rounded-[1.2rem] rounded-t-lg border border-white/30 bg-gradient-to-br from-[#ffe2b8]/80 via-[#ff9a5b]/80 to-[#c4451a]/90 shadow-[0_20px_40px_-10px_rgba(255,91,36,0.5)]">
              <span className="absolute left-2 top-2 h-24 w-2 rounded-full bg-white/50 blur-[1px]" />
              <div className="absolute inset-x-3 top-12 rounded-sm border border-white/50 bg-white/20 py-1.5 text-center text-[0.45rem] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                Prototype<br />Nº 04
              </div>
            </div>
          </motion.div>
          <div className="absolute bottom-6 h-3 w-24 rounded-[50%] bg-black/30 blur-md" />
        </div>
        <div className="flex flex-col p-5">
          <p className="text-[0.58rem] uppercase tracking-widest text-muted">Eau de parfum · 50ml</p>
          <p className="serif-i mt-2 text-[2rem] leading-[0.95]">Ambre<br />Nocturne</p>
          <p className="mt-3 text-[0.68rem] leading-snug text-muted">Smoked amber, cardamom and warm vetiver — composed for the last hour of the evening.</p>
          <div className="mt-4 flex gap-2">
            {["#c4451a", "#2b2b2b", "#d4a24c"].map((c, i) => (
              <span key={c} className={`h-5 w-5 rounded-full ring-offset-2 ring-offset-surface ${i === 0 ? "ring-1 ring-fg" : ""}`} style={{ background: c }} />
            ))}
          </div>
          <div className="mt-auto pt-5">
            <div className="flex items-baseline justify-between">
              <span className="font-display text-xl font-semibold">€148</span>
              <span className="text-[0.6rem] text-muted">★ 4.9 (2.1k)</span>
            </div>
            <div className="mt-2 rounded-full bg-fg py-2.5 text-center text-[0.68rem] font-semibold text-bg">Add to bag</div>
          </div>
        </div>
      </div>
    </div>
  );
}
