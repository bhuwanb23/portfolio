import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { nav, profile } from "../data";
import ThemeToggle from "./ThemeToggle";
import Magnetic from "./ui/Magnetic";
import { scrollToTarget } from "../lib/lenis";

export default function Nav({ ready }: { ready: boolean }) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > last && y > 400);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const go = (href: string) => {
    setOpen(false);
    setTimeout(() => scrollToTarget(href), open ? 350 : 0);
  };

  return (
    <>
      {/* scroll progress */}
      <motion.div
        className="fixed left-0 right-0 top-0 z-[120] h-[2px] origin-left bg-accent"
        style={{ scaleX: progress }}
      />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: ready ? (hidden && !open ? -100 : 0) : -80, opacity: ready ? 1 : 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-[110] flex justify-center px-4 pt-4 md:pt-5"
      >
        <nav
          className={`flex w-full max-w-[1200px] items-center justify-between rounded-full py-2 pl-5 pr-2 transition-all duration-500 ${
            scrolled ? "glass shadow-[var(--shadow)]" : "border border-transparent"
          }`}
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              go("#top");
            }}
            className="group flex items-center gap-2.5"
            aria-label="Home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-fg text-bg">
              <span className="font-display text-[0.8rem] font-bold tracking-tight transition-transform duration-500 group-hover:-translate-y-8">
                {profile.name.split(" ").map((s) => s[0]).join("")}
              </span>
              <span className="absolute translate-y-8 font-display text-[0.8rem] font-bold transition-transform duration-500 group-hover:translate-y-0">
                ↗
              </span>
            </span>
            <span className="hidden font-display text-[0.95rem] font-semibold tracking-tight sm:block">{profile.name}</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((n) => {
              const isActive = active === n.href.slice(1);
              return (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={(e) => {
                      e.preventDefault();
                      go(n.href);
                    }}
                    className={`relative block rounded-full px-4 py-2 text-[0.88rem] font-medium transition-colors ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {n.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <div className="hidden sm:block">
              <Magnetic strength={0.2}>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    go("#contact");
                  }}
                  className="flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[0.88rem] font-semibold text-accent-ink transition-transform hover:scale-[1.03]"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inset-0 rounded-full bg-accent-ink/70 [animation:pulse-ring_1.8s_ease-out_infinite]" />
                    <span className="relative h-2 w-2 rounded-full bg-accent-ink" />
                  </span>
                  Let’s talk
                </a>
              </Magnetic>
            </div>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line-strong md:hidden"
            >
              <span className={`absolute h-px w-4 bg-fg transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-px w-4 bg-fg transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] flex flex-col justify-center bg-bg px-8 md:hidden"
          >
            <ul className="space-y-2">
              {nav.map((n, i) => (
                <motion.li
                  key={n.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={n.href}
                    onClick={(e) => {
                      e.preventDefault();
                      go(n.href);
                    }}
                    className="font-display flex items-baseline gap-4 text-[3.2rem] font-semibold leading-[1.1] tracking-tighter"
                  >
                    <span className="label !text-[0.7rem]">0{i + 1}</span>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="label mt-12">{profile.email}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
