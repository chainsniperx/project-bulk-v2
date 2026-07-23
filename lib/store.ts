import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  Profile,
  LoggedFood,
  WeightEntry,
  MeasurementEntry,
  WorkoutSession,
  Schedule,
  WorkoutCategory,
} from "@/lib/types";
import { todayISO } from "@/lib/calculations";

const defaultSchedule: Schedule = {
  Monday: "Lower Body",
  Tuesday: "Upper Body",
  Wednesday: "Lower Body",
  Thursday: "Upper Body",
  Friday: "Lower Body",
  Saturday: "Upper Body",
  Sunday: "Rest",
};

const defaultProfile: Profile = {
  onboarded: false,
  name: "",
  age: 22,
  heightCm: 175,
  weightKg: 60,
  targetWeightKg: 70,
  gender: "male",
  goal: "gain-muscle",
  calorieTarget: 2800,
  proteinTarget: 120,
  carbsTarget: 350,
  fatTarget: 70,
  startDate: todayISO(),
};

interface AppState {
  profile: Profile;
  schedule: Schedule;
  loggedFoods: LoggedFood[];
  weightEntries: WeightEntry[];
  measurementEntries: MeasurementEntry[];
  workoutSessions: WorkoutSession[];
  celebratedStreakMilestones: number[];

  setProfile: (p: Partial<Profile>) => void;
  completeOnboarding: (p: Omit<Profile, "onboarded" | "startDate">) => void;
  updateSchedule: (day: string, category: WorkoutCategory | "Rest") => void;

  addLoggedFood: (food: Omit<LoggedFood, "id" | "loggedAt" | "date">) => void;
  removeLoggedFood: (id: string) => void;

  addWeightEntry: (weightKg: number, date?: string) => void;
  addMeasurementEntry: (m: Omit<MeasurementEntry, "id">) => void;

  startWorkoutSession: (category: WorkoutCategory, exerciseIds: string[]) => string;
  toggleExerciseComplete: (sessionId: string, exerciseId: string) => void;
  finishWorkoutSession: (sessionId: string) => void;
  getTodaySession: () => WorkoutSession | undefined;
  markStreakMilestoneCelebrated: (n: number) => void;

  resetAllData: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      profile: defaultProfile,
      schedule: defaultSchedule,
      loggedFoods: [],
      weightEntries: [],
      measurementEntries: [],
      workoutSessions: [],
      celebratedStreakMilestones: [],

      setProfile: (p) => set((state) => ({ profile: { ...state.profile, ...p } })),

      completeOnboarding: (p) =>
        set(() => ({
          profile: {
            ...p,
            onboarded: true,
            startDate: todayISO(),
          },
          weightEntries: [
            {
              id: crypto.randomUUID(),
              date: todayISO(),
              weightKg: p.weightKg,
            },
          ],
        })),

      updateSchedule: (day, category) =>
        set((state) => ({ schedule: { ...state.schedule, [day]: category } })),

      addLoggedFood: (food) =>
        set((state) => ({
          loggedFoods: [
            ...state.loggedFoods,
            {
              ...food,
              id: crypto.randomUUID(),
              loggedAt: new Date().toISOString(),
              date: todayISO(),
            },
          ],
        })),

      removeLoggedFood: (id) =>
        set((state) => ({
          loggedFoods: state.loggedFoods.filter((f) => f.id !== id),
        })),

      addWeightEntry: (weightKg, date) =>
        set((state) => ({
          weightEntries: [
            ...state.weightEntries.filter((w) => w.date !== (date ?? todayISO())),
            { id: crypto.randomUUID(), date: date ?? todayISO(), weightKg },
          ].sort((a, b) => a.date.localeCompare(b.date)),
          profile: { ...state.profile, weightKg },
        })),

      addMeasurementEntry: (m) =>
        set((state) => ({
          measurementEntries: [
            ...state.measurementEntries,
            { ...m, id: crypto.randomUUID() },
          ].sort((a, b) => a.date.localeCompare(b.date)),
        })),

      startWorkoutSession: (category, exerciseIds) => {
        const existing = get().workoutSessions.find(
          (s) => s.date === todayISO() && s.category === category
        );
        if (existing) return existing.id;

        const id = crypto.randomUUID();
        set((state) => ({
          workoutSessions: [
            ...state.workoutSessions,
            {
              id,
              date: todayISO(),
              category,
              exerciseIds,
              completedExerciseIds: [],
              completedAt: null,
            },
          ],
        }));
        return id;
      },

      toggleExerciseComplete: (sessionId, exerciseId) =>
        set((state) => ({
          workoutSessions: state.workoutSessions.map((s) => {
            if (s.id !== sessionId) return s;
            const has = s.completedExerciseIds.includes(exerciseId);
            return {
              ...s,
              completedExerciseIds: has
                ? s.completedExerciseIds.filter((id) => id !== exerciseId)
                : [...s.completedExerciseIds, exerciseId],
            };
          }),
        })),

      finishWorkoutSession: (sessionId) =>
        set((state) => ({
          workoutSessions: state.workoutSessions.map((s) =>
            s.id === sessionId
              ? { ...s, completedAt: new Date().toISOString() }
              : s
          ),
        })),

      getTodaySession: () =>
        get().workoutSessions.find((s) => s.date === todayISO()),

      markStreakMilestoneCelebrated: (n) =>
        set((state) => ({
          celebratedStreakMilestones: state.celebratedStreakMilestones.includes(n)
            ? state.celebratedStreakMilestones
            : [...state.celebratedStreakMilestones, n],
        })),

      resetAllData: () =>
        set(() => ({
          profile: defaultProfile,
          schedule: defaultSchedule,
          loggedFoods: [],
          weightEntries: [],
          measurementEntries: [],
          workoutSessions: [],
          celebratedStreakMilestones: [],
        })),
    }),
    {
      name: "project-bulk-storage",
    }
  )
);
