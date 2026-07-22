import { motion } from "framer-motion";

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
}) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 cursor-pointer";

  const variants = {
    primary: "bg-[#1a1a1a] text-white hover:bg-[#333333] hover:scale-105",
    secondary:
      "bg-transparent text-[#1a1a1a] border border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white",
    ghost: "bg-transparent text-[#666666] hover:text-[#1a1a1a]",
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  const MotionComponent = href ? motion.a : motion.button;

  return (
    <MotionComponent
      href={href}
      onClick={onClick}
      className={classes}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </MotionComponent>
  );
}
