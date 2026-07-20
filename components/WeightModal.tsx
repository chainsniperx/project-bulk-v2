"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";

export default function WeightModal({ onClose }: { onClose: () => void }) {
  const weightKg = useStore((s) => s.profile.weightKg);
  const addWeightEntry = useStore((s) => s.addWeightEntry);
  const [value, setValue] = useState(weightKg);

  const save = () => {
    addWeightEntry(value);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md rounded-t-3xl border-t border-border bg-surface px-6 pt-6 pb-[calc(env(safe-area-inset-bottom)+28px)]">
        <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-border-strong" />
        <h2 className="text-lg font-semibold">Update weight</h2>
        <p className="text-sm text-fg-dim mt-1">Logs today&apos;s bodyweight to your progress trend.</p>

        <div className="flex items-center justify-between mt-8 mb-2">
          <button
            onClick={() => setValue((v) => Math.max(30, +(v - 0.1).toFixed(1)))}
            className="w-11 h-11 rounded-full border border-border-strong text-xl"
          >
            −
          </button>
          <div className="text-4xl font-semibold tabular tracking-tight">
            {value.toFixed(1)}
            <span className="text-base text-fg-faint ml-1.5">kg</span>
          </div>
          <button
            onClick={() => setValue((v) => +(v + 0.1).toFixed(1))}
            className="w-11 h-11 rounded-full border border-border-strong text-xl"
          >
            +
          </button>
        </div>

        <input
          type="range"
          min={30}
          max={150}
          step={0.1}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="w-full h-1.5 rounded-full bg-border accent-white mt-6"
        />

        <div className="flex gap-3 mt-8">
          <button
            onClick={onClose}
            className="tap flex-1 rounded-full border border-border-strong py-3.5 text-sm font-medium text-fg-dim"
          >
            Cancel
          </button>
          <button
            onClick={save}
            className="tap flex-1 rounded-full bg-indigo text-white py-3.5 text-sm font-semibold"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
