import React, { useEffect, useMemo, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Badge } from "../ui/badge";
import { AboutVisualStack } from "../AboutVisualStack";

const PROCESS = ["Understand", "Design", "Systemize", "Optimize"];

const STATS = [
  { label: "Years shipping product interfaces", value: 8, suffix: "+" },
  { label: "Cross-functional launches", value: 42, suffix: "+" },
  { label: "Avg Lighthouse score on delivery", value: 95, suffix: "/100" }
];

function Counter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.65 });

  useEffect(() => {
    if (!inView || hasAnimated) return;
    setHasAnimated(true);

    const duration = 1100;
    const start = performance.now();

    const animate = (time) => {
      const elapsed = time - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [hasAnimated, inView, value]);

  return (
    <p ref={ref} className="mt-1 font-display text-3xl text-slate-50">
      {count}
      {suffix}
    </p>
  );
}

export function About() {
  const processSteps = useMemo(
    () =>
      PROCESS.map((step, index) => ({
        id: step,
        label: step,
        index: String(index + 1).padStart(2, "0")
      })),
    []
  );

  return (
    <section id="about" className="section-padding">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="space-y-6"
        >
          <Badge variant="outline">About</Badge>
          <h2 className="section-heading max-w-3xl text-3xl sm:text-4xl">
            Product thinking first. <span className="gradient-text">Engineering craft</span> as the delivery engine.
          </h2>

          <p className="max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
            I design and build web products where clarity, interaction quality, and maintainability reinforce each other.
            I care about composable systems, thoughtful typography, and the quiet details users feel but rarely name.
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.08, duration: 0.35 }}
                className="rounded-2xl border border-slate-700/80 bg-slate-900/65 p-4"
              >
                <p className="text-[11px] uppercase tracking-[0.15em] text-slate-500">{step.index}</p>
                <p className="mt-2 font-display text-lg text-slate-100">{step.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {STATS.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-700/80 bg-slate-950/70 p-4">
                <p className="text-[11px] uppercase tracking-[0.15em] text-slate-500">{stat.label}</p>
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <AboutVisualStack />
        </motion.div>
      </div>
    </section>
  );
}
