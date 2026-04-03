import React from "react";
import { cn } from "../../utils/cn";

export function Label({ className, children, ...props }) {
  return (
    <label
      className={cn(
        "block text-xs font-medium uppercase tracking-[0.16em] text-slate-400 mb-1.5",
        className
      )}
      {...props}
    >
      {children}
    </label>
  );
}

