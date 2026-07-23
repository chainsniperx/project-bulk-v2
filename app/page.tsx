"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import {
  calculateStreak,
  currentPhase,
  todayISO,
  computeWeightProgress,
} from "@/lib/calculations";
import Ring, { ringColorForProgress } from "@/components/Ring";
import StatCard from "@/components/StatCard";
import WeightModal from "@/components/WeightModal";
import StreakCelebration from "@/components/StreakCelebration";

const DAY_ORDER = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function findNextWorkout(
  schedule: Record<string, string>,
  workoutSessions: { date: string; category: string; completedAt: string | null }[]
) {
  const now = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const dayName = DAY_ORDER[d.getDay()];
    const cat = schedule[dayName];
    if (cat && cat !== "Rest") {
      const dateStr = d.toISOString().slice(0, 10);
      const done = workoutSessions.some(
        (s) => s.date === dateStr && s.category === cat && s.completedAt
      );
      if (!done) {
        return { dayName, category: cat, isToday: i === 0 };
      }
    }
  }
  return null;
}

export default function DashboardPage() {
  const profile = useStore((s) => s.profile);
  const schedule = useStore((s) => s.schedule);
  const loggedFoods = useStore((s) => s.loggedFoods);
  const workoutSessions = useStore((s) => s.workoutSessions);
  const weightEntries = useStore((s) => s.weightEntries);
  const [showWeightModal, setShowWeightModal] = useState(false);

  const today = todayISO();

  const todaysFoods = useMemo(
    () => loggedFoods.filter((f) => f.date === today),
    [loggedFoods, today]
  );
  const caloriesToday = todaysFoods.reduce((sum, f) => sum + f.calories, 0);
  const proteinToday = todaysFoods.reduce((sum, f) => sum + f.protein, 0);

  const streak = useMemo(() => calculateStreak(workoutSessions), [workoutSessions]);
  const streakBroken = streak === 0 && workoutSessions.some((s) => s.completedAt);
  const phase = currentPhase(profile.startDate);

  const nextWorkout = useMemo(
    () => findNextWorkout(schedule, workoutSessions),
    [schedule, workoutSessions]
  );

  const { progress: weightProgress, trendDown } = useMemo(
    () => computeWeightProgress(weightEntries, profile.targetWeightKg),
    [weightEntries, profile.targetWeightKg]
  );
  const isGainGoal = profile.goal === "gain-muscle" || profile.goal === "gain-weight";
  const weightRegression = trendDown && isGainGoal && weightProgress < 1;

  const calorieColor = ringColorForProgress(caloriesToday, profile.calorieTarget, true);
  const proteinColor = ringColorForProgress(proteinToday, profile.proteinTarget, false);
  const weightColor = weightProgress >= 1 ? "emerald" : weightRegression ? "crimson" : "indigo";

  return (
    <div className="px-5 pt-14 pb-6 max-w-md mx-auto">
      <div className="flex items-center justify-between mb-7">
        <div>
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-faint">
            {phase}
          </span>
          <h1 className="text-[26px] font-semibold tracking-tight mt-1">
            {greeting()}, {profile.name.split(" ")[0]}
          </h1>
        </div>
        <div
          className={`tap flex items-center gap-1.5 rounded-full border px-3 py-1.5 shrink-0 ${
            streakBroken
              ? "border-crimson/40 bg-crimson-soft text-crimson"
              : "border-indigo/40 bg-indigo-soft text-indigo"
          }`}
        >
          <span className="text-sm font-semibold tabular">{streak}</span>
          <span className="text-[11px] font-medium">{streakBroken ? "broken" : "streak"}</span>
        </div>
      </div>

      {/* Ring row */}
      <div className="grid grid-cols-3 gap-2.5 mb-5">
        <RingStat
          label="Calories"
          value={`${Math.round(caloriesToday)}`}
          target={`${profile.calorieTarget} kcal`}
          progress={profile.calorieTarget ? caloriesToday / profile.calorieTarget : 0}
          color={calorieColor}
        />
        <RingStat
          label="Protein"
          value={`${Math.round(proteinToday)}g`}
          target={`${profile.proteinTarget}g`}
          progress={profile.proteinTarget ? proteinToday / profile.proteinTarget : 0}
          color={proteinColor}
        />
        <RingStat
          label="Weight"
          value={`${profile.weightKg}kg`}
          target={`${profile.targetWeightKg}kg`}
          progress={weightProgress}
          color={weightColor}
        />
      </div>

      {weightRegression && (
        <p className="text-xs text-crimson font-medium mb-5 -mt-2 px-1">
          Weight trending down during a gain phase — consider adding 200-300 kcal/day.
        </p>
      )}

      <StreakCelebration streak={streak} />

      {/* Next workout */}
      <div className="card-hover rounded-2xl border border-border bg-surface p-5 mb-4 animate-rise-in">
        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-fg-faint">
          {nextWorkout?.isToday ? "Today" : nextWorkout ? nextWorkout.dayName : "This week"}
        </span>
        <div className="flex items-center justify-between mt-2">
          <div>
            <h2 className="text-xl font-semibold">
              {nextWorkout ? nextWorkout.category : "Rest & recover"}
            </h2>
            <p className="text-sm text-fg-dim mt-1">
              {nextWorkout ? "Scheduled workout" : "No workouts left this week"}
            </p>
          </div>
          <Link
            href="/workouts"
            className="tap rounded-full bg-indigo text-white text-sm font-semibold px-5 py-2.5 shrink-0"
          >
            Start
          </Link>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-2.5 mb-6">
        <QuickAction href="/workouts" label="Start Workout" />
        <QuickAction href="/nutrition" label="Log Food" />
        <QuickAction label="Update Weight" onClick={() => setShowWeightModal(true)} />
      </div>

      {/* Stat grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="Workout Streak"
          value={`${streak}`}
          sub={streakBroken ? "streak broken" : streak === 1 ? "day" : "days"}
          accent={streakBroken ? "crimson" : "indigo"}
        />
        <StatCard label="Current Phase" value={phase.split(" - ")[0]} sub={phase.split(" - ")[1]} />
      </div>

      {showWeightModal && <WeightModal onClose={() => setShowWeightModal(false)} />}
    </div>
  );
}

function RingStat({
  label,
  value,
  target,
  progress,
  color,
}: {
  label: string;
  value: string;
  target: string;
  progress: number;
  color: "indigo" | "emerald" | "amber" | "crimson";
}) {
  const pct = Math.min(999, Math.round(progress * 100));
  return (
    <div className="card-hover flex flex-col items-center gap-2 rounded-2xl border border-border bg-surface px-2 py-4">
      <Ring progress={progress} size={64} strokeWidth={5} color={color}>
        <span className="text-[13px] font-semibold tabular">{pct}%</span>
      </Ring>
      <div className="text-center">
        <div className="text-[11px] font-medium uppercase tracking-[0.08em] text-fg-faint">{label}</div>
        <div className="text-[11px] text-fg-dim tabular mt-0.5">{value} / {target}</div>
      </div>
    </div>
  );
}

function QuickAction({
  href,
  label,
  onClick,
}: {
  href?: string;
  label: string;
  onClick?: () => void;
}) {
  const content = (
    <div className="card-hover flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface py-4 text-center h-full">
      <span className="text-[11px] font-medium leading-tight text-fg">{label}</span>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="tap block">
        {content}
      </Link>
    );
  }
  return (
    <button onClick={onClick} className="tap block w-full">
      {content}
    </button>
  );
}

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}
