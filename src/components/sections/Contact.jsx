import { useState } from "react";
import { motion } from "framer-motion";
import { personalInfo, socialLinks, techStack } from "../../data/portfolio";

export default function Contact() {
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sent");
  };

  const stackPreview = [
    ...techStack.ai.slice(0, 3),
    ...techStack.frontend.slice(0, 2),
    ...techStack.backend.slice(0, 2),
  ];

  return (
    <section id="contact" className="relative px-6 md:px-10 lg:px-16 py-24 md:py-32 border-t border-border">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5">
          <p className="text-[0.65rem] tracking-[0.22em] uppercase text-muted mb-4">Contact</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-primary leading-tight">
            Start a project
          </h2>
          <p className="mt-6 text-secondary text-sm leading-relaxed max-w-md">
            Have a system to design, an agent to ship, or a product that needs both craft and
            engineering? Reach out — placeholders below until real contact details are added.
          </p>

          <div className="mt-10 space-y-3">
            <a
              href={`mailto:${personalInfo.email}`}
              className="block text-sm text-primary hover:text-accent transition-colors"
            >
              {personalInfo.email}
            </a>
            <p className="text-sm text-muted">{personalInfo.location}</p>
            <div className="flex flex-wrap gap-4 pt-2">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target={s.icon === "mail" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="text-[0.65rem] tracking-[0.18em] uppercase text-muted hover:text-primary transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <p className="text-[0.65rem] tracking-[0.22em] uppercase text-muted mb-4">Stack</p>
            <p className="text-xs text-secondary leading-relaxed tracking-wide">
              {stackPreview.join(" · ")}
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <form onSubmit={handleSubmit} className="space-y-8">
            <label className="block">
              <span className="text-[0.65rem] tracking-[0.18em] uppercase text-muted">Name</span>
              <input
                required
                name="name"
                type="text"
                className="mt-2 w-full bg-transparent border-b border-border py-3 text-sm text-primary outline-none focus:border-accent transition-colors"
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="text-[0.65rem] tracking-[0.18em] uppercase text-muted">Email</span>
              <input
                required
                name="email"
                type="email"
                className="mt-2 w-full bg-transparent border-b border-border py-3 text-sm text-primary outline-none focus:border-accent transition-colors"
                placeholder="you@example.com"
              />
            </label>
            <label className="block">
              <span className="text-[0.65rem] tracking-[0.18em] uppercase text-muted">Message</span>
              <textarea
                required
                name="message"
                rows={4}
                className="mt-2 w-full bg-transparent border-b border-border py-3 text-sm text-primary outline-none focus:border-accent transition-colors resize-none"
                placeholder="What are you building?"
              />
            </label>

            <button type="submit" className="cta-bracket">
              {status === "sent" ? "[ Message Noted ]" : "[ Send Message ]"}
            </button>

            {status === "sent" && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs text-muted"
              >
                Form is a UI placeholder — wire your email when ready.
              </motion.p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
