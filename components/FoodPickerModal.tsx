"use client";

import { useMemo, useState } from "react";
import { searchFoods } from "@/lib/data/foods";
import { FoodItem } from "@/lib/types";
import { useStore } from "@/lib/store";

export default function FoodPickerModal({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<FoodItem | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [customMode, setCustomMode] = useState(false);
  const addLoggedFood = useStore((s) => s.addLoggedFood);

  const results = useMemo(() => searchFoods(query), [query]);

  const multiplier = quantity;
  const preview = selected
    ? {
        calories: Math.round(selected.calories * multiplier),
        protein: +(selected.protein * multiplier).toFixed(1),
        carbs: +(selected.carbs * multiplier).toFixed(1),
        fat: +(selected.fat * multiplier).toFixed(1),
      }
    : null;

  const save = () => {
    if (!selected || !preview) return;
    addLoggedFood({
      foodId: selected.id,
      name: selected.name,
      quantity,
      servingSize: selected.servingSize,
      calories: preview.calories,
      protein: preview.protein,
      carbs: preview.carbs,
      fat: preview.fat,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md max-h-[88vh] flex flex-col rounded-t-3xl border-t border-border bg-surface">
        <div className="mx-auto mt-3 mb-1 h-1 w-10 rounded-full bg-border-strong shrink-0" />

        {!selected ? (
          <>
            <div className="px-5 pt-3 pb-3 shrink-0">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Log food</h2>
                <button onClick={onClose} className="text-sm text-fg-dim">
                  Cancel
                </button>
              </div>
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search food..."
                className="w-full mt-4 bg-surface-2 border border-border rounded-xl px-4 py-3 text-[15px] outline-none focus:border-fg-faint placeholder:text-fg-faint"
              />
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-8">
              {results.length === 0 && (
                <p className="text-sm text-fg-faint text-center mt-10">No foods match &quot;{query}&quot;</p>
              )}
              <div className="flex flex-col gap-2">
                {results.map((food) => (
                  <button
                    key={food.id}
                    onClick={() => {
                      setSelected(food);
                      setQuantity(1);
                      setCustomMode(false);
                    }}
                    className="flex items-center justify-between rounded-xl border border-border bg-surface-2 px-4 py-3 text-left"
                  >
                    <div>
                      <div className="text-[15px] font-medium">{food.name}</div>
                      <div className="text-xs text-fg-faint mt-0.5">{food.servingSize}</div>
                    </div>
                    <div className="text-sm text-fg-dim tabular shrink-0">{food.calories} kcal</div>
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+28px)]">
            <div className="flex items-center justify-between">
              <button onClick={() => setSelected(null)} className="text-sm text-fg-dim">
                Back
              </button>
              <button onClick={onClose} className="text-sm text-fg-dim">
                Cancel
              </button>
            </div>

            <h2 className="text-xl font-semibold mt-3">{selected.name}</h2>
            <p className="text-sm text-fg-faint mt-0.5">{selected.servingSize} per serving</p>

            <div className="mt-6">
              <span className="text-[11px] uppercase tracking-[0.1em] text-fg-faint">Quantity</span>
              <div className="flex gap-2 mt-2.5">
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    onClick={() => {
                      setQuantity(n);
                      setCustomMode(false);
                    }}
                    className={`flex-1 rounded-xl border py-2.5 text-sm font-medium ${
                      !customMode && quantity === n
                        ? "border-indigo bg-surface-2"
                        : "border-border text-fg-dim"
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  onClick={() => setCustomMode(true)}
                  className={`flex-1 rounded-xl border py-2.5 text-sm font-medium ${
                    customMode ? "border-indigo bg-surface-2" : "border-border text-fg-dim"
                  }`}
                >
                  Custom
                </button>
              </div>
              {customMode && (
                <input
                  type="number"
                  min={0.25}
                  step={0.25}
                  autoFocus
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(0.25, Number(e.target.value)))}
                  className="w-full mt-3 bg-surface-2 border border-border rounded-xl px-4 py-3 text-[15px] outline-none focus:border-fg-faint"
                />
              )}
            </div>

            {preview && (
              <div className="grid grid-cols-4 gap-2 mt-6">
                <MacroPreview label="Cal" value={`${preview.calories}`} />
                <MacroPreview label="Prot" value={`${preview.protein}g`} />
                <MacroPreview label="Carb" value={`${preview.carbs}g`} />
                <MacroPreview label="Fat" value={`${preview.fat}g`} />
              </div>
            )}

            <button
              onClick={save}
              className="tap w-full mt-8 rounded-full bg-indigo text-white py-3.5 text-sm font-semibold"
            >
              Add to daily intake
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function MacroPreview({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface-2 border border-border py-2.5 text-center">
      <div className="text-sm font-semibold tabular">{value}</div>
      <div className="text-[10px] uppercase tracking-wide text-fg-faint mt-0.5">{label}</div>
    </div>
  );
}
