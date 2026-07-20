"use client";

import { useMemo, useState } from "react";
import { exercises } from "@/lib/data/exercises";
import { WorkoutCategory } from "@/lib/types";
import { useStore } from "@/lib/store";
import { todayISO } from "@/lib/calculations";
import ExerciseAccordion from "@/components/ExerciseAccordion";
import ScheduleModal from "@/components/ScheduleModal";

const categories: WorkoutCategory[] = ["Lower Body", "Upper Body"];

export default function WorkoutsPage() {
  const schedule = useStore((s) => s.schedule);
  const workoutSessions = useStore((s) => s.workoutSessions);
  const startWorkoutSession = useStore((s) => s.startWorkoutSession);
  const toggleExerciseComplete = useStore((s) => s.toggleExerciseComplete);
  const finishWorkoutSession = useStore((s) => s.finishWorkoutSession);

  const todayName = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const scheduledToday = schedule[todayName];

  const [category, setCategory] = useState<WorkoutCategory>(
    scheduledToday && scheduledToday !== "Rest" ? scheduledToday : "Lower Body"
  );
  const [showSchedule, setShowSchedule] = useState(false);

  const categoryExercises = useMemo(
    () => exercises.filter((e) => e.category === category),
    [category]
  );

  const activeSession = workoutSessions.find(
    (s) => s.date === todayISO() && s.category === category
  );

  const completedCount = activeSession?.completedExerciseIds.length ?? 0;
  const totalCount = categoryExercises.length;
  const allDone = completedCount === totalCount && totalCount > 0;
  const finished = !!activeSession?.completedAt;

  const handleToggle = (exerciseId: string) => {
    let sessionId = activeSession?.id;
    if (!sessionId) {
      sessionId = startWorkoutSession(
        category,
        categoryExercises.map((e) => e.id)
      );
    }
    toggleExerciseComplete(sessionId, exerciseId);
  };

  const handleFinish = () => {
    if (activeSession) finishWorkoutSession(activeSession.id);
  };

  return (
    <div className="px-5 pt-14 pb-6 max-w-md mx-auto">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[26px] font-semibold tracking-tight">Workouts</h1>
          <p className="text-sm text-fg-dim mt-1.5 max-w-[220px]">
            {scheduledToday && scheduledToday !== "Rest"
              ? `${todayName}'s scheduled session: ${scheduledToday}`
              : `${todayName} is a rest day — train anyway if you feel ready.`}
          </p>
        </div>
        <button
          onClick={() => setShowSchedule(true)}
          className="tap rounded-full border border-border-strong text-xs font-medium px-3.5 py-2 shrink-0 mt-1"
        >
          Schedule
        </button>
      </div>

      <div className="flex gap-2 mt-6 mb-5 rounded-full border border-border p-1 bg-surface">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`tap flex-1 rounded-full py-2.5 text-sm font-medium transition-colors ${
              category === c ? "bg-indigo text-white" : "text-fg-dim"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {totalCount > 0 && (
        <div
          className={`animate-rise-in flex items-center justify-between rounded-2xl border px-4 py-3.5 mb-5 transition-colors ${
            finished ? "border-emerald/40 bg-emerald-soft" : "border-border bg-surface"
          }`}
        >
          <div>
            <div className={`text-sm font-medium ${finished ? "text-emerald" : "text-fg"}`}>
              {finished ? "Workout complete" : `${completedCount} of ${totalCount} exercises`}
            </div>
            <div className="text-xs text-fg-faint mt-0.5">
              {finished ? "Nice work — logged to today's streak" : "Tap the circle to mark an exercise done"}
            </div>
          </div>
          {!finished && (
            <button
              onClick={handleFinish}
              disabled={!allDone}
              className="tap rounded-full bg-indigo text-white text-sm font-semibold px-4 py-2.5 disabled:opacity-30 shrink-0"
            >
              Finish
            </button>
          )}
          {finished && (
            <div className="w-8 h-8 rounded-full bg-emerald flex items-center justify-center shrink-0 animate-success-pop">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 13l4 4L19 7" stroke="#0a0a0d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col gap-3">
        {categoryExercises.map((exercise) => (
          <ExerciseAccordion
            key={exercise.id}
            exercise={exercise}
            completed={activeSession?.completedExerciseIds.includes(exercise.id) ?? false}
            onToggleComplete={() => handleToggle(exercise.id)}
          />
        ))}
      </div>

      {showSchedule && <ScheduleModal onClose={() => setShowSchedule(false)} />}
    </div>
  );
}
