import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail, Instagram, Globe } from "lucide-react";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  mail: Mail,
  instagram: Instagram,
  globe: Globe,
};

export default function SocialIcon({ social, size = 24 }) {
  const Icon = iconMap[social.icon] || Globe;

  return (
    <motion.a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      className="p-3 bg-white rounded-xl border border-gray-100 text-[#666666] hover:text-[#1a1a1a] hover:border-[#1a1a1a] transition-colors"
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
      title={social.name}
    >
      <Icon size={size} />
    </motion.a>
  );
}
