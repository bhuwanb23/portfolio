import { motion } from "framer-motion";

export default function BentoCard({ children, className = "", hover = true }) {
  return (
    <motion.div
      className={`bg-[#f8f9fa] rounded-3xl p-6 overflow-hidden ${className}`}
      whileHover={hover ? { scale: 1.02, boxShadow: "0 20px 40px rgba(0,0,0,0.08)" } : {}}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
