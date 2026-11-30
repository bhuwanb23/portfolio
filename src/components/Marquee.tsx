import { stack } from "../data";

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-[0.6em] w-[0.6em] shrink-0 ${className}`} fill="currentColor" aria-hidden>
      <path d="M12 0c.6 6.8 4.2 11.4 12 12-7.8.6-11.4 5.2-12 12-.6-6.8-4.2-11.4-12-12C7.8 11.4 11.4 6.8 12 0z" />
    </svg>
  );
}

function Row({ reverse = false, outline = false, dur = 45 }: { reverse?: boolean; outline?: boolean; dur?: number }) {
  const items = [...stack, ...stack];
  return (
    <div className="marquee flex overflow-hidden whitespace-nowrap" data-hover>
      <div
        className="marquee-track flex shrink-0 items-center gap-8 pr-8"
        style={{ ["--dur" as string]: `${dur}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {items.map((s, i) => (
          <div key={i} className="flex items-center gap-8">
            <span
              className={`font-display text-[clamp(2.6rem,6.5vw,6rem)] font-semibold leading-none tracking-tighter ${
                outline ? "text-outline" : ""
              } ${!outline && i % 2 ? "serif-i !font-normal" : ""}`}
            >
              {s}
            </span>
            <Star className={outline ? "text-accent-2" : "text-accent"} />
          </div>
        ))}
      </div>
      <div
        aria-hidden
        className="marquee-track flex shrink-0 items-center gap-8 pr-8"
        style={{ ["--dur" as string]: `${dur}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {items.map((s, i) => (
          <div key={i} className="flex items-center gap-8">
            <span
              className={`font-display text-[clamp(2.6rem,6.5vw,6rem)] font-semibold leading-none tracking-tighter ${
                outline ? "text-outline" : ""
              } ${!outline && i % 2 ? "serif-i !font-normal" : ""}`}
            >
              {s}
            </span>
            <Star className={outline ? "text-accent-2" : "text-accent"} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Technologies" className="relative overflow-hidden border-y border-line py-10 md:py-14">
      <div className="space-y-4 md:space-y-6">
        <Row dur={60} />
        <Row reverse outline dur={70} />
      </div>
    </section>
  );
}
