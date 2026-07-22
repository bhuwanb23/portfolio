import { marqueeItems } from "../../data/portfolio";

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="pointer-events-none absolute bottom-6 left-0 md:left-6 z-20 w-full md:w-[min(520px,55vw)] overflow-hidden -rotate-2 origin-left">
      <div className="bg-primary text-bg py-2.5 pointer-events-auto">
        <div className="marquee-track gap-8 px-4">
          {items.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="shrink-0 text-[0.65rem] md:text-xs font-medium tracking-[0.2em] uppercase whitespace-nowrap"
            >
              {item}
              <span className="ml-8 opacity-40" aria-hidden>
                ••
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
