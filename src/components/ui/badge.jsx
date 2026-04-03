import React from "react";
import { cn } from "../../utils/cn";

export function Badge({ className, variant = "default", children, ...props }) {
  const variants = {
    default: "border-slate-700/80 bg-slate-900/80 text-slate-100",
    outline: "border-slate-600/90 bg-transparent text-slate-300",
    tech: "border-sky-300/35 bg-sky-300/10 text-sky-100"
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
