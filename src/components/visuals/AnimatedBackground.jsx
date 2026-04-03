import React from "react";
import { motion } from "framer-motion";

const BLOBS = [
  {
    id: "blob-a",
    className:
      "left-[-10%] top-[8%] h-[28rem] w-[28rem] bg-[radial-gradient(circle,rgba(125,211,252,0.24),rgba(125,211,252,0)_70%)]",
    duration: 18
  },
  {
    id: "blob-b",
    className:
      "right-[-14%] top-[24%] h-[32rem] w-[32rem] bg-[radial-gradient(circle,rgba(129,140,248,0.22),rgba(129,140,248,0)_72%)]",
    duration: 23
  },
  {
    id: "blob-c",
    className:
      "left-[30%] bottom-[-20%] h-[30rem] w-[30rem] bg-[radial-gradient(circle,rgba(167,139,250,0.18),rgba(167,139,250,0)_72%)]",
    duration: 21
  }
];

const STREAKS = [
  { id: "streak-a", className: "left-[-20%] top-[18%] h-24 w-[55%] rotate-[-10deg]", duration: 19 },
  { id: "streak-b", className: "right-[-24%] top-[48%] h-28 w-[58%] rotate-[8deg]", duration: 24 },
  { id: "streak-c", className: "left-[-16%] bottom-[10%] h-20 w-[52%] rotate-[-6deg]", duration: 21 }
];

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.03),transparent_22%,transparent_78%,rgba(255,255,255,0.02))]" />
      <motion.div
        className="absolute inset-0 opacity-[0.16] [background-size:36px_36px] [background-image:linear-gradient(to_right,rgba(125,211,252,0.22)_1px,transparent_1px),linear-gradient(to_bottom,rgba(125,211,252,0.18)_1px,transparent_1px)]"
        animate={{ opacity: [0.1, 0.18, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute left-1/2 top-1/2 h-[120vmax] w-[120vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_0deg,rgba(56,189,248,0.12),rgba(99,102,241,0.11),rgba(167,139,250,0.1),rgba(56,189,248,0.12))] blur-3xl"
        animate={{ rotate: [0, 360], scale: [1, 1.04, 1] }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
      />

      {STREAKS.map((streak, index) => (
        <motion.div
          key={streak.id}
          className={`absolute rounded-full bg-[linear-gradient(90deg,rgba(125,211,252,0),rgba(125,211,252,0.14),rgba(167,139,250,0.1),rgba(125,211,252,0))] blur-2xl ${streak.className}`}
          animate={{
            x: [0, 36 - index * 8, -24 + index * 7, 0],
            opacity: [0.15, 0.32, 0.2, 0.15]
          }}
          transition={{
            duration: streak.duration,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}

      {BLOBS.map((blob, index) => (
        <motion.div
          key={blob.id}
          className={`absolute rounded-full blur-3xl ${blob.className}`}
          animate={{
            x: [0, 24 - index * 12, -18 + index * 8, 0],
            y: [0, -18 + index * 8, 14 - index * 6, 0],
            scale: [1, 1.05, 0.98, 1]
          }}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
