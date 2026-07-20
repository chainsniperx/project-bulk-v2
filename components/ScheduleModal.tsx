"use client";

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

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md max-h-[85vh] overflow-y-auto no-scrollbar rounded-t-3xl border-t border-border bg-surface px-6 pt-6 pb-[calc(env(safe-area-inset-bottom)+28px)]">
        <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-border-strong" />
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Weekly schedule</h2>
          <button onClick={onClose} className="text-sm text-fg-dim">
            Done
          </button>
        </div>

        <div className="flex flex-col gap-4 mt-6">
          {days.map((day) => (
            <div key={day}>
              <span className="text-sm text-fg-dim">{day}</span>
              <div className="flex gap-2 mt-2">
                {options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => updateSchedule(day, opt)}
                    className={`flex-1 rounded-xl border py-2.5 text-xs font-medium ${
                      schedule[day] === opt
                        ? "border-indigo bg-surface-2 text-fg"
                        : "border-border text-fg-faint"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
