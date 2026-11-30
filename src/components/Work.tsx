import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { projects, type Project } from "../data";
import SplitReveal from "./ui/SplitReveal";
import Magnetic from "./ui/Magnetic";
import { AIMock, CommerceMock, DashboardMock, MobileMock, Tilt } from "./work/Mockups";

function useLg() {
  const [lg, setLg] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px)");
    const on = () => setLg(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return lg;
}

const Mock = ({ kind }: { kind: Project["kind"] }) =>
  kind === "dashboard" ? <DashboardMock /> : kind === "mobile" ? <MobileMock /> : kind === "ai" ? <AIMock /> : <CommerceMock />;

function Card({ p, i, n, progress, lg }: { p: Project; i: number; n: number; progress: MotionValue<number>; lg: boolean }) {
  const target = 1 - (n - 1 - i) * 0.045;
  const last = i === n - 1;
  const range = last ? [0, 1] : [i / (n - 1), 1];
  const scale = useTransform(progress, range, last ? [1, 1] : [1, target]);
  const dim = useTransform(progress, range, last ? [0, 0] : [0, (n - 1 - i) * 0.12]);
  const [h0, h1] = p.hue;

  return (
    <div className="flex items-center py-4 lg:sticky lg:top-0 lg:h-screen lg:py-0 lg:pt-20">
      <motion.article
        style={lg ? { scale, transformOrigin: "50% 0%" } : undefined}
        className="relative w-full overflow-hidden rounded-[2rem] border border-line bg-surface lg:h-[76vh] lg:min-h-[540px]"
      >
        <div className="grid h-full lg:grid-cols-12">
          {/* info */}
          <div className="flex flex-col justify-between gap-10 p-6 md:p-10 lg:col-span-5 lg:p-12">
            <div>
              <div className="flex items-center justify-between">
                <span className="label !text-fg">{p.index} / 0{n}</span>
                <span className="label">{p.year}</span>
              </div>
              <p className="label mt-10 !text-accent">{p.category}</p>
              <h3 className="font-display mt-3 text-[clamp(2.4rem,4.6vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.045em]">{p.title}</h3>
              <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-muted">{p.blurb}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line-strong px-3.5 py-1.5 text-[0.78rem] font-medium">{t}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-display text-5xl font-semibold leading-none tracking-[-0.05em] md:text-6xl" style={{ color: h0 }}>
                  {p.metric.value}
                </p>
                <p className="label mt-2">{p.metric.label}</p>
              </div>
              <Magnetic strength={0.25}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  data-hover
                  className="group flex items-center gap-3 rounded-full border border-line-strong py-2 pl-6 pr-2 text-[0.9rem] font-semibold transition-colors hover:border-fg hover:bg-fg hover:text-bg"
                >
                  View source
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-ink transition-transform duration-500 group-hover:rotate-45">↗</span>
                </a>
              </Magnetic>
            </div>
          </div>

          {/* visual */}
          <div
            data-cursor="View"
            className="relative min-h-[420px] overflow-hidden lg:col-span-7 lg:min-h-0"
            style={{ background: `linear-gradient(135deg, ${h0}, ${h1})` }}
          >
            <div className="absolute inset-0 opacity-50 mix-blend-overlay" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1.2px)", backgroundSize: "22px 22px" }} />
            <div className="absolute -right-10 -top-10 h-80 w-80 rounded-full bg-white/30 blur-3xl" />
            <div className="absolute -bottom-24 -left-10 h-80 w-80 rounded-full bg-black/25 blur-3xl" />
            <span className="font-display pointer-events-none absolute -bottom-10 right-2 select-none text-[16rem] font-bold leading-none tracking-tighter text-white/15">
              {p.index}
            </span>
            <div className="relative h-full">
              <Tilt>
                <Mock kind={p.kind} />
              </Tilt>
            </div>
            <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />
          </div>
        </div>
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-bg" />
      </motion.article>
    </div>
  );
}

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const lg = useLg();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="work" className="relative px-5 pb-10 pt-24 md:px-10 md:pt-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-accent" />
              <span className="label !text-fg">Selected work · 2026</span>
            </div>
            <SplitReveal
              text="Projects that *moved* | the needle."
              className="font-display text-[clamp(2.8rem,8vw,8rem)] font-semibold leading-[0.92] tracking-[-0.05em] [&_.serif-i]:text-[1.06em]"
            />
          </div>
          <p className="max-w-xs text-muted md:mb-3">
            A handful of open-source builds — from health records and hybrid AI to privacy layers and GPU tooling.
          </p>
        </div>

        <div ref={ref}>
          {projects.map((p, i) => (
            <Card key={p.id} p={p} i={i} n={projects.length} progress={scrollYProgress} lg={lg} />
          ))}
        </div>
      </div>
    </section>
  );
}
