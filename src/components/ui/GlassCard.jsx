import { motion } from "framer-motion";

export default function GlassCard({ children, className = "", hover = true }) {
  return (
    <motion.div
      className={`glass rounded-2xl p-6 ${className}`}
      whileHover={hover ? {
        scale: 1.02,
        borderColor: "rgba(0, 212, 170, 0.3)",
        boxShadow: "0 0 40px rgba(0, 212, 170, 0.1)",
      } : {}}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
