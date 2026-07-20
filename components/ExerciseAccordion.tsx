"use client";

import { useState } from "react";
import { Exercise } from "@/lib/types";
import { youtubeSearchUrl } from "@/lib/data/exercises";

interface Props {
  exercise: Exercise;
  completed: boolean;
  onToggleComplete: () => void;
}

export default function ExerciseAccordion({ exercise, completed, onToggleComplete }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card-hover rounded-2xl border border-border bg-surface overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-3 px-4 py-4 text-left"
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleComplete();
          }}
          className={`tap w-6 h-6 rounded-full border shrink-0 flex items-center justify-center transition-colors ${
            completed ? "bg-emerald border-emerald" : "border-border-strong"
          }`}
        >
          {completed && (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="animate-success-pop">
              <path d="M5 13l4 4L19 7" stroke="#0a0a0d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className={`text-[15px] font-medium truncate ${completed ? "text-fg-dim line-through" : "text-fg"}`}>
            {exercise.name}
          </div>
          <div className="text-xs text-fg-faint mt-0.5">
            {exercise.sets} sets · {exercise.reps} {exercise.isHold ? "" : "reps"}
          </div>
        </div>

        <span className="text-[10px] uppercase tracking-wide text-fg-faint border border-border rounded-full px-2 py-1 shrink-0">
          {exercise.difficulty}
        </span>

        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" stroke="#6b6b6b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="px-4 pb-5 pt-1 border-t border-border animate-fade-in">
          <MuscleRow label="Primary" muscles={exercise.primaryMuscles} />
          {exercise.secondaryMuscles.length > 0 && (
            <MuscleRow label="Secondary" muscles={exercise.secondaryMuscles} />
          )}

          <div className="grid grid-cols-3 gap-2 my-4">
            <MiniStat label="Sets" value={`${exercise.sets}`} />
            <MiniStat label={exercise.isHold ? "Goal" : "Reps"} value={exercise.reps} />
            <MiniStat label="Rest" value={`${exercise.restSeconds}s`} />
          </div>

          <Section title="Instructions">
            <ol className="flex flex-col gap-2">
              {exercise.instructions.map((step, i) => (
                <li key={i} className="text-sm text-fg-dim leading-relaxed flex gap-2.5">
                  <span className="text-fg-faint tabular shrink-0">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Common mistakes">
            <ul className="flex flex-col gap-1.5">
              {exercise.commonMistakes.map((m, i) => (
                <li key={i} className="text-sm text-fg-dim leading-relaxed flex gap-2.5">
                  <span className="text-fg-faint shrink-0">—</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Progression tips">
            <ul className="flex flex-col gap-1.5">
              {exercise.progressionTips.map((t, i) => (
                <li key={i} className="text-sm text-fg-dim leading-relaxed flex gap-2.5">
                  <span className="text-fg-faint shrink-0">—</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Section>

          <a
            href={youtubeSearchUrl(exercise.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="tap mt-2 flex items-center justify-center gap-2 rounded-full border border-indigo/40 bg-indigo-soft text-indigo py-3 text-sm font-medium"
          >
            Watch Proper Form
          </a>
        </div>
      )}
    </div>
  );
}

function MuscleRow({ label, muscles }: { label: string; muscles: string[] }) {
  return (
    <div className="flex items-center gap-2 mt-3 first:mt-4">
      <span className="text-[11px] uppercase tracking-[0.1em] text-fg-faint w-20 shrink-0">{label}</span>
      <span className="text-sm text-fg-dim">{muscles.join(", ")}</span>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface-2 border border-border py-2.5 text-center">
      <div className="text-sm font-semibold tabular">{value}</div>
      <div className="text-[10px] uppercase tracking-wide text-fg-faint mt-0.5">{label}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-4 last:mb-0">
      <h4 className="text-[11px] uppercase tracking-[0.1em] text-fg-faint mb-2">{title}</h4>
      {children}
    </div>
  );
}
