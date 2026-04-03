import React, { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export function Navbar({
  sections,
  activeSection,
  onNavigate
}) {
  const [open, setOpen] = useState(false);

  const handleNavigate = (id) => {
    onNavigate(id);
    setOpen(false);
  };

  return (
    <header className="border-b border-white/10 bg-slate-950/55 backdrop-blur-xl">
      <nav className="container flex h-20 items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNavigate("hero")}
          className="flex items-center gap-3 text-left"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-sky-300/35 bg-sky-300/10 font-display text-sm font-semibold text-sky-100">
            VS
          </span>
          <span>
            <span className="block font-display text-sm text-slate-100">Vasu Savjani</span>
            <span className="block text-xs uppercase tracking-[0.16em] text-slate-400">Frontend Product Engineer</span>
          </span>
        </button>

        <div className="hidden items-center gap-2 lg:flex">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => handleNavigate(section.id)}
              className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                activeSection === section.id ? "text-slate-100" : "text-slate-300 hover:text-slate-100"
              }`}
            >
              {activeSection === section.id && (
                <motion.span
                  layoutId="active-nav-pill-desktop"
                  className="absolute inset-0 rounded-full bg-slate-800/80"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative z-10">{section.label}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/80 text-slate-100 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-slate-950/95 px-4 pb-4 pt-3 md:hidden">
          <div className="flex flex-col gap-2">
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => handleNavigate(section.id)}
                className={`relative rounded-xl px-3 py-2 text-left text-sm transition-colors duration-300 ${
                  activeSection === section.id ? "text-slate-100" : "text-slate-300 hover:text-slate-100"
                }`}
              >
                {activeSection === section.id && (
                  <motion.span
                    layoutId="active-nav-pill-mobile"
                    className="absolute inset-0 rounded-xl bg-slate-800/80"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{section.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
