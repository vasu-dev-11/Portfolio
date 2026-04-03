import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const x = useSpring(0, { stiffness: 340, damping: 28, mass: 0.4 });
  const y = useSpring(0, { stiffness: 340, damping: 28, mass: 0.4 });

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (reduceMotion || !canHover) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const onMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setIsVisible(true);

      const target = event.target;
      if (!(target instanceof HTMLElement)) return;

      setIsPointer(
        Boolean(
          target.closest(
            "a, button, [role='button'], input, textarea, select, [data-cursor='interactive']"
          )
        )
      );
    };

    const onLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[90] h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-300/60 bg-sky-200/12"
        style={{ x, y }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isPointer ? 1.55 : 1
        }}
        transition={{ duration: 0.14 }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[89] h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/20 blur-2xl"
        style={{ x, y }}
        animate={{
          opacity: isVisible ? (isPointer ? 0.45 : 0.22) : 0,
          scale: isPointer ? 1.25 : 0.9
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
