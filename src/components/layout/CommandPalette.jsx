import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Mail, MoonStar, Search, Sun, Workflow } from "lucide-react";

function PaletteItem({ item, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="group flex w-full items-center justify-between rounded-xl border border-transparent px-3 py-2 text-left transition hover:border-sky-400/25 hover:bg-slate-900/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
    >
      <div className="flex items-center gap-2.5">
        <item.icon className="h-4 w-4 text-slate-400 transition group-hover:text-sky-300" />
        <span className="text-sm text-slate-100">{item.label}</span>
      </div>
      <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition group-hover:text-slate-300" />
    </button>
  );
}

export function CommandPalette({
  open,
  setOpen,
  onNavigate,
  onDownloadResume,
  onToggleTheme,
  isDawnTheme
}) {
  const [query, setQuery] = useState("");

  const items = useMemo(
    () => [
      { id: "hero", label: "Go to Hero", icon: Workflow, type: "navigate", value: "hero" },
      { id: "about", label: "Go to About", icon: Workflow, type: "navigate", value: "about" },
      { id: "skills", label: "Go to Skills", icon: Workflow, type: "navigate", value: "skills" },
      { id: "projects", label: "Go to Projects", icon: Workflow, type: "navigate", value: "projects" },
      { id: "experience", label: "Go to Experience", icon: Workflow, type: "navigate", value: "experience" },
      { id: "contact", label: "Contact", icon: Mail, type: "navigate", value: "contact" },
      { id: "resume", label: "Download Resume", icon: Download, type: "resume" },
      {
        id: "theme",
        label: isDawnTheme ? "Switch to Midnight Theme" : "Switch to Dawn Theme",
        icon: isDawnTheme ? MoonStar : Sun,
        type: "theme"
      }
    ],
    [isDawnTheme]
  );

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return items;
    return items.filter((item) => item.label.toLowerCase().includes(trimmed));
  }, [items, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  const handleSelect = (item) => {
    if (item.type === "navigate") {
      onNavigate(item.value);
    }

    if (item.type === "resume") {
      onDownloadResume();
    }

    if (item.type === "theme") {
      onToggleTheme();
    }

    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] bg-slate-950/55 px-4 py-24 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(event) => event.stopPropagation()}
            className="mx-auto w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-950/95 p-3 shadow-soft-glass"
          >
            <div className="flex items-center gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/80 px-3 py-2">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Jump to section, theme, resume..."
                className="h-8 w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
              <span className="command-kbd">Esc</span>
            </div>

            <div className="mt-3 max-h-[52vh] space-y-1 overflow-y-auto pr-1">
              {filtered.length > 0 ? (
                filtered.map((item) => (
                  <PaletteItem key={item.id} item={item} onSelect={handleSelect} />
                ))
              ) : (
                <p className="px-3 py-6 text-center text-sm text-slate-400">No matching commands</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
