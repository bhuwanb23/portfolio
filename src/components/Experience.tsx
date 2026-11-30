import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { experience } from "../data";
import SplitReveal from "./ui/SplitReveal";

export default function Experience() {
  const ref = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const line = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });

  return (
    <section id="journey" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-16 md:mb-24">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-12 bg-accent" />
            <span className="label !text-fg">Journey</span>
          </div>
          <SplitReveal
            text="Eight years, | *a few* good places."
            className="font-display text-[clamp(2.8rem,8vw,8rem)] font-semibold leading-[0.92] tracking-[-0.05em] [&_.serif-i]:text-[1.06em]"
          />
        </div>

        <ul ref={ref} className="relative">
          {/* progress rail */}
          <div className="absolute bottom-0 left-[7px] top-0 hidden w-px bg-line md:block">
            <motion.div className="h-full w-px origin-top bg-accent" style={{ scaleY: line }} />
          </div>

          {experience.map((e, i) => (
            <motion.li
              key={e.role}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12%" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              data-hover
              className="group relative isolate grid gap-4 border-t border-line py-10 last:border-b md:grid-cols-12 md:gap-8 md:py-14 md:pl-14"
            >
              <span className="absolute left-0 top-[3.1rem] hidden h-[15px] w-[15px] rounded-full border border-line-strong bg-bg transition-all duration-500 group-hover:scale-125 group-hover:border-accent group-hover:bg-accent md:block md:top-[4.1rem]" />
              {/* hover fill */}
              <span className="pointer-events-none absolute inset-0 -z-10 origin-bottom scale-y-0 bg-surface transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100" />

              <div className="md:col-span-3">
                <p className="label">{e.period}</p>
                <p className="serif-i mt-2 hidden text-[1.6rem] text-accent md:block">0{experience.length - i}</p>
              </div>
              <div className="md:col-span-5">
                <h3 className="font-display text-3xl font-semibold leading-[1] tracking-[-0.04em] transition-transform duration-500 group-hover:translate-x-2 md:text-5xl">
                  {e.role}
                </h3>
                <p className="serif-i mt-3 text-2xl text-muted md:text-3xl">{e.company}</p>
              </div>
              <p className="max-w-md leading-relaxed text-muted md:col-span-4">{e.desc}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
