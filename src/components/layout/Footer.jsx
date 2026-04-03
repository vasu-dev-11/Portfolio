import React from "react";
import { ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 pb-8 pt-12">
      <div className="container flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-lg text-slate-100">Vasu Savjani</p>
          <p className="mt-1 max-w-lg text-sm text-slate-400">
            Building calm, expressive, system-driven interfaces that help teams ship with confidence.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-2 self-start rounded-full border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-sm text-slate-200 transition hover:-translate-y-0.5 hover:border-sky-300/40 hover:text-slate-50"
        >
          <ArrowUp className="h-4 w-4" />
          Back to top
        </button>
      </div>

      <div className="container mt-8 border-t border-white/10 pt-5 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Vasu Savjani. Crafted with React, Tailwind, and Framer Motion.</p>
      </div>
    </footer>
  );
}
