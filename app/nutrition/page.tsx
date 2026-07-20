"use client";

import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { todayISO } from "@/lib/calculations";
import MacroBar from "@/components/MacroBar";
import Ring, { ringColorForProgress } from "@/components/Ring";
import FoodPickerModal from "@/components/FoodPickerModal";

export default function NutritionPage() {
  const profile = useStore((s) => s.profile);
  const loggedFoods = useStore((s) => s.loggedFoods);
  const removeLoggedFood = useStore((s) => s.removeLoggedFood);
  const [showPicker, setShowPicker] = useState(false);

  const today = todayISO();
  const todaysFoods = useMemo(
    () =>
      loggedFoods
        .filter((f) => f.date === today)
        .sort((a, b) => b.loggedAt.localeCompare(a.loggedAt)),
    [loggedFoods, today]
  );

  const totals = todaysFoods.reduce(
    (acc, f) => ({
      calories: acc.calories + f.calories,
      protein: acc.protein + f.protein,
      carbs: acc.carbs + f.carbs,
      fat: acc.fat + f.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const calorieProgress = profile.calorieTarget ? totals.calories / profile.calorieTarget : 0;
  const calorieColor = ringColorForProgress(totals.calories, profile.calorieTarget, true);
  const proteinColor = ringColorForProgress(totals.protein, profile.proteinTarget, false);
  const carbsColor = ringColorForProgress(totals.carbs, profile.carbsTarget, false);
  const fatColor = ringColorForProgress(totals.fat, profile.fatTarget, false);

  return (
    <div className="px-5 pt-14 pb-6 max-w-md mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-[26px] font-semibold tracking-tight">Nutrition</h1>
        <Ring progress={Math.min(1, calorieProgress)} size={52} strokeWidth={4} color={calorieColor}>
          <span className="text-[10px] font-semibold tabular text-center leading-tight">
            {Math.round(totals.calories)}
          </span>
        </Ring>
      </div>

      <div className="rounded-2xl border border-border bg-surface p-5 mt-6 flex flex-col gap-4">
        <MacroBar label="Calories" consumed={totals.calories} goal={profile.calorieTarget} unit="" color={calorieColor === "crimson" ? "amber" : calorieColor} />
        <MacroBar label="Protein" consumed={totals.protein} goal={profile.proteinTarget} unit="g" color={proteinColor === "crimson" ? "indigo" : proteinColor} />
        <MacroBar label="Carbs" consumed={totals.carbs} goal={profile.carbsTarget} unit="g" color={carbsColor === "crimson" ? "indigo" : carbsColor} />
        <MacroBar label="Fat" consumed={totals.fat} goal={profile.fatTarget} unit="g" color={fatColor === "crimson" ? "indigo" : fatColor} />
      </div>

      <button
        onClick={() => setShowPicker(true)}
        className="tap w-full mt-4 rounded-full bg-indigo text-white py-3.5 text-sm font-semibold"
      >
        Log Food
      </button>

      <div className="mt-8">
        <span className="text-[11px] uppercase tracking-[0.12em] text-fg-faint">
          Today&apos;s log
        </span>
        {todaysFoods.length === 0 ? (
          <p className="text-sm text-fg-faint mt-3">Nothing logged yet today.</p>
        ) : (
          <div className="flex flex-col gap-2 mt-3">
            {todaysFoods.map((f) => (
              <div
                key={f.id}
                className="card-hover animate-rise-in flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3"
              >
                <div className="min-w-0">
                  <div className="text-[15px] font-medium truncate">{f.name}</div>
                  <div className="text-xs text-fg-faint mt-0.5">
                    {f.quantity}x {f.servingSize} · {Math.round(f.calories)} kcal · {f.protein}g protein
                  </div>
                </div>
                <button
                  onClick={() => removeLoggedFood(f.id)}
                  className="tap text-fg-faint text-lg px-2 shrink-0"
                  aria-label="Remove"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showPicker && <FoodPickerModal onClose={() => setShowPicker(false)} />}
    </div>
  );
}
