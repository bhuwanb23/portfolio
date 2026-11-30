import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SplitReveal from "./ui/SplitReveal";
import Magnetic from "./ui/Magnetic";
import { profile } from "../data";

const timelines = ["Now", "This month", "This quarter", "Someday"];
const topics = ["Web app", "AI / RAG", "Systems / infra", "Privacy / security", "Something else"];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="group block border-b border-line-strong pb-3 transition-colors focus-within:border-accent">
      <span className="label block">{label}</span>
      {children}
    </label>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [budget, setBudget] = useState(1);
  const [picked, setPicked] = useState<number[]>([0]);
  const [state, setState] = useState<"idle" | "sent">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      /* ignore */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const details = String(data.get("details") ?? "").trim();
    const interest = picked.map((i) => topics[i]).join(", ");

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Interested in: ${interest}`,
      `Timeline: ${timelines[budget]}`,
      "",
      details,
    ].join("\n");

    window.location.href =
      `mailto:${profile.email}` +
      `?subject=${encodeURIComponent(`Portfolio inquiry — ${interest || "Project"}`)}` +
      `&body=${encodeURIComponent(body)}`;
    setState("sent");
  };

  return (
    <section id="contact" className="relative px-5 pb-16 pt-28 md:px-10 md:pt-40">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-6 flex items-center gap-4">
          <span className="h-px w-12 bg-accent" />
          <span className="label !text-fg">Contact</span>
        </div>
        <SplitReveal
          text="Let’s make something | *remarkable.*"
          className="font-display text-[clamp(2.8rem,8.6vw,9rem)] font-semibold leading-[0.9] tracking-[-0.05em] [&_.serif-i]:text-[1.06em] [&_.serif-i]:text-accent"
        />

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-muted">
              Have a problem worth solving, a project to collaborate on, or just want to say hello? Tell me what you’re building and where I can help.
            </p>

            <div className="mt-10">
              <p className="label">Email</p>
              <Magnetic strength={0.15}>
                <button
                  onClick={copy}
                  data-hover
                  className="group font-display relative mt-3 flex items-center gap-4 text-[clamp(1.4rem,2.6vw,2.3rem)] font-semibold tracking-[-0.03em]"
                >
                  <span className="relative">
                    {profile.email}
                    <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
                  </span>
                  <span className="flex h-10 min-w-10 items-center justify-center rounded-full border border-line-strong px-3 text-xs font-semibold transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span key={copied ? "c" : "i"} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={{ duration: 0.2 }}>
                        {copied ? "Copied ✓" : "Copy"}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </button>
              </Magnetic>
            </div>

            <div className="mt-12">
              <p className="label">Elsewhere</p>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {profile.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" data-hover className="group flex items-center justify-between py-4 transition-all hover:px-3">
                      <span className="font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-accent">{s.label}</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line-strong transition-all group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="spot relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 md:p-12">
              <AnimatePresence mode="wait">
                {state !== "sent" ? (
                  <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, y: -20 }} className="relative z-10 space-y-9">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-display text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
                        Tell me about <span className="serif-i text-[1.08em] text-accent">your idea</span>
                      </h3>
                    </div>

                    <div>
                      <p className="label mb-3">I’m interested in</p>
                      <div className="flex flex-wrap gap-2">
                        {topics.map((t, i) => {
                          const on = picked.includes(i);
                          return (
                            <button
                              type="button"
                              key={t}
                              data-hover
                              onClick={() => setPicked((p) => (on ? p.filter((x) => x !== i) : [...p, i]))}
                              className={`rounded-full border px-4 py-2 text-[0.85rem] font-medium transition-all ${
                                on ? "border-fg bg-fg text-bg" : "border-line-strong hover:border-fg"
                              }`}
                            >
                              {t}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-9 md:grid-cols-2">
                      <Field label="Your name">
                        <input name="name" required placeholder="Jane Cooper" className="mt-2 w-full bg-transparent text-lg outline-none placeholder:text-muted/50" />
                      </Field>
                      <Field label="Email">
                        <input name="email" required type="email" placeholder="jane@company.com" className="mt-2 w-full bg-transparent text-lg outline-none placeholder:text-muted/50" />
                      </Field>
                    </div>

                    <Field label="Project details">
                      <textarea name="details" required rows={3} placeholder="Goals, timeline, anything that helps…" className="mt-2 w-full resize-none bg-transparent text-lg outline-none placeholder:text-muted/50" />
                    </Field>

                    <div>
                      <p className="label mb-3">Timeline</p>
                      <div className="relative grid grid-cols-2 rounded-2xl border border-line-strong p-1 sm:grid-cols-4">
                        {timelines.map((b, i) => (
                          <button
                            type="button"
                            key={b}
                            data-hover
                            onClick={() => setBudget(i)}
                            className={`relative rounded-xl py-3 text-[0.85rem] font-semibold transition-colors ${budget === i ? "text-accent-ink" : "text-muted hover:text-fg"}`}
                          >
                            {budget === i && (
                              <motion.span layoutId="budget" className="absolute inset-0 rounded-xl bg-accent" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                            )}
                            <span className="relative">{b}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-5 pt-2">
                      <p className="max-w-[16rem] text-sm text-muted">Opens your email app with everything filled in — just hit send.</p>
                      <Magnetic>
                        <button
                          type="submit"
                          data-hover
                          className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-fg py-2 pl-8 pr-2 text-[1rem] font-semibold text-bg"
                        >
                          Open email draft
                          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-ink">
                            <span className="transition-transform duration-500 group-hover:-rotate-45">→</span>
                          </span>
                        </button>
                      </Magnetic>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10 flex min-h-[460px] flex-col items-center justify-center text-center"
                  >
                    <motion.svg width="96" height="96" viewBox="0 0 96 96" fill="none">
                      <motion.circle cx="48" cy="48" r="44" stroke="var(--accent)" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9 }} />
                      <motion.path d="M30 49l12 12 24-26" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.7, duration: 0.6 }} />
                    </motion.svg>
                    <h3 className="font-display mt-8 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
                      Draft <span className="serif-i text-[1.08em] text-accent">ready.</span>
                    </h3>
                    <p className="mt-4 max-w-sm text-muted">Your email app should have opened with the message filled in — hit send there and I’ll take it from there.</p>
                    <button onClick={() => setState("idle")} data-hover className="mt-8 rounded-full border border-line-strong px-6 py-3 text-sm font-semibold transition-colors hover:bg-fg hover:text-bg">
                      Send another
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
