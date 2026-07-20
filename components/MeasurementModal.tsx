"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { todayISO } from "@/lib/calculations";

export default function MeasurementModal({ onClose }: { onClose: () => void }) {
  const addMeasurementEntry = useStore((s) => s.addMeasurementEntry);
  const [chest, setChest] = useState("");
  const [arm, setArm] = useState("");
  const [waist, setWaist] = useState("");
  const [thigh, setThigh] = useState("");

  const save = () => {
    addMeasurementEntry({
      date: todayISO(),
      chestCm: chest ? Number(chest) : undefined,
      armCm: arm ? Number(arm) : undefined,
      waistCm: waist ? Number(waist) : undefined,
      thighCm: thigh ? Number(thigh) : undefined,
    });
    onClose();
  };

  const hasAny = chest || arm || waist || thigh;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md rounded-t-3xl border-t border-border bg-surface px-6 pt-6 pb-[calc(env(safe-area-inset-bottom)+28px)]">
        <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-border-strong" />
        <h2 className="text-lg font-semibold">Log measurements</h2>
        <p className="text-sm text-fg-dim mt-1">Leave any field blank to skip it today.</p>

        <div className="flex flex-col gap-4 mt-6">
          <MeasureField label="Chest" value={chest} onChange={setChest} />
          <MeasureField label="Arm" value={arm} onChange={setArm} />
          <MeasureField label="Waist" value={waist} onChange={setWaist} />
          <MeasureField label="Thigh" value={thigh} onChange={setThigh} />
        </div>

        <div className="flex gap-3 mt-8">
          <button
            onClick={onClose}
            className="tap flex-1 rounded-full border border-border-strong py-3.5 text-sm font-medium text-fg-dim"
          >
            Cancel
          </button>
          <button
            onClick={save}
            disabled={!hasAny}
            className="tap flex-1 rounded-full bg-indigo text-white py-3.5 text-sm font-semibold disabled:opacity-30"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

function MeasureField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-fg-dim">{label}</span>
      <div className="flex items-center gap-1.5">
        <input
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="—"
          className="w-20 bg-surface-2 border border-border rounded-lg px-3 py-2 text-right text-[15px] tabular outline-none focus:border-fg-faint placeholder:text-fg-faint"
        />
        <span className="text-xs text-fg-faint w-6">cm</span>
      </div>
    </div>
  );
}
