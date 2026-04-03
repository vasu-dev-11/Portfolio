import React, { memo } from "react";
import { motion } from "framer-motion";

const FLOATING_TAGS = [
  { id: "js", label: "JS", className: "left-2 top-8" },
  { id: "ts", label: "TS", className: "right-4 top-12" },
  { id: "css", label: "CSS", className: "left-10 bottom-12" },
  { id: "html", label: "HTML", className: "right-8 bottom-8" }
];

function AboutVisualStackComponent() {
  return (
    <div className="relative h-[320px] overflow-hidden rounded-3xl border border-white/10 bg-slate-950/45 p-4 sm:h-[360px] sm:p-5">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.38),rgba(99,102,241,0.12)_45%,transparent_72%)] blur-2xl" />
      </div>

      <motion.div
        className="relative mx-auto mt-4 h-[250px] w-[250px] scale-90 transform-gpu [transform-style:preserve-3d] sm:mt-5 sm:h-[280px] sm:w-[280px] sm:scale-100"
        initial={{ y: 0, rotate: 9 }}
        animate={{ y: [0, -10, 0], rotate: [9, 11, 9] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          className="absolute inset-0 rounded-3xl border border-violet-300/20 bg-gradient-to-br from-indigo-500/40 via-violet-500/38 to-fuchsia-500/26 shadow-[0_0_36px_rgba(139,92,246,0.28)]"
          style={{ transform: "translate3d(30px, 30px, 0px)" }}
          animate={{ opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="absolute inset-0 rounded-3xl border border-white/20 bg-slate-950/40 backdrop-blur-md"
          style={{ transform: "translate3d(18px, 18px, 24px)" }}
        />
        <div
          className="absolute inset-0 rounded-3xl border border-white/25 bg-slate-950/28"
          style={{ transform: "translate3d(8px, 8px, 48px)" }}
        />
        <div
          className="absolute inset-0 rounded-3xl border border-white/30 bg-transparent"
          style={{ transform: "translate3d(-2px, -2px, 72px)" }}
        />

        <motion.div
          className="absolute left-[18%] top-[17%] h-2 w-2 rounded-full bg-fuchsia-300/90 shadow-[0_0_18px_rgba(217,70,239,0.7)]"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[16%] top-[24%] h-2 w-2 rounded-full bg-indigo-300/90 shadow-[0_0_18px_rgba(129,140,248,0.7)]"
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-0">
        {FLOATING_TAGS.map((tag, index) => (
          <motion.div
            key={tag.id}
            className={`pointer-events-auto absolute ${tag.className} rounded-xl border border-violet-300/30 bg-slate-900/70 px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-violet-100 shadow-[0_0_18px_rgba(139,92,246,0.16)] backdrop-blur-md`}
            animate={{ y: [0, -6, 0], rotate: [0, 1.2, 0] }}
            transition={{
              duration: 3.6 + index * 0.45,
              delay: index * 0.25,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            whileHover={{ y: -10, scale: 1.03 }}
          >
            {tag.label}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export const AboutVisualStack = memo(AboutVisualStackComponent);
