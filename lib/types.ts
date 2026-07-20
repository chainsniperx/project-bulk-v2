export type Gender = "male" | "female" | "other";
export type Goal = "gain-muscle" | "gain-weight" | "maintain-weight";
export type Difficulty = "Beginner" | "Intermediate" | "Advanced";
export type WorkoutCategory = "Lower Body" | "Upper Body";
export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface Profile {
  onboarded: boolean;
  name: string;
  age: number;
  heightCm: number;
  weightKg: number;
  targetWeightKg: number;
  gender: Gender;
  goal: Goal;
  calorieTarget: number;
  proteinTarget: number;
  carbsTarget: number;
  fatTarget: number;
  startDate: string; // ISO date, used for "current phase"
}

export interface Exercise {
  id: string;
  name: string;
  category: WorkoutCategory;
  difficulty: Difficulty;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  instructions: string[];
  commonMistakes: string[];
  sets: number;
  reps: string; // range string e.g. "15-25" or "AMRAP" or "Max Hold"
  restSeconds: number;
  progressionTips: string[];
  isHold?: boolean; // time-based rather than rep-based
}

export interface FoodItem {
  id: string;
  name: string;
  servingSize: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface LoggedFood {
  id: string;
  foodId: string;
  name: string;
  quantity: number;
  servingSize: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  loggedAt: string; // ISO datetime
  date: string; // YYYY-MM-DD
}

export interface WeightEntry {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
}

export interface MeasurementEntry {
  id: string;
  date: string; // YYYY-MM-DD
  chestCm?: number;
  armCm?: number;
  waistCm?: number;
  thighCm?: number;
}

export interface SetLog {
  setNumber: number;
  reps: string;
  completed: boolean;
}

export interface WorkoutSession {
  id: string;
  date: string; // YYYY-MM-DD
  category: WorkoutCategory;
  exerciseIds: string[];
  completedExerciseIds: string[];
  completedAt: string | null; // ISO datetime, null if in progress
}

export interface Schedule {
  [key: string]: WorkoutCategory | "Rest";
}
