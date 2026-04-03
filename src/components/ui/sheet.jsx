import React from "react";
import { cn } from "../../utils/cn";

export function Sheet({ open, onOpenChange, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />
      <div className="relative ml-auto h-full w-72 bg-slate-950/95 border-l border-slate-800/80 p-5 flex flex-col gap-4">
        {children}
      </div>
    </div>
  );
}

export function SheetHeader({ className, children }) {
  return <div className={cn("mb-2 flex items-center", className)}>{children}</div>;
}

export function SheetTitle({ className, children }) {
  return (
    <h2
      className={cn(
        "font-display text-lg font-semibold tracking-tight text-slate-50",
        className
      )}
    >
      {children}
    </h2>
  );
}

export function SheetContent({ className, children }) {
  return <div className={cn("flex-1", className)}>{children}</div>;
}

