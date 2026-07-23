"use client";

import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import {
  formatDate,
  daysSince,
  calculateStreak,
  computeWeightProgress,
} from "@/lib/calculations";
import { getMilestones } from "@/lib/milestones";
import TrendChart from "@/components/TrendChart";
import Ring from "@/components/Ring";
import MilestoneRow from "@/components/MilestoneRow";
import MeasurementModal from "@/components/MeasurementModal";
import WeightModal from "@/components/WeightModal";

type Range = 7 | 30;

function dayNameFor(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", { weekday: "long" });
}

export default function ProgressPage() {
  const profile = useStore((s) => s.profile);
  const schedule = useStore((s) => s.schedule);
  const weightEntries = useStore((s) => s.weightEntries);
  const measurementEntries = useStore((s) => s.measurementEntries);
  const workoutSessions = useStore((s) => s.workoutSessions);
  const loggedFoods = useStore((s) => s.loggedFoods);
  const [range, setRange] = useState<Range>(30);
  const [showMeasurementModal, setShowMeasurementModal] = useState(false);
  const [showWeightModal, setShowWeightModal] = useState(false);

  const cutoff = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() - range);
    return d.toISOString().slice(0, 10);
  }, [range]);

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

  const { scheduled, completed } = useMemo(() => {
    const today = new Date();
    let scheduledCount = 0;
    let completedCount = 0;
    for (let i = 0; i < range; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().slice(0, 10);
      const cat = schedule[dayNameFor(dateStr)];
      if (cat && cat !== "Rest") {
        scheduledCount++;
        if (workoutSessions.some((s) => s.date === dateStr && s.category === cat && s.completedAt)) {
          completedCount++;
        }
      }
    }
    return { scheduled: scheduledCount, completed: completedCount };
  }, [schedule, workoutSessions, range]);

  const consistencyPct = scheduled > 0 ? Math.round((completed / scheduled) * 100) : 0;
  const consistencyColor = consistencyPct >= 80 ? "emerald" : consistencyPct >= 50 ? "indigo" : "amber";

  const startWeight = weightEntries[0]?.weightKg ?? profile.weightKg;
  const weightChange = profile.weightKg - startWeight;
  const isGainGoal = profile.goal === "gain-muscle" || profile.goal === "gain-weight";
  const changeIsGood = isGainGoal ? weightChange >= 0 : weightChange <= 0;

  const streak = useMemo(() => calculateStreak(workoutSessions), [workoutSessions]);
  const { progress: weightProgress } = useMemo(
    () => computeWeightProgress(weightEntries, profile.targetWeightKg),
    [weightEntries, profile.targetWeightKg]
  );

  const milestones = useMemo(
    () =>
      getMilestones({ workoutSessions, weightEntries, loggedFoods, streak, weightProgress }),
    [workoutSessions, weightEntries, loggedFoods, streak, weightProgress]
  );

  return (
    <div className="px-5 pt-14 pb-6 max-w-md mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[26px] font-semibold tracking-tight">Progress</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setShowWeightModal(true)}
            className="tap rounded-full border border-border-strong text-xs font-medium px-3.5 py-2"
          >
            + Weight
          </button>
          <button
            onClick={() => setShowMeasurementModal(true)}
            className="tap rounded-full border border-border-strong text-xs font-medium px-3.5 py-2"
          >
            + Measurements
          </button>
        </div>
      </div>

      {/* Body composition summary — always meaningful, even with one entry */}
      <div className="rounded-2xl border border-border bg-surface p-5 mb-4">
        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-fg-faint">
          Body Composition
        </span>
        <div className="grid grid-cols-3 gap-3 mt-3">
          <SummaryStat label="Start" value={`${startWeight}kg`} />
          <SummaryStat label="Current" value={`${profile.weightKg}kg`} accent />
          <SummaryStat label="Target" value={`${profile.targetWeightKg}kg`} />
        </div>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <span className="text-sm text-fg-dim">
            {weightChange === 0 ? "No change yet" : `${weightChange > 0 ? "+" : ""}${weightChange.toFixed(1)}kg since day 1`}
          </span>
          <span
            className={`text-xs font-medium ${
              weightChange === 0 ? "text-fg-faint" : changeIsGood ? "text-emerald" : "text-crimson"
            }`}
          >
            {daysSince(profile.startDate)} days active
          </span>
        </div>
      </div>

      {/* Range toggle */}
      <div className="flex gap-2 mb-4 rounded-full border border-border p-1 bg-surface w-fit">
        {([7, 30] as Range[]).map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={`tap rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              range === r ? "bg-indigo text-white" : "text-fg-dim"
            }`}
          >
            Last {r} days
          </button>
        ))}
      </div>

      {/* Consistency — single badge instead of a grid */}
      <div className="rounded-2xl border border-border bg-surface p-5 mb-4 flex items-center gap-4">
        <Ring progress={consistencyPct / 100} size={64} strokeWidth={5} color={consistencyColor}>
          <span className="text-[13px] font-semibold tabular">{consistencyPct}%</span>
        </Ring>
        <div>
          <div className="text-[15px] font-semibold">Consistency</div>
          <div className="text-sm text-fg-dim mt-0.5">
            {scheduled === 0
              ? "No workouts scheduled in this window"
              : `${completed} of ${scheduled} scheduled workouts completed`}
          </div>
        </div>
      </div>

      {/* Milestones */}
      <div className="mb-4">
        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-fg-faint">
          Milestones
        </span>
        <div className="mt-3">
          <MilestoneRow milestones={milestones} />
        </div>
      </div>

      <TrendSection
        title="Weight trend"
        data={weightData}
        unit="kg"
        emptyLabel="Log your first weigh-in to start a trend"
        onLogClick={() => setShowWeightModal(true)}
      />
      <TrendSection
        title="Chest growth"
        data={chestData}
        unit="cm"
        emptyLabel="Log a chest measurement to start a trend"
        onLogClick={() => setShowMeasurementModal(true)}
      />
      <TrendSection
        title="Arm growth"
        data={armData}
        unit="cm"
        emptyLabel="Log an arm measurement to start a trend"
        onLogClick={() => setShowMeasurementModal(true)}
      />
      <TrendSection
        title="Thigh growth"
        data={thighData}
        unit="cm"
        emptyLabel="Log a thigh measurement to start a trend"
        onLogClick={() => setShowMeasurementModal(true)}
      />

      {showMeasurementModal && <MeasurementModal onClose={() => setShowMeasurementModal(false)} />}
      {showWeightModal && <WeightModal onClose={() => setShowWeightModal(false)} />}
    </div>
  );
}

