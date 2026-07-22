import { motion } from "framer-motion";

export default function SkillBadge({ skill, index }) {
  return (
    <motion.div
      className="bg-white rounded-2xl p-4 border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ scale: 1.05, borderColor: "#00d4aa" }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-medium text-[#1a1a1a]">{skill.name}</span>
        <span className="text-sm text-[#666666]">{skill.level}%</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-[#00d4aa] to-[#00b894] rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 + index * 0.05 }}
        />
      </div>
    </motion.div>
  );
}
