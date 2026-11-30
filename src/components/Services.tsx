import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { services } from "../data";
import SplitReveal from "./ui/SplitReveal";

export default function Services() {
  const [open, setOpen] = useState(0);

  return (
    <section id="expertise" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-accent" />
              <span className="label !text-fg">Expertise</span>
            </div>
            <SplitReveal
              text="Four disciplines, | *one* obsession."
              className="font-display text-[clamp(2.6rem,6vw,5.8rem)] font-semibold leading-[0.94] tracking-[-0.05em] [&_.serif-i]:text-[1.06em]"
            />
            <p className="mt-6 max-w-sm text-muted">
              I work across the full surface area of a product — so ideas never get lost in translation between design and code.
            </p>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {services.map((s, i) => {
            const active = open === i;
            return (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="border-t border-line last:border-b"
                onMouseEnter={() => window.matchMedia("(hover:hover)").matches && setOpen(i)}
              >
                <button
                  data-hover
                  onClick={() => setOpen(i)}
                  className="group flex w-full items-center gap-5 py-7 text-left md:gap-8 md:py-9"
                  aria-expanded={active}
                >
                  <span className={`label w-8 transition-colors ${active ? "!text-accent" : ""}`}>{s.n}</span>
                  <span
                    className={`font-display flex-1 text-[clamp(1.7rem,3.4vw,3.2rem)] font-semibold leading-none tracking-[-0.04em] transition-all duration-500 ${
                      active ? "translate-x-2 text-fg" : "text-muted group-hover:text-fg"
                    }`}
                  >
                    {s.title}
                  </span>
                  <span
                    className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                      active ? "rotate-180 border-accent bg-accent text-accent-ink" : "border-line-strong"
                    }`}
                  >
                    <span className="absolute h-px w-4 bg-current" />
                    <span className={`absolute h-4 w-px bg-current transition-transform duration-500 ${active ? "scale-y-0" : ""}`} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-10 pl-[3.25rem] md:grid-cols-2 md:pl-[4.5rem]">
                        <p className="leading-relaxed text-muted">{s.desc}</p>
                        <ul className="space-y-2.5">
                          {s.items.map((it, k) => (
                            <motion.li
                              key={it}
                              initial={{ opacity: 0, x: -14 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.15 + k * 0.07 }}
                              className="flex items-center gap-3 text-[0.95rem] font-medium"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                              {it}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
