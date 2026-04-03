import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Badge } from "../ui/badge";
import { experience } from "../../data/experience";

export function Experience() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 30%"]
  });

  const lineScale = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });

  return (
    <section id="experience" className="section-padding">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Badge variant="outline">Experience</Badge>
          <h2 className="section-heading mt-4 text-3xl sm:text-4xl">
            Shipping through <span className="gradient-text">systems, speed, and collaboration</span>.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 md:text-base">
            Product work across startup and studio environments, with a consistent focus on quality and team leverage.
          </p>
        </div>

        <div ref={timelineRef} className="relative pl-8">
          <div className="absolute left-2 top-1 h-full w-px bg-slate-800" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-2 top-1 h-full w-px origin-top bg-gradient-to-b from-sky-300 via-indigo-400 to-violet-400"
          />

          <div className="space-y-5">
            {experience.map((item, index) => (
              <motion.article
                key={item.company}
                initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="relative rounded-3xl border border-slate-700/80 bg-slate-900/60 p-5 shadow-soft-glass"
              >
                <span className="absolute -left-[1.875rem] top-6 h-3 w-3 rounded-full border border-sky-200/40 bg-sky-300 shadow-[0_0_0_6px_rgba(56,189,248,0.22),0_0_24px_rgba(129,140,248,0.32)]" />
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl text-slate-100">{item.role}</h3>
                    <p className="mt-1 text-sm text-slate-400">{item.company}</p>
                  </div>
                  <p className="text-xs uppercase tracking-[0.14em] text-slate-500">{item.duration}</p>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>

                <ul className="mt-4 space-y-2">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2 text-sm text-slate-300">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-300" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
