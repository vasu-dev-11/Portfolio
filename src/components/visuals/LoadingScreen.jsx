import React from "react";
import { motion } from "framer-motion";

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950">
      <div className="relative flex flex-col items-center gap-5">
        <motion.div
          className="relative h-16 w-16 rounded-3xl bg-slate-900/90 border border-slate-800/80 shadow-soft-glass flex items-center justify-center"
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.span
            className="h-8 w-8 rounded-2xl bg-gradient-tech shadow-[0_0_40px_rgba(79,70,229,0.9)]"
            animate={{ scale: [1, 1.2, 0.9, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
        <motion.p
          className="font-display text-sm tracking-[0.3em] uppercase text-slate-400"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          Booting portfolio
        </motion.p>
      </div>
    </div>
  );
}

