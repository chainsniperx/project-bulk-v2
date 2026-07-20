"use client";

import { useMemo } from "react";
import { useStore } from "@/lib/store";
import {
  getTodaysMission,
  getFocusArea,
  getWeeklyObjectives,
  getProgressSummary,
} from "@/lib/missionControl";
import Ring from "@/components/Ring";

export default function MissionControlPage() {
  const profile = useStore((s) => s.profile);
  const schedule = useStore((s) => s.schedule);
  const workoutSessions = useStore((s) => s.workoutSessions);
  const loggedFoods = useStore((s) => s.loggedFoods);
  const weightEntries = useStore((s) => s.weightEntries);

  const mission = useMemo(
    () => getTodaysMission(profile, schedule, workoutSessions, loggedFoods, weightEntries),
    [profile, schedule, workoutSessions, loggedFoods, weightEntries]
  );

  const focus = useMemo(
    () => getFocusArea(profile, weightEntries, loggedFoods),
    [profile, weightEntries, loggedFoods]
  );

  const objectives = useMemo(
    () => getWeeklyObjectives(profile, schedule, workoutSessions, loggedFoods, weightEntries),
    [profile, schedule, workoutSessions, loggedFoods, weightEntries]
  );

  const summary = useMemo(
    () => getProgressSummary(profile, schedule, workoutSessions, loggedFoods),
    [profile, schedule, workoutSessions, loggedFoods]
  );

  const completedCount = mission.filter((t) => t.done).length;

  return (
    <div className="px-5 pt-14 pb-6 max-w-md mx-auto">
      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-faint">
        Command Center
      </span>
      <h1 className="text-[26px] font-semibold tracking-tight mt-1">Mission Control</h1>

      {/* Today's Mission */}
      <div className="animate-rise-in rounded-2xl border border-border bg-surface p-5 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[15px] font-semibold">Today&apos;s Mission</h2>
          <span className="text-xs font-medium text-fg-faint tabular">
            {completedCount}/{mission.length}
          </span>
        </div>
        <div className="flex flex-col gap-3">
          {mission.map((task) => (
            <div key={task.id} className="flex items-center gap-3">
              <div
                className={`w-5 h-5 rounded-md border shrink-0 flex items-center justify-center transition-colors ${
                  task.done ? "bg-emerald border-emerald" : "border-border-strong"
                }`}
              >
                {task.done && (
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" className="animate-success-pop">
                    <path d="M5 13l4 4L19 7" stroke="#0a0a0d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <span className={`text-sm ${task.done ? "text-fg-dim line-through" : "text-fg"}`}>
                {task.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Focus Area */}
      <div className="animate-rise-in rounded-2xl border border-indigo/30 bg-indigo-soft p-5 mt-4">
        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-indigo">
          Focus Area
        </span>
        <p className="text-[15px] font-medium leading-relaxed mt-2">{focus.headline}</p>
        <p className="text-sm text-fg-dim mt-1.5">{focus.priority}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {focus.recommendedFoods.map((food) => (
            <span
              key={food}
              className="text-xs font-medium rounded-full border border-indigo/30 bg-surface px-3 py-1.5 text-fg-dim"
            >
              {food}
            </span>
          ))}
        </div>
      </div>

      {/* Weekly Objectives */}
      <div className="mt-6">
        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-fg-faint">
          Weekly Objectives
        </span>
        <div className="flex flex-col gap-2.5 mt-3">
          {objectives.map((obj) => {
            const ratio = obj.target > 0 ? obj.current / obj.target : 0;
            const met = ratio >= 1;
            return (
              <div
                key={obj.label}
                className="card-hover rounded-xl border border-border bg-surface px-4 py-3.5"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{obj.label}</span>
                  <span className={`text-xs font-semibold tabular ${met ? "text-emerald" : "text-fg-dim"}`}>
                    {obj.current}/{obj.target} {obj.unit}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-border overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(1, ratio) * 100}%`,
                      backgroundColor: met ? "var(--emerald)" : "var(--indigo)",
                      transition: "width 0.5s cubic-bezier(0.2,0.8,0.2,1), background-color 0.3s ease",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Progress Summary */}
      <div className="mt-6">
        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-fg-faint">
          Progress Summary
        </span>
        <div className="grid grid-cols-2 gap-3 mt-3">
          <SummaryRing label="Workout Consistency" value={summary.workoutConsistency} />
          <SummaryRing label="Protein Compliance" value={summary.proteinCompliance} />
          <SummaryRing label="Calorie Compliance" value={summary.calorieCompliance} />
          <div className="card-hover rounded-2xl border border-border bg-surface px-4 py-4 flex flex-col justify-center gap-1.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-fg-faint">
              Weight
            </span>
            <span className="text-lg font-semibold tabular tracking-tight">
              {summary.currentWeight}kg
            </span>
            <span className="text-xs text-fg-faint tabular">Target {summary.targetWeight}kg</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryRing({ label, value }: { label: string; value: number }) {
  const color = value >= 80 ? "emerald" : value >= 50 ? "indigo" : "amber";
  return (
    <div className="card-hover flex flex-col items-center gap-2.5 rounded-2xl border border-border bg-surface px-3 py-4">
      <Ring progress={value / 100} size={60} strokeWidth={5} color={color}>
        <span className="text-[13px] font-semibold tabular">{value}%</span>
      </Ring>
      <span className="text-[11px] font-medium text-fg-faint text-center leading-tight">{label}</span>
    </div>
  );
}
