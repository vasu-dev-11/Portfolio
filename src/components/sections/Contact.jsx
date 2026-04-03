import React from "react";
import { motion } from "framer-motion";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { CheckCircle2, Clock3, Mail, ShieldCheck } from "lucide-react";

const TRUST_POINTS = [
  "Response within 1-2 business days",
  "Clear scope and transparent recommendations",
  "Accessibility and performance considered from day one"
];

export function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name");
    const email = data.get("email");
    const subject = data.get("subject");
    const message = data.get("message");

    window.location.href = `mailto:hello@yourname.dev?subject=${encodeURIComponent(
      subject || `Project inquiry from ${name || "portfolio visitor"}`
    )}&body=${encodeURIComponent(
      `Name: ${name || "n/a"}\nEmail: ${email || "n/a"}\n\n${message || ""}`
    )}`;
  };

  return (
    <section id="contact" className="section-padding pb-10">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="glass-card p-6"
        >
          <Badge variant="outline">Contact</Badge>
          <h2 className="section-heading mt-4 text-3xl sm:text-4xl">
            Let&apos;s make your next release <span className="gradient-text">feel unmistakably intentional</span>.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
            If you&apos;re shaping a product where quality and speed both matter, I can help design and engineer the frontend path.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" autoComplete="name" placeholder="Your Name" required />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              </div>
            </div>

            <div>
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" name="subject" placeholder="Product redesign, design system, frontend architecture..." required />
            </div>

            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Share context, constraints, and what success looks like."
                required
              />
            </div>

            <Button
              size="lg"
              type="submit"
              className="w-full border border-sky-200/40 shadow-[0_12px_32px_rgba(56,189,248,0.35)]"
            >
              <Mail className="h-4 w-4" />
              Send inquiry
            </Button>
          </form>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="glass-card h-fit space-y-5 p-6"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Trust indicators</p>
            <ul className="mt-3 space-y-2.5">
              {TRUST_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-sky-300" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-700/80 bg-slate-950/70 p-4 text-sm text-slate-300">
            <p className="inline-flex items-center gap-2 font-medium text-slate-200">
              <Clock3 className="h-4 w-4 text-sky-300" />
              Typical engagement rhythm
            </p>
            <p className="mt-2 leading-relaxed">
              30-minute discovery call, practical roadmap, then iterative weekly delivery with transparent updates.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-700/80 bg-slate-950/70 p-4 text-sm text-slate-300">
            <p className="inline-flex items-center gap-2 font-medium text-slate-200">
              <ShieldCheck className="h-4 w-4 text-sky-300" />
              Privacy and reliability
            </p>
            <p className="mt-2 leading-relaxed">
              NDA-friendly workflows, scoped communication channels, and practical documentation for handover.
            </p>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
