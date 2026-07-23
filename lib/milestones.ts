import { LoggedFood, WeightEntry, WorkoutSession } from "@/lib/types";

export interface Milestone {
  id: string;
  label: string;
  description: string;
  unlocked: boolean;
}

export function getMilestones(params: {
  workoutSessions: WorkoutSession[];
  weightEntries: WeightEntry[];
  loggedFoods: LoggedFood[];
  streak: number;
  weightProgress: number; // 0-1+
}): Milestone[] {
  const { workoutSessions, weightEntries, loggedFoods, streak, weightProgress } = params;

  const completedWorkouts = workoutSessions.filter((s) => s.completedAt).length;
  const distinctFoodLogDays = new Set(loggedFoods.map((f) => f.date)).size;

  return [
    {
      id: "first-workout",
      label: "First Workout",
      description: "Completed your first training session",
      unlocked: completedWorkouts >= 1,
    },
    {
      id: "first-log",
      label: "First Log",
      description: "Logged a meal for the first time",
      unlocked: loggedFoods.length >= 1,
    },
    {
      id: "streak-3",
      label: "3-Day Streak",
      description: "Trained three days in a row",
      unlocked: streak >= 3,
    },
    {
      id: "streak-7",
      label: "7-Day Streak",
      description: "A full week of consistent training",
      unlocked: streak >= 7,
    },
    {
      id: "streak-30",
      label: "30-Day Streak",
      description: "A full month without missing a session",
      unlocked: streak >= 30,
    },
    {
      id: "workouts-10",
      label: "10 Workouts",
      description: "Ten completed training sessions",
      unlocked: completedWorkouts >= 10,
    },
    {
      id: "workouts-25",
      label: "25 Workouts",
      description: "Twenty-five completed training sessions",
      unlocked: completedWorkouts >= 25,
    },
    {
      id: "workouts-50",
      label: "50 Workouts",
      description: "Fifty completed training sessions",
      unlocked: completedWorkouts >= 50,
    },
    {
      id: "nutrition-7",
      label: "7 Days Logged",
      description: "Logged food on seven different days",
      unlocked: distinctFoodLogDays >= 7,
    },
    {
      id: "weigh-in-streak",
      label: "Tracking Weight",
      description: "Logged at least five weigh-ins",
      unlocked: weightEntries.length >= 5,
    },
    {
      id: "halfway",
      label: "Halfway There",
      description: "Reached 50% of your weight goal",
      unlocked: weightProgress >= 0.5,
    },
    {
      id: "target-reached",
      label: "Target Reached",
      description: "Hit your target weight",
      unlocked: weightProgress >= 1,
    },
  ];
}
