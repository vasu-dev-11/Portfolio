import React from "react";
import { motion } from "framer-motion";

const BEAMS = [
  {
    id: "beam-1",
    className:
      "h-36 w-[24rem] -rotate-12 bg-gradient-to-r from-cyan-400/0 via-cyan-300/75 to-indigo-500/0",
    duration: 8
  },
  {
    id: "beam-2",
    className:
      "h-44 w-[28rem] rotate-6 bg-gradient-to-r from-violet-500/0 via-fuchsia-400/75 to-sky-400/0",
    duration: 10
  },
  {
    id: "beam-3",
    className:
      "h-28 w-[22rem] -rotate-3 bg-gradient-to-r from-sky-400/0 via-indigo-300/70 to-cyan-400/0",
    duration: 12
  }
];

const STACK = ["React", "TypeScript", "Node", "Tailwind", "Framer Motion"];

export function AboutBeamCard() {
  return (
    <div className="glass-card relative overflow-hidden px-5 py-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(56,189,248,0.15),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(168,85,247,0.16),transparent_48%)]" />
      <div className="absolute inset-0 opacity-35 [background-size:26px_26px] [background-image:linear-gradient(to_right,rgba(148,163,184,0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.14)_1px,transparent_1px)]" />

      <div className="pointer-events-none absolute inset-0">
        {BEAMS.map((beam, index) => (
          <motion.div
            key={beam.id}
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl ${beam.className}`}
            initial={{ x: -120 + index * 40, y: 60 - index * 24, opacity: 0.2 }}
            animate={{
              x: [-120 + index * 40, 130 - index * 18, -80 + index * 25],
              y: [60 - index * 24, -48 + index * 10, 56 - index * 16],
              opacity: [0.2, 0.8, 0.25]
            }}
            transition={{
              duration: beam.duration,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex min-h-[17rem] flex-col justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
            Animated Stack
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-200/90">
            Product-first frontend systems with clean interactions, scalable
            architecture, and careful visual rhythm.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {STACK.map((item) => (
            <span
              key={item}
              className="rounded-full border border-slate-300/25 bg-slate-950/55 px-3 py-1 text-xs font-medium text-slate-100"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
