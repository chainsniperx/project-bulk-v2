"use client";

import { motion } from "framer-motion";
import { Milestone } from "@/lib/milestones";

export default function MilestoneRow({ milestones }: { milestones: Milestone[] }) {
  return (
    <div className="flex gap-2.5 overflow-x-auto no-scrollbar -mx-5 px-5 pb-1">
      {milestones.map((m, i) => (
        <motion.div
          key={m.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.03, duration: 0.25 }}
          className={`shrink-0 w-[104px] rounded-xl border px-3 py-3 flex flex-col items-center gap-2 text-center ${
            m.unlocked
              ? "border-emerald/30 bg-emerald-soft"
              : "border-border bg-surface"
          }`}
        >
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center ${
              m.unlocked ? "bg-emerald" : "bg-surface-2 border border-border-strong"
            }`}
          >
            {m.unlocked ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 13l4 4L19 7" stroke="#0a0a0d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <rect x="5" y="10" width="14" height="10" rx="2" stroke="#6f6f7a" strokeWidth="1.6" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#6f6f7a" strokeWidth="1.6" />
              </svg>
            )}
          </div>
          <span className={`text-[11px] font-medium leading-tight ${m.unlocked ? "text-fg" : "text-fg-faint"}`}>
            {m.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
