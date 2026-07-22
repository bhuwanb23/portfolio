import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { projects } from "../../data/portfolio";

export default function ProjectRibbon() {
  const ribbonRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ribbon = ribbonRef.current;
    const track = trackRef.current;
    if (!ribbon || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      gsap.set(track, { rotateY: -18, rotateX: 8, z: 0 });

      const onMove = (e) => {
        const rect = ribbon.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(track, {
          rotateY: -18 + x * 12,
          rotateX: 8 - y * 8,
          x: x * 30,
          duration: 0.8,
          ease: "power2.out",
        });
      };

      const onScroll = () => {
        const progress = window.scrollY * 0.08;
        gsap.to(track, {
          x: -progress,
          duration: 0.4,
          ease: "none",
          overwrite: "auto",
        });
      };

      ribbon.addEventListener("pointermove", onMove);
      window.addEventListener("scroll", onScroll, { passive: true });

      return () => {
        ribbon.removeEventListener("pointermove", onMove);
        window.removeEventListener("scroll", onScroll);
      };
    });

    return () => mm.revert();
  }, []);

  const cards = [...projects, ...projects.slice(0, 2)];

  return (
    <div
      ref={ribbonRef}
      className="relative w-full h-full flex items-center justify-center md:justify-end perspective-[1200px]"
    >
      {/* Desktop 3D ribbon */}
      <div
        ref={trackRef}
        className="hidden md:flex gap-4 will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        {cards.map((project, i) => (
          <Link
            key={`${project.slug}-${i}`}
            to={`/work/${project.slug}`}
            className="relative shrink-0 w-36 lg:w-44 aspect-[3/4] overflow-hidden border border-border bg-surface group"
            style={{
              transform: `translateZ(${Math.sin(i * 0.7) * 40}px) rotateY(${(i - 3) * 4}deg)`,
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0"
            />
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-[0.6rem] tracking-[0.14em] uppercase text-primary/90">
                {project.title}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Mobile horizontal strip */}
      <div className="md:hidden w-full overflow-x-auto pb-2 -mx-1 px-1 flex gap-3 snap-x snap-mandatory scrollbar-none">
        {projects.map((project) => (
          <Link
            key={project.slug}
            to={`/work/${project.slug}`}
            className="snap-start shrink-0 w-32 aspect-[3/4] border border-border overflow-hidden bg-surface"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover grayscale opacity-85"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
