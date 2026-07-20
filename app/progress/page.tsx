"use client";

import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { formatDate } from "@/lib/calculations";
import TrendChart from "@/components/TrendChart";
import MeasurementModal from "@/components/MeasurementModal";

type Range = "weekly" | "monthly";

export default function ProgressPage() {
  const weightEntries = useStore((s) => s.weightEntries);
  const measurementEntries = useStore((s) => s.measurementEntries);
  const workoutSessions = useStore((s) => s.workoutSessions);
  const [range, setRange] = useState<Range>("monthly");
  const [showModal, setShowModal] = useState(false);

  const cutoffDays = range === "weekly" ? 7 : 30;
  const cutoff = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() - cutoffDays);
    return d.toISOString().slice(0, 10);
  }, [cutoffDays]);

  const weightData = useMemo(
    () =>
      weightEntries
        .filter((w) => w.date >= cutoff)
        .map((w) => ({ date: w.date, value: w.weightKg })),
    [weightEntries, cutoff]
  );

  const chestData = useMemo(
    () =>
      measurementEntries
        .filter((m) => m.date >= cutoff && m.chestCm !== undefined)
        .map((m) => ({ date: m.date, value: m.chestCm as number })),
    [measurementEntries, cutoff]
  );

  const armData = useMemo(
    () =>
      measurementEntries
        .filter((m) => m.date >= cutoff && m.armCm !== undefined)
        .map((m) => ({ date: m.date, value: m.armCm as number })),
    [measurementEntries, cutoff]
  );

  const thighData = useMemo(
    () =>
      measurementEntries
        .filter((m) => m.date >= cutoff && m.thighCm !== undefined)
        .map((m) => ({ date: m.date, value: m.thighCm as number })),
    [measurementEntries, cutoff]
  );

  const consistencyDays = useMemo(() => {
    const days: { date: string; done: boolean }[] = [];
    const today = new Date();
    for (let i = cutoffDays - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().slice(0, 10);
      const done = workoutSessions.some((s) => s.date === dateStr && s.completedAt);
      days.push({ date: dateStr, done });
    }
    return days;
  }, [workoutSessions, cutoffDays]);

  const completedInRange = consistencyDays.filter((d) => d.done).length;

  return (
    <div className="px-5 pt-14 pb-6 max-w-md mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[26px] font-semibold tracking-tight">Progress</h1>
        <button
          onClick={() => setShowModal(true)}
          className="rounded-full border border-border-strong text-sm font-medium px-4 py-2"
        >
          Log measurements
        </button>
      </div>

      <div className="flex gap-2 mb-6 rounded-full border border-border p-1 bg-surface w-fit">
        {(["weekly", "monthly"] as Range[]).map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition-colors ${
              range === r ? "bg-indigo text-white" : "text-fg-dim"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <ProgressSection title="Weight trend" unit="kg">
        <TrendChart data={weightData} unit="kg" formatX={formatDate} />
      </ProgressSection>

      <ProgressSection title="Chest growth" unit="cm">
        <TrendChart data={chestData} unit="cm" formatX={formatDate} />
      </ProgressSection>

      <ProgressSection title="Arm growth" unit="cm">
        <TrendChart data={armData} unit="cm" formatX={formatDate} />
      </ProgressSection>

      <ProgressSection title="Thigh growth" unit="cm">
        <TrendChart data={thighData} unit="cm" formatX={formatDate} />
      </ProgressSection>

      <ProgressSection title="Consistency">
        <div className="text-sm text-fg-dim mb-3">
          <span className="text-fg font-semibold tabular">{completedInRange}</span> of{" "}
          {cutoffDays} days trained
        </div>
        <div className="flex flex-wrap gap-1.5">
          {consistencyDays.map((d) => (
            <div
              key={d.date}
              title={d.date}
              className={`tap w-6 h-6 rounded-md ${d.done ? "bg-emerald" : "bg-surface-2 border border-border"}`}
            />
          ))}
        </div>
      </ProgressSection>

      {showModal && <MeasurementModal onClose={() => setShowModal(false)} />}
    </div>
  );
}

function ProgressSection({
  title,
  unit,
  children,
}: {
  title: string;
  unit?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 mb-4">
      <div className="flex items-baseline justify-between mb-1">
        <h2 className="text-[15px] font-semibold">{title}</h2>
        {unit && <span className="text-[11px] text-fg-faint">{unit}</span>}
      </div>
      {children}
    </div>
  );
}
