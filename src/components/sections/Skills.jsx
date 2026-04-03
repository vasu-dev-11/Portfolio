import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";

const SKILL_GROUPS = [
  {
    title: "Frontend",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion", "Design Systems"]
  },
  {
    title: "Backend",
    skills: ["Node.js", "PostgreSQL", "REST APIs", "Edge Functions"]
  },
  {
    title: "Tooling",
    skills: ["Vite", "Storybook", "Playwright", "Vitest", "CI/CD", "Tooling"]
  },
  {
    title: "Collaboration",
    skills: ["Product Discovery", "Collaboration", "Mentoring", "Design Critique"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="space-y-8">
        <div className="max-w-3xl">
          <Badge variant="outline">Skills</Badge>
          <h2 className="section-heading mt-4 text-3xl sm:text-4xl">
            Built for teams that need <span className="gradient-text">velocity with quality</span>.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {SKILL_GROUPS.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: groupIndex * 0.08, duration: 0.4 }}
            >
              <Card showRing={false} className="skills-card h-full">
                <CardHeader>
                  <CardTitle>{group.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => {
                      return (
                        <span
                          key={skill}
                          className="rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-sm text-slate-300"
                        >
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
