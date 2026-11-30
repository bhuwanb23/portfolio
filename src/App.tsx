import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { ThemeProvider } from "./hooks/useTheme";
import { getLenis, initLenis } from "./lib/lenis";
import Preloader from "./components/Preloader";
import Cursor from "./components/ui/Cursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Work from "./components/Work";
import About from "./components/About";
import Services from "./components/Services";
import Bento from "./components/Bento";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);
  const done = useCallback(() => setLoading(false), []);

  useEffect(() => {
    document.title = "Alex Rivera — Product Engineer & Design Engineer";
    initLenis();
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    // global spotlight: any .spot element tracks the pointer
    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    const l = getLenis();
    if (loading) l?.stop();
    else l?.start();
  }, [loading]);

  return (
    <ThemeProvider>
      <div className="grain relative min-h-screen bg-bg text-fg">
        <Cursor />
        <AnimatePresence>{loading && <Preloader onDone={done} />}</AnimatePresence>
        <Nav ready={!loading} />
        <main>
          <Hero ready={!loading} />
          <Marquee />
          <Work />
          <About />
          <Services />
          <Bento />
          <Experience />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
