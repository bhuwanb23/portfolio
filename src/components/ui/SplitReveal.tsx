import { motion } from "motion/react";
import { createElement } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Masked word-by-word reveal.
 * Markup: wrap words in *asterisks* for serif-italic accent. Use "|" for a line break.
 */
export default function SplitReveal({
  text,
  as = "h2",
  className = "",
  delay = 0,
  stagger = 0.045,
  accentClass = "serif-i",
  trigger = "view",
  ready = true,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  delay?: number;
  stagger?: number;
  accentClass?: string;
  trigger?: "view" | "mount";
  ready?: boolean;
}) {
  const tokens = text.split(" ");
  let italic = false;
  let i = 0;

  const children = tokens.map((raw, idx) => {
    if (raw === "|") return <br key={`br-${idx}`} />;
    let w = raw;
    if (w.startsWith("*")) {
      italic = true;
      w = w.slice(1);
    }
    const endsItalic = w.endsWith("*");
    if (endsItalic) w = w.slice(0, -1);
    const cls = italic ? accentClass : "";
    const k = i++;
    if (endsItalic) italic = false;
    return (
      <span key={idx} className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] pr-[0.06em] -mr-[0.06em]">
        <motion.span
          className={`inline-block will-change-transform ${cls}`}
          initial={{ y: "115%", rotate: 4 }}
          {...(trigger === "view"
            ? { whileInView: { y: "0%", rotate: 0 }, viewport: { once: true, margin: "-8% 0px" } }
            : { animate: ready ? { y: "0%", rotate: 0 } : { y: "115%", rotate: 4 } })}
          transition={{ duration: 1.1, ease, delay: delay + k * stagger }}
        >
          {w}
        </motion.span>
        {idx < tokens.length - 1 ? "\u00A0" : ""}
      </span>
    );
  });

  return createElement(as, { className }, children);
}
