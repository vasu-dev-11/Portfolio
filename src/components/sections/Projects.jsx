import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { ExternalLink, Github } from "lucide-react";
import { projectFilters, projects } from "../../data/projects";

function SpotlightCard({ project, isHighlighted, dimmed }) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });

  const onMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  return (
    <motion.article
      layout
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-3xl border bg-slate-900/55 p-5 transition duration-300 ${
        isHighlighted
          ? "border-sky-300/45 shadow-[0_20px_60px_rgba(56,189,248,0.22)]"
          : "border-slate-700/80"
      } ${dimmed ? "opacity-45" : "opacity-100"}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, rgba(125,211,252,0.2), transparent 42%)`
        }}
      />

      <div className="relative z-10">
        <div className="rounded-2xl border border-slate-700/80 bg-slate-950/65 p-4" style={{ backgroundImage: project.cover }}>
          <p className="text-xs uppercase tracking-[0.14em] text-slate-300">{project.category}</p>
          <h3 className="mt-2 font-display text-2xl text-slate-50">{project.title}</h3>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.summary}</p>
        <p className="mt-3 rounded-xl border border-slate-700/70 bg-slate-950/55 p-3 text-sm text-slate-200">
          {project.impact}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-slate-700/80 bg-slate-950/70 px-2.5 py-1 text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="subtle"
            onClick={() => window.open(project.liveUrl, "_blank", "noopener,noreferrer")}
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Live case
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => window.open(project.githubUrl, "_blank", "noopener,noreferrer")}
          >
            <Github className="h-3.5 w-3.5" />
            Code
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered = useMemo(() => {
    let result = projects;

    if (activeFilter !== "all") {
      result = result.filter((project) => project.category === activeFilter);
    }

    return result;
  }, [activeFilter]);

  return (
    <section id="projects" className="section-padding">
      <div className="space-y-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Badge variant="outline">Projects</Badge>
            <h2 className="section-heading mt-4 text-3xl sm:text-4xl">
              Case studies crafted like <span className="gradient-text">product stories</span>.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 md:text-base">
              Each project balances interaction quality, technical constraints, and measurable outcomes.
              Filter by domain to focus relevant work.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-700/70 bg-slate-900/70 p-1.5">
            {projectFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-xl px-3 py-1.5 text-xs transition ${
                  activeFilter === filter.id
                    ? "bg-gradient-tech text-slate-950"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div layout className="grid gap-4 lg:grid-cols-2">
            {filtered.map((project) => (
              <SpotlightCard key={project.id} project={project} isHighlighted={false} dimmed={false} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
