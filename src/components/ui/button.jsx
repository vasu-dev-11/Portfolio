import React from "react";
import { cn } from "../../utils/cn";

export const Button = React.forwardRef(
  (
    {
      className,
      variant = "default",
      size = "md",
      asChild = false,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? "span" : "button";

    const base =
      "inline-flex items-center justify-center gap-2 rounded-full border text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-400 disabled:pointer-events-none disabled:opacity-50 ring-offset-slate-950 active:scale-[0.985] hover:-translate-y-0.5";

    const variants = {
      default:
        "border-sky-300/40 bg-gradient-tech text-slate-950 shadow-[0_10px_30px_rgba(72,149,255,0.35)] hover:brightness-110",
      outline:
        "border-slate-700/80 bg-transparent text-slate-100 hover:border-sky-300/40 hover:bg-slate-900/70",
      ghost:
        "border-transparent bg-transparent text-slate-300 hover:bg-slate-900/70 hover:text-slate-100",
      subtle:
        "border-slate-700/70 bg-slate-900/75 text-slate-100 hover:border-sky-300/40 hover:bg-slate-900"
    };

    const sizes = {
      sm: "h-9 px-4 text-xs",
      md: "h-10 px-6 text-sm",
      lg: "h-11 px-7 text-base"
    };

    return (
      <Comp
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);

Button.displayName = "Button";
