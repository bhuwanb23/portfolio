import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      className="group bg-[#f8f9fa] rounded-3xl overflow-hidden"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative h-56 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
          <span className="text-6xl font-bold opacity-20">{project.title[0]}</span>
        </div>
        <motion.div
          className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors"
          >
            <ExternalLink size={20} className="text-gray-800" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors"
          >
            <Github size={20} className="text-gray-800" />
          </a>
        </motion.div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-[#1a1a1a] mb-2">
          {project.title}
        </h3>
        <p className="text-[#666666] text-sm mb-4 line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium bg-white text-[#666666] rounded-full border border-gray-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
