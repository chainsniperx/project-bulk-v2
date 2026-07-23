"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";

const MILESTONES = [3, 7, 14, 30, 60, 100];

export default function StreakCelebration({ streak }: { streak: number }) {
  const celebrated = useStore((s) => s.celebratedStreakMilestones);
  const markCelebrated = useStore((s) => s.markStreakMilestoneCelebrated);
  const [visible, setVisible] = useState<number | null>(null);

  useEffect(() => {
    const hit = MILESTONES.find((m) => m === streak && !celebrated.includes(m));
    if (hit) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time celebration triggered by an external streak value crossing a threshold
      setVisible(hit);
      markCelebrated(hit);
      const t = window.setTimeout(() => setVisible(null), 3200);
      return () => window.clearTimeout(t);
    }
  }, [streak, celebrated, markCelebrated]);

  return (
    <AnimatePresence>
      {visible !== null && (
        <motion.div
          initial={{ opacity: 0, y: -16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="rounded-2xl border border-emerald/40 bg-emerald-soft px-4 py-3.5 mb-5 flex items-center gap-3"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 12, delay: 0.1 }}
            className="w-9 h-9 rounded-full bg-emerald flex items-center justify-center shrink-0"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
              <path d="M12 2c2 3 5 5 5 9a5 5 0 1 1-10 0c0-1.2.4-2 1-3 .3 1 1 1.6 1.7 1.6C9 8 8 6 8 4c1.5 1 2.3.3 4-2Z" fill="#0a0a0d" />
            </svg>
          </motion.div>
          <div>
            <div className="text-sm font-semibold text-emerald">{visible}-day streak</div>
            <div className="text-xs text-fg-dim mt-0.5">You&apos;re building real momentum — keep it going.</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
