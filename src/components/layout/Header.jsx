import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, personalInfo } from "../../data/portfolio";

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const linkClass = ({ isActive }) =>
    `text-[0.65rem] tracking-[0.22em] uppercase transition-colors ${
      isActive ? "text-primary" : "text-secondary hover:text-primary"
    }`;

  const renderNavItem = (link, onClick) => {
    if (link.type === "hash" || link.type === "hash-work") {
      const hash = link.type === "hash-work" ? "work" : "about";
      const to = location.pathname === "/" ? `#${hash}` : `/#${hash}`;
      return (
        <Link
          key={link.name}
          to={to}
          onClick={onClick}
          className="text-[0.65rem] tracking-[0.22em] uppercase text-secondary hover:text-primary transition-colors"
        >
          {link.name}
        </Link>
      );
    }

    return (
      <NavLink key={link.name} to={link.href} end={false} onClick={onClick} className={linkClass}>
        {link.name}
      </NavLink>
    );
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-40 pt-8 md:pt-10">
      <div className="flex flex-col items-center gap-3 px-6">
        <Link
          to="/"
          className="font-display text-lg md:text-xl font-semibold tracking-[0.08em] lowercase text-primary"
        >
          {personalInfo.name}
        </Link>

        <nav className="hidden md:flex items-center gap-3">
          {navLinks.map((link, i) => (
            <span key={link.name} className="flex items-center gap-3">
              {i > 0 && <span className="w-1 h-1 bg-muted" aria-hidden />}
              {renderNavItem(link)}
            </span>
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden text-[0.65rem] tracking-[0.2em] uppercase text-secondary"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden mt-4 flex flex-col items-center gap-4 pb-4"
          >
            {navLinks.map((link) => renderNavItem(link, () => setOpen(false)))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
