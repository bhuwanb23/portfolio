import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { testimonials } from "../data";

const grads = ["from-accent to-[#ffb36b]", "from-accent-2 to-[#b49bff]", "from-[#13c4a3] to-[#8ff0d6]"];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  const go = (d: number) => {
    setDir(d);
    setI((v) => (v + d + n) % n);
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), 7000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, i]);

  const t = testimonials[i];

  return (
    <section className="relative overflow-hidden px-5 py-28 md:px-10 md:py-40" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex items-center justify-between md:mb-20">
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-accent" />
            <span className="label !text-fg">Kind words</span>
          </div>
          <span className="label tabular-nums">0{i + 1} / 0{n}</span>
        </div>

        <div className="relative grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-1">
            <span className="serif-i block text-[8rem] leading-[0.6] text-accent md:text-[12rem]">“</span>
          </div>
          <div className="lg:col-span-11">
            <div className="relative min-h-[280px] md:min-h-[320px]">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={i}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 60, filter: "blur(10px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, x: dir * -60, filter: "blur(10px)" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <blockquote className="font-display text-[clamp(1.7rem,3.8vw,3.7rem)] font-medium leading-[1.1] tracking-[-0.035em]">
                    {t.quote}
                  </blockquote>
                  <div className="mt-10 flex items-center gap-4">
                    <span className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${grads[i % 3]} font-display text-lg font-bold text-white`}>
                      {t.name.split(" ").map((s) => s[0]).join("")}
                    </span>
                    <div>
                      <p className="font-display text-lg font-semibold tracking-tight">{t.name}</p>
                      <p className="label mt-0.5">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <div className="flex gap-2">
                {[-1, 1].map((d) => (
                  <button
                    key={d}
                    data-hover
                    onClick={() => go(d)}
                    aria-label={d < 0 ? "Previous testimonial" : "Next testimonial"}
                    className="flex h-14 w-14 items-center justify-center rounded-full border border-line-strong text-lg transition-all hover:border-fg hover:bg-fg hover:text-bg"
                  >
                    {d < 0 ? "←" : "→"}
                  </button>
                ))}
              </div>
              <div className="flex flex-1 gap-2">
                {testimonials.map((_, k) => (
                  <button key={k} aria-label={`Go to testimonial ${k + 1}`} onClick={() => { setDir(k > i ? 1 : -1); setI(k); }} className="relative h-px flex-1 bg-line-strong py-2 bg-clip-content">
                    {k === i && (
                      <motion.span
                        key={`${i}-${paused}`}
                        className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-accent"
                        initial={{ width: 0 }}
                        animate={{ width: paused ? "0%" : "100%" }}
                        transition={{ duration: paused ? 0 : 7, ease: "linear" }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
