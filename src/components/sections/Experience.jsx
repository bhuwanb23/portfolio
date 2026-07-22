import { motion } from "framer-motion";
import AnimatedSection from "../AnimatedSection";
import { experience } from "../../data/portfolio";
import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="text-[#00d4aa] font-medium mb-2">Experience</p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a]">
            Work History
          </h2>
          <p className="text-[#666666] mt-4 max-w-2xl mx-auto">
            My professional journey and the experiences that have shaped my career.
          </p>
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2" />

          {/* Timeline Items */}
          {experience.map((item, index) => (
            <AnimatedSection
              key={item.id}
              delay={index * 0.2}
              className={`relative flex items-start gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Content */}
              <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                <div className="bg-[#f8f9fa] rounded-2xl p-6">
                  <p className="text-[#00d4aa] font-medium text-sm mb-1">{item.period}</p>
                  <h3 className="text-xl font-semibold text-[#1a1a1a]">{item.role}</h3>
                  <p className="text-[#666666] font-medium mb-3">{item.company}</p>
                  <p className="text-[#666666] text-sm">{item.description}</p>
                </div>
              </div>

              {/* Timeline Dot */}
              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-[#00d4aa] rounded-full border-4 border-white shadow-md z-10" />

              {/* Spacer for opposite side */}
              <div className="flex-1 hidden md:block" />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
