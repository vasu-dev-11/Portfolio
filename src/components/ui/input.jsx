import React from "react";
import { cn } from "../../utils/cn";

export const Input = React.forwardRef(({ className, type = "text", ...props }, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(
        "flex h-11 w-full rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 text-sm text-slate-100 shadow-[inset_0_1px_0_rgba(186,230,253,0.18),0_0_0_1px_rgba(56,189,248,0.12)] placeholder:text-slate-500 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
        className
      )}
      {...props}
    />
  );
});

Input.displayName = "Input";
