import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { awards, profile, stats } from "../data";
import Counter from "./ui/Counter";
import SplitReveal from "./ui/SplitReveal";

const paragraph =
  "I’m a design-minded engineer who believes software should feel as good as it works. For eight years I’ve partnered with founders and product teams to turn fuzzy ideas into fast, accessible, unforgettable experiences — obsessing over every frame, every millisecond, and every detail in between.";

function Word({ word, range, progress, accent }: { word: string; range: [number, number]; progress: MotionValue<number>; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <span className="relative mr-[0.28em] inline-block">
      <motion.span style={{ opacity }} className={accent ? "serif-i text-accent" : ""}>
        {word}
      </motion.span>
    </span>
  );
}

const accents = new Set(["design-minded", "engineer", "unforgettable"]);

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = paragraph.split(" ");

  return (
    <section id="about" className="relative px-5 py-28 md:px-10 md:py-44">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 flex items-center gap-4 md:mb-16">
          <span className="h-px w-12 bg-accent" />
          <span className="label !text-fg">About</span>
        </div>

        <div ref={ref}>
          <p className="font-display text-[clamp(1.7rem,4.1vw,4rem)] font-medium leading-[1.12] tracking-[-0.03em]">
            {words.map((w, i) => {
              const s = i / words.length;
              const e = s + 1 / words.length;
              return <Word key={i} word={w} range={[s, e]} progress={scrollYProgress} accent={accents.has(w.replace(/[,.]/g, ""))} />;
            })}
          </p>
        </div>

        {/* stats */}
        <div className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:mt-36 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: i * 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="spot group bg-bg p-6 md:p-10"
            >
              <div className="font-display text-[clamp(2.8rem,6vw,5.5rem)] font-semibold leading-none tracking-[-0.05em]">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <p className="label mt-4">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* recognition */}
        <div className="mt-24 grid gap-10 md:mt-32 md:grid-cols-12">
          <div className="md:col-span-4">
            <SplitReveal
              text="Recognition & *press*"
              className="font-display text-4xl font-semibold leading-[1] tracking-[-0.04em] md:text-5xl [&_.serif-i]:text-[1.08em]"
            />
            <p className="mt-5 max-w-xs text-muted">Work that’s been celebrated by the communities that define the craft of the web.</p>
          </div>
          <ul className="md:col-span-8">
            {awards.map((a, i) => (
              <motion.li
                key={a.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                data-hover
                className="group flex items-center justify-between border-t border-line py-6 transition-all last:border-b hover:px-4 md:py-8"
              >
                <span className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent md:text-4xl">{a.name}</span>
                <span className="flex items-center gap-4">
                  <span className="serif-i text-xl text-muted md:text-2xl">{a.detail}</span>
                  <span className="hidden h-9 w-9 items-center justify-center rounded-full border border-line-strong transition-all group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink sm:flex">↗</span>
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
        <span className="sr-only">{profile.name}</span>
      </div>
    </section>
  );
}
