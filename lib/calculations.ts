import { Gender, Goal, WorkoutSession } from "@/lib/types";

// Mifflin-St Jeor BMR, then a moderate activity multiplier plus a
// goal-based surplus. Skinny/ectomorph users training at home are
// assumed lightly-to-moderately active by default.
export function calculateTargets(params: {
  age: number;
  heightCm: number;
  weightKg: number;
  gender: Gender;
  goal: Goal;
}) {
  const { age, heightCm, weightKg, gender, goal } = params;

  const bmr =
    gender === "male"
      ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
      : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;

  const tdee = bmr * 1.45; // light activity + home training

  let calorieTarget = tdee;
  if (goal === "gain-muscle") calorieTarget = tdee + 350;
  if (goal === "gain-weight") calorieTarget = tdee + 550;
  if (goal === "maintain-weight") calorieTarget = tdee;

  // Protein: 1.8g/kg is the sweet spot inside the 1.6-2.2g/kg range
  // for natural, skinny lifters trying to gain muscle.
  const proteinTarget = Math.round(weightKg * 1.8);
  const fatTarget = Math.round((calorieTarget * 0.25) / 9);
  const remainingCalories = calorieTarget - proteinTarget * 4 - fatTarget * 9;
  const carbsTarget = Math.round(Math.max(remainingCalories, 0) / 4);

  return {
    calorieTarget: Math.round(calorieTarget),
    proteinTarget,
    carbsTarget,
    fatTarget,
  };
}

export function daysSince(dateISO: string): number {
  const start = new Date(dateISO);
  const now = new Date();
  const diff = now.getTime() - start.getTime();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

export function currentPhase(startDate: string): string {
  const days = daysSince(startDate);
  const week = Math.floor(days / 7) + 1;
  if (week <= 4) return `Foundation - Week ${week}`;
  if (week <= 8) return `Growth - Week ${week - 4}`;
  if (week <= 12) return `Intensification - Week ${week - 8}`;
  return `Progression - Week ${week - 12}`;
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function calculateStreak(sessions: WorkoutSession[]): number {
  const completedDates = new Set(
    sessions.filter((s) => s.completedAt).map((s) => s.date)
  );
  if (completedDates.size === 0) return 0;

  let streak = 0;
  const cursor = new Date();

  // If today has no completed workout yet, streak counting still
  // starts checking from yesterday backward so an in-progress day
  // doesn't zero the streak prematurely.
  if (!completedDates.has(cursor.toISOString().slice(0, 10))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (completedDates.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export function formatDate(dateISO: string): string {
  const d = new Date(dateISO);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function weekdayName(date: Date): string {
  return date.toLocaleDateString("en-US", { weekday: "long" });
}

export function computeWeightProgress(
  weightEntries: { date: string; weightKg: number }[],
  targetWeightKg: number
): { progress: number; trendDown: boolean } {
  if (weightEntries.length === 0) return { progress: 0, trendDown: false };

  const sorted = [...weightEntries].sort((a, b) => a.date.localeCompare(b.date));
  const start = sorted[0].weightKg;
  const current = sorted[sorted.length - 1].weightKg;
  const previous = sorted.length > 1 ? sorted[sorted.length - 2].weightKg : current;

  const span = targetWeightKg - start;
  const progress = span === 0 ? 1 : Math.min(1, Math.max(0, (current - start) / span));
  const trendDown = current < previous;

  return { progress, trendDown };
}