function SummaryStat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[10px] uppercase tracking-[0.1em] text-fg-faint">{label}</span>
      <span className={`text-lg font-semibold tabular tracking-tight ${accent ? "text-indigo" : "text-fg"}`}>
        {value}
      </span>
    </div>
  );
}

function TrendSection({
  title,
  data,
  unit,
  emptyLabel,
  onLogClick,
}: {
  title: string;
  data: { date: string; value: number }[];
  unit: string;
  emptyLabel: string;
  onLogClick: () => void;
}) {
  const hasEnoughData = data.length >= 2;

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 mb-4">
      <div className="flex items-baseline justify-between mb-1">
        <h2 className="text-[15px] font-semibold">{title}</h2>
        <span className="text-[11px] text-fg-faint">{unit}</span>
      </div>
      {hasEnoughData ? (
        <TrendChart data={data} unit={unit} formatX={formatDate} />
      ) : (
        <div className="h-32 flex flex-col items-center justify-center gap-3 text-center">
          <p className="text-sm text-fg-faint max-w-[220px]">{emptyLabel}</p>
          <button
            onClick={onLogClick}
            className="tap rounded-full border border-indigo/40 bg-indigo-soft text-indigo text-xs font-medium px-4 py-2"
          >
            Log now
          </button>
        </div>
      )}
    </div>
  );
}
