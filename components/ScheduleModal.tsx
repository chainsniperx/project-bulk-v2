"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import { DayOfWeek, WorkoutCategory } from "@/lib/types";

const days: DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const options: (WorkoutCategory | "Rest")[] = ["Lower Body", "Upper Body", "Rest"];

export default function ScheduleModal({ onClose }: { onClose: () => void }) {
  const schedule = useStore((s) => s.schedule);
  const updateSchedule = useStore((s) => s.updateSchedule);
  const [openDay, setOpenDay] = useState<DayOfWeek | null>(null);
  const [justSaved, setJustSaved] = useState<DayOfWeek | null>(null);

  const handleSelect = (day: DayOfWeek, opt: WorkoutCategory | "Rest") => {
    // Write straight to the store — this is the only source of truth,
    // so the UI can never drift from what's actually saved.
    updateSchedule(day, opt);
    setJustSaved(day);
    setOpenDay(null);
    window.setTimeout(() => setJustSaved((d) => (d === day ? null : d)), 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md max-h-[85vh] overflow-y-auto no-scrollbar rounded-t-3xl border-t border-border bg-surface px-6 pt-6 pb-[calc(env(safe-area-inset-bottom)+28px)]">
        <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-border-strong" />
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Weekly schedule</h2>
            <p className="text-xs text-fg-faint mt-0.5">Changes save instantly — nothing to confirm.</p>
          </div>
          <button
            onClick={onClose}
            className="tap w-8 h-8 rounded-full border border-border-strong flex items-center justify-center shrink-0"
            aria-label="Close"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6L6 18" stroke="#a8a8b4" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col gap-2 mt-6">
          {days.map((day) => {
            const current = schedule[day];
            const isOpen = openDay === day;
            return (
              <div key={day} className="rounded-xl border border-border bg-surface-2 overflow-hidden">
                <button
                  onClick={() => setOpenDay(isOpen ? null : day)}
                  className="tap w-full flex items-center justify-between px-4 py-3.5 text-left"
                >
                  <span className="text-sm font-medium">{day}</span>
                  <div className="flex items-center gap-2">
                    <AnimatePresence mode="wait">
                      {justSaved === day ? (
                        <motion.span
                          key="saved"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="text-xs font-medium text-emerald"
                        >
                          Saved
                        </motion.span>
                      ) : (
                        <span className="text-xs font-medium text-indigo">{current}</span>
                      )}
                    </AnimatePresence>
                    <motion.svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <path d="M6 9l6 6 6-6" stroke="#6f6f7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </motion.svg>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="flex gap-2 px-4 pb-4">
                        {options.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => handleSelect(day, opt)}
                            className={`tap flex-1 rounded-lg border py-2.5 text-xs font-medium ${
                              current === opt
                                ? "border-indigo bg-indigo-soft text-indigo"
                                : "border-border text-fg-faint"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
