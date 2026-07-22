import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const chars = "!@#$%^&*()_+-=[]{}|;:,.<>?/~`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export default function TextScramble({ text, className = "", tag = "span" }) {
  const [displayText, setDisplayText] = useState(text);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    if (isHovered) {
      let iteration = 0;
      intervalRef.current = setInterval(() => {
        setDisplayText(
          text
            .split("")
            .map((char, i) => {
              if (i < iteration) return text[i];
              if (char === " ") return " ";
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );
        iteration += 1 / 3;
        if (iteration >= text.length) {
          clearInterval(intervalRef.current);
          setDisplayText(text);
        }
      }, 30);
    } else {
      clearInterval(intervalRef.current);
      setDisplayText(text);
    }

    return () => clearInterval(intervalRef.current);
  }, [isHovered, text]);

  const Tag = tag === "h1" ? motion.h1 : tag === "h2" ? motion.h2 : tag === "h3" ? motion.h3 : motion.span;

  return (
    <Tag
      className={className}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {displayText}
    </Tag>
  );
}
