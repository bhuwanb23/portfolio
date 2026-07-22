import { motion } from "framer-motion";

export default function GradientBlob({
  color1 = "#00d4aa",
  color2 = "#7c3aed",
  size = 400,
  className = "",
}) {
  return (
    <motion.div
      className={`absolute morph-blob opacity-30 blur-3xl pointer-events-none ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color1} 0%, ${color2} 50%, transparent 70%)`,
      }}
      animate={{
        scale: [1, 1.1, 1],
        rotate: [0, 90, 0],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}
