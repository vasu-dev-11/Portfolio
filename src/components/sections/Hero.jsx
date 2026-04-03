import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { ArrowRight, Download, Sparkles } from "lucide-react";

const STORY_LINES = [
  "I build interfaces that stay calm under complexity.",
  "I shape product systems teams can scale with confidence.",
  "I make motion meaningful, subtle, and useful."
];

const PHILOSOPHY_WORDS = ["Thoughtful", "Scalable", "Design-focused", "Product-grade"];

function RevealedLine({ line, index }) {
  const words = line.split(" ");

  return (
    <motion.p
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: index * 0.12,
            staggerChildren: 0.04
          }
        }
      }}
      className="text-sm leading-relaxed text-slate-300 md:text-base"
    >
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} className="reveal-word">
          <motion.span
            variants={{
              hidden: { y: "105%", filter: "blur(8px)", opacity: 0 },
              visible: { y: "0%", filter: "blur(0px)", opacity: 1 }
            }}
            transition={{
              duration: 0.45,
              ease: [0.16, 1, 0.3, 1]
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.p>
  );
}

export function Hero({ onNavigate }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const storyProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 20 });
  const y = useTransform(storyProgress, [0, 1], [0, 80]);
  const opacity = useTransform(storyProgress, [0, 0.82], [1, 0.4]);

  return (
    <section id="hero" ref={ref} className="section-padding pt-12 md:pt-16">
      <motion.div style={{ y, opacity }} className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Badge variant="tech" className="gap-2">
              <motion.span
                className="inline-block h-2 w-2 rounded-full bg-emerald-300"
                animate={{ scale: [1, 1.45, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              Available for product-focused roles in 2026
            </Badge>
            <span className="rounded-full border border-slate-700/80 px-3 py-1 text-xs uppercase tracking-[0.16em] text-slate-400">
              Frontend + Product Engineering
            </span>
          </motion.div>

          <h1 className="section-heading max-w-4xl">
            Building <span className="gradient-text">calm digital products</span> with
            deliberate systems and expressive interaction detail.
          </h1>

          <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.16em] text-slate-400">
            {PHILOSOPHY_WORDS.map((word) => (
              <span key={word} className="rounded-full border border-slate-700/70 bg-slate-900/60 px-3 py-1">
                {word}
              </span>
            ))}
          </div>

          <div className="space-y-2.5 max-w-2xl">
            {STORY_LINES.map((line, index) => (
              <RevealedLine key={line} line={line} index={index} />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button size="lg" onClick={() => onNavigate("contact")}>
              Start a conversation
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" onClick={() => onNavigate("projects")}>
              View case studies
            </Button>
            <Button variant="ghost" size="lg" onClick={() => window.open("/resume.pdf", "_blank", "noopener,noreferrer")}>
              <Download className="h-4 w-4" />
              Resume
            </Button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.55 }}
          className="glass-card relative overflow-hidden p-6"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(125,211,252,0.2),transparent_42%),radial-gradient(circle_at_82%_75%,rgba(167,139,250,0.2),transparent_45%)]" />
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(148,163,184,0.2)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.15)_1px,transparent_1px)] [background-size:22px_22px]" />

          <div className="relative z-10">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Scroll Storyline</p>
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl border border-slate-700/80 bg-slate-900/75 p-4">
                <p className="text-sm text-slate-300">Discover user friction with rapid prototypes and clear constraints.</p>
              </div>
              <div className="rounded-2xl border border-slate-700/80 bg-slate-900/75 p-4">
                <p className="text-sm text-slate-300">Shape modular design systems that stay useful as teams grow.</p>
              </div>
              <div className="rounded-2xl border border-slate-700/80 bg-slate-900/75 p-4">
                <p className="text-sm text-slate-300">Launch polished interfaces tuned for performance and maintainability.</p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-700/80 bg-slate-950/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.16em] text-slate-500">Narrative progress</span>
                <Sparkles className="h-4 w-4 text-sky-300" />
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                <motion.div className="h-full rounded-full bg-gradient-tech" style={{ scaleX: storyProgress, transformOrigin: "0% 50%" }} />
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
