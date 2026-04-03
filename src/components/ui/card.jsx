import React from "react";
import { cn } from "../../utils/cn";

export function Card({ className, children, showRing = true, ...props }) {
  return (
    <div
      className={cn(
        "group glass-card relative overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-card-lift",
        className
      )}
      {...props}
    >
      {showRing ? (
        <div className="lighting-ring opacity-55 transition duration-300 group-hover:opacity-100" />
      ) : null}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn("px-6 pb-2 pt-5", className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ className, children, ...props }) {
  return (
    <h3
      className={cn("font-display text-lg font-semibold tracking-tight text-slate-50", className)}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({ className, children, ...props }) {
  return (
    <p className={cn("mt-1 text-sm leading-relaxed text-slate-300/90", className)} {...props}>
      {children}
    </p>
  );
}

export function CardContent({ className, children, ...props }) {
  return (
    <div className={cn("px-6 pb-5 pt-2", className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className, children, ...props }) {
  return (
    <div className={cn("flex items-center px-6 pb-5 pt-2", className)} {...props}>
      {children}
    </div>
  );
}
