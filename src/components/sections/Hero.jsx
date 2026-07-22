import { motion } from "framer-motion";
import AnimatedText from "../ui/AnimatedText";
import BentoCard from "../ui/BentoCard";
import SocialIcon from "../ui/SocialIcon";
import { personalInfo, socialLinks } from "../../data/portfolio";

const ArrowRight = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const MapPin = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const Sparkles = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z" />
  </svg>
);

export default function Hero() {
  return (
    <section className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#e6fff9] rounded-full"
            >
              <span className="w-2 h-2 bg-[#00d4aa] rounded-full animate-pulse" />
              <span className="text-sm font-medium text-[#00d4aa]">
                {personalInfo.availability}
              </span>
            </motion.div>

            {/* Main Heading */}
            <div className="space-y-2">
              <AnimatedText
                text="Hi, I'm a"
                className="text-5xl md:text-7xl font-bold text-[#1a1a1a] leading-tight"
                delay={0.2}
              />
              <AnimatedText
                text={personalInfo.title}
                className="text-5xl md:text-7xl font-bold text-[#1a1a1a] leading-tight"
                delay={0.4}
              />
            </div>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-lg text-[#666666] max-w-md"
            >
              {personalInfo.bio}
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <motion.a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#1a1a1a] text-white rounded-full font-medium hover:bg-[#333333] transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Me
                <ArrowRight size={20} />
              </motion.a>
            </motion.div>
          </div>

          {/* Right Content - Bento Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="col-span-2 lg:col-span-1"
            >
              <BentoCard className="h-full">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#00d4aa] to-[#00b894] flex items-center justify-center text-white text-3xl font-bold">
                    {personalInfo.name[0]}
                  </div>
                  <h3 className="font-semibold text-[#1a1a1a]">
                    {personalInfo.fullName}
                  </h3>
                  <p className="text-sm text-[#666666] flex items-center justify-center gap-1 mt-1">
                    <MapPin size={14} />
                    {personalInfo.location}
                  </p>
                </div>
              </BentoCard>
            </motion.div>

            {/* Role Card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="col-span-2 lg:col-span-1"
            >
              <BentoCard className="h-full">
                <div className="flex flex-col justify-center h-full">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles size={18} className="text-[#00d4aa]" />
                    <span className="text-sm font-medium text-[#1a1a1a]">
                      {personalInfo.title}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-[#1a1a1a]">
                    {personalInfo.rate}
                  </p>
                </div>
              </BentoCard>
            </motion.div>

            {/* Social/Card Section */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="col-span-2"
            >
              <BentoCard className="bg-gradient-to-br from-[#667eea] to-[#764ba2]">
                <p className="text-white/80 text-sm mb-4">
                  The technologies I work with
                </p>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <SocialIcon key={social.name} social={social} />
                  ))}
                </div>
              </BentoCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
