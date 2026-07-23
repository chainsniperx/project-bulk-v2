"use client";

import { motion, AnimatePresence } from "framer-motion";

const COLORS = ["var(--indigo)", "var(--emerald)", "var(--amber)"];

export default function ConfettiBurst({ active }: { active: boolean }) {
  const pieces = Array.from({ length: 14 });

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <AnimatePresence>
        {active &&
          pieces.map((_, i) => {
            const angle = (i / pieces.length) * Math.PI * 2;
            // Deterministic pseudo-variation instead of Math.random(), so the
            // render stays pure — a repeatable spread still reads as organic.
            const distance = 60 + ((i * 37) % 40);
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            return (
              <motion.span
                key={i}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0 }}
                animate={{ opacity: 0, x, y, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.01 }}
                className="absolute left-1/2 top-1/2 w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: COLORS[i % COLORS.length] }}
              />
            );
          })}
      </AnimatePresence>
    </div>
  );
}
