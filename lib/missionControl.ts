import {
  Profile,
  Schedule,
  WorkoutSession,
  LoggedFood,
  WeightEntry,
} from "@/lib/types";
import { todayISO } from "@/lib/calculations";

export interface MissionTask {
  id: string;
  label: string;
  done: boolean;
}

export interface FocusArea {
  headline: string;
  priority: string;
  recommendedFoods: string[];
}

export interface WeeklyObjective {
  label: string;
  current: number;
  target: number;
  unit: string;
}

export interface ProgressSummary {
  workoutConsistency: number;
  proteinCompliance: number;
  calorieCompliance: number;
  currentWeight: number;
  targetWeight: number;
}

function lastNDates(n: number): string[] {
  const dates: string[] = [];
  const today = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
}

function dayNameFor(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", { weekday: "long" });
}

export function getTodaysMission(
  profile: Profile,
  schedule: Schedule,
  workoutSessions: WorkoutSession[],
  loggedFoods: LoggedFood[],
  weightEntries: WeightEntry[]
): MissionTask[] {
  const today = todayISO();
  const todayName = dayNameFor(today);
  const scheduledCategory = schedule[todayName];

  const todaysFoods = loggedFoods.filter((f) => f.date === today);
  const caloriesToday = todaysFoods.reduce((s, f) => s + f.calories, 0);
  const proteinToday = todaysFoods.reduce((s, f) => s + f.protein, 0);

  const tasks: MissionTask[] = [
    {
      id: "calories",
      label: `Eat ${profile.calorieTarget} Calories`,
      done: caloriesToday >= profile.calorieTarget,
    },
  ];

  if (scheduledCategory && scheduledCategory !== "Rest") {
    tasks.push({
      id: "workout",
      label: `Complete ${scheduledCategory} Workout`,
      done: workoutSessions.some(
        (s) => s.date === today && s.category === scheduledCategory && s.completedAt
      ),
    });
  }

  tasks.push({
    id: "protein",
    label: `Reach ${profile.proteinTarget}g Protein`,
    done: proteinToday >= profile.proteinTarget,
  });

  tasks.push({
    id: "log-food",
    label: "Log Today's Food",
    done: todaysFoods.length > 0,
  });

  tasks.push({
    id: "update-weight",
    label: "Update Weight",
    done: weightEntries.some((w) => w.date === today),
  });

  return tasks;
}

export function getFocusArea(
  profile: Profile,
  weightEntries: WeightEntry[],
  loggedFoods: LoggedFood[]
): FocusArea {
  const weightGap = profile.targetWeightKg - profile.weightKg;
  const last7 = lastNDates(7);
  const weekFoods = loggedFoods.filter((f) => last7.includes(f.date));
  const daysWithLogs = new Set(weekFoods.map((f) => f.date)).size || 1;
  const avgProtein = weekFoods.reduce((s, f) => s + f.protein, 0) / daysWithLogs;
  const avgCalories = weekFoods.reduce((s, f) => s + f.calories, 0) / daysWithLogs;

  const proteinRatio = profile.proteinTarget > 0 ? avgProtein / profile.proteinTarget : 1;
  const calorieRatio = profile.calorieTarget > 0 ? avgCalories / profile.calorieTarget : 1;

  if (weekFoods.length > 0 && proteinRatio < 0.85) {
    return {
      headline: `Protein intake has averaged ${Math.round(avgProtein)}g this week.`,
      priority: `Target: ${profile.proteinTarget}g`,
      recommendedFoods: ["Soya Chunks", "Eggs", "Chicken Breast", "Milk"],
    };
  }

  if (Math.abs(weightGap) >= 0.3) {
    const movingToward = weightGap > 0;
    return {
      headline: `You are currently ${Math.abs(weightGap).toFixed(1)}kg ${
        movingToward ? "away from" : "past"
      } your target weight.`,
      priority: movingToward
        ? "Increase calorie intake by approximately 400 kcal daily."
        : "Hold calorie intake steady and monitor your weekly trend.",
      recommendedFoods: movingToward
        ? ["Eggs", "Oats", "Banana", "Peanut Butter"]
        : ["Chicken Breast", "Mixed Vegetables", "Greek Yogurt"],
    };
  }

  if (weekFoods.length > 0 && calorieRatio < 0.9) {
    return {
      headline: `Calorie intake has averaged ${Math.round(avgCalories)} kcal this week.`,
      priority: `Target: ${profile.calorieTarget} kcal`,
      recommendedFoods: ["Rice", "Peanut Butter", "Milk", "Banana"],
    };
  }

  return {
    headline: "You're on track with your current targets.",
    priority: "Maintain consistency across training and nutrition this week.",
    recommendedFoods: ["Eggs", "Chicken Breast", "Rice", "Dal"],
  };
}

export function getWeeklyObjectives(
  profile: Profile,
  schedule: Schedule,
  workoutSessions: WorkoutSession[],
  loggedFoods: LoggedFood[],
  weightEntries: WeightEntry[]
): WeeklyObjective[] {
  const last7 = lastNDates(7);

  const scheduledLower = last7.filter((d) => schedule[dayNameFor(d)] === "Lower Body").length;
  const scheduledUpper = last7.filter((d) => schedule[dayNameFor(d)] === "Upper Body").length;

  const completedLower = workoutSessions.filter(
    (s) => last7.includes(s.date) && s.category === "Lower Body" && s.completedAt
  ).length;
  const completedUpper = workoutSessions.filter(
    (s) => last7.includes(s.date) && s.category === "Upper Body" && s.completedAt
  ).length;

  const weekFoods = loggedFoods.filter((f) => last7.includes(f.date));
  const daysWithLogs = new Set(weekFoods.map((f) => f.date));
  const avgProtein =
    daysWithLogs.size > 0
      ? weekFoods.reduce((s, f) => s + f.protein, 0) / daysWithLogs.size
      : 0;

  const calorieHitDays = last7.filter((d) => {
    const dayTotal = loggedFoods
      .filter((f) => f.date === d)
      .reduce((s, f) => s + f.calories, 0);
    return dayTotal >= profile.calorieTarget;
  }).length;

  const weekWeights = weightEntries
    .filter((w) => last7.includes(w.date))
    .sort((a, b) => a.date.localeCompare(b.date));
  const weightChangeThisWeek =
    weekWeights.length >= 2
      ? weekWeights[weekWeights.length - 1].weightKg - weekWeights[0].weightKg
      : 0;

  return [
    {
      label: "Gain weight this week",
      current: Math.max(0, +weightChangeThisWeek.toFixed(2)),
      target: 0.4,
      unit: "kg",
    },
    {
      label: "Complete Lower Body workouts",
      current: completedLower,
      target: Math.max(scheduledLower, completedLower),
      unit: "sessions",
    },
    {
      label: "Complete Upper Body workouts",
      current: completedUpper,
      target: Math.max(scheduledUpper, completedUpper),
      unit: "sessions",
    },
    {
      label: "Average protein intake",
      current: Math.round(avgProtein),
      target: profile.proteinTarget,
      unit: "g",
    },
    {
      label: "Hit calorie target",
      current: calorieHitDays,
      target: 6,
      unit: "days",
    },
  ];
}

export function getProgressSummary(
  profile: Profile,
  schedule: Schedule,
  workoutSessions: WorkoutSession[],
  loggedFoods: LoggedFood[]
): ProgressSummary {
  const last7 = lastNDates(7);

  const scheduledDays = last7.filter((d) => {
    const cat = schedule[dayNameFor(d)];
    return cat && cat !== "Rest";
  });
  const completedDays = scheduledDays.filter((d) => {
    const cat = schedule[dayNameFor(d)];
    return workoutSessions.some(
      (s) => s.date === d && s.category === cat && s.completedAt
    );
  });
  const workoutConsistency =
    scheduledDays.length > 0
      ? Math.round((completedDays.length / scheduledDays.length) * 100)
      : 0;

  const daysWithLogs = last7.filter((d) => loggedFoods.some((f) => f.date === d));
  const proteinHitDays = daysWithLogs.filter((d) => {
    const total = loggedFoods
      .filter((f) => f.date === d)
      .reduce((s, f) => s + f.protein, 0);
    return total >= profile.proteinTarget;
  });
  const calorieHitDays = daysWithLogs.filter((d) => {
    const total = loggedFoods
      .filter((f) => f.date === d)
      .reduce((s, f) => s + f.calories, 0);
    return total >= profile.calorieTarget;
  });

  const proteinCompliance =
    daysWithLogs.length > 0
      ? Math.round((proteinHitDays.length / daysWithLogs.length) * 100)
      : 0;
  const calorieCompliance =
    daysWithLogs.length > 0
      ? Math.round((calorieHitDays.length / daysWithLogs.length) * 100)
      : 0;

  return {
    workoutConsistency,
    proteinCompliance,
    calorieCompliance,
    currentWeight: profile.weightKg,
    targetWeight: profile.targetWeightKg,
  };
}
